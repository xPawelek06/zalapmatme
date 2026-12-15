// Działy klas 1–3 (src/data/k13). Test liczy sam: działania z polecenia i okienka sprawdza własnym kalkulatorem.
import { describe, expect, it } from 'vitest';
import { generateInputTask } from '../../src/generators';
import { checkField, type InputField } from '../../src/generators/input-task';
import { generatePictureTask } from '../../src/generators/zerowka';
import { k13Topics } from '../../src/data/k13';

const SEEDS = Array.from({ length: 400 }, (_, i) => i + 1);
const typed = (field: InputField): string[] => field.kind === 'frac' || field.kind === 'mixed' ? field.answer.map(String) : [String(field.answer)];

/** + − · : i nawiasy, liczby z odstępami tysięcy. */
export function calculate(source: string): number {
  const text = source.replace(/[\s ]/g, ''); let at = 0;
  const sum = (): number => { let v = term(); for (;;) { if (text[at] === '+') { at++; v += term(); } else if (text[at] === '−' || text[at] === '-') { at++; v -= term(); } else return v; } };
  const term = (): number => { let v = atom(); for (;;) { if (text[at] === '·') { at++; v *= atom(); } else if (text[at] === ':') { at++; v /= atom(); } else return v; } };
  const atom = (): number => { if (text[at] === '(') { at++; const v = sum(); at++; return v; } const m = text.slice(at).match(/^\d+/); if (!m) throw new Error(`Nie rozumiem: ${source}`); at += m[0].length; return Number(m[0]); };
  const v = sum(); if (at !== text.length) throw new Error(`Zostało: ${text.slice(at)} w ${source}`); return v;
}

describe('klasy 1–3: działy z src/data/k13', () => {
  for (const topic of k13Topics) for (const lesson of topic.lessons!) {
    const types = lesson.inputLevels ?? lesson.pictureLevels!;
    it(`${topic.slug}/${lesson.slug}`, () => {
      for (const type of types) for (const seed of SEEDS) {
        if (lesson.inputLevels) {
          const task = generateInputTask(type, seed), at = `${type} ${seed}: ${task.prompt}`;
          expect([task.prompt, task.hint, ...task.steps.map((s) => s.text)].join(' '), at).not.toMatch(/undefined|NaN|\[object/);
          for (const field of task.fields) expect(checkField(field, typed(field)).ok, at).toBe(true);
          const only = task.fields.length === 1 && task.fields[0]!.kind === 'num' ? task.fields[0]!.answer as number : null;
          const exprs = [...task.prompt.matchAll(/(?:Oblicz(?: w pamięci)?: |= \?$)/g)];
          const oblicz = task.prompt.match(/^Oblicz(?: w pamięci)?: ([\d\s +−·:()]+)\.$/) ?? task.prompt.match(/([\d\s +−·:()]+) = \?$/);
          if (only !== null && oblicz) expect(calculate(oblicz[1]!), at).toBe(only);
          const box = task.prompt.match(/: ([\d\s +−·:()☐]+ = [\d\s +−·:()☐]+)\.$/);
          if (only !== null && box && box[1]!.includes('☐')) { const [l, r] = box[1]!.replace('☐', String(only)).split('='); expect(calculate(l!), at).toBe(calculate(r!)); }
          void exprs;
        } else {
          const task = generatePictureTask(type, seed), ids = task.options.map((o) => o.id), at = `${type} ${seed}: ${task.prompt}`;
          expect(new Set(ids).size, at).toBe(ids.length);
          for (const answer of task.answers) expect(ids, at).toContain(answer);
          expect(ids.length, at).toBeGreaterThan(task.answers.length);
        }
      }
    });
  }
});
