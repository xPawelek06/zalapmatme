// Losowanie planu dnia do zabawy „Ułóż plan dnia” (lekcja Pory dnia): od 5 do 8 zajęć o różnych godzinach.
import { at } from './clock';
import type { RandomSource } from './random';

/** Nazwa, najwcześniejsza i najpóźniejsza godzina (w minutach od północy). */
export const ACTIVITIES: [string, number, number][] = [
  ['śniadanie', at(6, 30), at(8)], ['wyjście do szkoły', at(7, 15), at(8)], ['lekcja WF', at(8), at(12, 30)], ['drugie śniadanie', at(10), at(11, 30)],
  ['obiad', at(13), at(15, 30)], ['podwieczorek', at(15), at(16, 30)], ['trening piłki', at(15), at(18)], ['angielski', at(14), at(18)],
  ['odrabianie lekcji', at(15), at(18, 30)], ['zajęcia plastyczne', at(14), at(17)], ['zabawa na podwórku', at(15), at(18)], ['jazda na rowerze', at(15), at(19)],
  ['basen', at(16), at(19)], ['spacer z psem', at(16), at(20)], ['kolacja', at(18), at(19, 30)], ['kąpiel', at(19), at(20, 30)],
  ['czytanie przed snem', at(20), at(21, 30)], ['wizyta u babci', at(10), at(18)], ['zakupy z mamą', at(10), at(19)],
];
/** Pary „najpierw to, potem tamto”: plan ma być sensowny, więc pierwsze zawsze wcześniej. */
export const ORDER: [string, string][] = [['śniadanie', 'wyjście do szkoły'], ['wyjście do szkoły', 'lekcja WF'], ['obiad', 'podwieczorek'], ['kolacja', 'kąpiel'], ['kąpiel', 'czytanie przed snem']];
/** Zajęcia, które nie mieszczą się w jednym dniu: w dzień szkolny nie ma wizyty u babci o 10:00. */
const SCHOOL = ['wyjście do szkoły', 'lekcja WF'], FREE_TIME = ['wizyta u babci', 'zakupy z mamą'];
export const MIN_ITEMS = 5, MAX_ITEMS = 8;

export interface PlanItem { name: string; time: number }

const shuffled = <T,>(random: RandomSource, list: T[]): T[] => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) { const j = random.int(0, i); [copy[i], copy[j]] = [copy[j]!, copy[i]!]; }
  return copy;
};

/** Czy godziny są różne i każda para z ORDER (gdy obie rzeczy są w planie) ma właściwą kolejność. */
export function planIsSensible(items: PlanItem[], order: [string, string][] = ORDER): boolean {
  if (new Set(items.map(({ time }) => time)).size !== items.length) return false;
  const names = items.map((item) => item.name);
  if (names.some((name) => SCHOOL.includes(name)) && names.some((name) => FREE_TIME.includes(name))) return false;
  const time = (name: string) => items.find((item) => item.name === name)?.time;
  return order.every(([first, second]) => time(first) === undefined || time(second) === undefined || time(first)! < time(second)!);
}

export function drawPlan(random: RandomSource): PlanItem[] {
  const count = random.int(MIN_ITEMS, MAX_ITEMS);
  for (;;) {
    const items = shuffled(random, ACTIVITIES).slice(0, count).map(([name, from, to]) => ({ name, time: from + random.int(0, (to - from) / 5) * 5 }));
    if (planIsSensible(items)) return items;
  }
}
