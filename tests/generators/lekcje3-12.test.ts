// Lekcje 3–10 i 12 działu Ułamki. Test ma własną arytmetykę (ułamki na BigInt) i czyta liczby z tekstów,
// które widzi uczeń: z polecenia i z kroków. Nie korzysta z funkcji liczących z src/.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import CheckTask from '../../src/components/exercise/CheckTask';
import { generateInputTask } from '../../src/generators';
import { checkField, type InputField, type InputTask } from '../../src/generators/input-task';
import { lesson3Check } from '../../src/generators/ulamki-lekcje/rozszerzanie';
import { lesson4Check } from '../../src/generators/ulamki-lekcje/skracanie';
import { lesson5Check } from '../../src/generators/ulamki-lekcje/porownywanie';
import { lesson6Check } from '../../src/generators/ulamki-lekcje/ulamki-dziesietne';
import { lesson7Check } from '../../src/generators/ulamki-lekcje/dodawanie-odejmowanie';
import { lesson8Check } from '../../src/generators/ulamki-lekcje/mnozenie';
import { lesson9Check } from '../../src/generators/ulamki-lekcje/dzielenie';
import { lesson10Check } from '../../src/generators/ulamki-lekcje/dzialania-dziesietne';
import { lesson12Check } from '../../src/generators/ulamki-lekcje/wszystko-naraz';

type Q = [bigint, bigint];
const LESSONS = [3, 4, 5, 6, 7, 8, 9, 10, 12];
const TYPES = LESSONS.flatMap((lesson) => [1, 2, 3].map((level) => `ulamki-l${lesson}-${level}`));
const CHECKS = [lesson3Check, lesson4Check, lesson5Check, lesson6Check, lesson7Check, lesson8Check, lesson9Check, lesson10Check, lesson12Check];
const cache = new Map<string, InputTask[]>();
function tasks(type: string): InputTask[] {
  if (!cache.has(type)) cache.set(type, Array.from({ length: 1000 }, (_, i) => generateInputTask(type, i + 1)));
  return cache.get(type)!;
}

const compare = ([a, b]: Q, [c, d]: Q) => { const diff = a * d - c * b; return diff < 0n ? -1 : diff > 0n ? 1 : 0; };
const OPS: Record<string, (x: Q, y: Q) => Q> = {
  '+': ([a, b], [c, d]) => [a * d + c * b, b * d],
  '−': ([a, b], [c, d]) => [a * d - c * b, b * d],
  '·': ([a, b], [c, d]) => [a * c, b * d],
  ':': ([a, b], [c, d]) => [a * d, b * c],
};

/** Jedna liczba z tekstu: {{2 1/3}}, {{1/3}}, 0,75 albo 12. */
function parseNumber(text: string): Q {
  const fraction = text.match(/^\{\{(?:(\d+) )?(\d+)\/(\d+)\}\}$/);
  if (fraction) { const d = BigInt(fraction[3]!); return [BigInt(fraction[1] ?? 0) * d + BigInt(fraction[2]!), d]; }
  const [whole, after = ''] = text.split(',');
  return [BigInt(whole! + after), 10n ** BigInt(after.length)];
}

const NUMBER = String.raw`(?:\{\{(?:\d+ )?\d+\/\d+\}\}|\d+(?:,\d+)?)`;
const EXPRESSION = `${NUMBER}(?: [+−·:] ${NUMBER})*`;
const RELATION = new RegExp(`${EXPRESSION}(?: [=<>] ${EXPRESSION})+`, 'g');

function evaluate(expression: string): Q {
  const tokens = expression.match(new RegExp(`${NUMBER}|[+−·:]`, 'g'))!;
  const values = [parseNumber(tokens[0]!)], ops: string[] = [];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i]!, next = parseNumber(tokens[i + 1]!);
    if (op === '·' || op === ':') values.push(OPS[op]!(values.pop()!, next));
    else { ops.push(op); values.push(next); }
  }
  return ops.reduce((sum, op, i) => OPS[op]!(sum, values[i + 1]!), values[0]!);
}

/** Sprawdza wszystkie równości i nierówności w tekście, zwraca ich liczbę. Dzielenie z resztą osobno. */
function checkRelations(text: string, context: string): number {
  let count = 0;
  const rest = text.replace(/(\d+) : (\d+) = (\d+) reszta (\d+)/g, (_, a: string, b: string, w: string, r: string) => {
    count++;
    expect(Number(w) * Number(b) + Number(r), context).toBe(Number(a));
    expect(Number(r), context).toBeLessThan(Number(b));
    return '';
  });
  for (const [relation] of rest.matchAll(RELATION)) {
    count++;
    const parts = relation.split(/ ([=<>]) /);
    for (let i = 1; i < parts.length; i += 2) {
      const result = compare(evaluate(parts[i - 1]!), evaluate(parts[i + 1]!));
      expect({ relation, context, holds: parts[i] === '=' ? result === 0 : parts[i] === '<' ? result < 0 : result > 0 }).toEqual({ relation, context, holds: true });
    }
  }
  return count;
}

function fieldValue(field: InputField): Q {
  if (field.kind === 'frac') return [BigInt(field.answer[0]), BigInt(field.answer[1])];
  if (field.kind === 'mixed') return [BigInt(field.answer[0] * field.answer[2] + field.answer[1]), BigInt(field.answer[2])];
  if (field.kind === 'num' || field.kind === 'dec') return parseNumber(String(field.answer));
  throw new Error(`Pole ${field.kind} nie ma wartości liczbowej`);
}

const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? a : gcd(b, a % b));
const numbers = (text: string) => (text.match(new RegExp(NUMBER, 'g')) ?? []);
const same = (a: Q, b: Q, context: string) => expect({ context, a: compare(a, b) }).toEqual({ context, a: 0 });
const last = (task: InputTask) => task.fields.at(-1)!;
const typed = (field: InputField) => (Array.isArray(field.answer) ? field.answer.map(String) : [String(field.answer)]);

describe('lekcje 3–12: każde zadanie', () => {
  it.each(TYPES)('%s: równości w krokach i podpowiedzi są prawdziwe, pola i teksty poprawne', (type) => {
    const prompts = new Set<string>();
    let relations = 0;
    for (const task of tasks(type)) {
      const context = `${type} ziarno ${task.seed}: ${task.prompt}`;
      prompts.add(task.prompt + (task.picture ?? ''));
      expect(task.type).toBe(type);
      expect(JSON.stringify(task), context).not.toMatch(/undefined|NaN|null|Infinity/);
      for (const step of task.steps) {
        relations += checkRelations(step.text, context);
        if (!type.startsWith('ulamki-l12')) expect(step.text, context).toMatch(/\d/);
      }
      checkRelations(task.hint, context);
      for (const field of task.fields) {
        expect(field.step, context).toBeLessThan(task.steps.length);
        expect(checkField(field, typed(field)).ok, context).toBe(true);
        if (field.kind === 'choice') expect(field.options, context).toContain(field.answer);
        if (field.kind === 'mixed') { expect(field.answer[0], context).toBeGreaterThan(0); expect(field.answer[1], context).toBeLessThan(field.answer[2]); }
        if (field.kind === 'frac') { expect(field.answer[0], context).toBeGreaterThan(0); expect(field.answer[1], context).toBeGreaterThan(1 - (task.prompt.includes('odwrotność') ? 1 : 0)); }
      }
      const all = [task.prompt, task.hint, ...task.steps.flatMap((step) => [step.label, step.text])].join(' ');
      expect(all, context).not.toMatch(/ [—–-] |Uważaj|należy|zatem|zauważ|tę samą liczbę/);
      expect(all, context).not.toMatch(/(^|[^\d,/])1 (cyfry|cyfr|zera|zer|miejsca|miejsc|osoby|osób)\b|(^|[^\d,/])[234] (cyfr|zer|miejsc|osób|stron|kostek|jabłek)\b|(^|[^\d,/])([5-9]|1\d) (cyfry|zera|miejsca|osoby|strony|kostki|jabłka)\b/);
    }
    // Na poziomie 1 i w zamianach na dziesiętne różnych zadań jest z natury mniej (małe liczby).
    expect(prompts.size).toBeGreaterThan(/-1$|l6-2/.test(type) ? 75 : 300);
    expect(relations, 'test ma co sprawdzać').toBeGreaterThan(500);
  });

  it('wynik w najprostszej postaci jest nieskracalny', () => {
    let count = 0;
    for (const type of TYPES) for (const task of tasks(type)) {
      if (!/najprostszej postaci|nieskracaln|skróć część/.test(task.prompt)) continue;
      const field = last(task);
      if (field.kind !== 'frac' && field.kind !== 'mixed') continue;
      count++;
      const [n, d] = field.kind === 'frac' ? field.answer : [field.answer[1], field.answer[2]];
      expect(gcd(BigInt(n), BigInt(d)), task.prompt).toBe(1n);
      if (/najprostszej postaci/.test(task.prompt) && field.kind === 'frac') expect(n, task.prompt).toBeLessThan(d);
    }
    expect(count).toBeGreaterThan(5000);
  });

  it('„Oblicz: …”: wynik policzony z polecenia zgadza się z polem', () => {
    const seen: Record<string, number> = {};
    for (const type of TYPES) for (const task of tasks(type)) {
      const match = task.prompt.match(new RegExp(`^Oblicz: (${EXPRESSION})(?:\\.|$)`));
      if (!match) continue;
      seen[type] = (seen[type] ?? 0) + 1;
      expect(task.fields).toHaveLength(1);
      same(fieldValue(task.fields[0]!), evaluate(match[1]!), task.prompt);
    }
    for (const type of ['ulamki-l7-1', 'ulamki-l7-2', 'ulamki-l8-1', 'ulamki-l8-2', 'ulamki-l9-2', 'ulamki-l10-1', 'ulamki-l10-2']) expect(seen[type], type).toBe(1000);
    for (const type of ['ulamki-l7-3', 'ulamki-l8-3', 'ulamki-l9-3', 'ulamki-l12-3']) expect(seen[type], type).toBeGreaterThan(300);
  });

  it('„Wstaw znak”: znak zgodny z porównaniem liczb z polecenia, każdy znak występuje', () => {
    const signs = new Set<string>();
    for (const type of ['ulamki-l5-1', 'ulamki-l5-2', 'ulamki-l5-3']) for (const task of tasks(type)) {
      if (!task.prompt.startsWith('Wstaw znak')) continue;
      const [a, b] = numbers(task.prompt).map(parseNumber) as [Q, Q];
      const expected = { [-1]: '<', 0: '=', 1: '>' }[compare(a, b)];
      expect(last(task).answer, task.prompt).toBe(expected);
      signs.add(expected!);
    }
    expect(signs.size).toBe(3);
  });

  it('„Ustaw od najmniejszego”: te same liczby, rosnąco', () => {
    let count = 0;
    for (const type of ['ulamki-l5-3', 'ulamki-l6-3']) for (const task of tasks(type)) {
      if (!task.prompt.startsWith('Ustaw')) continue;
      count++;
      const given = numbers(task.prompt).map(parseNumber).sort(compare), answer = task.fields.map(fieldValue);
      answer.forEach((value, i) => same(value, given[i]!, task.prompt));
      expect(compare(answer[0]!, answer[1]!) + compare(answer[1]!, answer[2]!)).toBe(-2);
    }
    expect(count).toBeGreaterThan(400);
  });
});

describe('lekcje 3–10: zadania liczone z treści polecenia', () => {
  it('lekcje 3 i 4: rozszerzanie i skracanie', () => {
    for (const type of ['ulamki-l3-1', 'ulamki-l3-2', 'ulamki-l4-1', 'ulamki-l4-2']) for (const task of tasks(type)) {
      const [source, target] = numbers(task.prompt), field = task.fields[0]! as Extract<InputField, { kind: 'frac' }>;
      const [n, d] = parseNumber(source!), [a, b] = field.answer.map(BigInt) as [bigint, bigint];
      same([a, b], [n, d], task.prompt);
      if (type === 'ulamki-l3-1') expect(a).toBe(n * BigInt(target!));
      if (type === 'ulamki-l3-2') expect(String(task.prompt.includes('mianownik') ? b : a)).toBe(target);
      if (type === 'ulamki-l4-1') expect(a * BigInt(target!)).toBe(n);
      if (type === 'ulamki-l4-2') expect(b).toBeLessThan(d);
    }
  });

  it('lekcja 3, poziom 3: ile to części i najmniejszy wspólny mianownik', () => {
    for (const task of tasks('ulamki-l3-3')) {
      if (task.prompt.startsWith('Sprowadź')) {
        const [x, y] = numbers(task.prompt).map(parseNumber) as [Q, Q], [f, g] = task.fields.map(fieldValue) as [Q, Q];
        let common = 1n; while (common % x[1] !== 0n || common % y[1] !== 0n) common++;
        expect([f[1], g[1]], task.prompt).toEqual([common, common]);
        same(f, x, task.prompt); same(g, y, task.prompt);
      } else {
        const total = BigInt(task.prompt.match(/(?:na|ma) (\d+) /)![1]!), part = parseNumber(task.prompt.match(/\{\{\d+\/\d+\}\}/)![0]);
        same(fieldValue(task.fields[1]!), [total * part[0], part[1]], task.prompt);
        expect(fieldValue(task.fields[0]!)[1]).toBe(total);
      }
    }
  });

  it('lekcja 4, poziom 3: część całości i liczba mieszana', () => {
    for (const task of tasks('ulamki-l4-3')) {
      const [x, y] = task.fields.map(fieldValue) as [Q, Q];
      same(x, y, task.prompt);
      const given = numbers(task.prompt);
      if (task.prompt.startsWith('Skróć')) same(x, parseNumber(given[0]!), task.prompt);
      else expect(x, task.prompt).toEqual([BigInt(given[1]!), BigInt(given[0]!)]);
    }
  });

  it('„kto więcej”: wygrywa osoba z większą liczbą w poleceniu', () => {
    let count = 0;
    for (const type of ['ulamki-l5-3', 'ulamki-l6-3']) for (const task of tasks(type)) {
      if (!task.prompt.includes('Kto ')) continue;
      count++;
      const [x, y] = numbers(task.prompt).map(parseNumber) as [Q, Q];
      const field = last(task) as Extract<InputField, { kind: 'choice' }>;
      expect(task.prompt.startsWith(field.options[0]!)).toBe(true);
      expect(field.answer, task.prompt).toBe(field.options[compare(x, y) > 0 ? 0 : 1]);
      same(fieldValue(task.fields[0]!), x, task.prompt);
    }
    expect(count).toBeGreaterThan(400);
  });

  it('lekcja 6: zamiany nie zmieniają wartości', () => {
    for (const type of ['ulamki-l6-1', 'ulamki-l6-2', 'ulamki-l6-3']) for (const task of tasks(type)) {
      if (!task.prompt.startsWith('Za')) continue;
      same(fieldValue(task.fields[0]!), parseNumber(task.prompt.split(': ')[1]!), task.prompt);
    }
  });

  it('lekcja 7, poziom 3: zadania z treścią', () => {
    for (const task of tasks('ulamki-l7-3')) {
      if (task.prompt.startsWith('Oblicz')) continue;
      const [x, y] = numbers(task.prompt).map(parseNumber) as [Q, Q];
      same(fieldValue(task.fields[0]!), OPS[/to razem/.test(task.prompt) ? '+' : '−']!(x, y), task.prompt);
    }
  });

  it('lekcja 8, poziom 3: ułamek z liczby', () => {
    for (const task of tasks('ulamki-l8-3')) {
      if (task.prompt.startsWith('Oblicz:')) continue;
      const values = numbers(task.prompt), part = values.find((v) => v.startsWith('{{'))!, total = values.find((v) => !v.startsWith('{{'))!;
      same(fieldValue(task.fields[0]!), OPS['·']!(parseNumber(part), parseNumber(total)), task.prompt);
    }
  });

  it('lekcja 9: odwrotność razy liczba daje 1, porcje się zgadzają', () => {
    for (const task of tasks('ulamki-l9-1')) same(OPS['·']!(fieldValue(task.fields[0]!), parseNumber(numbers(task.prompt)[0]!)), [1n, 1n], task.prompt);
    for (const task of tasks('ulamki-l9-3')) {
      if (task.prompt.startsWith('Oblicz')) continue;
      const [x, y] = numbers(task.prompt).map(parseNumber) as [Q, Q];
      same(fieldValue(task.fields[0]!), OPS[':']!(x, y), task.prompt);
    }
  });

  it('lekcja 10, poziom 3: zakupy, cena za kilogram, porcje', () => {
    const seen = { shopping: 0, weight: 0, portions: 0 };
    for (const task of tasks('ulamki-l10-3')) {
      const v = numbers(task.prompt).filter((text) => text !== '').map(parseNumber);
      if (task.prompt.includes('banknotem')) {
        seen.shopping++;
        const total = OPS['·']!(v[0]!, v[1]!);
        same(fieldValue(task.fields[0]!), total, task.prompt);
        same(fieldValue(task.fields[1]!), OPS['−']!(v[2]!, total), task.prompt);
        expect(task.prompt).not.toMatch(/ [234] (zeszytów|soków|długopisów|bułek)| [56] (zeszyty|soki|długopisy|bułki)/);
      } else if (task.prompt.includes('za kilogram')) { seen.weight++; same(fieldValue(task.fields[0]!), OPS['·']!(v[0]!, v[1]!), task.prompt); }
      else { seen.portions++; same(fieldValue(task.fields[0]!), OPS[':']!(v[0]!, v[1]!), task.prompt); }
    }
    expect(Math.min(...Object.values(seen))).toBeGreaterThan(200);
  });

  it('lekcja 12: dwa zakupy liczone z treści', () => {
    let count = 0;
    for (const task of tasks('ulamki-l12-3')) {
      if (!task.prompt.includes('na prezent')) continue;
      count++;
      const [sum, first, second] = numbers(task.prompt).map(parseNumber) as [Q, Q, Q];
      const left = OPS['−']!(sum, OPS['·']!(sum, first));
      same(fieldValue(task.fields[0]!), left, task.prompt);
      same(fieldValue(task.fields[1]!), OPS['−']!(left, OPS['·']!(left, second)), task.prompt);
    }
    expect(count).toBeGreaterThan(100);
  });
});

describe('limity liczb i polszczyzna', () => {
  it('mianowniki wyników i wspólne mianowniki do 36 (lekcje 5, 7, 8, 9)', () => {
    for (const type of TYPES.filter((name) => /-l[5789]-/.test(name))) for (const task of tasks(type)) for (const field of task.fields) {
      if (field.kind === 'frac' && !task.prompt.includes('odwrotność')) expect(field.answer[1], task.prompt).toBeLessThanOrEqual(36);
      if (field.kind === 'mixed') expect(field.answer[2], task.prompt).toBeLessThanOrEqual(36);
    }
  });
  it('czasownik zgadza się z osobą', () => {
    for (const type of TYPES) for (const task of tasks(type)) {
      const person = task.prompt.match(/(Ola|Zosia|Kasia|Tomek|Kuba|Bartek) (zjadła?|przeczytała?|przebiegła?|przeszła|przeszedł|obejrzała?|wypiła?|zebrała?|miała?)(?=\s)/);
      if (person) expect(/^(Ola|Zosia|Kasia)$/.test(person[1]!), task.prompt).toBe(/a$/.test(person[2]!));
    }
  });
});

describe('pola', () => {
  it('ułamek dziesiętny: przecinek, kropka i zera na końcu uznane, zła wartość nie', () => {
    const field = { kind: 'dec' as const, label: 'x', answer: '0,5', step: 0 };
    for (const good of ['0,5', '0.5', '0,50', ' 0,500 ']) expect(checkField(field, [good]).ok, good).toBe(true);
    for (const bad of ['0,05', '5', '', ',5', '0,5a', '1/2']) expect(checkField(field, [bad]).ok, bad).toBe(false);
    expect(checkField({ ...field, answer: '4' }, ['4,0']).ok).toBe(true);
  });
  it('dobra wartość w innej postaci jest rozpoznana', () => {
    const frac = { kind: 'frac' as const, label: 'x', answer: [3, 4] as [number, number], step: 0 };
    expect(checkField(frac, ['6', '8'])).toMatchObject({ ok: false, sameValue: true });
    expect(checkField(frac, ['6', '9']).sameValue).toBeUndefined();
    expect(checkField(frac, ['3', '0']).sameValue).toBeUndefined();
    expect(checkField(frac, ['3', '4'])).toMatchObject({ ok: true });
    const mixed = { kind: 'mixed' as const, label: 'x', answer: [1, 1, 2] as [number, number, number], step: 0 };
    expect(checkField(mixed, ['1', '2', '4']).sameValue).toBe(true);
  });
  it('„Sprawdź się” każdej lekcji: równości prawdziwe, odpowiedzi uznane, pola się rysują', () => {
    for (const task of CHECKS) {
      for (const step of task.steps) checkRelations(step.text, task.type);
      checkRelations(task.hint, task.type);
      for (const field of task.fields) expect(checkField(field, typed(field)).ok).toBe(true);
      const html = renderToStaticMarkup(createElement(CheckTask, { task }));
      expect(html).toContain('Sprawdź rozwiązanie');
      expect(html).not.toContain('{{');
    }
  });
});

const SOURCES = import.meta.glob<string>('../../src/components/lessons/*.astro', { query: '?raw', import: 'default', eager: true });

describe('treść lekcji', () => {
  it.each(['Rozszerzanie', 'Skracanie', 'Porownywanie', 'UlamkiDziesietne', 'DodawanieOdejmowanie', 'Mnozenie', 'Dzielenie', 'DzialaniaDziesietne', 'WszystkoNaraz'])('%s: wszystkie rachunki w objaśnieniach są prawdziwe', (name) => {
    const source = SOURCES[`../../src/components/lessons/${name}.astro`]!;
    // {{2 · 4|3 · 4}} to ułamek z działaniem: (2 · 4) : (3 · 4), tu liczony po prostu jako ułamek.
    const text = source.replace(/\{\{([^{}|]+)\|([^{}|]+)\}\}/g, (whole: string, n: string, d: string) => {
      if (/[a-z]/.test(n + d)) return whole;
      const [a, b] = evaluate(n), [c, e] = evaluate(d);
      return `{{${a * e}/${b * c}}}`;
    });
    expect(checkRelations(text, name)).toBeGreaterThan(5);
  });
});
