// Zabawa „Która godzina będzie?” (lekcja Upływ czasu): zegar stoi na godzinie startowej, uczeń ustawia godzinę za jakiś czas.
// Czysta logika, bez Reacta, żeby dało się ją przetestować na wielu ziarnach.
import { at, digital, minuteOf, wrapDay } from './clock';
import { plural } from './fraction-words';
import type { RandomSource } from './random';

export type Kind = 'quarter' | 'half' | 'threeQuarters' | 'hour' | 'twoHours' | 'minutes' | 'hourAndMinutes';
/** start: minuty od północy, add: ile minut później. */
export interface Question { kind: Kind; start: number; add: number }

const minutes = (n: number) => `${n} ${plural(n, 'minuta', 'minuty', 'minut')}`;
const minutesAcc = (n: number) => `${n} ${plural(n, 'minutę', 'minuty', 'minut')}`;

/** „za kwadrans”, „za 7 minut”, „za godzinę i 25 minut”. */
export function phraseOf({ kind, add }: Question): string {
  switch (kind) {
    case 'quarter': return 'za kwadrans';
    case 'half': return 'za pół godziny';
    case 'threeQuarters': return 'za trzy kwadranse';
    case 'hour': return 'za godzinę';
    case 'twoHours': return 'za 2 godziny';
    case 'minutes': return add === 1 ? 'za minutę' : `za ${minutesAcc(add)}`;
    case 'hourAndMinutes': return `za godzinę i ${minutesAcc(add - 60)}`;
  }
}

export const promptOf = (question: Question): string => `Jest ${digital(question.start)}. Ustaw na zegarze godzinę, która będzie ${phraseOf(question)}.`;
export const answerOf = ({ start, add }: Question): number => wrapDay(start + add);

const ADD: Record<Exclude<Kind, 'minutes' | 'hourAndMinutes'>, number> = { quarter: 15, half: 30, threeQuarters: 45, hour: 60, twoHours: 120 };

/** Ile minut zostaje po pełnych godzinach: tyle minut dodaje się do minut na tarczy. */
const restOf = (add: number) => add % 60;

export function drawQuestion(random: RandomSource): Question {
  const roll = random.int(0, 9);
  const kind: Kind = roll === 0 ? 'quarter' : roll === 1 ? 'half' : roll === 2 ? 'threeQuarters' : roll === 3 ? 'hour' : roll === 4 ? 'twoHours' : roll <= 7 ? 'minutes' : 'hourAndMinutes';
  const add = kind === 'minutes' ? random.int(1, 59) : kind === 'hourAndMinutes' ? 60 + random.int(1, 11) * 5 : ADD[kind];
  // Przejście przez pełną godzinę ma wypadać często (w ok. 60% zadań, gdy da się je wywołać).
  const rest = restOf(add), wantCross = random.int(0, 9) < 6;
  const starts = Array.from({ length: 12 }, (_, i) => i * 5);
  const fitting = rest === 0 ? starts : starts.filter((minute) => (minute + rest > 60) === wantCross);
  const pool = fitting.length > 0 ? fitting : starts;
  return { kind, start: random.int(7, 20) * 60 + pool[random.int(0, pool.length - 1)]!, add };
}

/** Co mija: „kwadrans, czyli 15 minut”, „7 minut”, razem z czasownikiem. */
function passes(add: number): string {
  if (add === 15) return 'mija kwadrans, czyli 15 minut';
  if (add === 30) return 'mija pół godziny, czyli 30 minut';
  if (add === 45) return 'mijają trzy kwadranse, czyli 45 minut';
  return `${plural(add, 'mija', 'mijają', 'mija')} ${minutes(add)}`;
}

/** Dodawanie samych minut (mniej niż godzina) skokami po osi czasu. */
function explainMinutes(from: number, add: number): string {
  const startMinute = minuteOf(from), end = from + add, endMinute = minuteOf(end), here = digital(from);
  if (startMinute + add < 60) {
    const head = `Od ${here} do ${digital(end)} ${passes(add)}.`;
    return startMinute === 0 ? `${head} Będzie ${digital(end)}.` : `${head} ${startMinute} + ${add} = ${endMinute}, więc będzie ${digital(end)}.`;
  }
  if (startMinute + add === 60) return `Od ${here} do ${digital(end)} ${passes(add)}. ${startMinute} + ${add} = 60, a 60 minut to pełna godzina, więc będzie ${digital(end)}.`;
  const toFull = 60 - startMinute, rest = add - toFull;
  return `Od ${here} do ${digital(from + toFull)} ${passes(toFull)}. Z ${add} minut zostaje ${rest}, bo ${add} − ${toFull} = ${rest}. Będzie ${digital(end)}.`;
}

/** Wytłumaczenie pod zegarem po dwóch błędach. */
export function explainOf(question: Question): string {
  const { kind, start, add } = question, end = digital(start + add);
  if (kind === 'hour') return `Za godzinę długa wskazówka wraca na to samo miejsce, a krótka przechodzi do następnej liczby. Będzie ${end}.`;
  if (kind === 'twoHours') return `Za 2 godziny długa wskazówka wraca na to samo miejsce, a krótka przechodzi o 2 liczby dalej. Będzie ${end}.`;
  if (kind === 'hourAndMinutes') return `Najpierw dodaj godzinę: z ${digital(start)} robi się ${digital(start + 60)}. ${explainMinutes(start + 60, add - 60)}`;
  return explainMinutes(start, add);
}

export const praiseOf = (question: Question): string => `Dobrze! Będzie ${digital(answerOf(question))}.`;

// ---- „Ustaw zegar” w lekcjach 8 i 9 oraz w powtórzeniu: losowanie godziny do ustawienia ----
/** Lekcja „Zegar wskazówkowy”: pełne godziny, wpół do i kwadranse (po i za), podawane słowami. Wynik: minuty od północy (godzina 0–11). */
export function drawWords(random: RandomSource): number {
  return at(random.int(0, 11), [0, 15, 30, 45][random.int(0, 3)]!);
}

/**
 * Lekcja „Godziny i minuty”: godzina cyframi, co do minuty. Mniej więcej połowa po 12:59 (13:00–21:59),
 * reszta 1:00–12:59. Większość minut spoza wielokrotności 5 (około 70%).
 */
export function drawDigits(random: RandomSource): number {
  const hour = random.int(0, 1) === 0 ? random.int(13, 21) : random.int(1, 12);
  // k = 0…47 daje minuty 1…59 bez wielokrotności 5 (1, 2, 3, 4, 6, 7…).
  const k = random.int(0, 47), minute = random.int(0, 9) < 7 ? k + 1 + Math.floor(k / 4) : random.int(0, 11) * 5;
  return at(hour, minute);
}
