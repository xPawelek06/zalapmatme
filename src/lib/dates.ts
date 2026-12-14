// Nazwy dni i miesięcy, długości miesięcy, daty i znaki rzymskie (dział „Kalendarz i czas”, klasy 1–3).
import { INK, svg, text } from './kid-pictures';
import { MONTHS } from '../generators/zerowka/kalendarz';

export const MONTHS_GEN = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
/** Zwykły rok. W przestępnym luty ma 29 dni. */
export const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const isLeap = (year: number): boolean => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
export const daysIn = (month: number, year: number): number => month === 1 && isLeap(year) ? 29 : MONTH_DAYS[month]!;

export interface CalendarDate { day: number; month: number; year: number }
export const inWords = ({ day, month, year }: CalendarDate): string => `${day} ${MONTHS_GEN[month]} ${year}`;
/** 5.05.2026 */
export const inDigits = ({ day, month, year }: CalendarDate): string => `${day}.${String(month + 1).padStart(2, '0')}.${year}`;
/** 5 V 2026 */
export const inRoman = ({ day, month, year }: CalendarDate): string => `${day} ${roman(month + 1)} ${year}`;

export function addDays(date: CalendarDate, count: number): CalendarDate {
  let { day, month, year } = date;
  day += count;
  while (day > daysIn(month, year)) { day -= daysIn(month, year); if (++month === 12) { month = 0; year++; } }
  while (day < 1) { if (--month < 0) { month = 11; year--; } day += daysIn(month, year); }
  return { day, month, year };
}

export function roman(n: number): string {
  let rest = n, result = '';
  for (const [value, sign] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']] as const) while (rest >= value) { result += sign; rest -= value; }
  return result;
}

/** Kostki dłoni: wysoka kostka to miesiąc z 31 dniami, dołek to 30 dni (luty 28 albo 29). */
export function knuckles(options: { mark?: number } = {}): string {
  const hand = (months: number[], y: number) => months.map((month, i) => {
    const high = MONTH_DAYS[month] === 31, x = 4 + i * 48, top = y + (high ? 0 : 26), marked = options.mark === month;
    const paint = marked ? '#EDE9FE' : high ? '#FDE7D3' : '#fff';
    return `<g data-knuckle="${month}"><path d="M${x} ${y + 66}V${top + 14}q0-14 14-14h18q14 0 14 14V${y + 66}z" fill="${paint}" stroke="${marked ? '#6D28D9' : INK}" stroke-width="${marked ? 4 : 2}"/>${text(month === 1 ? '28/29' : MONTH_DAYS[month]!, x + 23, y + 48, month === 1 ? 13 : 17)}${text(MONTHS[month]!.slice(0, 3), x + 23, y + 81, 14)}</g>`;
  }).join('');
  return svg(344, 196, hand([0, 1, 2, 3, 4, 5, 6], 4) + hand([7, 8, 9, 10, 11], 104), 'kostki dłoni z nazwami miesięcy');
}
