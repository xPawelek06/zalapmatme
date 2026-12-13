// Zerówka, dział „Pierwsze działania”. Opis poziomów: docs/content.md, „Blok: Zerówka”.
import { boxes, coins, put, rows, svg, text, type Item } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { CHILDREN, countTo, countWord, numberOptions, pick, range, repeat, sample, shuffle, textOptions, thing, type PictureDraft, type PictureLevels } from './picture-task';

/** Dwie grupy obok siebie i znak plus między nimi. */
export function twoGroups(id: string, a: number, b: number, size = 46): string {
  const col = (n: number) => Math.min(3, n), w = (n: number) => col(n) * (size + 8) + 16, high = Math.max(Math.ceil(a / 3), Math.ceil(b / 3)) * (size + 8) + 16;
  const box = (n: number, x: number) => `<g transform="translate(${x} 2)"><rect width="${w(n)}" height="${high}" rx="12" fill="#fff" stroke="#C9C2B0" stroke-width="3"/>${range(0, n - 1).map((i) => put(id, 12 + (i % 3) * (size + 8), 12 + Math.floor(i / 3) * (size + 8), size)).join('')}</g>`;
  return svg(w(a) + w(b) + 60, high + 4, `${box(a, 2)}${text('+', w(a) + 30, high / 2, 40, { color: '#6D28D9' })}${box(b, w(a) + 56)}`, 'dwie grupy');
}
/** Część rzeczy odjeżdża za strzałką. */
export function takeAway(id: string, n: number, taken: number, size = 44): string {
  const stay = n - taken, step = size + 8, width = n * step + 70, top = 10;
  return svg(width, size + 22, `${range(0, stay - 1).map((i) => put(id, 6 + i * step, top, size)).join('')}<path d="M${stay * step + 14} ${top + size / 2}h30M${stay * step + 34} ${top + size / 2 - 9}l11 9-11 9" fill="none" stroke="#B91C1C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g data-taken="${taken}">${range(0, taken - 1).map((i) => put(id, stay * step + 60 + i * step, top, size, { faded: true })).join('')}</g>`, 'część rzeczy jest zabrana');
}
const crossedRow = (id: string, n: number, crossed: number, size = 52) => rows(repeat(id, n), { crossed, size, label: 'rzeczy, niektóre skreślone' });
const items = { one: 'rzecz', few: 'rzeczy', many: 'rzeczy' };

// ---- 1. Znak plus ----
const sumParts = (random: RandomSource): [number, number] => { const sum = random.int(3, 10), a = random.int(1, sum - 1); return [a, sum - a]; };
const addPicture = (random: RandomSource): PictureDraft => {
  const what = thing(random), [a, b] = sumParts(random), n = a + b;
  return { prompt: `Ile ${what.many} jest razem? ${a} + ${b}`, picture: twoGroups(what.id, a, b), options: numberOptions(random, n, 1, 11), answers: [String(n)], explain: `Zacznij od ${a} i licz dalej: ${countTo(n, a + 1)}. ${a} + ${b} = ${n}.` };
};
const addNumbers = (random: RandomSource): PictureDraft => {
  const [a, b] = sumParts(random), n = a + b;
  return { prompt: `${a} + ${b} = ?`, options: numberOptions(random, n, 1, 11), answers: [String(n)], explain: `Wyprostuj ${a}, a potem jeszcze ${b} palców. Razem jest ${n}, więc ${a} + ${b} = ${n}.`.replace(/jeszcze 1 palców/, 'jeszcze 1 palec').replace(/jeszcze ([234]) palców/, 'jeszcze $1 palce'), explainPicture: twoGroups('cube', a, b) };
};
const plus = (a: number, b: number) => `${a} + ${b}`, minus = (a: number, b: number) => `${a} − ${b}`;
const story = (random: RandomSource, add: boolean): { tale: string; a: number; b: number } => {
  const { name, girl } = pick(random, CHILDREN), what = thing(random), a = random.int(add ? 2 : 4, add ? 7 : 10), b = add ? random.int(1, 10 - a) : random.int(1, a - 2);
  const gets = pick(random, [`Dostaje jeszcze ${b}.`, `Znajduje jeszcze ${b}.`]), gives = pick(random, [`Oddaje ${girl ? 'koleżance' : 'koledze'} ${b}.`, `Gubi ${b}.`]);
  return { tale: `${name} ma ${countWord(a, what)}. ${add ? gets : gives}`, a, b };
};
/** Które działanie pasuje do historyjki. */
const storyAction = (add: boolean) => (random: RandomSource): PictureDraft => {
  const { tale, a, b } = story(random, add), good = add ? plus(a, b) : minus(a, b), other = add ? minus(a, b) : plus(a, b), changed = add ? plus(a, b + 1) : minus(a, b + 1), n = add ? a + b : a - b;
  return { prompt: `${tale} Które działanie pasuje?`, options: shuffle(random, textOptions([good, a >= b ? other : plus(a + 1, b), changed])), answers: [good], explain: `${add ? 'Rzeczy przybywa, więc dodajesz' : 'Rzeczy ubywa, więc odejmujesz'}. ${good} = ${n}.` };
};

// ---- 2. Banknoty i monety ----
const name = (value: number) => `${value < 10 ? 'monetę' : 'banknot'} ${value} zł`;
const findMoney = (random: RandomSource): PictureDraft => {
  const values = sample(random, [1, 2, 5, 10, 20, 50], 4), answer = values[0]!;
  return { prompt: `Wskaż ${name(answer)}.`, options: shuffle(random, values).map((value) => ({ id: String(value), label: value < 10 ? `moneta ${value} zł` : `banknot ${value} zł`, svg: coins([value], 72) })), answers: [String(answer)], explain: `Na każdej monecie i na każdym banknocie jest liczba. Szukasz liczby ${answer}. Monety są okrągłe, a banknoty prostokątne.` };
};
const randomCoins = (random: RandomSource, max: number): number[] => {
  const list: number[] = [];
  const count = random.int(2, 4);
  while (list.length < count) { const fits = [1, 2, 5].filter((value) => value + list.reduce((a, b) => a + b, 0) <= max); if (!fits.length) break; list.push(pick(random, fits)); }
  return list.sort((a, b) => b - a);
};
const total = (list: number[]) => list.reduce((a, b) => a + b, 0);
const running = (list: number[]) => list.map((_, i) => total(list.slice(0, i + 1))).join(', ');
const countMoney = (random: RandomSource): PictureDraft => {
  const list = randomCoins(random, 10), n = total(list);
  return { prompt: 'Ile to jest złotych razem?', picture: coins(list), options: numberOptions(random, n, 1, 11).map(({ id }) => ({ id, label: `${id} zł` })), answers: [String(n)], explain: `Nie licz monet, tylko złotówki. Zacznij od największej i dodawaj: ${running(list)}. Razem ${n} zł.` };
};
const payExactly = (random: RandomSource): PictureDraft => {
  const toys = pick(random, ['Piłka', 'Książeczka', 'Laleczka', 'Kredka', 'Naklejka']), sets: number[][] = [];
  while (sets.length < 3) { const list = randomCoins(random, 10); if (!sets.some((set) => total(set) === total(list))) sets.push(list); }
  const price = total(sets[0]!);
  return { prompt: `${toys} kosztuje ${price} zł. Wskaż monety, które dają dokładnie tyle.`, options: shuffle(random, sets).map((list) => ({ id: String(total(list)), label: list.map((value) => `${value} zł`).join(' i '), svg: coins(list, 54) })), answers: [String(price)], explain: `Policz złotówki w każdym zestawie. Dobry zestaw to ${sets[0]!.join(' + ')} = ${price}.` };
};

// ---- 3 i 4. Odejmowanie ----
const takePicture = (random: RandomSource): PictureDraft => {
  const what = thing(random), n = random.int(3, 8), b = random.int(1, n - 1), left = n - b;
  return { prompt: `${countWord(n, what)}, zabieramy ${b}. Ile zostaje? ${n} − ${b}`.replace(/^./, (c) => c.toUpperCase()), picture: takeAway(what.id, n, b), options: numberOptions(random, left, 0, 9), answers: [String(left)], explain: `Policz te, których nikt nie zabrał: ${countTo(left)}. ${n} − ${b} = ${left}.` };
};
const takeNumbers = (random: RandomSource): PictureDraft => {
  const n = random.int(3, 10), b = random.int(1, n), left = n - b;
  return { prompt: `${n} − ${b} = ?`, options: numberOptions(random, left, 0, 10), answers: [String(left)], explain: `Pokaż ${n} na palcach i schowaj ${b}. ${left === 0 ? 'Nie zostaje nic' : `Zostaje ${left}`}, więc ${n} − ${b} = ${left}.`, explainPicture: crossedRow('cube', n, b, 46) };
};
const crossedPicture = (random: RandomSource): PictureDraft => {
  const what = thing(random), n = random.int(4, 10), b = random.int(1, n - 1), left = n - b;
  return { prompt: `Ile ${what.many} nie jest skreślonych? ${n} − ${b}`, picture: crossedRow(what.id, n, b), options: numberOptions(random, left, 0, 10), answers: [String(left)], explain: `Skreślone to te, które odejmujesz. Policz pozostałe: ${countTo(left)}. ${n} − ${b} = ${left}.` };
};
const option = (what: Item, n: number, b: number) => ({ id: minus(n, b), label: `${countWord(n, items)}, skreślone: ${b}`, svg: rows(repeat(what.id, n), { crossed: b, size: 30, perRow: 4, label: `${n} razem, skreślone ${b}` }) });
const otherPairs = (n: number, b: number): [number, number][] => ([[n, b + 1], [n, b - 1], [n + 1, b], [n - 1, b]] as [number, number][]).filter(([x, y]) => y >= 1 && y < x && x <= 10);
const choosePicture = (random: RandomSource): PictureDraft => {
  const what = thing(random), n = random.int(4, 9), b = random.int(1, n - 2), wrong = sample(random, otherPairs(n, b), 2);
  return { prompt: `Który obrazek pasuje do działania ${minus(n, b)}?`, options: shuffle(random, [[n, b] as [number, number], ...wrong]).map(([x, y]) => option(what, x, y)), answers: [minus(n, b)], explain: `Pierwsza liczba, ${n}, mówi, ile jest wszystkich rzeczy razem ze skreślonymi. Druga, ${b}, mówi, ile trzeba skreślić.` };
};
const chooseAction = (random: RandomSource): PictureDraft => {
  const what = thing(random), n = random.int(4, 10), b = random.int(1, n - 2), wrong = sample(random, otherPairs(n, b), 2);
  return { prompt: 'Które działanie pasuje do obrazka?', picture: crossedRow(what.id, n, b), options: shuffle(random, textOptions([minus(n, b), ...wrong.map(([x, y]) => minus(x, y))])), answers: [minus(n, b)], explain: `Wszystkich rzeczy, razem ze skreślonymi, jest ${n}. Skreślone są ${b}. Pasuje ${minus(n, b)} = ${n - b}.`.replace(/Skreślone są 1\./, 'Skreślona jest 1.').replace(/Skreślone są ([5-9])\./, 'Skreślonych jest $1.') };
};

// ---- 5. Dodawanie i odejmowanie w zakresie 10 ----
const mixed = (first: PictureLevels[0], second: PictureLevels[0]) => (random: RandomSource) => (random.int(0, 1) === 0 ? first(random) : second(random));
const chooseSign = (random: RandomSource): PictureDraft => {
  const add = random.int(0, 1) === 0, [a, b] = add ? sumParts(random) : (() => { const n = random.int(3, 10); return [n, random.int(1, n - 1)] as const; })(), result = add ? a + b : a - b;
  return { prompt: 'Jaki znak pasuje w miejsce znaku zapytania?', picture: boxes([a, null, b, '=', result]), options: [{ id: '+', label: '+' }, { id: '−', label: '−' }], answers: [add ? '+' : '−'], explain: `Na początku jest ${a}, a wynik to ${result}. ${add ? 'Wynik jest większy, więc trzeba było dodać' : 'Wynik jest mniejszy, więc trzeba było odjąć'}. ${add ? plus(a, b) : minus(a, b)} = ${result}.`, explainPicture: boxes([a, add ? '+' : '−', b, '=', result], { mark: 1 }) };
};
export const dzialania: PictureLevels[] = [
  [addPicture, addNumbers, storyAction(true)],
  [findMoney, countMoney, payExactly],
  [takePicture, takeNumbers, storyAction(false)],
  [crossedPicture, choosePicture, chooseAction],
  [mixed(addPicture, crossedPicture), mixed(addNumbers, takeNumbers), chooseSign],
];
