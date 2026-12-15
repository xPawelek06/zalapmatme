// Wspólne narzędzia działów klas 1–3 (poza „Kalendarzem i czasem”). Zasady: docs/content.md, „Blok: Klasy 1–3”.
// Teksty dla ucznia, który uczy się sam: wyjaśnienia i ramki „Na co uważać” pisane do niego (Paweł 2026-12-15).
import { plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputField, InputGenerator, InputTask } from '../../generators/input-task';
import { pick, shuffle, textOptions, type PictureDraft, type PictureLevel } from '../../generators/zerowka/picture-task';
import type { KidBlock, KidContent } from '../zerowka-tresc';

export type Draft = Omit<InputTask, 'type' | 'seed'>;
export type InputLevel = (random: RandomSource) => Draft;
export type Levels = { input: [InputLevel, InputLevel, InputLevel] } | { picture: [PictureLevel, PictureLevel, PictureLevel] };
export interface Lesson13 { slug: string; title: string; description: string; content: KidContent; levels: Levels }
export interface Unit13 { slug: string; title: string; section: string; order: number; description: string; lessons: Lesson13[] }

type Figure = KidBlock['pics'][number];
export const fig = (svg: string, caption?: string): Figure => ({ svg, caption });
export const block = (title: string, text: string, ...pics: Figure[]): KidBlock => ({ title, text, pics });
export const lesson = (slug: string, title: string, description: string, content: KidContent, levels: Levels): Lesson13 => ({ slug, title, description, content, levels });

export const num = (answer: number, step = 1, label = 'Wynik'): InputField => ({ kind: 'num', label, answer, step });
/** Zadanie z polami: steps jako pary [nagłówek, tekst]. */
export function calc(prompt: string, fields: InputField[] | number, steps: [string, string][], hint: string, picture?: string): Draft {
  return { prompt, fields: typeof fields === 'number' ? [num(fields)] : fields, steps: steps.map(([label, text]) => ({ label, text })), hint, ...(picture ? { picture } : {}) };
}
/** Wybór jednej odpowiedzi tekstem. */
export function choose(random: RandomSource, prompt: string, answer: string, wrong: string[], explain: string, extra: Partial<PictureDraft> = {}): PictureDraft {
  const options = shuffle(random, textOptions([answer, ...[...new Set(wrong)].filter((w) => w !== answer).slice(0, 3)]));
  return { prompt, options, answers: [answer], explain, ...extra };
}
export const inputGenerator = (type: string, level: InputLevel): InputGenerator => (seed) => ({ type, seed, ...level(createRandom(seed)) });
export const oneOf = <T>(...levels: ((random: RandomSource) => T)[]) => (random: RandomSource): T => pick(random, levels)(random);

export const PEOPLE: [string, boolean][] = [['Ola', true], ['Tomek', false], ['Zosia', true], ['Janek', false], ['Hania', true], ['Antek', false], ['Kasia', true], ['Staś', false]];
/** Imię i końcówka czasownika w przeszłym: „Ola miała”, „Tomek miał”. */
export const person = (random: RandomSource) => { const [name, she] = pick(random, PEOPLE); return { name, a: she ? 'a' : '', she }; };
export const count = (n: number, one: string, few: string, many: string) => `${n} ${plural(n, one, few, many)}`;

// ---- liczby słowami (do 9999) ----
const ONES = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć'];
const TEENS = ['dziesięć', 'jedenaście', 'dwanaście', 'trzynaście', 'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście', 'dziewiętnaście'];
const TENS = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt', 'sześćdziesiąt', 'siedemdziesiąt', 'osiemdziesiąt', 'dziewięćdziesiąt'];
const HUNDREDS = ['', 'sto', 'dwieście', 'trzysta', 'czterysta', 'pięćset', 'sześćset', 'siedemset', 'osiemset', 'dziewięćset'];
export function words(n: number): string {
  if (n === 0) return 'zero';
  const parts: string[] = [], th = Math.floor(n / 1000), h = Math.floor((n % 1000) / 100), rest = n % 100;
  if (th) parts.push(th === 1 ? 'tysiąc' : `${ONES[th]} ${plural(th, 'tysiąc', 'tysiące', 'tysięcy')}`);
  if (h) parts.push(HUNDREDS[h]!);
  if (rest >= 20) parts.push(TENS[Math.floor(rest / 10)]!, ...(rest % 10 ? [ONES[rest % 10]!] : []));
  else if (rest >= 10) parts.push(TEENS[rest - 10]!);
  else if (rest) parts.push(ONES[rest]!);
  return parts.join(' ');
}

/** Liczba z odstępem tysięcy od 10 000, jak w podręcznikach. */
export const big = (n: number) => (n < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+$)/g, ' '));

/** Lekcja „Powtórzenie”: na każdym poziomie losuje lekcję działu i bierze jej zadanie z tego poziomu. */
export function reviewLevels(lessons: Lesson13[]): Levels {
  const inputs = lessons.filter((l) => 'input' in l.levels).map((l) => (l.levels as { input: InputLevel[] }).input);
  const level = (i: number): InputLevel => (random) => pick(random, inputs)[i]!(random);
  return { input: [level(0), level(1), level(2)] };
}
