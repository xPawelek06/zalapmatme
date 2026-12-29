// Lekcje 3–10 i 12 działu Ułamki. Test ma własną arytmetykę (ułamki na BigInt) i czyta liczby z tekstów,
// które widzi uczeń: z polecenia i z kroków. Nie korzysta z funkcji liczących z src/.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import CheckTask, { partsNote, verdictForFields, VerdictView } from '../../src/components/exercise/CheckTask';
import { generateInputTask, inputGenerators } from '../../src/generators';
import { checkField, type InputField, type InputTask } from '../../src/generators/input-task';
import { lesson1Checks } from '../../src/generators/ulamki-lekcje/czym-jest-ulamek';
import { lesson2Checks } from '../../src/generators/ulamki-lekcje/wlasciwe-niewlasciwe-mieszane';
import { columnPicture } from '../../src/generators/ulamki-lekcje/shared';
import { unmark } from '../../src/lib/marks';
import { lesson3Checks } from '../../src/generators/ulamki-lekcje/rozszerzanie';
import { lesson4Checks } from '../../src/generators/ulamki-lekcje/skracanie';
import { lesson5Checks } from '../../src/generators/ulamki-lekcje/porownywanie';
import { lesson6Checks } from '../../src/generators/ulamki-lekcje/ulamki-dziesietne';
import { lesson7Checks } from '../../src/generators/ulamki-lekcje/dodawanie-odejmowanie';
import { lesson8Checks } from '../../src/generators/ulamki-lekcje/mnozenie';
import { lesson9Checks } from '../../src/generators/ulamki-lekcje/dzielenie';
import { lesson10Checks } from '../../src/generators/ulamki-lekcje/dzialania-dziesietne';
import { lesson12Checks } from '../../src/generators/ulamki-lekcje/wszystko-naraz';

type Q = [bigint, bigint];
const LESSONS = [3, 4, 5, 6, 7, 8, 9, 10, 12];
const TYPES = LESSONS.flatMap((lesson) => [1, 2, 3].map((level) => `ulamki-l${lesson}-${level}`));
const CHECKS = [lesson1Checks, lesson2Checks, lesson3Checks, lesson4Checks, lesson5Checks, lesson6Checks, lesson7Checks, lesson8Checks, lesson9Checks, lesson10Checks, lesson12Checks].flat();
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

/** Tekst z kolorami bez ramek, a ułamek z działaniem {{2 · 4|3 · 4}} policzony jako zwykły ułamek. */
function plainMath(source: string): string {
  // „0,□□”, „2,…” i „= 2 reszta …” to zapisy niedokończone, więc nie są równościami.
  return unmark(source).replace(/\u00A0/g, ' ').replace(/\d+ : \d+ = \d+ reszta …/g, '').replace(/\d+,(?=[□…])/g, '□').replace(/\{\{([^{}|]+)\|([^{}|]+)\}\}/g, (whole: string, n: string, d: string) => {
    if (/[a-z□]/.test(n + d)) return whole;
    const [a, b] = evaluate(n), [c, e] = evaluate(d);
    return `{{${a * e}/${b * c}}}`;
  });
}

/** Zdania o stałym wzorze, których nie widać w równościach. Zwraca liczbę sprawdzonych zdań. */
function checkSentences(text: string, context: string): number {
  let count = 0;
  const check = (pattern: RegExp, verify: (groups: string[]) => [unknown, unknown]) => {
    for (const match of text.matchAll(pattern)) {
      count++;
      const [actual, expected] = verify(match.slice(1));
      expect({ context, sentence: match[0], value: actual }).toEqual({ context, sentence: match[0], value: expected });
    }
  };
  check(/(\d+) i (\d+) dzielisz przez (\d+), czyli \{\{(\d+)\/(\d+)\}\} = \{\{(\d+)\/(\d+)\}\}/g, (v) => { const [a, b, g, n, d, x, y] = v.map(Number) as [number, number, number, number, number, number, number]; return [[n, d, x * g, y * g], [a, b, a, b]]; });
  check(/(\d+) i (\d+) dzielisz przez (\d+), czyli (\d+) : (\d+) = \d+ i (\d+) : (\d+) = \d+/g, ([a, b, g, c, g1, d, g2]) => [[c, g1, d, g2], [a, g, b, g]]);
  check(/(\d+) i (\d+) nie mają wspólnego dzielnika większego od 1/g, ([a, b]) => [gcd(BigInt(a!), BigInt(b!)), 1n]);
  check(/Najmniejsza liczba, która dzieli się ((?:przez \d+(?:, | i )?)+), to (\d+)/g, ([list, found]) => {
    const divisors = list!.match(/\d+/g)!.map(Number); let common = 1; while (divisors.some((d) => common % d !== 0)) common++;
    return [Number(found), common];
  });
  check(/(?<!\d)(10+) ma (\d+) (?:zero|zera|zer)(?!\p{L})/gu, ([power, zeros]) => [Number(zeros), power!.length - 1]);
  check(/mianownik ma (\d+) (?:zero|zera|zer): (10+)/g, ([zeros, power]) => [Number(zeros), power!.length - 1]);
  check(/W (\d+(?:,\d+)?) po przecinku (?:stoi|stoją) (\d+)/g, ([value, digits]) => [Number(digits), (value!.split(',')[1] ?? '').length]);
  check(/[Oo]bie liczby mnożysz przez (\d+), czyli (\d+(?:,\d+)?) : (\d+(?:,\d+)?) = (\d+(?:,\d+)?) : (\d+(?:,\d+)?)/g, ([k, a, b, c, d]) => {
    const times = (x: string) => OPS['·']!(parseNumber(x), parseNumber(k!));
    return [[compare(times(a!), parseNumber(c!)), compare(times(b!), parseNumber(d!))], [0, 0]];
  });
  return count;
}

/** Odpowiedź tak, jak stoi w tekście kroku. */
function answerText(field: InputField): string {
  if (field.kind === 'frac') return `{{${field.answer[0]}/${field.answer[1]}}}`;
  if (field.kind === 'mixed') return field.answer[0] === 0 ? `{{${field.answer[1]}/${field.answer[2]}}}` : `{{${field.answer[0]} ${field.answer[1]}/${field.answer[2]}}}`;
  return String(field.answer);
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
        checkSentences(step.text, context);
        expect(step.line, `${context}: krok bez zapisu w kolorach`).toBeTruthy();
        checkRelations(plainMath(step.line!), context);
        if (!type.startsWith('ulamki-l12')) expect(step.text, context).toMatch(/\d/);
      }
      checkRelations(task.hint, context);
      checkSentences(task.hint, context);
      for (const field of task.fields) {
        expect(field.step, context).toBeLessThan(task.steps.length);
        expect(checkField(field, typed(field)).ok, context).toBe(true);
        if (field.kind === 'choice') expect(field.options, context).toContain(field.answer);
        if (field.kind === 'mixed') { if (!field.maybeWhole) expect(field.answer[0], context).toBeGreaterThan(0); expect(field.answer[1], context).toBeGreaterThan(0); expect(field.answer[1], context).toBeLessThan(field.answer[2]); }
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

  it('dwukropek po liczbie nie stoi w zdaniu z dzieleniem (wygląda jak drugie dzielenie)', () => {
    for (const type of Object.keys(inputGenerators)) for (const task of tasks(type)) {
      for (const text of [task.prompt, task.hint, ...task.steps.map((step) => step.text)]) for (const sentence of text.split(/\. /)) {
        if (/[\d}]: [\d{]/.test(sentence)) expect(sentence, type).not.toMatch(/ : /);
      }
    }
  });

  it('„Tu jest błąd” wskazuje krok, w którym stoi odpowiedź', () => {
    for (const type of TYPES.filter((name) => !name.startsWith('ulamki-l12'))) for (const task of tasks(type)) for (const field of task.fields) {
      expect(task.steps[field.step]!.text, `${type}: ${task.prompt}, pole ${field.label}`).toContain(answerText(field));
    }
  });

  it('razy i przez 10, 100, 1000: liczba miejsc i kierunek przesunięcia przecinka', () => {
    let count = 0;
    for (const task of tasks('ulamki-l10-2')) {
      const match = task.prompt.match(/ ([·:]) (10+)$/), moved = task.steps[0]!.text.match(/przesuwasz o (\d) \S+ w (prawo|lewo)/);
      expect(!!match, task.prompt).toBe(!!moved);
      if (!match || !moved) continue;
      count++;
      expect(Number(moved[1]), task.prompt).toBe(match[2]!.length - 1);
      expect(moved[2], task.prompt).toBe(match[1] === '·' ? 'prawo' : 'lewo');
      expect(task.hint, task.prompt).toContain(`w ${moved[2]}`);
    }
    expect(count).toBeGreaterThan(200);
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
      // Kształt pola nie może zdradzać, czy wynik jest większy od 1.
      if (/najprostszej postaci/.test(task.prompt)) expect(field, task.prompt).toMatchObject({ kind: 'mixed', maybeWhole: true });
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
    for (const type of ['ulamki-l7-1', 'ulamki-l7-2', 'ulamki-l8-2', 'ulamki-l9-2', 'ulamki-l10-1', 'ulamki-l10-2']) expect(seen[type], type).toBe(1000);
    for (const type of ['ulamki-l8-1', 'ulamki-l12-3']) expect(seen[type], type).toBeGreaterThan(300);
    // Poziom 3 lekcji 7–10 to same zadania z treścią (Paweł 2026-12-27: poziomy nie mogą się powtarzać).
    for (const type of ['ulamki-l7-3', 'ulamki-l8-3', 'ulamki-l9-3', 'ulamki-l10-3']) expect(seen[type], type).toBeUndefined();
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
      if (task.prompt.includes('NWW')) continue; // osobny test niżej
      const [source, target] = numbers(task.prompt), field = last(task) as Extract<InputField, { kind: 'frac' }>;
      const [n, d] = parseNumber(source!), [a, b] = field.answer.map(BigInt) as [bigint, bigint];
      same([a, b], [n, d], task.prompt);
      if (type === 'ulamki-l3-1') expect(a).toBe(n * BigInt(target!));
      if (type === 'ulamki-l3-2') expect(String(task.prompt.includes('mianownik') ? b : a)).toBe(target);
      if (type === 'ulamki-l4-1') expect(a * BigInt(target!)).toBe(n);
      if (type === 'ulamki-l4-2') {
        expect(b).toBeLessThan(d);
        expect(task.fields).toHaveLength(2);
        expect(BigInt(task.fields[0]!.answer as number), task.prompt).toBe(gcd(n, d));
      }
      // Podpowiedź pokazuje oba błędy: sam licznik i sam mianownik (uwaga Pawła 2026-12-12).
      if (type.endsWith('-1')) expect(task.hint, task.prompt).toMatch(/sam licznik, wyjdzie .*sam mianownik, /);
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
        expect(task.fields).toHaveLength(1);
        same(fieldValue(task.fields[0]!), [total * part[0], part[1]], task.prompt);
      }
    }
  });

  it('lekcja 4, poziom 2: raz NWD i skracanie, raz NWW i rozszerzanie obu ułamków', () => {
    const withLcm = tasks('ulamki-l4-2').filter((task) => task.prompt.includes('NWW'));
    expect(withLcm.length).toBeGreaterThan(400);
    expect(withLcm.length).toBeLessThan(600);
    for (const task of withLcm) {
      const [x, y] = numbers(task.prompt).map(parseNumber) as [Q, Q], [common, f, g] = task.fields.map(fieldValue) as [Q, Q, Q];
      let expected = 1n; while (expected % x[1] !== 0n || expected % y[1] !== 0n) expected++;
      expect([common[0], f[1], g[1]], task.prompt).toEqual([expected, expected, expected]);
      expect(expected > x[1] && expected > y[1], task.prompt).toBe(true);
      same(f, x, task.prompt); same(g, y, task.prompt);
    }
  });

  it('lekcja 5: poziom 1 to same ułamki właściwe, poziom 2 to liczby większe od 1 w trzech formach', () => {
    const forms: Record<string, number> = {}, signs = new Set<string>();
    for (const task of tasks('ulamki-l5-1')) for (const value of numbers(task.prompt).map(parseNumber)) expect(value[0] < value[1], task.prompt).toBe(true);
    for (const task of tasks('ulamki-l5-2')) {
      const given = numbers(task.prompt);
      expect(given, task.prompt).toHaveLength(2);
      for (const value of given.map(parseNumber)) expect(value[0] > value[1], task.prompt).toBe(true);
      const mixed = given.filter((text) => text.includes(' ')).length;
      forms[mixed] = (forms[mixed] ?? 0) + 1;
      signs.add(String(last(task).answer));
    }
    for (const count of [0, 1, 2]) expect(forms[count], `liczb mieszanych: ${count}`).toBeGreaterThan(150);
    expect(signs.size).toBe(3);
  });

  it('lekcja 4, poziom 3: część całości i liczba mieszana', () => {
    for (const task of tasks('ulamki-l4-3')) {
      const given = numbers(task.prompt), story = !task.prompt.startsWith('Skróć');
      const expected: Q = story ? [BigInt(given[1]!), BigInt(given[0]!)] : parseNumber(given[0]!);
      expect(task.fields).toHaveLength(2);
      if (story) expect(task.fields[0]!.answer, task.prompt).toEqual([Number(given[1]), Number(given[0])]);
      expect(gcd(...fieldValue(task.fields[story ? 1 : 0]!)), task.prompt).toBe(1n);
      for (const field of task.fields) same(fieldValue(field), expected, task.prompt);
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
      const source = task.prompt.split(':\n')[1]!, field = task.fields[0]!;
      same(fieldValue(field), parseNumber(source), task.prompt);
      if (type === 'ulamki-l6-1' && field.kind === 'frac') {
        expect(field.answer[1], task.prompt).toBe(10 ** source.split(',')[1]!.length);
        expect(checkField(field, field.answer.map((value) => String(value * 10))).ok, task.prompt).toBe(field.answer[1] < 1000);
      }
    }
  });

  it('lekcja 7, poziom 3: zadania z treścią, z jednym i z dwoma działaniami', () => {
    const forms: Record<number, number> = {};
    for (const task of tasks('ulamki-l7-3')) {
      const given = numbers(task.prompt).map(parseNumber), [x, y, z] = given as [Q, Q, Q?];
      for (const [, d] of given) expect([2n, 4n, 5n, 8n, 10n], task.prompt).toContain(d);
      forms[given.length] = (forms[given.length] ?? 0) + 1;
      const first = OPS[/to razem/.test(task.prompt) ? '+' : '−']!(x, y);
      same(fieldValue(task.fields[0]!), z ? OPS['−']!(first, z) : first, task.prompt);
    }
    expect(Math.min(forms[2]!, forms[3]!)).toBeGreaterThan(400);
  });

  it('lekcja 8: ułamek z liczby, ile zostało, część z części', () => {
    const seen = { bare: 0, part: 0, rest: 0, ofPart: 0 };
    for (const type of ['ulamki-l8-1', 'ulamki-l8-3']) for (const task of tasks(type)) {
      if (task.prompt.startsWith('Oblicz:')) continue;
      const given = numbers(task.prompt), fractions = given.filter((v) => v.startsWith('{{')).map(parseNumber), total = given.find((v) => !v.startsWith('{{'));
      const answer = fieldValue(task.fields[0]!);
      if (!total) { seen.ofPart++; same(answer, OPS['·']!(fractions[0]!, fractions[1]!), task.prompt); continue; }
      const whole = parseNumber(total), part = OPS['·']!(fractions[0]!, whole), rest = /chłopców|brakuje|zostało/.test(task.prompt);
      seen[type === 'ulamki-l8-1' ? 'bare' : rest ? 'rest' : 'part']++;
      same(answer, rest ? OPS['−']!(whole, part) : part, task.prompt);
    }
    expect(Math.min(...Object.values(seen))).toBeGreaterThan(250);
  });

  it('poziom 2 lekcji 6–9: raz ułamki, raz liczby mieszane, poziom 3 lekcji 6: samo porównywanie', () => {
    for (const type of ['ulamki-l6-2', 'ulamki-l7-2', 'ulamki-l8-2', 'ulamki-l9-2']) {
      const mixed = tasks(type).filter((task) => /\{\{\d+ |[1-9]\d*,\d/.test(task.prompt)).length;
      expect(mixed, type).toBeGreaterThan(280);
      expect(mixed, type).toBeLessThan(600);
    }
    for (const task of tasks('ulamki-l6-3')) expect(task.prompt).toMatch(/^Ustaw|Kto /);
  });

  it('lekcja 9: odwrotność razy liczba daje 1, porcje się zgadzają', () => {
    for (const task of tasks('ulamki-l9-1')) same(OPS['·']!(fieldValue(task.fields[0]!), parseNumber(numbers(task.prompt)[0]!)), [1n, 1n], task.prompt);
    let sharing = 0;
    for (const task of tasks('ulamki-l9-3')) {
      if (task.prompt.includes('równ')) sharing++;
      const [x, y] = numbers(task.prompt).map(parseNumber) as [Q, Q];
      same(fieldValue(task.fields[0]!), OPS[':']!(x, y), task.prompt);
    }
    expect(sharing).toBeGreaterThan(400);
    expect(sharing).toBeLessThan(600);
  });

  it('lekcja 10, poziom 3: zakupy, cena za kilogram, porcje', () => {
    const seen = { shopping: 0, weight: 0, portions: 0 };
    for (const task of tasks('ulamki-l10-3')) {
      const v = numbers(task.prompt).filter((text) => text !== '').map(parseNumber);
      if (task.prompt.includes('banknotem')) {
        seen.shopping++;
        const total = OPS['·']!(v[0]!, v[1]!);
        expect(task.fields).toHaveLength(1);
        same(fieldValue(task.fields[0]!), OPS['−']!(v[2]!, total), task.prompt);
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
      expect(task.fields).toHaveLength(1);
      same(fieldValue(task.fields[0]!), OPS['−']!(left, OPS['·']!(left, second)), task.prompt);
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
    for (const good of ['0,5', '0.5', '0,50', ' 0,500 ', '0. 5', '0 , 5']) expect(checkField(field, [good]).ok, good).toBe(true);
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
  it('puste okienko całości znaczy 0', () => {
    const below = { kind: 'mixed' as const, label: 'x', answer: [0, 3, 4] as [number, number, number], step: 0, maybeWhole: true as const };
    for (const good of [['', '3', '4'], ['0', '3', '4']]) expect(checkField(below, good).ok).toBe(true);
    expect(checkField(below, ['', '6', '8'])).toMatchObject({ ok: false, sameValue: true });
    expect(checkField(below, ['1', '3', '4'])).toMatchObject({ ok: false, parts: [false, true, true] });
    const above = { ...below, answer: [1, 3, 4] as [number, number, number] };
    expect(checkField(above, ['', '7', '4'])).toMatchObject({ ok: false, sameValue: true });
    expect(checkField(above, ['', '3', '4']).sameValue).toBeUndefined();
    expect(checkField(above, ['', '', '']).ok).toBe(false);
  });
  it('mianownik 10, 100 albo 1000: uznany każdy przy dobrej wartości', () => {
    const field = { kind: 'frac' as const, label: 'x', answer: [9, 10] as [number, number], step: 0, denominators: [10, 100, 1000] };
    for (const good of [['9', '10'], ['90', '100'], ['900', '1000']]) expect(checkField(field, good)).toMatchObject({ ok: true, parts: [true, true] });
    expect(checkField(field, ['18', '20'])).toMatchObject({ ok: false, sameValue: true });
    expect(checkField(field, ['9', '100']).ok).toBe(false);
  });
  it('spacja oddzielająca tysiące jest uznana, spacja w środku liczby nie', () => {
    const dec = { kind: 'dec' as const, label: 'x', answer: '19500', step: 0 }, num = { kind: 'num' as const, label: 'x', answer: 1200, step: 0 };
    for (const good of ['19500', '19 500', '19\u00a0500', '19 500,0']) expect(checkField(dec, [good]).ok, good).toBe(true);
    for (const bad of ['1 9500', '195 00', '19 5000']) expect(checkField(dec, [bad]).ok, bad).toBe(false);
    expect(checkField(num, ['1 200']).ok).toBe(true);
    expect(checkField({ ...num, answer: 12 }, ['1 2']).ok).toBe(false);
  });
  it('komunikat: dobra wartość w złym zapisie to nie „Wszystko źle”, a zła wartość tak', () => {
    const three = { kind: 'frac' as const, label: 'x', answer: [3, 4] as [number, number], step: 0 };
    const message = (...answers: string[][]) => renderToStaticMarkup(createElement(VerdictView, { verdict: verdictForFields(answers.map((values) => checkField(three, values))) }));
    expect(message(['3', '4'])).toContain('Dobrze!');
    expect(message(['6', '8'])).toContain('Wartość jest dobra');
    expect(message(['6', '8'], ['3', '4'])).toContain('Wartość jest dobra');
    expect(message(['2', '5'])).toContain('Wszystko źle');
    expect(message(['2', '5'], ['1', '7'])).toContain('Wszystko źle');
    for (const half of [['3', '5'], ['2', '4']]) expect(message(half)).toContain('część jest dobra');
    expect(message(['2', '5'], ['1', '4'])).toContain('część jest dobra');
    expect(message(['6', '8'], ['1', '4'])).toContain('Część odpowiedzi ma dobrą wartość');
    expect(message(['3', '4'], ['1', '4'])).toContain('1 z 2 dobrze');
  });
  it('osobno licznik, mianownik i całości', () => {
    const three = { kind: 'frac' as const, label: 'x', answer: [3, 4] as [number, number], step: 0 };
    const mixed = { kind: 'mixed' as const, label: 'x', answer: [2, 3, 4] as [number, number, number], step: 0 };
    expect(partsNote(checkField(three, ['3', '5']), three)).toBe('Licznik dobrze, mianownik źle.');
    expect(partsNote(checkField(three, ['2', '4']), three)).toBe('Licznik źle, mianownik dobrze.');
    expect(partsNote(checkField(mixed, ['2', '1', '4']), mixed)).toBe('Całości dobrze, licznik źle, mianownik dobrze.');
    for (const values of [['3', '4'], ['2', '5'], ['6', '8']]) expect(partsNote(checkField(three, values), three)).toBeNull();
  });
  it('„Sprawdź się” każdej lekcji: równości prawdziwe, odpowiedzi uznane, pola się rysują', () => {
    for (const task of CHECKS) {
      for (const step of task.steps) { checkRelations(step.text, task.type); checkSentences(step.text, task.type); expect(step.line, step.label).toBeTruthy(); checkRelations(plainMath(step.line!), task.type); }
      checkRelations(task.hint, task.type);
      for (const field of task.fields) if (field.kind !== 'choice') expect(task.steps[field.step]!.text, field.label).toContain(answerText(field));
      for (const field of task.fields) expect(checkField(field, typed(field)).ok).toBe(true);
      const html = renderToStaticMarkup(createElement(CheckTask, { task }));
      expect(html).toContain('Sprawdź rozwiązanie');
      expect(html).not.toContain('{{');
    }
  });
});

const SOURCES = import.meta.glob<string>('../../src/components/lessons/*.astro', { query: '?raw', import: 'default', eager: true });

describe('treść lekcji', () => {
  it.each(['CzymJestUlamek', 'WlasciweNiewlasciweMieszane', 'Rozszerzanie', 'Skracanie', 'Porownywanie', 'UlamkiDziesietne', 'DodawanieOdejmowanie', 'Mnozenie', 'Dzielenie', 'DzialaniaDziesietne', 'WszystkoNaraz'])('%s: wszystkie rachunki w objaśnieniach są prawdziwe', (name) => {
    const source = SOURCES[`../../src/components/lessons/${name}.astro`]!;
    const text = plainMath(source);
    expect(checkRelations(text, name)).toBeGreaterThan(name === 'CzymJestUlamek' ? 2 : 5);
    checkSentences(text, name);
  });

  it('rachunek w słupku: liczby, wynik i zielone zera', () => {
    const plain = (html: string) => html.replace(/<[^>]+>/g, '');
    expect(plain(columnPicture({ units: 6, places: 0 }, '−', { units: 235, places: 2 }))).toBe('  6,00\n− 2,35\n──────\n  3,65');
    expect(columnPicture({ units: 35, places: 1 }, '+', { units: 127, places: 2 })).toContain('3,5<b>0</b>');
    let count = 0;
    for (const type of ['ulamki-l10-1', 'ulamki-l10-3', 'ulamki-l12-3']) for (const task of tasks(type)) for (const { picture } of task.steps) {
      if (!picture?.includes('─')) continue;
      count++;
      const [, a, op, b, result] = plain(picture).replace(/\n/g, ' ').match(/^\s*([\d,]+)\s+([+−])\s+([\d,]+)\s+─+\s+([\d,]+)$/)!;
      same(OPS[op!]!(parseNumber(a!), parseNumber(b!)), parseNumber(result!), task.prompt);
    }
    expect(count).toBeGreaterThan(1000);
  });
});
