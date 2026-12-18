// Zabawa „Jaki to będzie dzień?” (lekcja Dni tygodnia): losowanie pytań, sprawdzanie i proste wytłumaczenie błędu.
// Czysta logika, bez Reacta, żeby dało się ją przetestować na wielu ziarnach.
import { plural } from './fraction-words';
import type { RandomSource } from './random';

export const DAY_NAMES = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela'];
const GENITIVE = ['poniedziałku', 'wtorku', 'środy', 'czwartku', 'piątku', 'soboty', 'niedzieli'];
/** „najbliższy poniedziałek”, „najbliższa środa”: rodzaj zależy od dnia. */
const NEAREST = ['najbliższy', 'najbliższy', 'najbliższa', 'najbliższy', 'najbliższy', 'najbliższa', 'najbliższa'];

export type Question =
  /** Jaki dzień będzie za `days` dni? Odpowiedź to numer dnia (0 = poniedziałek). */
  | { kind: 'which'; today: number; days: number }
  /** Za ile dni będzie najbliższy `target`? Odpowiedź to liczba 1–6. */
  | { kind: 'until'; today: number; target: number };

export type Verdict = { result: 'right' | 'wrong' | 'empty'; text: string };

const days = (n: number) => `${n} ${plural(n, 'dzień', 'dni', 'dni')}`;
const mod7 = (n: number) => ((n % 7) + 7) % 7;
/** Przedziały liczby dni, po równo: 1–6, 7–13, 14–20. */
const BANDS: [number, number][] = [[1, 6], [7, 13], [14, 20]];

export function drawQuestion(random: RandomSource): Question {
  const today = random.int(0, 6);
  if (random.int(0, 1) === 0) {
    const [from, to] = BANDS[random.int(0, 2)]!;
    return { kind: 'which', today, days: random.int(from, to) };
  }
  return { kind: 'until', today, target: mod7(today + random.int(1, 6)) };
}

/** Dobra odpowiedź: numer dnia dla „which”, liczba dni dla „until”. */
export function answerOf(question: Question): number {
  return question.kind === 'which' ? mod7(question.today + question.days) : mod7(question.target - question.today);
}

export function promptOf(question: Question): string {
  const today = `Dzisiaj jest ${DAY_NAMES[question.today]}.`;
  return question.kind === 'which'
    ? `${today} Jaki dzień będzie za ${days(question.days)}?`
    : `${today} Za ile dni będzie ${NEAREST[question.target]} ${DAY_NAMES[question.target]}?`;
}

/** Dni po kolei od jutra: „czwartek, piątek, sobota”. */
const listDays = (today: number, count: number) => Array.from({ length: count }, (_, i) => DAY_NAMES[mod7(today + i + 1)]).join(', ');

function explainWhich(today: number, count: number): string {
  const answer = DAY_NAMES[mod7(today + count)]!, now = DAY_NAMES[today]!, rest = count % 7, weeks = Math.floor(count / 7);
  if (weeks === 0) return `Dzisiaj nie liczysz, pierwszy dzień to jutro. Licz ${days(rest)}: ${listDays(today, rest)}. Za ${days(count)} będzie ${answer}.`;
  const sevens = Array.from({ length: weeks }, () => 7).join(' + ');
  if (rest === 0) return `Co 7 dni wypada ten sam dzień. ${weeks === 1 ? `${count} dni to cały tydzień` : `${count} to ${sevens}, czyli ${weeks} całe tygodnie`}. Za ${days(count)} znowu będzie ${now}.`;
  return `Co 7 dni wypada ten sam dzień. ${count} to ${sevens} + ${rest}. Po ${weeks * 7} dniach znowu jest ${now}. Licz jeszcze ${days(rest)}: ${listDays(today, rest)}. Za ${days(count)} będzie ${answer}.`;
}

function explainUntil(today: number, target: number): string {
  const count = mod7(target - today), steps = Array.from({ length: count }, (_, i) => `${DAY_NAMES[mod7(today + i + 1)]} ${i + 1}`).join(', ');
  return `Licz od jutra do ${GENITIVE[target]}: ${steps}. ${capital(NEAREST[target]!)} ${DAY_NAMES[target]} będzie za ${days(count)}.`;
}
const capital = (word: string) => `${word[0]!.toUpperCase()}${word.slice(1)}`;

/** Dla „which”: given to numer klikniętego dnia. Dla „until”: given to to, co uczeń wpisał (tekst). */
export function judge(question: Question, given: number | string): Verdict {
  const answer = answerOf(question);
  if (question.kind === 'which') {
    const right = given === answer;
    return { result: right ? 'right' : 'wrong', text: right ? `Dobrze! Za ${days(question.days)} będzie ${DAY_NAMES[answer]}.` : `Jeszcze nie. ${explainWhich(question.today, question.days)}` };
  }
  const typed = String(given).trim();
  if (!/^\d+$/.test(typed)) return { result: 'empty', text: 'Wpisz liczbę dni.' };
  const value = Number(typed);
  if (value === answer) return { result: 'right', text: `Dobrze! ${capital(NEAREST[question.target]!)} ${DAY_NAMES[question.target]} będzie za ${days(answer)}.` };
  const same = value === answer + 7 || value === answer + 14 ? `Za ${days(value)} też będzie ${DAY_NAMES[question.target]}, ale ${NEAREST[question.target]} jest wcześniej. ` : '';
  return { result: 'wrong', text: `Jeszcze nie. ${same}${explainUntil(question.today, question.target)}` };
}
