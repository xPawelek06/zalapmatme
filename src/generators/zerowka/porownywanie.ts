// Zerówka, dział „Porównywanie i mierzenie”. Opis poziomów: docs/content.md, „Blok: Zerówka”.
import { balance, brick, COLORS, INK, pencil, pencilBody, put, rows, seesaw, shape, shapeBody, SHAPES, svg, text, THINGS, type Color, type Item, type Shape } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { are, countTo, countWord, itemOptions, numberOptions, pick, range, repeat, sample, shuffle, textOptions, thing, type PictureDraft, type PictureLevels } from './picture-task';

// ---- 1. Większy i mniejszy, więcej i mniej ----
function biggest(random: RandomSource): PictureDraft {
  const what = thing(random), big = random.int(0, 1) === 0, sizes: [string, number, string][] = [['s', 40, 'mały'], ['m', 66, 'średni'], ['l', 96, 'duży']];
  return {
    prompt: `Który obrazek jest ${big ? 'największy' : 'najmniejszy'}?`, options: shuffle(random, sizes).map(([id, size, name]) => ({ id, label: `${name} obrazek`, svg: svg(100, 100, put(what.id, (100 - size) / 2, 100 - size, size), `${name} obrazek`) })), answers: [big ? 'l' : 's'],
    explain: big ? 'Największy zajmuje najwięcej miejsca.' : 'Najmniejszy zajmuje najmniej miejsca.',
  };
}
const group = (id: string, count: number, size: number, perRow = 3) => rows(repeat(id, count), { perRow, size, label: `grupa: ${count}` });
function moreOrLess(random: RandomSource): PictureDraft {
  const what = thing(random), more = random.int(0, 1) === 0, counts = sample(random, range(1, 6), 3), answer = more ? Math.max(...counts) : Math.min(...counts);
  return {
    prompt: `Gdzie jest ${more ? 'najwięcej' : 'najmniej'} ${what.many}?`, options: counts.map((count) => ({ id: String(count), label: countWord(count, what), svg: group(what.id, count, 30) })), answers: [String(answer)],
    explain: `Policz każdą grupę: ${counts.join(', ')}. ${more ? 'Najwięcej' : 'Najmniej'} to ${answer}.`,
  };
}
function sizeTrap(random: RandomSource): PictureDraft {
  const what = thing(random), more = random.int(0, 1) === 0, few = random.int(2, 3), many = few + random.int(1, 3);
  const options = [{ id: 'few', count: few, size: 58 }, { id: 'many', count: many, size: 26 }];
  return {
    prompt: `Gdzie jest ${more ? 'więcej' : 'mniej'} ${what.many}? Policz, nie patrz na wielkość.`, options: shuffle(random, options).map(({ id, count, size }) => ({ id, label: countWord(count, what), svg: group(what.id, count, size) })), answers: [more ? 'many' : 'few'],
    explain: `Dużych jest ${few}, a małych ${many}. ${more ? 'Więcej' : 'Mniej'} to ${more ? many : few}. Wielkość obrazka nie ma znaczenia.`,
  };
}

// ---- 2. Więcej, mniej, tyle samo ----
/** Dwa rzędy. spread: odstęp w każdym rzędzie, więc krótszy rząd może mieć więcej rzeczy. */
export function twoRows(a: Item, n: number, b: Item, m: number, spread: [number, number], pairs = false): string {
  const row = (id: string, count: number, gap: number, y: number) => range(0, count - 1).map((i) => put(id, 8 + i * gap, y, 46)).join('');
  const links = pairs ? range(0, Math.min(n, m) - 1).map((i) => `<path d="M${31 + i * spread[0]} 58L${31 + i * spread[1]} 88" stroke="#6D28D9" stroke-width="3"/>`).join('') : '';
  return svg(Math.max(n * spread[0], m * spread[1]) + 16, 142, links + row(a.id, n, spread[0], 8) + row(b.id, m, spread[1], 90), 'dwa rzędy');
}
const compareRows = (even: boolean) => (random: RandomSource): PictureDraft => {
  const [a, b] = sample(random, THINGS, 2) as [Item, Item], n = random.int(2, 6), m = Math.min(6, Math.max(2, n + pick(random, [-2, -1, 0, 0, 1, 2])));
  // W trudniejszym wariancie rząd z mniejszą liczbą jest rozsunięty i wygląda na dłuższy.
  const spread: [number, number] = even ? [56, 56] : n <= m ? [70, 48] : [48, 70];
  const more = (item: Item) => `więcej ${item.many}`, answer = n > m ? more(a) : m > n ? more(b) : 'tyle samo';
  return {
    prompt: `Czego jest więcej: ${a.many} czy ${b.many}? A może jest tyle samo?`, picture: twoRows(a, n, b, m, spread), options: [{ id: more(a), label: more(a) }, { id: more(b), label: more(b) }, { id: 'tyle samo', label: 'tyle samo' }], answers: [answer],
    explain: n === m ? `Połącz w pary. Każda rzecz ma swoją parę, więc jest tyle samo. W obu rzędach jest ${n}.` : `Połącz w pary. Więcej jest ${n > m ? a.many : b.many}, bo coś zostaje bez pary. ${Math.max(n, m)} to więcej niż ${Math.min(n, m)}.`,
    explainPicture: twoRows(a, n, b, m, [56, 56], true),
  };
};
function howManyToAdd(random: RandomSource): PictureDraft {
  const [a, b] = sample(random, THINGS, 2) as [Item, Item], m = random.int(1, 5), n = random.int(m + 1, 6), answer = n - m;
  return {
    prompt: `Ile ${b.many} trzeba dołożyć, żeby było ich tyle samo, co ${a.many}?`, picture: twoRows(a, n, b, m, [56, 56]), options: numberOptions(random, answer, 1, 6), answers: [String(answer)],
    explain: `Połącz w pary. Bez pary zostaje ${answer}, więc tyle trzeba dołożyć.`, explainPicture: twoRows(a, n, b, m, [56, 56], true),
  };
}

// ---- 3. Sortowanie według dwóch cech ----
const SORT_COLORS: { id: Color; few: string; neuter: string; masculine: string }[] = [
  { id: 'red', few: 'czerwone', neuter: 'czerwone', masculine: 'czerwony' }, { id: 'blue', few: 'niebieskie', neuter: 'niebieskie', masculine: 'niebieski' },
  { id: 'green', few: 'zielone', neuter: 'zielone', masculine: 'zielony' }, { id: 'yellow', few: 'żółte', neuter: 'żółte', masculine: 'żółty' },
];
const SORT_SHAPES: Shape[] = ['circle', 'square', 'triangle'];
const named = (color: typeof SORT_COLORS[number], kind: Shape) => `${kind === 'circle' ? color.neuter : color.masculine} ${SHAPES[kind].one}`;
const sortOption = (id: string, color: typeof SORT_COLORS[number], kind: Shape) => ({ id, label: named(color, kind), svg: shape(kind, color.id, { label: named(color, kind) }) });
function oneFeature(random: RandomSource): PictureDraft {
  const byColor = random.int(0, 1) === 0, [color, other] = sample(random, SORT_COLORS, 2), [kind, ...kinds] = shuffle(random, SORT_SHAPES), good = random.int(2, 4);
  const items = shuffle(random, range(0, 5).map((i) => byColor ? { color: i < good ? color! : other!, kind: pick(random, SORT_SHAPES), ok: i < good } : { color: pick(random, [color!, other!]), kind: i < good ? kind! : pick(random, kinds), ok: i < good }));
  const name = byColor ? `${color!.few} figury` : SHAPES[kind!].few;
  return {
    prompt: `Wskaż wszystkie ${name}.`, many: true, options: items.map((entry, i) => sortOption(String(i), entry.color, entry.kind)), answers: items.flatMap((entry, i) => entry.ok ? [String(i)] : []),
    explain: byColor ? `Patrz tylko na kolor. Kształt może być dowolny. Takich figur jest ${good}.` : `Patrz tylko na kształt. Kolor może być dowolny. Jest ich ${good}.`,
  };
}
function twoFeatures(random: RandomSource): PictureDraft {
  const [color, other] = sample(random, SORT_COLORS, 2), [kind, kind2] = shuffle(random, SORT_SHAPES), good = random.int(2, 3);
  const wrong = [[color!, kind2!], [other!, kind!], [other!, kind2!]] as const;
  const items = shuffle(random, range(0, 5).map((i) => i < good ? { color: color!, kind: kind!, ok: true } : { color: wrong[(i - good) % 3]![0], kind: wrong[(i - good) % 3]![1], ok: false }));
  return {
    prompt: `Wskaż wszystkie ${color!.few} ${SHAPES[kind!].few}.`, many: true, options: items.map((entry, i) => sortOption(String(i), entry.color, entry.kind)), answers: items.flatMap((entry, i) => entry.ok ? [String(i)] : []),
    explain: `Muszą się zgadzać dwie rzeczy naraz, kolor i kształt. Takich figur jest ${good}.`,
  };
}
export function sortTable(colors: string[], kinds: Shape[], hole?: [number, number]): string {
  let body = '';
  colors.forEach((color, r) => kinds.forEach((kind, c) => {
    const x = 3 + c * 90, y = 3 + r * 90, empty = hole?.[0] === r && hole[1] === c;
    body += `<rect x="${x}" y="${y}" width="90" height="90" fill="${empty ? '#EDE9FE' : '#fff'}" stroke="${INK}" stroke-width="2"/>` + (empty ? text('?', x + 45, y + 45, 44, { color: '#6D28D9' }) : shapeBody(kind, color, { scale: 0.7, x: x + 10, y: y + 10 }));
  }));
  return svg(kinds.length * 90 + 6, colors.length * 90 + 6, body, 'tabelka');
}
function missingInTable(random: RandomSource): PictureDraft {
  const colors = sample(random, SORT_COLORS, 2), kinds = sample(random, SORT_SHAPES, random.int(2, 3)), hole: [number, number] = [random.int(0, 1), random.int(0, kinds.length - 1)];
  const color = colors[hole[0]]!, kind = kinds[hole[1]]!, color2 = colors[1 - hole[0]]!, kind2 = kinds.find((entry) => entry !== kind)!;
  return {
    prompt: 'Która figura pasuje w miejsce znaku zapytania?', picture: sortTable(colors.map(({ id }) => COLORS[id]), kinds, hole), answers: ['ok'],
    options: shuffle(random, [sortOption('ok', color, kind), sortOption('shape', color, kind2), sortOption('color', color2, kind), sortOption('both', color2, kind2)]),
    explain: `W tym rzędzie wszystkie figury mają ten sam kolor. W tej kolumnie wszystkie mają ten sam kształt. Pasuje ${named(color, kind)}.`,
    explainPicture: sortTable(colors.map(({ id }) => COLORS[id]), kinds),
  };
}

// ---- 4. Jak możemy mierzyć długość ----
const PENCILS: { id: Color; name: string }[] = [{ id: 'red', name: 'czerwony' }, { id: 'blue', name: 'niebieski' }, { id: 'green', name: 'zielony' }, { id: 'yellow', name: 'żółty' }];
function longest(random: RandomSource): PictureDraft {
  const long = random.int(0, 1) === 0, lengths = sample(random, range(3, 8), 3), colors = sample(random, PENCILS, 3), answer = long ? Math.max(...lengths) : Math.min(...lengths);
  return {
    prompt: `Który ołówek jest ${long ? 'najdłuższy' : 'najkrótszy'}?`, stacked: true, options: lengths.map((length, i) => ({ id: String(length), label: `ołówek ${colors[i]!.name}`, svg: pencil(length, colors[i]!.id, 8, 24, `ołówek ${colors[i]!.name}`) })), answers: [String(answer)],
    explain: `Wszystkie ołówki zaczynają się w tym samym miejscu. Wystarczy sprawdzić, który kończy się ${long ? 'najdalej' : 'najbliżej'}.`,
  };
}
export function measured(length: number, color: Color, numbers = false): string {
  const unit = 38;
  return svg(length * unit + 10, numbers ? 88 : 62, pencilBody(length, COLORS[color], 5, 2, unit) + range(0, length - 1).map((i) => brick(5 + i * unit, 36, unit) + (numbers ? text(i + 1, 5 + i * unit + unit / 2, 74, 20, { color: '#6D28D9' }) : '')).join(''), 'ołówek i klocki');
}
function measure(random: RandomSource): PictureDraft {
  const n = random.int(2, 8), color = pick(random, PENCILS).id;
  return {
    prompt: 'Ile klocków długości ma ołówek?', picture: measured(n, color), options: numberOptions(random, n, 1, 9), answers: [String(n)],
    explain: `Klocki leżą jeden przy drugim, od początku do końca ołówka. Policz je: ${countTo(n)}.`, explainPicture: measured(n, color, true),
  };
}
export function shifted(first: [number, number, Color], second: [number, number, Color]): string {
  const unit = 30, grid = range(0, 10).map((i) => `<path d="M${5 + i * unit} 2v96" stroke="#A8A08C" stroke-width="2"/>`).join('');
  return svg(10 * unit + 10, 100, grid + [first, second].map(([from, length, color], i) => pencilBody(length, COLORS[color], 5 + from * unit, 14 + i * 44, unit)).join(''), 'dwa ołówki na kratkach');
}
function shiftedLength(random: RandomSource): PictureDraft {
  const [a, b] = sample(random, PENCILS, 2), n = random.int(3, 7), m = random.int(1, 4) === 1 ? n : pick(random, range(3, 7).filter((length) => length !== n && Math.abs(length - n) <= 2));
  // Krótszy ołówek leży dalej w prawo, więc kończy się dalej albo równo z dłuższym.
  const from: [number, number] = n === m ? pick(random, [[0, 2], [2, 0]]) : n < m ? [10 - n, 0] : [0, 10 - m];
  const answer = n > m ? a!.id : m > n ? b!.id : 'same';
  return {
    prompt: 'Który ołówek jest dłuższy? A może są tak samo długie?', picture: shifted([from[0], n, a!.id], [from[1], m, b!.id]),
    options: [...[a!, b!].map(({ id, name }) => ({ id: id as string, label: `ołówek ${name}`, svg: pencil(4, id, 4, 24, `ołówek ${name}`) })), { id: 'same', label: 'tak samo długie' }], answers: [answer],
    explain: `Ołówki nie zaczynają się w tym samym miejscu, więc policz kratki pod każdym. Pierwszy ma ${n}, drugi ma ${m}. ${n === m ? 'Są tak samo długie.' : `Dłuższy jest ${n > m ? a!.name : b!.name}.`}`,
    explainPicture: shifted([0, n, a!.id], [0, m, b!.id]),
  };
}

// ---- 5 i 6. Ważenie ----
const TOYS = [...THINGS.filter(({ id }) => ['apple', 'pear', 'ball', 'cube', 'car', 'fish'].includes(id))];
const seesawTask = (heavy: boolean, allowSame: boolean) => (random: RandomSource): PictureDraft => {
  const pair = sample(random, TOYS, 2) as [Item, Item], tilt = allowSame && random.int(0, 2) === 0 ? 0 : pick(random, [-1, 1] as const), down = tilt === -1 ? pair[0] : pair[1], up = tilt === -1 ? pair[1] : pair[0];
  return {
    prompt: `Co jest ${heavy ? 'cięższe' : 'lżejsze'}?${allowSame ? ' A może ważą tyle samo?' : ''}`, picture: seesaw(pair[0].id, pair[1].id, tilt),
    options: [...itemOptions(pair), ...(allowSame ? textOptions(['ważą tyle samo']) : [])], answers: [tilt === 0 ? 'ważą tyle samo' : heavy ? down.id : up.id],
    explain: tilt === 0 ? 'Huśtawka jest równo, więc po obu stronach jest tyle samo ciężaru.' : `Cięższa strona huśtawki idzie w dół, a lżejsza w górę. W dół idzie ta strona, na której jest ${down.one}.`,
  };
};
function threeWeights(random: RandomSource): PictureDraft {
  const [a, b, c] = sample(random, TOYS, 3) as [Item, Item, Item], heavy = random.int(0, 1) === 0;
  // a cięższe niż b, b cięższe niż c
  const firstLeft = random.int(0, 1) === 0, secondLeft = random.int(0, 1) === 0;
  const first = firstLeft ? seesaw(a.id, b.id, -1) : seesaw(b.id, a.id, 1), second = secondLeft ? seesaw(b.id, c.id, -1) : seesaw(c.id, b.id, 1);
  return {
    prompt: `Co jest ${heavy ? 'najcięższe' : 'najlżejsze'} z tych trzech rzeczy?`, picture: `<div class="kid-pair">${first}${second}</div>`, options: shuffle(random, itemOptions([a, b, c])), answers: [heavy ? a.id : c.id],
    explain: `Na pierwszej huśtawce cięższa strona to ta, na której jest ${a.one}. Na drugiej ${c.one} idzie w górę. Najcięższe jest więc to: ${a.one}, a najlżejsze to: ${c.one}.`,
  };
}
function weighInBlocks(random: RandomSource): PictureDraft {
  const what = pick(random, TOYS.filter(({ id }) => id !== 'cube')), n = random.int(2, 9);
  return {
    prompt: `Waga stoi równo. Ile klocków waży ${what.one}?`, picture: balance(what.id, n), options: numberOptions(random, n, 1, 10), answers: [String(n)],
    explain: `Waga stoi równo, więc obie strony ważą tyle samo. Policz klocki: ${countTo(n)}.`,
  };
}
const twoScales = (a: Item, n: number, b: Item, m: number) => `<div class="kid-pair">${balance(a.id, n)}${balance(b.id, m)}</div>`;
function compareInBlocks(random: RandomSource): PictureDraft {
  const pair = sample(random, TOYS.filter(({ id }) => id !== 'cube'), 2) as [Item, Item], [n, m] = sample(random, range(2, 9), 2) as [number, number], heavy = random.int(0, 1) === 0;
  return {
    prompt: `Obie wagi stoją równo. Co jest ${heavy ? 'cięższe' : 'lżejsze'}?`, picture: twoScales(pair[0], n, pair[1], m), options: itemOptions(pair), answers: [(heavy === n > m ? pair[0] : pair[1]).id],
    explain: `Na pierwszej wadze ${are(n)} ${countWord(n, { one: 'klocek', few: 'klocki', many: 'klocków' })}, a na drugiej ${m}. ${heavy ? 'Więcej klocków znaczy, że rzecz jest cięższa' : 'Mniej klocków znaczy, że rzecz jest lżejsza'}.`,
  };
}
function weighTogether(random: RandomSource): PictureDraft {
  const pair = sample(random, TOYS.filter(({ id }) => id !== 'cube'), 2) as [Item, Item], n = random.int(1, 6), m = random.int(1, Math.min(6, 10 - n));
  return {
    prompt: `Obie wagi stoją równo. Ile klocków ważą razem ${pair[0].one} i ${pair[1].one}?`, picture: twoScales(pair[0], n, pair[1], m), options: numberOptions(random, n + m, 1, 10), answers: [String(n + m)],
    explain: `Policz klocki z obu wag razem. ${n} i jeszcze ${m} to ${n + m}.`,
  };
}

export const porownywanie: PictureLevels[] = [
  [biggest, moreOrLess, sizeTrap],
  [compareRows(true), compareRows(false), howManyToAdd],
  [oneFeature, twoFeatures, missingInTable],
  [longest, measure, shiftedLength],
  [seesawTask(true, false), seesawTask(false, true), threeWeights],
  [weighInBlocks, compareInBlocks, weighTogether],
];
