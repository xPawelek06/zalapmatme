// Klasy 1–3, dział „Kalendarz i czas”, lekcje 1–6: pory dnia, dni, miesiące, daty, znaki rzymskie.
// Opis poziomów: docs/content.md, „Dział: Kalendarz i czas (klasy 1–3)”.
import { at, digital, display } from '../../lib/clock';
import { addDays, daysIn, inDigits, inRoman, inWords, knuckles, MONTH_DAYS, MONTHS_GEN, roman, type CalendarDate } from '../../lib/dates';
import type { RandomSource } from '../../lib/random';
import { plural } from '../../lib/fraction-words';
import { planIsSensible } from '../../lib/plan-day';
import { DAYS, kalendarz as kidCalendar, MONTHS, week, year } from '../zerowka/kalendarz';
import { numberOptions, pick, range, sample, shuffle, textOptions, type PictureLevel, type PictureLevels } from '../zerowka/picture-task';

/** Losuje jedną z kilku postaci zadania na tym samym poziomie. */
export const oneOf = (...levels: PictureLevel[]): PictureLevel => (random) => pick(random, levels)(random);
/** Dobra odpowiedź i do trzech różnych złych, wymieszane. */
export const withWrong = (random: RandomSource, answer: string, wrong: string[], count = 3) =>
  shuffle(random, textOptions([answer, ...[...new Set(wrong)].filter((label) => label !== answer).slice(0, count)]));
const days = (n: number) => `${n} ${plural(n, 'dzień', 'dni', 'dni')}`;

// ---- 1. Pory dnia ----
// Widełki godzin: nie ma jednej urzędowej normy, to podział używany w szkole (docs/content.md, „Pory dnia”).
// Pora jako rzeczownik, bo pytamy „Jaka to pora dnia?” (Paweł 2026-12-15).
export const DAY_PARTS: { name: string; from: string; to: string; hours: number[] }[] = [
  { name: 'ranek', from: '6:00', to: '10:00', hours: [6, 7, 8, 9] },
  { name: 'przedpołudnie', from: '10:00', to: '12:00', hours: [10, 11] },
  { name: 'południe', from: '12:00', to: '12:00', hours: [12] },
  { name: 'popołudnie', from: '12:00', to: '18:00', hours: [13, 14, 15, 16, 17] },
  { name: 'wieczór', from: '18:00', to: '22:00', hours: [18, 19, 20, 21] },
  { name: 'noc', from: '22:00', to: '6:00', hours: [22, 23, 0, 1, 2, 3, 4, 5] },
];
const PARTS = DAY_PARTS.map(({ name }) => name);
const span = (name: string) => { const part = DAY_PARTS.find((p) => p.name === name)!; return part.name === 'południe' ? 'Południe to godzina 12:00, środek dnia.' : `${capital(part.name)} trwa od ${part.from} do ${part.to}.`; };
/** Nazwa pory dla godziny; południe tylko równo o 12:00. */
export function partOf(time: number): string {
  if (time === at(12)) return 'południe';
  const hour = Math.floor(time / 60) % 24;
  return DAY_PARTS.find((p) => p.name !== 'południe' && p.hours.includes(hour))?.name ?? (hour === 12 ? 'popołudnie' : 'noc');
}
const HABITS: [string, number[], string][] = [
  ['Wstajesz i szykujesz się do szkoły.', [6, 7], 'ranek'],
  ['Jesz śniadanie przed wyjściem z domu.', [6, 7], 'ranek'],
  ['Słońce dopiero wschodzi.', [6], 'ranek'],
  ['Siedzisz w szkole na trzeciej lekcji.', [10], 'przedpołudnie'],
  ['Masz długą przerwę w szkole.', [10, 11], 'przedpołudnie'],
  ['Słońce jest najwyżej na niebie.', [12], 'południe'],
  ['Jesteś już po szkole i po obiedzie.', [15, 16], 'popołudnie'],
  ['Odrabiasz lekcje po szkole.', [15, 16, 17], 'popołudnie'],
  ['Jesz kolację.', [18, 19], 'wieczór'],
  ['Myjesz zęby i kładziesz się spać.', [20, 21], 'wieczór'],
  ['Prawie wszyscy śpią, a na dworze jest ciemno.', [23, 1, 2, 3], 'noc'],
];
const pickTime = (random: RandomSource, hours: number[], part: string) => at(pick(random, hours), part === 'południe' ? 0 : pick(random, [0, 10, 15, 20, 30, 40, 45]));
const habit: PictureLevel = (random) => {
  const [what, hours, part] = pick(random, HABITS), time = pickTime(random, hours, part);
  return { prompt: `Jest ${digital(time)}. ${what} Jaka to pora dnia?`, options: withWrong(random, part, shuffle(random, PARTS)), answers: [part], explain: `${span(part)} Godzina ${digital(time)} to ${part}.` };
};
const partOfHour: PictureLevel = (random) => {
  const { name, hours } = pick(random, DAY_PARTS), time = pickTime(random, hours, name);
  return { prompt: 'Zegar elektroniczny pokazuje taką godzinę. Jaka to pora dnia?', picture: display(time), options: withWrong(random, name, shuffle(random, PARTS)), answers: [name], explain: `${span(name)} Godzina ${digital(time)} to ${name}.` };
};
// Poziom 3: plan na losowy dzień tygodnia, od 4 do 8 czynności. W dni szkolne jest szkoła, w weekend jej nie ma.
// Ile czynności mieści się na ekranie telefonu: docs/content.md, „Poprawki Pawła 2026-12-18”.
const SCHOOL_DAY: [string, number, number][] = [
  ['śniadanie', at(6, 45), at(7, 45)], ['wyjście do szkoły', at(7, 30), at(8)], ['lekcja WF', at(9), at(12, 30)], ['drugie śniadanie', at(10), at(11, 30)],
  ['obiad', at(13), at(15, 30)], ['odrabianie lekcji', at(15), at(18, 30)], ['trening piłki', at(15, 30), at(18)], ['angielski', at(14, 30), at(18)],
  ['basen', at(16), at(19)], ['spacer z psem', at(16), at(20)], ['kolacja', at(18), at(19, 30)], ['kąpiel', at(19), at(20, 30)], ['czytanie przed snem', at(20), at(21, 30)],
];
const FREE_DAY: [string, number, number][] = [
  ['śniadanie', at(8), at(10)], ['sprzątanie pokoju', at(10), at(12)], ['wizyta u babci', at(10), at(18)], ['zakupy z mamą', at(10), at(17)],
  ['zabawa na podwórku', at(10), at(18)], ['mecz z kolegami', at(11), at(17)], ['obiad', at(13), at(15, 30)], ['urodziny kolegi', at(14), at(17)],
  ['jazda na rowerze', at(10), at(18)], ['film', at(15), at(20)], ['spacer z psem', at(16), at(20)], ['kolacja', at(18), at(19, 30)], ['kąpiel', at(19), at(20, 30)], ['czytanie przed snem', at(20), at(21, 30)],
];
export const PLAN_ITEMS = { min: 4, max: 8 };
const ON_DAY = ['na poniedziałek', 'na wtorek', 'na środę', 'na czwartek', 'na piątek', 'na sobotę', 'na niedzielę'];
const ORDINAL = ['pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma'];
/** Plan dnia: godziny różne, kolejność zajęć sensowna, a dwie rzeczy w tej samej godzinie, żeby trzeba było porównać minuty. */
function dayPlan(random: RandomSource, free: boolean, count: number): { name: string; time: number }[] {
  const pool = free ? FREE_DAY : SCHOOL_DAY;
  let items: { name: string; time: number }[] = [];
  for (let attempt = 0; attempt < 5000; attempt++) {
    items = sample(random, pool, count).map(([name, from, to]) => ({ name, time: from + random.int(0, (to - from) / 5) * 5 }));
    const sameHour = new Set(items.map(({ time }) => Math.floor(time / 60))).size < items.length;
    if (sameHour && planIsSensible(items)) break;
  }
  return items;
}
const firstEvent: PictureLevel = (random) => {
  const dayIndex = random.int(0, 6), count = random.int(PLAN_ITEMS.min, PLAN_ITEMS.max), items = dayPlan(random, dayIndex >= 5, count);
  const plan = shuffle(random, items.map(({ name, time }) => ({ label: `${digital(time)} ${name}`, time }))), ordered = [...plan].sort((a, b) => a.time - b.time), place = random.int(0, count - 1), answer = ordered[place]!.label;
  const ordinal = place === count - 1 ? `${ORDINAL[place]}, czyli ostatnia` : ORDINAL[place];
  return { prompt: `To plan ${ON_DAY[dayIndex]}. Która rzecz będzie ${ordinal} z kolei?`, options: textOptions(plan.map(({ label }) => label)), answers: [answer], stacked: true, compact: true, explain: `Najpierw porównaj godziny, a gdy są takie same, minuty. Po kolei: ${ordered.map(({ label }, i) => `${i + 1}. ${label}`).join(', ')}.` };
};

// ---- 2. Dni tygodnia ----
const day = (index: number) => DAYS[((index % 7) + 7) % 7]!;
const wrongDays = (random: RandomSource, ...near: number[]) => [...near.map(day), ...shuffle(random, DAYS)];
const NEAR_DAYS: [string, number, string][] = [['był przedwczoraj', -2, 'Przedwczoraj to 2 dni temu.'], ['był wczoraj', -1, 'Wczoraj to 1 dzień temu.'], ['będzie jutro', 1, 'Jutro to za 1 dzień.'], ['będzie pojutrze', 2, 'Pojutrze to za 2 dni.']];
const aroundToday: PictureLevel = (random) => {
  const today = random.int(0, 6), [when, step, why] = pick(random, NEAR_DAYS), answer = day(today + step);
  return { prompt: `Dzisiaj jest ${day(today)}. Jaki dzień ${when}?`, options: withWrong(random, answer, wrongDays(random, today - step, today + Math.sign(step), today + 2 * step)), answers: [answer], explain: `${why} ${step > 0 ? 'Licz od jutra' : 'Licz do tyłu od wczoraj'}: ${range(1, Math.abs(step)).map((i) => day(today + i * Math.sign(step))).join(', ')}.`, explainPicture: week({ today, answer: (today + step + 7) % 7 }) };
};
const daysLater: PictureLevel = (random) => {
  const today = random.int(0, 6), later = random.int(0, 2) > 0, count = random.int(3, 14), sign = later ? 1 : -1, answer = day(today + sign * count), rest = count % 7, weeks = Math.floor(count / 7);
  const steps = range(1, rest).map((i) => day(today + sign * i)).join(', ');
  const full = weeks ? `Co 7 dni wypada ten sam dzień tygodnia. ${count === 7 || count === 14 ? `${count} dni to ${weeks === 1 ? 'cały tydzień' : 'dwa całe tygodnie'}, więc znowu ${day(today)}.` : `${count} to 7 i ${rest}, więc po całym tygodniu licz ${later ? '' : 'do tyłu '}jeszcze ${rest}: ${steps}.`}` : `${later ? 'Licz od jutra' : 'Licz do tyłu od wczoraj'}: ${steps}.`;
  return { prompt: `Dzisiaj jest ${day(today)}. Jaki dzień ${later ? `będzie za ${days(count)}` : `był ${days(count)} temu`}?`, options: withWrong(random, answer, wrongDays(random, today + sign * (count - 1), today - sign * count, today + sign * (count + 1))), answers: [answer], explain: full, explainPicture: rest ? week({ today, answer: (((today + sign * count) % 7) + 7) % 7 }) : week({ today }) };
};

// ---- 3. Miesiące ----
const MONTHS_LOC = ['styczniu', 'lutym', 'marcu', 'kwietniu', 'maju', 'czerwcu', 'lipcu', 'sierpniu', 'wrześniu', 'październiku', 'listopadzie', 'grudniu'];
const month = (index: number) => MONTHS[((index % 12) + 12) % 12]!;
const monthNumber: PictureLevel = (random) => {
  const index = random.int(1, 11), explain = `Licz od stycznia: ${MONTHS.slice(0, index + 1).join(', ')}. ${MONTHS[index]![0]!.toUpperCase()}${MONTHS[index]!.slice(1)} ma numer ${index + 1}.`;
  if (random.int(0, 1) === 0) return { prompt: `Styczeń ma numer 1. Jaki numer ma ${month(index)}?`, options: numberOptions(random, index + 1, 1, 12), answers: [String(index + 1)], explain, explainPicture: year({ mark: index }) };
  return { prompt: `Styczeń ma numer 1. Który miesiąc ma numer ${index + 1}?`, options: withWrong(random, month(index), [month(index + 1), month(index - 1), ...shuffle(random, MONTHS)]), answers: [month(index)], explain, explainPicture: year({ mark: index }) };
};
const monthsLater: PictureLevel = (random) => {
  const now = random.int(0, 11), count = random.int(2, 11), later = random.int(0, 2) > 0, sign = later ? 1 : -1, answer = month(now + sign * count), crosses = later ? now + count > 11 : now - count < 0;
  return { prompt: `Teraz jest ${month(now)}. Jaki miesiąc ${later ? 'będzie za' : 'był'} ${count} ${plural(count, 'miesiąc', 'miesiące', 'miesięcy')}${later ? '' : ' temu'}?`, options: withWrong(random, answer, [month(now + sign * (count - 1)), month(now + sign * (count + 1)), ...shuffle(random, MONTHS)]), answers: [answer], explain: `${later ? `Licz od miesiąca po ${MONTHS_LOC[now]}` : 'Licz do tyłu od poprzedniego miesiąca'}: ${range(1, count).map((i) => month(now + sign * i)).join(', ')}.${crosses ? ` ${later ? 'Po grudniu zaczyna się nowy rok, więc licz dalej od stycznia' : 'Przed styczniem jest grudzień poprzedniego roku'}.` : ''}`, explainPicture: year({ mark: (((now + sign * count) % 12) + 12) % 12 }) };
};

// ---- 4. Ile dni mają miesiące i rok ----
const FEBRUARY = '28 albo 29';
const lengthOf = (index: number) => index === 1 ? FEBRUARY : String(MONTH_DAYS[index]);
const whyLength = (index: number) => index === 1 ? 'Luty jest najkrótszy. Ma 28 dni, a w roku przestępnym 29.' : `Na kostkach dłoni ${month(index)} wypada ${MONTH_DAYS[index] === 31 ? 'na kostce, więc ma 31 dni' : 'w dołku, więc ma 30 dni'}.`;
const monthLength: PictureLevel = (random) => {
  const index = random.int(0, 11);
  return { prompt: `Ile dni ma ${month(index)}?`, options: textOptions([FEBRUARY, '30', '31']), answers: [lengthOf(index)], explain: whyLength(index), explainPicture: knuckles({ mark: index }) };
};
const monthsWithLength: PictureLevel = (random) => {
  const long = random.int(0, 1) === 0, length = long ? 31 : 30, fits = MONTHS.filter((_, i) => MONTH_DAYS[i] === length), others = MONTHS.filter((_, i) => MONTH_DAYS[i] !== length), good = random.int(2, 4);
  const shown = shuffle(random, [...sample(random, fits, good), ...sample(random, others, 6 - good)]);
  return { prompt: `Wskaż wszystkie miesiące, które mają ${length} dni.`, many: true, options: textOptions(shown), answers: shown.filter((name) => fits.includes(name)), explain: long ? 'Miesiące na kostkach mają 31 dni. Lipiec i sierpień są obok siebie i oba mają 31.' : 'Miesiące w dołkach mają 30 dni. Wyjątek to luty, który ma 28 albo 29 dni.', explainPicture: knuckles() };
};
const yearFacts: PictureLevel = (random) => {
  const form = random.int(0, 3);
  if (form === 0) { const leap = random.int(0, 1) === 0; return { prompt: `Ile dni ma ${leap ? 'rok przestępny' : 'zwykły rok'}?`, options: textOptions(['360', '364', '365', '366']), answers: [leap ? '366' : '365'], explain: leap ? 'Rok przestępny ma o 1 dzień więcej niż zwykły, bo luty ma wtedy 29 dni. 365 + 1 = 366.' : 'Zwykły rok ma 365 dni, a przestępny 366.' }; }
  if (form === 1) { const value = random.int(2025, 2036), leap = value % 4 === 0; return { prompt: `${leap ? `Rok ${value} jest przestępny` : `Rok ${value} nie jest przestępny`}. Ile dni ma w nim luty?`, options: textOptions(['28', '29', '30', '31']), answers: [leap ? '29' : '28'], explain: leap ? 'W roku przestępnym luty ma 29 dni.' : 'W zwykłym roku luty ma 28 dni.', explainPicture: knuckles({ mark: 1 }) }; }
  if (form === 2) { const index = random.int(0, 11), last = index === 1 ? 28 : MONTH_DAYS[index]!, next = (index + 1) % 12; return { prompt: `${index === 1 ? 'Jest zwykły rok. ' : ''}Dziś jest ostatni dzień miesiąca: ${last} ${MONTHS_GEN[index]}. Jaka data będzie jutro?`, options: withWrong(random, `1 ${MONTHS_GEN[next]}`, [`${last + 1} ${MONTHS_GEN[index]}`, `1 ${MONTHS_GEN[index]}`, `${last} ${MONTHS_GEN[next]}`]), answers: [`1 ${MONTHS_GEN[next]}`], explain: `Po ostatnim dniu miesiąca zaczyna się następny miesiąc, od dnia numer 1. Jutro będzie 1 ${MONTHS_GEN[next]}.`, explainPicture: year({ mark: next }) }; }
  const [a, b] = sample(random, range(0, 11).filter((i) => i !== 1), 2) as [number, number], x = MONTH_DAYS[a]!, y = MONTH_DAYS[b]!;
  return { prompt: `Ile dni mają razem ${month(a)} i ${month(b)}?`, options: textOptions(['59', '60', '61', '62']), answers: [String(x + y)], explain: `${month(a)[0]!.toUpperCase()}${month(a).slice(1)} ma ${x} dni, a ${month(b)} ma ${y}. ${x} + ${y} = ${x + y}.`, explainPicture: knuckles() };
};

// ---- 5. Zapisujemy daty ----
const randomDate = (random: RandomSource): CalendarDate => { const value = random.int(2024, 2030), index = random.int(0, 11); return { day: random.int(1, daysIn(index, value)), month: index, year: value }; };
const wrongDates = (random: RandomSource, date: CalendarDate): CalendarDate[] => {
  const swapped = date.day <= 12 && date.day !== date.month + 1 ? [{ day: date.month + 1, month: date.day - 1, year: date.year }] : [], safeDay = Math.min(date.day, 28);
  return [...swapped, { ...date, day: safeDay, month: (date.month + 1) % 12 }, { ...date, day: safeDay, month: (date.month + 11) % 12 }, { ...date, day: date.day > 10 ? date.day - 10 : date.day + 10 }, { ...date, year: date.year + random.int(1, 2) }];
};
const capital = (word: string) => `${word[0]!.toUpperCase()}${word.slice(1)}`;
const dateWhy = ({ day: number, month: index, year: value }: CalendarDate) => `Pierwsza liczba to dzień: ${number}. Druga to miesiąc: ${MONTHS[index]} ma numer ${index + 1}. Trzecia to rok: ${value}.`;
const toDigits: PictureLevel = (random) => { const date = randomDate(random), answer = inDigits(date); return { prompt: `Jak zapisać cyframi datę ${inWords(date)}?`, options: withWrong(random, answer, wrongDates(random, date).map(inDigits)), answers: [answer], explain: dateWhy(date), explainPicture: year({ mark: date.month }) }; };
const toWords: PictureLevel = (random) => { const date = randomDate(random), answer = inWords(date); return { prompt: `Jaka to data: ${inDigits(date)}?`, options: withWrong(random, answer, wrongDates(random, date).map(inWords)), answers: [answer], stacked: true, explain: dateWhy(date), explainPicture: year({ mark: date.month }) }; };
const earlierDate: PictureLevel = (random) => {
  const value = random.int(2024, 2030), months = sample(random, range(0, 11), 2), first = random.int(0, 1) === 0;
  // Mniejszy dzień stoi często przy późniejszym miesiącu, żeby nie dało się patrzeć tylko na pierwszą liczbę.
  const dates = [{ day: random.int(15, 28), month: Math.min(...months), year: value }, { day: random.int(1, 14), month: Math.max(...months), year: value }, { day: random.int(1, 28), month: random.int(0, 11), year: value + 1 }];
  const answer = inDigits(dates[first ? 0 : 2]!);
  return { prompt: `Która data jest ${first ? 'najwcześniejsza' : 'najpóźniejsza'}?`, options: shuffle(random, textOptions(dates.map(inDigits))), answers: [answer], explain: `Najpierw porównaj lata, potem miesiące, a na końcu dni. Od najwcześniejszej: ${dates.map(inDigits).join(', ')}.` };
};
const dateLater: PictureLevel = (random) => {
  const value = random.int(2025, 2027), index = random.int(0, 11), length = daysIn(index, value), count = random.int(2, 6), date = { day: length - random.int(0, count - 1), month: index, year: value }, end = addDays(date, count), left = length - date.day;
  return { prompt: `Dziś jest ${inWords(date)}. Jaka data będzie za ${days(count)}?`, options: withWrong(random, inWords(end), [inWords({ ...end, day: end.day + 1 }), `${date.day + count} ${MONTHS_GEN[index]} ${value}`, inWords({ ...end, month: index, year: value })]), answers: [inWords(end)], stacked: true, explain: `${capital(MONTHS[index]!)} ma ${length} dni${index === 1 ? ', bo to zwykły rok' : ''}. ${left ? `Do jego końca ${plural(left, 'zostaje', 'zostają', 'zostaje')} ${days(left)}, a ${count} − ${left} = ${end.day}` : `To jego ostatni dzień, więc wszystkie ${days(count)} są już w następnym miesiącu`}. Będzie ${inWords(end)}.`, explainPicture: knuckles({ mark: index }) };
};

// ---- 6. Znaki rzymskie ----
/** 14 → „X + IV, czyli 10 + 4”. */
function romanWhy(n: number): string {
  if (n < 10 && ![1, 2, 3, 5].includes(n)) return n === 4 || n === 9 ? `I przed ${n === 4 ? 'V' : 'X'} znaczy „o 1 mniej”. ${roman(n)} to ${n + 1} − 1 = ${n}.` : `${roman(n)} to 5 i jeszcze ${n - 5}, czyli ${n}.`;
  const tens = Math.floor(n / 10), ones = n % 10, parts = [...Array.from({ length: tens }, () => [roman(10), 10] as const), ...(ones ? [[roman(ones), ones] as const] : [])];
  const small = ones === 4 || ones === 9 ? ` ${roman(ones)} to ${ones}, bo I przed ${ones === 4 ? 'V' : 'X'} znaczy „o 1 mniej”.` : ones > 5 ? ` ${roman(ones)} to 5 i jeszcze ${ones - 5}.` : '';
  return `${parts.length > 1 ? `${roman(n)} to ${parts.map(([sign]) => sign).join(' i ')}, czyli ${parts.map(([, value]) => value).join(' + ')} = ${n}.` : `${roman(n)} to ${n}.`}${small}`;
}
const fromRoman: PictureLevel = (random) => { const n = random.int(1, 12); return { prompt: `Jaka to liczba: ${roman(n)}?`, options: numberOptions(random, n, 1, 13), answers: [String(n)], explain: romanWhy(n) }; };
const toRoman: PictureLevel = (random) => { const n = random.int(1, 20), answer = roman(n), near = shuffle(random, range(Math.max(1, n - 3), n + 3).filter((v) => v !== n)).map(roman); return { prompt: `Jak zapisać liczbę ${n} znakami rzymskimi?`, options: withWrong(random, answer, [...({ 4: ['VI'], 6: ['IV'], 9: ['XI'], 11: ['IX'] }[n] ?? []), ...near]), answers: [answer], explain: romanWhy(n) }; };
const ROMAN_ERRORS: [number, string[]][] = [[4, ['IIII', 'VI', 'IVI']], [6, ['IV', 'IIIIII', 'VII']], [8, ['IIX', 'VIIII', 'XII']], [9, ['VIIII', 'XI', 'IIX']], [12, ['IIX', 'VVII', 'XI']], [14, ['XIIII', 'XVI', 'IVX']], [19, ['XVIIII', 'XXI', 'IXX']]];
const properRoman: PictureLevel = (random) => { const [n, wrong] = pick(random, ROMAN_ERRORS), answer = roman(n); return { prompt: `Który zapis liczby ${n} jest poprawny?`, options: withWrong(random, answer, wrong), answers: [answer], explain: `${romanWhy(n)} Ten sam znak I piszesz obok siebie najwyżej 3 razy.` }; };
const romanDate: PictureLevel = (random) => {
  const date = randomDate(random), read = random.int(0, 1) === 0, show = read ? inWords : inRoman, ask = read ? inRoman : inWords, answer = show(date);
  return { prompt: read ? `Jaka to data: ${ask(date)}?` : `Jak zapisać datę ${ask(date)}, gdy miesiąc piszesz znakami rzymskimi?`, options: withWrong(random, answer, wrongDates(random, date).map(show)), answers: [answer], stacked: true, explain: `Znaki rzymskie w dacie to numer miesiąca. ${capital(MONTHS[date.month]!)} ma numer ${date.month + 1}, czyli ${roman(date.month + 1)}.`, explainPicture: year({ mark: date.month }) };
};

export const calendarLessons: PictureLevels[] = [
  [habit, partOfHour, firstEvent],
  [oneOf(kidCalendar[2]![0], kidCalendar[2]![1]), aroundToday, daysLater],
  [oneOf(kidCalendar[4]![0], kidCalendar[4]![1]), monthNumber, monthsLater],
  [monthLength, monthsWithLength, yearFacts],
  [toDigits, toWords, oneOf(earlierDate, dateLater)],
  [fromRoman, toRoman, oneOf(properRoman, romanDate)],
];
