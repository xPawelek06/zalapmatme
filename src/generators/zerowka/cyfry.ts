// Zerówka, dział „Cyfry i liczby do 10”. Opis poziomów: docs/content.md, „Blok: Zerówka”.
import { ANIMALS, boxes, digit, frame, INK, put, svg, text, THINGS, type Item } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { are, CHILDREN, countTo, countWord, itemOptions, numberOptions, pick, range, sample, shuffle, type PictureDraft, type PictureLevels, type PictureOption } from './picture-task';

const line = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const digitOption = (n: number, id = String(n), mirrored = false): PictureOption => ({ id, label: mirrored ? 'cyfra odwrócona' : `cyfra ${n}`, svg: digit(n, { mirrored }) });
export const plate = (id: string, n: number, size = 1) => {
  // Najwyżej 3 rzędy, każdy wyśrodkowany na talerzu.
  const perRow = n <= 4 ? 2 : 3, rowCount = Math.ceil(n / perRow);
  const spots = range(0, n - 1).map((i) => {
    const row = Math.floor(i / perRow), inRow = Math.min(perRow, n - row * perRow);
    return [130 + (i % perRow - (inRow - 1) / 2) * 50 - 21, 100 + (row - (rowCount - 1) / 2) * 44 - 21];
  });
  return svg(260 * size, 190 * size, `<g transform="scale(${size})"><ellipse cx="130" cy="100" rx="124" ry="84" fill="#fff" ${line}/><ellipse cx="130" cy="100" rx="102" ry="66" fill="none" stroke="#C9C2B0" stroke-width="3"/>${range(0, n - 1).map((i) => put(id, spots[i]![0]!, spots[i]![1]!, 42)).join('')}</g>`, 'talerz');
};

// ---- Nowe cyfry: ile jest rzeczy, która grupa, jak wygląda ----
/** known: cyfry, które dziecko już zna razem z nowymi. */
function digitLevels(fresh: number[], known: number[]): PictureLevels {
  const options = (random: RandomSource, n: number) => [n, ...sample(random, known.filter((other) => other !== n), Math.min(3, known.length - 1))].sort((a, b) => a - b).map((value) => digitOption(value));
  const countToDigit = (random: RandomSource): PictureDraft => {
    const n = pick(random, fresh), what = pick(random, THINGS.filter(({ id }) => ['apple', 'pear', 'star', 'fish', 'flower', 'cube', 'ball', 'leaf'].includes(id)));
    return {
      prompt: `Ile ${what.many} jest na talerzu? Wskaż cyfrę.`, picture: plate(what.id, n), options: options(random, n), answers: [String(n)],
      explain: n === 0 ? 'Talerz jest pusty. Kiedy nie ma nic, piszesz 0 i czytasz „zero”.' : `Policz: ${countTo(n)}. Pasuje cyfra ${n}.`,
    };
  };
  const digitToGroup = (random: RandomSource): PictureDraft => {
    const n = pick(random, fresh), what = pick(random, THINGS), counts = [n, ...sample(random, range(Math.max(0, n - 2), Math.min(9, n + 2)).filter((other) => other !== n), 2)];
    return {
      prompt: 'Który talerz pasuje do tej cyfry?', picture: digit(n, { size: 130 }), options: shuffle(random, counts).map((count) => ({ id: String(count), label: count === 0 ? 'pusty talerz' : countWord(count, what), svg: plate(what.id, count, 0.55) })), answers: [String(n)],
      explain: n === 0 ? 'To jest zero. Pasuje pusty talerz.' : `To jest cyfra ${n}. Szukasz talerza, na którym ${are(n)} ${countWord(n, what)}.`,
    };
  };
  const recognise = (random: RandomSource): PictureDraft => {
    const turnable = fresh.filter((n) => n !== 0 && n !== 8);
    if (turnable.length > 0 && random.int(0, 1) === 0) {
      const n = pick(random, turnable), others = sample(random, [2, 3, 4, 5, 6, 7, 9].filter((d) => d !== n && known.includes(d)), 1);
      return {
        prompt: `Która cyfra ${n} jest napisana w dobrą stronę?`, picture: undefined, options: shuffle(random, [digitOption(n, 'ok'), digitOption(n, 'back', true), ...others.map((other) => digitOption(other, 'other'))]), answers: ['ok'],
        explain: `Jedna z tych cyfr jest odwrócona jak w lustrze. Obrysuj palcem dobrą cyfrę ${n} kilka razy.`,
      };
    }
    const n = pick(random, fresh), twin = ({ 6: 9, 9: 6, 1: 7, 7: 1 } as Record<number, number>)[n], good = random.int(2, 3);
    const rest = known.filter((other) => other !== n), filler = twin !== undefined && rest.includes(twin) ? [twin, ...rest] : rest;
    const items = shuffle(random, range(0, 5).map((i) => (i < good ? n : filler[(i - good) % filler.length]!)));
    return {
      prompt: `Wskaż wszystkie cyfry ${n}.`, many: true, options: items.map((value, i) => digitOption(value, String(i))), answers: items.flatMap((value, i) => (value === n ? [String(i)] : [])),
      explain: `${n === 6 ? 'Szóstka ma brzuszek na dole.' : n === 9 ? 'Dziewiątka ma brzuszek na górze.' : 'Porównuj każdą cyfrę po kolei z tą, której szukasz.'} Takich cyfr jest ${good}.`,
    };
  };
  return [countToDigit, digitToGroup, recognise];
}

// ---- Liczby porządkowe ----
export const ORDINALS = ['', 'pierwsze', 'drugie', 'trzecie', 'czwarte', 'piąte', 'szóste', 'siódme', 'ósme', 'dziewiąte', 'dziesiąte'];
const ORDINALS_LOC = ['', 'pierwszym', 'drugim', 'trzecim', 'czwartym', 'piątym', 'szóstym', 'siódmym', 'ósmym', 'dziewiątym', 'dziesiątym'];
/** Rząd z chorągiewką na początku, żeby było widać, skąd liczyć. */
export function lineUp(items: Item[], fromRight: boolean, numbers = false): string {
  const step = items.length > 7 ? 52 : 64, size = step - 8, width = items.length * step + 60;
  const body = items.map(({ id }, i) => { const x = (fromRight ? 8 : 52) + i * step, place = fromRight ? items.length - i : i + 1; return put(id, x, 22, size) + (numbers ? text(place, x + size / 2, size + 38, 20, { color: '#6D28D9' }) : ''); }).join('');
  const fx = fromRight ? width - 40 : 8;
  return svg(width, size + (numbers ? 54 : 30), `<g data-start="${fromRight ? 'right' : 'left'}"><path d="M${fx + 4} 6v${size + 18}" ${line}/><path d="M${fx + 4} 8l28 11-28 11z" fill="#15803D" ${line}/></g>${body}`, 'rząd od chorągiewki');
}
function ordinalLevels(max: number): PictureLevels {
  const all = [...ANIMALS, ...THINGS], setup = (random: RandomSource) => sample(random, all, random.int(max - 2, max));
  const who = (fromRight: boolean) => (random: RandomSource): PictureDraft => {
    const items = setup(random), place = random.int(1, items.length), at = fromRight ? items.length - place : place - 1, answer = items[at]!;
    const near = items.filter((_, i) => i !== at), mirrorAt = items[items.length - 1 - at]!, wrong = [...new Set([mirrorAt, ...shuffle(random, near)])].filter((entry) => entry !== answer).slice(0, 3);
    return {
      prompt: `Licz od chorągiewki. Co jest na ${ORDINALS_LOC[place]} miejscu?`, picture: lineUp(items, fromRight), options: shuffle(random, itemOptions([answer, ...wrong])), answers: [answer.id],
      explain: `Zacznij od chorągiewki, która jest po ${fromRight ? 'prawej' : 'lewej'} stronie. Na ${ORDINALS_LOC[place]} miejscu jest ${answer.one}.`, explainPicture: lineUp(items, fromRight, true),
    };
  };
  const whichPlace = (random: RandomSource): PictureDraft => {
    const items = setup(random), place = random.int(1, items.length), answer = items[place - 1]!;
    return {
      prompt: `Licz od chorągiewki. Na którym miejscu jest ${answer.one}?`, picture: lineUp(items, false), options: numberOptions(random, place, 1, items.length).map(({ id }) => ({ id, label: ORDINALS_LOC[Number(id)]! })), answers: [String(place)],
      explain: `Nazywaj miejsca po kolei: ${ORDINALS.slice(1, place + 1).join(', ')}. ${answer.one.charAt(0).toUpperCase()}${answer.one.slice(1)} jest na ${ORDINALS_LOC[place]} miejscu.`, explainPicture: lineUp(items, false, true),
    };
  };
  return [who(false), whichPlace, who(true)];
}

// ---- Liczba 10. Liczby od 0 do 10 ----
const upToTen = (random: RandomSource): PictureDraft => {
  const n = random.int(0, 10), color = pick(random, ['violet', 'blue', 'red', 'green'] as const);
  return { prompt: 'Ile jest kropek?', picture: frame(n, 10, color), options: numberOptions(random, n, 0, 10), answers: [String(n)], explain: n === 0 ? 'Wszystkie pola są puste, więc kropek jest 0.' : n === 10 ? 'Wszystkie pola są pełne. To 10, czyli dwie ręce palców.' : `Policz kropki: ${countTo(n)}.`, explainPicture: n ? frame(n, 10, color, { from: Math.min(5, n), color: 'orange' }) : undefined };
};
const missingNumber = (random: RandomSource): PictureDraft => {
  const start = random.int(0, 6), back = random.int(0, 2) === 0, values = range(start, start + 4), shown = back ? [...values].reverse() : values, at = random.int(1, 4), answer = shown[at]!;
  return { prompt: `Jaka liczba powinna być w miejscu znaku zapytania?${back ? ' Tu liczymy do tyłu.' : ''}`, picture: boxes(shown.map((n, i) => (i === at ? null : n))), options: numberOptions(random, answer, 0, 10), answers: [String(answer)], explain: `Licz ${back ? 'do tyłu' : 'po kolei'}: ${shown.join(', ')}.`, explainPicture: boxes(shown, { mark: at }) };
};
const compareNumbers = (random: RandomSource): PictureDraft => {
  if (random.int(0, 1) === 0) {
    const big = random.int(0, 1) === 0, values = sample(random, range(0, 10), 3), answer = big ? Math.max(...values) : Math.min(...values);
    return { prompt: `Która liczba jest ${big ? 'największa' : 'najmniejsza'}?`, options: values.map((n) => ({ id: String(n), label: String(n) })), answers: [String(answer)], explain: `Kiedy liczysz od zera, ${big ? 'największą liczbę mówisz na końcu' : 'najmniejszą liczbę mówisz jako pierwszą'}. Tutaj to ${answer}.`, explainPicture: boxes(range(0, 10), { width: 34, size: 20, mark: answer }) };
  }
  const more = random.int(0, 1) === 0, n = more ? random.int(0, 9) : random.int(1, 10), answer = more ? n + 1 : n - 1;
  return { prompt: `Jaka liczba jest o jeden ${more ? 'większa' : 'mniejsza'} od ${GENITIVE[n]}?`, options: numberOptions(random, answer, 0, 10), answers: [String(answer)], explain: `${more ? `O jeden większa to następna liczba. Po liczbie ${n}` : `O jeden mniejsza to poprzednia liczba. Przed liczbą ${n}`} jest ${answer}.`, explainPicture: boxes(range(0, 10), { width: 34, size: 20, mark: answer }) };
};
const GENITIVE = ['zera', 'jednego', 'dwóch', 'trzech', 'czterech', 'pięciu', 'sześciu', 'siedmiu', 'ośmiu', 'dziewięciu', 'dziesięciu'];

// ---- Liczby wokół nas ----
export const bus = (n: number, size = 120) => svg(size, size * 0.72, `<g data-number="${n}" transform="scale(${size / 120})"><rect x="4" y="8" width="112" height="60" rx="9" fill="#DC2626" ${line}/><rect x="12" y="18" width="34" height="22" rx="3" fill="#DBEAFE" ${line}/><rect x="78" y="18" width="30" height="22" rx="3" fill="#DBEAFE" ${line}/><rect x="49" y="13" width="26" height="30" rx="3" fill="#fff" ${line}/>${text(n, 62, 29, n > 9 ? 18 : 22)}<circle cx="30" cy="70" r="11" fill="${INK}"/><circle cx="90" cy="70" r="11" fill="${INK}"/></g>`, `autobus numer ${n}`);
export const cake = (candles: number, size = 130) => svg(size, size * 0.86, `<g transform="scale(${size / 130})">${range(0, candles - 1).map((i) => { const x = 65 + (i - (candles - 1) / 2) * 11; return `<g data-candle="1"><path d="M${x} 40V22" stroke="#2563EB" stroke-width="5"/><ellipse cx="${x}" cy="15" rx="3.5" ry="6" fill="#F59E0B"/></g>`; }).join('')}<rect x="10" y="40" width="110" height="62" rx="9" fill="#FBC4DD" ${line}/><path d="M10 62c10 12 18 12 27 0 10 12 18 12 28 0 10 12 18 12 28 0 9 12 18 12 27 0V49a9 9 0 0 0-9-9H19a9 9 0 0 0-9 9z" fill="#fff" ${line}/></g>`, `tort, świeczek: ${candles}`);
const numberedHouse = (n: number | null, x: number) => `<g${n === null ? '' : ` data-number="${n}"`} transform="translate(${x} 0)"><path d="M10 44h60v52H10z" fill="#FDE68A" ${line}/><path d="M2 46L40 12l38 34z" fill="#DC2626" ${line}/><rect x="22" y="52" width="36" height="32" rx="4" fill="${n === null ? '#EDE9FE' : '#fff'}" ${line}/>${text(n ?? '?', 40, 69, 22, n === null ? { color: '#6D28D9' } : {})}</g>`;
const findBus = (random: RandomSource): PictureDraft => {
  const numbers = sample(random, range(1, 10), 4), n = numbers[0]!;
  return { prompt: `Czekasz na autobus numer ${WORDS[n]}. Który to autobus?`, options: shuffle(random, numbers).map((value) => ({ id: String(value), label: `autobus numer ${value}`, svg: bus(value) })), answers: [String(n)], explain: `Numer autobusu jest napisany na środku. Szukasz liczby ${n}.` };
};
const WORDS = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć'];
const birthday = (random: RandomSource): PictureDraft => {
  const { name, girl } = pick(random, CHILDREN), n = random.int(3, 9), counts = [n, ...sample(random, range(n - 2, n + 1).filter((other) => other !== n), 2)];
  return { prompt: `${name} kończy ${n} ${n < 5 ? 'lata' : 'lat'}. Na torcie jest tyle świeczek, ile ma lat. Który tort jest dla ${girl ? 'niej' : 'niego'}?`, options: shuffle(random, counts).map((count) => ({ id: String(count), label: `tort, świeczek: ${count}`, svg: cake(count) })), answers: [String(n)], explain: `Policz świeczki na każdym torcie. Ma ich być ${n}: ${countTo(n)}.` };
};
const street = (random: RandomSource): PictureDraft => {
  const start = random.int(1, 6), values = range(start, start + 4), at = random.int(1, 3), answer = values[at]!;
  return { prompt: 'Domy stoją po kolei. Jaki numer ma dom ze znakiem zapytania?', picture: svg(410, 104, `<path d="M0 98h410" stroke="#C9C2B0" stroke-width="6"/>${values.map((n, i) => numberedHouse(i === at ? null : n, 4 + i * 81)).join('')}`, 'ulica'), options: numberOptions(random, answer, 1, 10), answers: [String(answer)], explain: `Czytaj numery po kolei: ${values.join(', ')}. Między ${values[at - 1]} a ${values[at + 1]} jest ${answer}.` };
};
export const cyfry: PictureLevels[] = [
  digitLevels([1, 2, 3], [1, 2, 3]),
  digitLevels([4, 5], [1, 2, 3, 4, 5]),
  digitLevels([6, 7], [1, 2, 3, 4, 5, 6, 7]),
  ordinalLevels(7),
  digitLevels([8, 9, 0], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
  [upToTen, missingNumber, compareNumbers],
  ordinalLevels(10),
  [findBus, birthday, street],
];
