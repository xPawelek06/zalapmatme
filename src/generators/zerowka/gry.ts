// Zerówka, dział „Gry i spostrzegawczość”. Opis poziomów: docs/content.md, „Blok: Zerówka”.
import { ANIMALS, dice, domino, dominoChain, INK, put, svg, text, THINGS, type Item } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { countTo, itemOptions, numberOptions, pick, range, sample, shuffle, type PictureDraft, type PictureLevels } from './picture-task';

const line = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const ALL = [...ANIMALS, ...THINGS];

// ---- 1. Gry planszowe ----
/** Plansza: pola 1–12 w dwóch rzędach, pionek na polu pawn. end: ostatnie pole z metą. */
export function board(pawn: number, end = 12, mark?: number): string {
  const size = 54, cols = 6;
  return svg(cols * size + 8, Math.ceil(end / cols) * (size + 12) + 4, range(1, end).map((n) => {
    const x = 4 + ((n - 1) % cols) * size, y = 6 + Math.floor((n - 1) / cols) * (size + 12);
    const pawnArt = n === pawn ? `<g data-pawn="${n}"><path d="M${x + 14} ${y + 48}c4-12 6-16 8-22h10c2 6 4 10 8 22z" fill="#6D28D9" ${line}/><circle cx="${x + 27}" cy="${y + 17}" r="10" fill="#6D28D9" ${line}/></g>` : '';
    return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="8" fill="${n === mark ? '#DCFCE7' : n === end ? '#FEF3C7' : '#fff'}" stroke="${INK}" stroke-width="${n === mark ? 4 : 2}"/>${n === pawn ? '' : text(n, x + size / 2, y + size / 2, 22)}${pawnArt}`;
  }).join(''), 'plansza do gry');
}
const DIRECTION = 'Pola idą po kolei od lewej, a dolny rząd to ciąg dalszy górnego.';
const rolled = (random: RandomSource): PictureDraft => {
  const two = random.int(0, 1) === 1, a = random.int(1, 6), b = random.int(1, 6 - 1), n = two ? a + b : a;
  return { prompt: two ? 'Ile oczek jest razem na dwóch kostkach?' : 'Ile oczek jest na kostce?', picture: dice(two ? [a, b] : [a], two ? 84 : random.int(8, 13) * 10), options: numberOptions(random, n, 1, 12), answers: [String(n)], explain: two ? `Na pierwszej kostce jest ${a}. Licz dalej oczka z drugiej: ${countTo(n, a + 1)}.` : `Policz kropki na kostce: ${countTo(n)}.` };
};
const movePawn = (random: RandomSource): PictureDraft => {
  const from = random.int(1, 7), roll = random.int(1, Math.min(6, 11 - from)), to = from + roll;
  return { prompt: `Pionek stoi na polu ${from}. Rzucasz kostką. Na którym polu stanie pionek?`, picture: `<div class="kid-pair">${board(from)}${dice([roll])}</div>`, options: numberOptions(random, to, 1, 12), answers: [String(to)], explain: `Na kostce jest ${roll}. Pola, na którym stoisz, nie liczysz. Przesuwaj pionek po kolei: ${countTo(to, from + 1)}.`, explainPicture: board(from, 12, to) };
};
const needToWin = (random: RandomSource): PictureDraft => {
  const end = random.int(8, 12), need = random.int(1, 6), from = end - need;
  return { prompt: `Meta jest na polu ${end}. Ile oczek musisz wyrzucić, żeby stanąć dokładnie na mecie?`, picture: board(from, end), options: range(1, 6).map((n) => ({ id: String(n), label: `oczek: ${n}`, svg: dice([n], 60) })), answers: [String(need)], explain: `Policz pola od następnego za pionkiem aż do mety: ${countTo(need)}. Potrzebujesz ${need}. ${DIRECTION}`, explainPicture: board(from, end, end) };
};

// ---- 2. Domino ----
type Tile = [number, number];
const tileOption = ([a, b]: Tile, id: string) => ({ id, label: `domino: ${a} i ${b}`, svg: domino(a, b) });
const has = ([a, b]: Tile, n: number) => a === n || b === n;
const fits = (random: RandomSource): PictureDraft => {
  const start: Tile = [random.int(0, 6), random.int(1, 6)], need = start[1], good: Tile = [need, random.int(0, 6)], wrong: Tile[] = [];
  while (wrong.length < 2) { const tile: Tile = [random.int(0, 6), random.int(0, 6)]; if (!has(tile, need) && !wrong.some(([a, b]) => a === tile[0] && b === tile[1])) wrong.push(tile); }
  return { prompt: 'Która kostka pasuje w puste miejsce? Obok siebie muszą być takie same połówki.', picture: dominoChain([start, null]), options: shuffle(random, [tileOption(good, 'ok'), ...wrong.map((tile, i) => tileOption(tile, String(i)))]), answers: ['ok'], explain: `Przy pustym miejscu jest połówka, na której oczek jest ${need}. Szukasz kostki z taką samą połówką.`, explainPicture: dominoChain([start, good]) };
};
const pipSum = (random: RandomSource): PictureDraft => {
  const a = random.int(0, 6), b = random.int(a === 0 ? 1 : 0, Math.min(6, 10 - a)), n = a + b;
  return { prompt: 'Ile oczek jest razem na tej kostce domina?', picture: domino(a, b, 92), options: numberOptions(random, n, 0, 11), answers: [String(n)], explain: a === 0 || b === 0 ? `Pusta połówka to 0. Na drugiej jest ${n}, więc razem też ${n}.` : `Na jednej połówce jest ${a}. Licz dalej oczka z drugiej: ${countTo(n, a + 1)}. ${a} + ${b} = ${n}.` };
};
const missingTile = (random: RandomSource): PictureDraft => {
  const [x, y] = sample(random, range(1, 6), 2) as Tile, left: Tile = [random.int(0, 6), x], right: Tile = [y, random.int(0, 6)], others = range(0, 6).filter((n) => n !== x && n !== y);
  const wrong: Tile[] = [[x, pick(random, others)], [pick(random, others), y], [y, x]].slice(0, 2) as Tile[];
  return { prompt: 'Która kostka pasuje w środek? Musi pasować z obu stron.', picture: dominoChain([left, null, right], 40), options: shuffle(random, [tileOption([x, y], 'ok'), ...wrong.map((tile, i) => tileOption(tile, String(i)))]), answers: ['ok'], explain: `Z lewej strony potrzebujesz połówki z liczbą oczek ${x}, a z prawej ${y}. Jedna zgodna połówka to za mało.`, explainPicture: dominoChain([left, [x, y], right], 40) };
};

// ---- 3. Spostrzegawczość ----
const oddOne = (random: RandomSource): PictureDraft => {
  const [main, odd] = sample(random, ALL, 2) as [Item, Item], flip = random.int(0, 2) === 0, at = random.int(0, 5), base = flip ? pick(random, ALL.filter(({ id }) => ['car', 'fish', 'duck'].includes(id))) : main;
  const cell = (i: number) => svg(80, 80, i === at ? put(flip ? base.id : odd.id, 0, 0, 80, { flip }) : put(base.id, 0, 0, 80), flip ? base.one : (i === at ? odd : main).one);
  return { prompt: 'Jeden obrazek jest inny niż reszta. Który?', options: range(0, 5).map((i) => ({ id: String(i), label: i === at && !flip ? odd.one : base.one, svg: cell(i) })), answers: [String(at)], explain: flip ? `Wszędzie jest ${base.one}, ale na jednym obrazku patrzy w drugą stronę.` : `Prawie wszędzie jest ${main.one}. Inny jest ten obrazek, na którym jest ${odd.one}.` };
};
const bag = (items: Item[], cells: number[]) => svg(236, 160, `<rect x="2" y="2" width="232" height="156" rx="14" fill="#fff" stroke="#C9C2B0" stroke-width="3"/>${items.map(({ id }, i) => put(id, 12 + (cells[i]! % 4) * 55, 10 + Math.floor(cells[i]! / 4) * 49, 44)).join('')}`, 'obrazek');
const missingThing = (random: RandomSource): PictureDraft => {
  const items = sample(random, ALL, random.int(5, 7)), gone = items[0]!, left = items.slice(1), place = (n: number) => sample(random, range(0, 11), n);
  return { prompt: 'Na drugim obrazku czegoś brakuje. Czego?', picture: `<div class="kid-pair">${bag(shuffle(random, items), place(items.length))}${bag(shuffle(random, left), place(left.length))}</div>`, options: shuffle(random, itemOptions([gone, ...left.slice(0, 3)])), answers: [gone.id], explain: `Szukaj po kolei każdej rzeczy z pierwszego obrazka na drugim. Tylko na pierwszym jest ${gone.one}.` };
};
const mini = (ids: string[], size = 44) => svg(3 * size + 8, 2 * size + 8, `<rect x="1" y="1" width="${3 * size + 6}" height="${2 * size + 6}" rx="8" fill="#fff" stroke="#C9C2B0" stroke-width="2"/>${ids.map((id, i) => put(id, 6 + (i % 3) * size, 6 + Math.floor(i / 3) * size, size - 8)).join('')}`, 'układ obrazków');
const samePicture = (random: RandomSource): PictureDraft => {
  const ids = sample(random, ALL, 6).map(({ id }) => id), swap = (i: number, j: number) => { const copy = [...ids]; [copy[i], copy[j]] = [copy[j]!, copy[i]!]; return copy; };
  const [a, b] = sample(random, [[0, 1], [1, 2], [3, 4], [4, 5], [0, 3], [2, 5], [1, 4]] as [number, number][], 2);
  return { prompt: 'Znajdź obrazek dokładnie taki sam jak ten na górze.', picture: mini(ids, 60), options: shuffle(random, [{ id: 'ok', label: 'układ obrazków', svg: mini(ids) }, { id: 'a', label: 'układ obrazków', svg: mini(swap(...a!)) }, { id: 'b', label: 'układ obrazków', svg: mini(swap(...b!)) }]), answers: ['ok'], explain: 'Porównuj po jednym miejscu: najpierw górny rząd od lewej, potem dolny. W dwóch obrazkach coś zamieniło się miejscami.' };
};

export const gry: PictureLevels[] = [
  [rolled, movePawn, needToWin],
  [fits, pipSum, missingTile],
  [oddOne, missingThing, samePicture],
];
