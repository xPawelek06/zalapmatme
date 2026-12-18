// Zadanie dla zerówki: polecenie czyta dorosły, dziecko klika obrazek albo liczbę. Bez wpisywania.
import { createRandom, type RandomSource } from '../../lib/random';
import { single, THINGS, type Item } from '../../lib/kid-pictures';
import { plural } from '../../lib/fraction-words';

export interface PictureOption {
  id: string;
  /** napis na przycisku; gdy jest obrazek, nazwa dla czytnika ekranu */
  label: string;
  svg?: string;
  /** podpis pod obrazkiem, gdy sam obrazek może być niejasny */
  caption?: true;
}

export interface PictureDraft {
  prompt: string;
  picture?: string;
  options: PictureOption[];
  /** id dobrych odpowiedzi; więcej niż jedna tylko przy many */
  answers: string[];
  /** „Wskaż wszystkie…”: zaznaczanie i przycisk „Sprawdź” */
  many?: true;
  /** odpowiedzi jedna pod drugą, np. ołówki zaczynające się w tym samym miejscu */
  stacked?: true;
  /** ciaśniejszy układ odpowiedzi (do 8 w jednym ekranie telefonu), pola dotyku dalej min. 44 px */
  compact?: true;
  explain: string;
  explainPicture?: string;
}
export interface PictureTask extends PictureDraft { type: string; seed: number }
export type PictureLevel = (random: RandomSource) => PictureDraft;
export type PictureLevels = [PictureLevel, PictureLevel, PictureLevel];

export function makePictureTask(type: string, level: PictureLevel, seed: number): PictureTask {
  return { type, seed, ...level(createRandom(seed)) };
}

export type Result = 'right' | 'wrong' | 'missing' | 'extra';
/** many: „missing”, gdy zaznaczone są dobre, ale nie wszystkie. */
export function checkChoice(task: PictureDraft, chosen: string[]): Result {
  const extra = chosen.some((id) => !task.answers.includes(id)), missing = task.answers.some((id) => !chosen.includes(id));
  if (!extra && !missing) return 'right';
  if (!task.many) return 'wrong';
  return extra ? 'extra' : 'missing';
}

// ---- losowanie ----
export const pick = <T>(random: RandomSource, list: readonly T[]): T => list[random.int(0, list.length - 1)]!;
export function shuffle<T>(random: RandomSource, list: readonly T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) { const j = random.int(0, i); [copy[i], copy[j]] = [copy[j]!, copy[i]!]; }
  return copy;
}
export const sample = <T>(random: RandomSource, list: readonly T[], count: number): T[] => shuffle(random, list).slice(0, count);
export const range = (from: number, to: number): number[] => Array.from({ length: to - from + 1 }, (_, i) => from + i);
export const jitter = (random: RandomSource, count: number): number[] => Array.from({ length: count * 2 }, () => Math.round(random.next() * 100) / 100);

// ---- odpowiedzi ----
/** Liczby blisko dobrej, ułożone rosnąco, żeby miejsce nie podpowiadało wyniku. */
export function numberOptions(random: RandomSource, answer: number, min: number, max: number, count = 4): PictureOption[] {
  const near = range(Math.max(min, answer - 3), Math.min(max, answer + 3)).filter((n) => n !== answer);
  return [answer, ...sample(random, near, count - 1)].sort((a, b) => a - b).map((n) => ({ id: String(n), label: String(n) }));
}
export const textOptions = (labels: string[]): PictureOption[] => labels.map((label) => ({ id: label, label }));
export const itemOptions = (items: Item[]): PictureOption[] => items.map(({ id, one }) => ({ id, label: one, svg: single(id) }));

// ---- słowa ----
export const countWord = (n: number, { one, few, many }: { one: string; few: string; many: string }) => `${n} ${plural(n, one, few, many)}`;
export const are = (n: number) => plural(n, 'jest', 'są', 'jest');
export const countTo = (n: number, from = 1) => range(from, n).join(', ');
export const repeat = (id: string, count: number) => Array.from({ length: count }, () => id);
export const thing = (random: RandomSource) => pick(random, THINGS);
/** Dzieci z zadań: imię i końcówka czasownika. */
export const CHILDREN = [{ name: 'Ola', girl: true }, { name: 'Zosia', girl: true }, { name: 'Hania', girl: true }, { name: 'Janek', girl: false }, { name: 'Antek', girl: false }, { name: 'Staś', girl: false }];
