// Wzorki z zapałek, kropek i krzeseł (lekcja „Od wzorków do wzorów”). Każda liczona rzecz ma data-item (testy je liczą).

export interface Pattern {
  id: string;
  /** figura numer n ma a · n + b rzeczy */
  a: number; b: number;
  intro: string;
  /** „zapałek” w pytaniu „Ile zapałek…” */
  things: string;
  width: (n: number) => number;
  height: (n: number) => number;
  draw: (n: number) => string;
}

const U = 24, D = 15, SEAT = 20;
const r = (v: number) => Math.round(v * 10) / 10;
const match = (x1: number, y1: number, x2: number, y2: number, color = '#B45309') =>
  `<line data-item x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${r(x1)}" cy="${r(y1)}" r="3" fill="#B91C1C"/>`;
const dot = (x: number, y: number) => `<circle data-item cx="${r(x * D + D / 2)}" cy="${r(y * D + D / 2)}" r="5" fill="#6D28D9"/>`;
const chair = (x: number, y: number) => `<circle data-item cx="${r(x)}" cy="${r(y)}" r="5.5" fill="#6D28D9"/>`;
const list = (count: number, make: (i: number) => string) => Array.from({ length: count }, (_, i) => make(i)).join('');
const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);
const H = U * 0.866;

type Point = [number, number];
/** Wzorek z kropek: lista miejsc (kolumna, wiersz), wiersze rosną w dół. */
function dots(id: string, a: number, b: number, intro: string, points: (n: number) => Point[]): Pattern {
  const box = (n: number) => {
    const all = points(n), xs = all.map(([x]) => x), ys = all.map(([, y]) => y), left = Math.min(...xs), top = Math.min(...ys);
    return { all, left, top, w: (Math.max(...xs) - left + 1) * D, h: (Math.max(...ys) - top + 1) * D };
  };
  return { id, a, b, intro, things: 'kropek', width: (n) => box(n).w, height: (n) => box(n).h,
    draw: (n) => { const { all, left, top } = box(n); return all.map(([x, y]) => dot(x - left, y - top)).join(''); } };
}
type Line = [number, number, number, number];
const matches = (id: string, a: number, b: number, intro: string, width: (n: number) => number, height: number, lines: (n: number) => Line[]): Pattern =>
  ({ id, a, b, intro, things: 'zapałek', width, height: () => height, draw: (n) => lines(n).map((one) => match(...one)).join('') });
/** Stoły w rzędzie: seats krzeseł z każdego boku stołu, po jednym na końcach. wall: prawy koniec stoi przy ścianie. */
function tables(id: string, seats: number, wall: boolean, intro: string): Pattern {
  const w = seats * SEAT;
  return { id, a: 2 * seats, b: wall ? 1 : 2, intro, things: 'krzeseł', width: (n) => n * w + 28, height: () => 54,
    draw: (n) => list(n, (i) => `<rect x="${14 + i * w}" y="14" width="${w}" height="26" fill="#FDE68A" stroke="#1F2430" stroke-width="1.5"/>`)
      + list(n * seats, (i) => chair(14 + i * SEAT + SEAT / 2, 6) + chair(14 + i * SEAT + SEAT / 2, 48)) + chair(6, 27)
      + (wall ? `<rect x="${15 + n * w}" y="0" width="6" height="54" fill="#6B7280"/>` : chair(22 + n * w, 27)) };
}

const row = (from: number, to: number, y: number): Point[] => range(from, to).map((x) => [x, y]);
const column = (from: number, to: number, x: number): Point[] => range(from, to).map((y) => [x, y]);
/** Środek i n kropek od niego w każdą z podanych stron. */
const rays = (n: number, ways: Point[]): Point[] => [[0, 0], ...ways.flatMap(([x, y]) => range(1, n).map((k): Point => [k * x, k * y]))];
const posts = (n: number, height: number): Line[] => range(0, n).flatMap((i) => range(0, height - 1).map((k): Line => [i * U, k * U, i * U, (k + 1) * U]));
const rails = (n: number, ys: number[]): Line[] => range(0, n - 1).flatMap((i) => ys.map((y): Line => [i * U, y, (i + 1) * U, y]));
const square = (x: number): Line[] => [[x, 0, x + U, 0], [x, U, x + U, U], [x, 0, x, U], [x + U, 0, x + U, U]];
const triangles = (count: number): Line[] => {
  const p = (i: number): [number, number] => [(i * U) / 2, i % 2 ? 0 : H];
  return [...range(0, count).map((i): Line => [...p(i), ...p(i + 1)]), ...range(0, count - 1).map((i): Line => [...p(i), ...p(i + 2)])];
};
const HEX = U * 1.732;
const hexagons = (n: number): Line[] => [[0, U / 2, 0, U * 1.5], ...range(0, n - 1).flatMap((i): Line[] => {
  const x = i * HEX, m = x + HEX / 2, e = x + HEX;
  return [[x, U / 2, m, 0], [m, 0, e, U / 2], [e, U / 2, e, U * 1.5], [x, U * 1.5, m, U * 2], [m, U * 2, e, U * 1.5]];
})];
const houses = (n: number): Line[] => [[0, H, 0, H + U], ...range(0, n - 1).flatMap((i): Line[] => {
  const x = i * U;
  return [[x, H, x + U / 2, 0], [x + U / 2, 0, x + U, H], [x + U, H, x + U, H + U], [x, H + U, x + U, H + U]];
})];
const linkedTriangles = (n: number): Line[] => [...range(0, n - 1).flatMap((i): Line[] => {
  const x = 2 * i * U;
  return [[x, H, x + U, H], [x, H, x + U / 2, 0], [x + U / 2, 0, x + U, H]];
}), ...range(1, n - 1).map((i): Line => [(2 * i - 1) * U, H, 2 * i * U, H])];

/** Pierwsza runda: 20 różnych wzorków. Ten sam numer w PATTERNS_2 to podobny wzorek, który rośnie inaczej. */
export const PATTERNS: Pattern[] = [
  matches('kwadraty', 3, 1, 'Z zapałek układamy kwadraty w jednym rzędzie.', (n) => n * U, U, (n) => [...posts(n, 1), ...rails(n, [0, U])]),
  matches('trojkaty', 2, 1, 'Z zapałek układamy trójkąty w jednym rzędzie.', (n) => ((n + 1) * U) / 2, H, triangles),
  dots('plus', 4, 1, 'Z kropek układamy znak plus. W każdej następnej figurze wszystkie ramiona są dłuższe o jedną kropkę.', (n) => rays(n, [[1, 0], [-1, 0], [0, 1], [0, -1]])),
  dots('litera-t', 3, 1, 'Z kropek układamy literę T. W każdej następnej figurze oba ramiona i nóżka są dłuższe o jedną kropkę.', (n) => rays(n, [[1, 0], [-1, 0], [0, 1]])),
  dots('litera-l', 2, -1, 'Z kropek układamy literę L. W każdej następnej figurze oba ramiona są dłuższe o jedną kropkę.', (n) => rays(n - 1, [[0, -1], [1, 0]])),
  tables('stoly', 1, false, 'Zsuwamy małe stoły w jeden rząd. Kropki to krzesła.'),
  tables('dlugie-stoly', 2, false, 'Zsuwamy długie stoły w jeden rząd. Kropki to krzesła.'),
  dots('litera-u', 2, 3, 'Z kropek układamy literę U. W każdej następnej figurze oba ramiona są dłuższe o jedną kropkę.', (n) => [...row(0, 2, 0), ...column(-n, -1, 0), ...column(-n, -1, 2)]),
  matches('szesciokaty', 5, 1, 'Z zapałek układamy plaster miodu w jednym rzędzie.', (n) => n * HEX, 2 * U, hexagons),
  dots('litera-h', 4, 3, 'Z kropek układamy literę H. W każdej następnej figurze obie nogi rosną o jedną kropkę w górę i o jedną w dół.', (n) => [...column(-n, n, 0), ...column(-n, n, 2), [1, 0]]),
  dots('ramka', 2, 6, 'Z kropek układamy ramkę. W każdej następnej figurze jest szersza o jedną kropkę.', (n) => [...row(0, n + 1, 0), [0, 1], [n + 1, 1], ...row(0, n + 1, 2)]),
  matches('domki', 4, 1, 'Z zapałek układamy domki. Sąsiednie domki mają wspólną ścianę.', (n) => n * U, H + U, houses),
  dots('dwa-rzedy', 2, 1, 'Kropki stoją w dwóch rzędach. W każdej następnej figurze oba rzędy są dłuższe o jedną kropkę.', (n) => [...row(0, n - 1, 0), ...row(0, n, 1)]),
  dots('litera-e', 3, 5, 'Z kropek układamy literę E. W każdej następnej figurze wszystkie trzy ramiona są dłuższe o jedną kropkę.', (n) => [...column(0, 4, 0), ...[0, 2, 4].flatMap((y) => row(1, n, y))]),
  matches('lancuch-kwadratow', 5, -1, 'Z zapałek układamy kwadraty. Każde dwa sąsiednie kwadraty łączy jedna zapałka.', (n) => (2 * n - 1) * U, U, (n) => [...range(0, n - 1).flatMap((i) => square(2 * i * U)), ...range(1, n - 1).map((i): Line => [(2 * i - 1) * U, U, 2 * i * U, U])]),
  dots('litera-x', 4, 1, 'Z kropek układamy literę X. W każdej następnej figurze wszystkie cztery ramiona są dłuższe o jedną kropkę.', (n) => rays(n, [[1, 1], [1, -1], [-1, 1], [-1, -1]])),
  dots('strzalka', 2, 3, 'Z kropek układamy strzałkę. W każdej następnej figurze jest dłuższa o dwie kropki.', (n) => [[0, 0], [-1, -1], [-1, 1], ...row(-2 * n, -1, 0)]),
  matches('plot', 4, 1, 'Z zapałek układamy płot. Każda następna figura ma o jedno przęsło więcej.', (n) => n * U, U, (n) => [...posts(n, 1), ...rails(n, [0, U / 2, U])]),
  dots('grzebien', 3, 2, 'Z kropek układamy grzebień. W każdej następnej figurze przybywa jeden ząb.', (n) => [...row(0, 2 * n, 0), ...range(0, n).map((k): Point => [2 * k, 1])]),
  dots('gwiazda', 8, 1, 'Z kropek układamy gwiazdę. W każdej następnej figurze wszystkie osiem promieni jest dłuższych o jedną kropkę.', (n) => rays(n, [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]])),
];

export const PATTERNS_2: Pattern[] = [
  matches('kwadraty-2', 6, 1, 'Z zapałek układamy kwadraty w jednym rzędzie. W każdej następnej figurze przybywają dwa kwadraty.', (n) => 2 * n * U, U, (n) => [...posts(2 * n, 1), ...rails(2 * n, [0, U])]),
  matches('trojkaty-2', 4, 1, 'Z zapałek układamy trójkąty w jednym rzędzie. W każdej następnej figurze przybywają dwa trójkąty.', (n) => ((2 * n + 1) * U) / 2, H, (n) => triangles(2 * n)),
  dots('plus-2', 2, 5, 'Z kropek układamy znak plus. W każdej następnej figurze rosną tylko ramiona w górę i w dół, każde o jedną kropkę.', (n) => [...row(-2, 2, 0), ...column(-n, -1, 0), ...column(1, n, 0)]),
  dots('litera-t-2', 2, 5, 'Z kropek układamy literę T. W każdej następnej figurze rośnie tylko nóżka, o dwie kropki.', (n) => [...row(-2, 2, 0), ...column(1, 2 * n, 0)]),
  dots('litera-l-2', 3, -2, 'Z kropek układamy literę L. W każdej następnej figurze przybywają dwie kropki u góry i jedna z boku.', (n) => [...column(-2 * (n - 1), 0, 0), ...row(1, n - 1, 0)]),
  tables('stoly-2', 1, true, 'Zsuwamy małe stoły w jeden rząd, a ostatni stoi przy ścianie. Kropki to krzesła.'),
  tables('dlugie-stoly-2', 2, true, 'Zsuwamy długie stoły w jeden rząd, a ostatni stoi przy ścianie. Kropki to krzesła.'),
  dots('litera-u-2', 3, 2, 'Z kropek układamy literę U. W każdej następnej figurze oba ramiona i dół są dłuższe o jedną kropkę.', (n) => [...row(0, n + 1, 0), ...column(-n, -1, 0), ...column(-n, -1, n + 1)]),
  matches('lancuch-trojkatow', 4, -1, 'Z zapałek układamy trójkąty. Każde dwa sąsiednie trójkąty łączy jedna zapałka.', (n) => (2 * n - 1) * U, H, linkedTriangles),
  dots('litera-h-2', 2, 6, 'Z kropek układamy literę H. W każdej następnej figurze rośnie tylko poprzeczka, o dwie kropki.', (n) => [...column(-1, 1, 0), ...column(-1, 1, 2 * n + 1), ...row(1, 2 * n, 0)]),
  dots('ramka-2', 4, 4, 'Z kropek układamy kwadratową ramkę. W każdej następnej figurze jest o jedną kropkę szersza i o jedną wyższa.', (n) => [...row(0, n + 1, 0), ...row(0, n + 1, n + 1), ...column(1, n, 0), ...column(1, n, n + 1)]),
  matches('plot-wysoki', 5, 2, 'Z zapałek układamy wysoki płot. Każda następna figura ma o jedno przęsło więcej.', (n) => n * U, 2 * U, (n) => [...posts(n, 2), ...rails(n, [0, U, 2 * U])]),
  dots('trzy-rzedy', 3, 3, 'Kropki stoją w trzech rzędach. W każdej następnej figurze wszystkie rzędy są dłuższe o jedną kropkę.', (n) => [...row(0, n - 1, 0), ...row(0, n, 1), ...row(0, n + 1, 2)]),
  dots('litera-f', 2, 5, 'Z kropek układamy literę F. W każdej następnej figurze oba ramiona są dłuższe o jedną kropkę.', (n) => [...column(0, 4, 0), ...[0, 2].flatMap((y) => row(1, n, y))]),
  dots('prostokat', 3, 1, 'Z kropek układamy trzy równe rzędy i jedną kropkę nad nimi. W każdej następnej figurze wszystkie trzy rzędy są dłuższe o jedną kropkę.', (n) => [[0, 0], ...[1, 2, 3].flatMap((y) => row(0, n - 1, y))]),
  dots('litera-v', 2, 1, 'Z kropek układamy literę V. W każdej następnej figurze oba ramiona są dłuższe o jedną kropkę.', (n) => rays(n, [[-1, -1], [1, -1]])),
  dots('strzalka-2', 2, 6, 'Z kropek układamy strzałkę z dwoma grotami. W każdej następnej figurze jest dłuższa o dwie kropki.', (n) => [...row(0, 2 * n + 1, 0), [1, -1], [1, 1], [2 * n, -1], [2 * n, 1]]),
  dots('prostokat-2', 4, 2, 'Z kropek układamy cztery równe rzędy, a nad nimi i pod nimi stoi po jednej kropce. W każdej następnej figurze wszystkie cztery rzędy są dłuższe o jedną kropkę.', (n) => [[0, 0], [0, 5], ...[1, 2, 3, 4].flatMap((y) => row(0, n - 1, y))]),
  dots('grzebien-2', 4, 3, 'Z kropek układamy grzebień z długimi zębami. W każdej następnej figurze przybywa jeden ząb.', (n) => [...row(0, 2 * n, 0), ...range(0, n).flatMap((k): Point[] => [[2 * k, 1], [2 * k, 2]])]),
  dots('litera-y', 3, 1, 'Z kropek układamy literę Y. W każdej następnej figurze oba ramiona i nóżka są dłuższe o jedną kropkę.', (n) => rays(n, [[-1, -1], [1, -1], [0, 1]])),
];

/** Figury 1, 2 i 3 obok siebie, wyrównane do dołu i podpisane. Odstęp jak największy, ale całość ma się mieścić na telefonie. */
export function patternSvg({ things, width, height, draw }: Pattern, scale = 1): string {
  const pad = 8, tall = height(3), slots = [1, 2, 3].reduce((all, n) => all + Math.max(width(n), 70), 0);
  const gap = Math.max(14, Math.min(34, Math.floor((375 - 2 * pad - slots) / 2)));
  let x = pad, body = '';
  for (const n of [1, 2, 3]) {
    const slot = Math.max(width(n), 70);
    body += `<g data-figure="${n}" transform="translate(${r(x + (slot - width(n)) / 2)} ${r(pad + tall - height(n))})">${draw(n)}</g>`
      + `<text x="${r(x + slot / 2)}" y="${r(pad + tall + 26)}" text-anchor="middle" font-size="18" fill="#1F2430">figura ${n}</text>`;
    x += slot + gap;
  }
  const w = r(x - gap + pad), h = r(pad + tall + 34);
  return `<svg class="fraction-picture" width="${r(w * scale)}" height="${r(h * scale)}" viewBox="0 0 ${w} ${h}" role="img" aria-label="figury 1, 2 i 3 ułożone z ${things}">${body}</svg>`;
}
export const patternById = (id: string): Pattern => PATTERNS.find((p) => p.id === id)!;

/** Kwadraty z zapałek w kolorach: szara zapałka na start, potem trzy zapałki w jednym kolorze na każdy kwadrat. */
const GROUP = ['#6D28D9', '#15803D', '#C2410C'];
export const squaresInColors = (): string => patternSvg({ ...patternById('kwadraty'), draw: (n) => match(0, 0, 0, U, '#6B7280')
  + list(n, (i) => match(i * U, 0, (i + 1) * U, 0, GROUP[i]) + match(i * U, U, (i + 1) * U, U, GROUP[i]) + match((i + 1) * U, 0, (i + 1) * U, U, GROUP[i])) }, 1.7);
