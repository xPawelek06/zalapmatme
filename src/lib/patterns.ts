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
const match = (x1: number, y1: number, x2: number, y2: number) =>
  `<line data-item x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/><circle cx="${r(x1)}" cy="${r(y1)}" r="3" fill="#B91C1C"/>`;
const dot = (x: number, y: number) => `<circle data-item cx="${r(x * D + D / 2)}" cy="${r(y * D + D / 2)}" r="5" fill="#6D28D9"/>`;
const chair = (x: number, y: number) => `<circle data-item cx="${r(x)}" cy="${r(y)}" r="5.5" fill="#6D28D9"/>`;
const list = (count: number, make: (i: number) => string) => Array.from({ length: count }, (_, i) => make(i)).join('');
/** Stoły zsunięte w rząd: seats krzeseł z każdego boku jednego stołu i po jednym na końcach. */
const tables = (n: number, seats: number) => {
  const w = seats * SEAT;
  return list(n, (i) => `<rect x="${14 + i * w}" y="14" width="${w}" height="26" fill="#FDE68A" stroke="#1F2430" stroke-width="1.5"/>`)
    + list(n * seats, (i) => chair(14 + i * SEAT + SEAT / 2, 6) + chair(14 + i * SEAT + SEAT / 2, 48)) + chair(6, 27) + chair(22 + n * w, 27);
};
const H = U * 0.866;

export const PATTERNS: Pattern[] = [
  { id: 'kwadraty', a: 3, b: 1, intro: 'Z zapałek układamy kwadraty w jednym rzędzie.', things: 'zapałek', width: (n) => n * U, height: () => U,
    draw: (n) => list(n, (i) => match(i * U, 0, (i + 1) * U, 0) + match(i * U, U, (i + 1) * U, U)) + list(n + 1, (i) => match(i * U, 0, i * U, U)) },
  { id: 'trojkaty', a: 2, b: 1, intro: 'Z zapałek układamy trójkąty w jednym rzędzie.', things: 'zapałek', width: (n) => ((n + 1) * U) / 2, height: () => H,
    draw: (n) => { const p = (i: number): [number, number] => [(i * U) / 2, i % 2 ? 0 : H]; return list(n + 1, (i) => match(...p(i), ...p(i + 1))) + list(n, (i) => match(...p(i), ...p(i + 2))); } },
  { id: 'plus', a: 4, b: 1, intro: 'Z kropek układamy znak plus. W każdej następnej figurze ramiona są dłuższe o jedną kropkę.', things: 'kropek', width: (n) => (2 * n + 1) * D, height: (n) => (2 * n + 1) * D,
    draw: (n) => dot(n, n) + list(n, (i) => dot(i, n) + dot(n + 1 + i, n) + dot(n, i) + dot(n, n + 1 + i)) },
  { id: 'litera-t', a: 3, b: 1, intro: 'Z kropek układamy literę T. W każdej następnej figurze ramiona i nóżka są dłuższe o jedną kropkę.', things: 'kropek', width: (n) => (2 * n + 1) * D, height: (n) => (n + 1) * D,
    draw: (n) => dot(n, 0) + list(n, (i) => dot(i, 0) + dot(n + 1 + i, 0) + dot(n, i + 1)) },
  { id: 'litera-l', a: 2, b: -1, intro: 'Z kropek układamy literę L. W każdej następnej figurze oba ramiona są dłuższe o jedną kropkę.', things: 'kropek', width: (n) => n * D, height: (n) => n * D,
    draw: (n) => dot(0, n - 1) + list(n - 1, (i) => dot(0, i) + dot(i + 1, n - 1)) },
  { id: 'stoly', a: 2, b: 2, intro: 'Zsuwamy małe stoły w jeden rząd. Kropki to krzesła.', things: 'krzeseł', width: (n) => n * SEAT + 28, height: () => 54, draw: (n) => tables(n, 1) },
  { id: 'dlugie-stoly', a: 4, b: 2, intro: 'Zsuwamy długie stoły w jeden rząd. Kropki to krzesła.', things: 'krzeseł', width: (n) => 2 * n * SEAT + 28, height: () => 54, draw: (n) => tables(n, 2) },
];

/** Figury 1, 2 i 3 obok siebie, wyrównane do dołu i podpisane. */
export function patternSvg({ things, width, height, draw }: Pattern): string {
  const gap = 14, pad = 8, tall = height(3);
  let x = pad, body = '';
  for (const n of [1, 2, 3]) {
    const slot = Math.max(width(n), 70);
    body += `<g data-figure="${n}" transform="translate(${r(x + (slot - width(n)) / 2)} ${r(pad + tall - height(n))})">${draw(n)}</g>`
      + `<text x="${r(x + slot / 2)}" y="${r(pad + tall + 26)}" text-anchor="middle" font-size="18" fill="#1F2430">figura ${n}</text>`;
    x += slot + gap;
  }
  const w = r(x - gap + pad), h = r(pad + tall + 34);
  return `<svg class="fraction-picture" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="figury 1, 2 i 3 ułożone z ${things}">${body}</svg>`;
}
export const patternById = (id: string): Pattern => PATTERNS.find((p) => p.id === id)!;
