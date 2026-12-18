// Obrazki do działu „Zerówka”: rysowane tutaj jako SVG, żeby wyglądały tak samo na każdym urządzeniu.
// Każda policzalna rzecz ma data-item (testy liczą rzeczy z rysunku, a nie z kodu zadania).

export const INK = '#1F2430';
export const COLORS = { red: '#DC2626', blue: '#2563EB', green: '#15803D', yellow: '#FACC15', violet: '#6D28D9', orange: '#EA580C' } as const;
export type Color = keyof typeof COLORS;
/** Kolory dni i słów w lekcjach klas 1–3 (ramka, jasne tło, napis). Niebieski to --color-mark-3 z tokens.css. */
export const TONES = { fiolet: { bg: '#EDE9FE', fg: '#6D28D9' }, zielony: { bg: '#DCFCE7', fg: '#15803D' }, niebieski: { bg: '#DBEAFE', fg: '#1D4ED8' } } as const;
export type Tone = keyof typeof TONES;

const line = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const eyes = (y = 50, gap = 15) => `<circle cx="${50 - gap}" cy="${y}" r="4.5" fill="${INK}"/><circle cx="${50 + gap}" cy="${y}" r="4.5" fill="${INK}"/>`;

/** Rysunki w polu 100 × 100. */
const ART: Record<string, string> = {
  apple: `<path d="M50 30c-8-8-36-8-36 22 0 24 18 38 28 38 4 0 5-2 8-2s4 2 8 2c10 0 28-14 28-38 0-30-28-30-36-22z" fill="#DC2626" ${line}/><path d="M50 30c0-8 1-13 5-19" fill="none" ${line}/><path d="M56 20c5-11 17-12 25-9-2 9-14 15-25 9z" fill="#15803D" ${line}/>`,
  pear: `<path d="M50 20c-12 0-14 12-16 25-2 11-15 16-15 29 0 12 14 18 31 18s31-6 31-18c0-13-13-18-15-29-2-13-4-25-16-25z" fill="#A3C644" ${line}/><path d="M50 20c0-6 2-10 5-13" fill="none" ${line}/>`,
  ball: `<circle cx="50" cy="50" r="41" fill="#2563EB" ${line}/><path d="M50 9c-22 24-22 58 0 82M50 9c22 24 22 58 0 82M9 50h82" fill="none" stroke="#fff" stroke-width="5"/><circle cx="50" cy="50" r="41" fill="none" ${line}/>`,
  star: `<path d="M50 8l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 40l31-4z" fill="#FACC15" ${line}/>`,
  flower: `<path d="M50 60v34" stroke="#15803D" stroke-width="6"/><path d="M50 84c8-12 20-12 26-10-4 10-14 14-26 10z" fill="#15803D" ${line}/><g fill="#F472B6" ${line}><circle cx="50" cy="19" r="13"/><circle cx="69" cy="33" r="13"/><circle cx="62" cy="55" r="13"/><circle cx="38" cy="55" r="13"/><circle cx="31" cy="33" r="13"/></g><circle cx="50" cy="39" r="11" fill="#FACC15" ${line}/>`,
  fish: `<path d="M66 50l27-22v44z" fill="#EA580C" ${line}/><ellipse cx="42" cy="50" rx="34" ry="24" fill="#FB923C" ${line}/><circle cx="26" cy="44" r="4.5" fill="${INK}"/><path d="M44 34c8 10 8 22 0 32" fill="none" ${line}/>`,
  balloon: `<path d="M50 72c-3 10 5 14 0 24" fill="none" ${line}/><ellipse cx="50" cy="38" rx="27" ry="32" fill="#6D28D9" ${line}/><path d="M44 76l6-7 6 7z" fill="#6D28D9" ${line}/><path d="M36 28c3-6 7-9 12-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  leaf: `<path d="M18 84C6 40 40 12 86 14c2 46-26 80-68 70z" fill="#22A652" ${line}/><path d="M12 92L66 34M38 63V42M38 63h22" fill="none" ${line}/>`,
  car: `<path d="M6 66V36c0-4 3-7 7-7h34l14 19 27 5c4 1 6 4 6 8v5z" fill="#DC2626" ${line}/><path d="M14 37h14v12H14zM34 37h10l9 12H34z" fill="#DBEAFE" ${line}/><circle cx="26" cy="68" r="11" fill="${INK}"/><circle cx="74" cy="68" r="11" fill="${INK}"/><circle cx="26" cy="68" r="4" fill="#fff"/><circle cx="74" cy="68" r="4" fill="#fff"/><circle cx="88" cy="58" r="4.5" fill="#FACC15" stroke="${INK}" stroke-width="2"/>`,
  tree: `<path d="M43 58h14v36H43z" fill="#92400E" ${line}/><path d="M50 8c-16 0-22 10-22 18-12 2-16 12-14 20 2 12 14 16 36 16s34-4 36-16c2-8-2-18-14-20 0-8-6-18-22-18z" fill="#22A652" ${line}/>`,
  house: `<path d="M18 46h64v46H18z" fill="#FDE68A" ${line}/><path d="M8 48L50 10l42 38z" fill="#DC2626" ${line}/><path d="M42 64h18v28H42z" fill="#92400E" ${line}/>`,
  cube: `<path d="M22 26h16v12H22zM62 26h16v12H62z" fill="#0E9AA7" ${line}/><rect x="10" y="36" width="80" height="46" rx="5" fill="#14B8C4" ${line}/>`,
  cat: `<path d="M20 48L16 10l26 16zM80 48l4-38-26 16z" fill="#FB923C" ${line}/><circle cx="50" cy="55" r="36" fill="#FB923C" ${line}/>${eyes()}<path d="M45 62h10l-5 6zM50 68c-2 7-9 7-12 3M50 68c2 7 9 7 12 3M28 62L8 58M28 68L8 72M72 62l20-4M72 68l20 4" fill="none" ${line}/>`,
  dog: `<circle cx="50" cy="52" r="35" fill="#D9A066" ${line}/><path d="M24 26C4 24 4 62 14 72c10 2 14-12 14-26zM76 26c20-2 20 36 10 46-10 2-14-12-14-26z" fill="#7C4A21" ${line}/>${eyes(48)}<ellipse cx="50" cy="62" rx="8" ry="6" fill="${INK}"/><path d="M50 68v5M38 72c6 8 18 8 24 0" fill="none" ${line}/>`,
  bear: `<circle cx="22" cy="26" r="14" fill="#92400E" ${line}/><circle cx="78" cy="26" r="14" fill="#92400E" ${line}/><circle cx="50" cy="55" r="37" fill="#B4652B" ${line}/>${eyes(48)}<ellipse cx="50" cy="68" rx="17" ry="13" fill="#F3D9B1" ${line}/><ellipse cx="50" cy="63" rx="6" ry="4" fill="${INK}"/>`,
  rabbit: `<ellipse cx="34" cy="26" rx="10" ry="24" fill="#E5E7EB" ${line}/><ellipse cx="66" cy="26" rx="10" ry="24" fill="#E5E7EB" ${line}/><ellipse cx="34" cy="28" rx="4" ry="15" fill="#F9A8D4"/><ellipse cx="66" cy="28" rx="4" ry="15" fill="#F9A8D4"/><circle cx="50" cy="66" r="29" fill="#F3F4F6" ${line}/>${eyes(62, 11)}<path d="M46 71h8l-4 5z" fill="#F472B6" ${line}/><path d="M50 76v6" ${line}/>`,
  frog: `<circle cx="28" cy="28" r="15" fill="#65C466" ${line}/><circle cx="72" cy="28" r="15" fill="#65C466" ${line}/><ellipse cx="50" cy="58" rx="41" ry="32" fill="#65C466" ${line}/><circle cx="28" cy="27" r="6" fill="${INK}"/><circle cx="72" cy="27" r="6" fill="${INK}"/><path d="M26 64c12 14 36 14 48 0" fill="none" ${line}/>`,
  pig: `<path d="M18 40L16 12l24 12zM82 40l2-28-24 12z" fill="#F9A8D4" ${line}/><circle cx="50" cy="54" r="37" fill="#FBC4DD" ${line}/>${eyes(46, 17)}<ellipse cx="50" cy="64" rx="16" ry="11" fill="#F472B6" ${line}/><circle cx="44" cy="64" r="3" fill="${INK}"/><circle cx="56" cy="64" r="3" fill="${INK}"/>`,
  duck: `<circle cx="44" cy="46" r="34" fill="#FACC15" ${line}/><path d="M70 44c10-6 22-2 26 6-6 8-18 10-28 6z" fill="#EA580C" ${line}/><circle cx="52" cy="38" r="5" fill="${INK}"/><path d="M22 74c10 16 34 16 44 0" fill="none" ${line}/><path d="M36 12c2-6 8-8 12-6" fill="none" ${line}/>`,
  mouse: `<circle cx="22" cy="30" r="20" fill="#9CA3AF" ${line}/><circle cx="78" cy="30" r="20" fill="#9CA3AF" ${line}/><circle cx="22" cy="30" r="11" fill="#F9A8D4"/><circle cx="78" cy="30" r="11" fill="#F9A8D4"/><path d="M50 90c-20 0-31-18-31-32 0-16 14-26 31-26s31 10 31 26c0 14-11 32-31 32z" fill="#C3C8D0" ${line}/>${eyes(56, 12)}<circle cx="50" cy="76" r="6" fill="#F472B6" ${line}/>`,
  lion: `<circle cx="50" cy="50" r="45" fill="#B45309" ${line}/><circle cx="50" cy="52" r="30" fill="#FBBF24" ${line}/>${eyes(46, 12)}<path d="M44 58h12l-6 7z" fill="${INK}"/><path d="M50 65c-2 8-10 7-12 3M50 65c2 8 10 7 12 3" fill="none" ${line}/>`,
  sun: `<g stroke="#F59E0B" stroke-width="7" stroke-linecap="round"><path d="M50 5v12M50 83v12M5 50h12M83 50h12M18 18l9 9M73 73l9 9M82 18l-9 9M27 73l-9 9"/></g><circle cx="50" cy="50" r="25" fill="#FACC15" ${line}/>`,
  moon: `<path d="M64 10C34 12 16 34 20 58c4 22 28 36 54 26-22-4-32-20-32-38 0-16 8-28 22-36z" fill="#FDE68A" ${line}/>`,
  can: `<path d="M20 20v60c0 7 13 12 30 12s30-5 30-12V20z" fill="#DC2626" ${line}/><path d="M20 40c0 7 13 12 30 12s30-5 30-12v24c0 7-13 12-30 12s-30-5-30-12z" fill="#fff" ${line}/><ellipse cx="50" cy="20" rx="30" ry="11" fill="#D1D5DB" ${line}/>`,
  box: `<path d="M8 36l20-18h64L72 36z" fill="#E7B77A" ${line}/><path d="M72 36l20-18v42L72 80z" fill="#B9823F" ${line}/><path d="M8 36h64v44H8z" fill="#D29B57" ${line}/><path d="M34 36h12v18H34z" fill="#F5E3C8" ${line}/>`,
  wafer: `<path d="M50 96L24 42h52z" fill="#E0A458" ${line}/><path d="M36 42l22 38M50 42l14 24M64 42L42 80M50 42L36 66" fill="none" stroke="#92400E" stroke-width="2"/><path d="M22 44c-4-40 60-40 56 0z" fill="#FBC4DD" ${line}/>`,
  hat: `<path d="M50 8L20 86c14 8 46 8 60 0z" fill="#6D28D9" ${line}/><circle cx="50" cy="10" r="7" fill="#FACC15" ${line}/><circle cx="46" cy="44" r="4" fill="#FACC15"/><circle cx="58" cy="62" r="4" fill="#FACC15"/><circle cx="38" cy="70" r="4" fill="#FACC15"/>`,
  die: `<path d="M12 34L34 12h54L66 34z" fill="#fff" ${line}/><path d="M66 34l22-22v54L66 88z" fill="#E5E7EB" ${line}/><path d="M12 34h54v54H12z" fill="#fff" ${line}/><g fill="${INK}"><circle cx="26" cy="48" r="5"/><circle cx="52" cy="74" r="5"/><circle cx="39" cy="61" r="5"/></g>`,
  book: `<path d="M8 66l18-16h66L74 66z" fill="#2563EB" ${line}/><path d="M74 66l18-16v18L74 84z" fill="#F3F4F6" ${line}/><path d="M8 66h66v18H8z" fill="#1D4ED8" ${line}/>`,
  candle: `<path d="M50 6c8 10 8 18 0 20-8-2-8-10 0-20z" fill="#FACC15" ${line}/><path d="M50 26v10" ${line}/><path d="M32 42v44c0 4 8 7 18 7s18-3 18-7V42z" fill="#93C5FD" ${line}/><ellipse cx="50" cy="42" rx="18" ry="7" fill="#DBEAFE" ${line}/>`,
  orange: `<circle cx="50" cy="54" r="38" fill="#FB923C" ${line}/><path d="M50 18c4-10 16-12 22-9-2 9-12 14-22 9z" fill="#15803D" ${line}/><g fill="#C2410C"><circle cx="36" cy="46" r="2"/><circle cx="58" cy="40" r="2"/><circle cx="64" cy="62" r="2"/><circle cx="42" cy="70" r="2"/></g>`,
};

export interface Item {
  id: string;
  /** mianownik i biernik, l. poj. */
  one: string; acc: string;
  /** dopełniacz i narzędnik, l. poj. */
  gen: string; instr: string;
  /** mianownik i dopełniacz, l. mn. */
  few: string; many: string;
}
const item = (id: string, one: string, acc: string, gen: string, instr: string, few: string, many: string): Item => ({ id, one, acc, gen, instr, few, many });

export const THINGS: Item[] = [
  item('apple', 'jabłko', 'jabłko', 'jabłka', 'jabłkiem', 'jabłka', 'jabłek'),
  item('pear', 'gruszka', 'gruszkę', 'gruszki', 'gruszką', 'gruszki', 'gruszek'),
  item('ball', 'piłka', 'piłkę', 'piłki', 'piłką', 'piłki', 'piłek'),
  item('star', 'gwiazdka', 'gwiazdkę', 'gwiazdki', 'gwiazdką', 'gwiazdki', 'gwiazdek'),
  item('flower', 'kwiatek', 'kwiatek', 'kwiatka', 'kwiatkiem', 'kwiatki', 'kwiatków'),
  item('fish', 'rybka', 'rybkę', 'rybki', 'rybką', 'rybki', 'rybek'),
  item('balloon', 'balon', 'balon', 'balonu', 'balonem', 'balony', 'balonów'),
  item('leaf', 'listek', 'listek', 'listka', 'listkiem', 'listki', 'listków'),
  item('car', 'samochód', 'samochód', 'samochodu', 'samochodem', 'samochody', 'samochodów'),
  item('cube', 'klocek', 'klocek', 'klocka', 'klockiem', 'klocki', 'klocków'),
];
export const ANIMALS: Item[] = [
  item('cat', 'kot', 'kota', 'kota', 'kotem', 'koty', 'kotów'),
  item('dog', 'pies', 'psa', 'psa', 'psem', 'psy', 'psów'),
  item('bear', 'miś', 'misia', 'misia', 'misiem', 'misie', 'misiów'),
  item('rabbit', 'królik', 'królika', 'królika', 'królikiem', 'króliki', 'królików'),
  item('frog', 'żaba', 'żabę', 'żaby', 'żabą', 'żaby', 'żab'),
  item('pig', 'świnka', 'świnkę', 'świnki', 'świnką', 'świnki', 'świnek'),
  item('duck', 'kaczka', 'kaczkę', 'kaczki', 'kaczką', 'kaczki', 'kaczek'),
  item('mouse', 'myszka', 'myszkę', 'myszki', 'myszką', 'myszki', 'myszek'),
  item('lion', 'lew', 'lwa', 'lwa', 'lwem', 'lwy', 'lwów'),
];
export const itemById = (id: string): Item => [...THINGS, ...ANIMALS].find((entry) => entry.id === id)!;

export const svg = (width: number, height: number, body: string, label = 'rysunek do zadania') =>
  `<svg class="kid-picture" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">${body}</svg>`;

export interface PutOptions { flip?: boolean; crossed?: boolean; faded?: boolean; extra?: string }

/** Rzecz w kwadracie o boku size, lewy górny róg w (x, y). */
export function put(id: string, x: number, y: number, size: number, options: PutOptions = {}): string {
  const scale = size / 100;
  const art = options.flip ? `<g transform="translate(100 0) scale(-1 1)">${ART[id]}</g>` : ART[id];
  const cross = options.crossed ? '<path d="M8 92L92 8" stroke="#B91C1C" stroke-width="10" stroke-linecap="round"/>' : '';
  return `<g data-item="${id}"${options.crossed ? ' data-crossed="1"' : ''}${options.flip ? ' data-flip="1"' : ''}${options.faded ? ' opacity="0.45"' : ''}${options.extra ?? ''} transform="translate(${x} ${y}) scale(${scale})">${art}${cross}</g>`;
}

export const text = (value: string | number, x: number, y: number, size: number, options: { color?: string; weight?: number; family?: string; extra?: string } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${options.weight ?? 700}" text-anchor="middle" dominant-baseline="central" fill="${options.color ?? INK}" font-family="${options.family ?? 'var(--font-heading)'}"${options.extra ?? ''}>${value}</text>`;

/** Jedna rzecz jako osobny obrazek (np. przycisk odpowiedzi). */
export const single = (id: string, size = 84, label = itemById(id)?.one ?? id, options: PutOptions = {}) => svg(size, size, put(id, 0, 0, size, options), label);

/** Rzeczy w rzędach po perRow. numbers: pod każdą kolejna liczba (do rozwiązania). */
export function rows(ids: string[], options: { perRow?: number; size?: number; numbers?: boolean; crossed?: number; label?: string } = {}): string {
  const perRow = options.perRow ?? 5, size = options.size ?? 60, gap = 10, below = options.numbers ? 26 : 0;
  const width = Math.max(1, Math.min(ids.length, perRow)) * (size + gap) + gap, height = Math.max(1, Math.ceil(ids.length / perRow)) * (size + gap + below) + gap;
  const body = ids.map((id, index) => {
    const x = gap + (index % perRow) * (size + gap), y = gap + Math.floor(index / perRow) * (size + gap + below);
    return put(id, x, y, size, { crossed: index >= ids.length - (options.crossed ?? 0) }) + (options.numbers ? text(index + 1, x + size / 2, y + size + 14, 22, { color: '#6D28D9' }) : '');
  }).join('');
  return svg(width, height, body, options.label);
}

/** Rzeczy rozrzucone: cells to numery pól siatki cols × rowCount, jitter przesuwa w obrębie pola. */
export function scattered(ids: string[], cells: number[], jitter: number[], options: { cols?: number; rowCount?: number; size?: number; label?: string } = {}): string {
  const cols = options.cols ?? 5, rowCount = options.rowCount ?? 3, size = options.size ?? 56, cell = size + 18;
  const body = ids.map((id, index) => put(id, (cells[index]! % cols) * cell + jitter[index * 2]! * 18, Math.floor(cells[index]! / cols) * cell + jitter[index * 2 + 1]! * 18, size)).join('');
  return svg(cols * cell, rowCount * cell, body, options.label);
}

/** Pole z kratkami po 5 w rzędzie, filled pierwszych z kropką. */
export function frame(filled: number, cells = 10, color: Color = 'violet', second?: { from: number; color: Color }): string {
  const size = 46, count = Math.ceil(cells / 5);
  let body = '';
  for (let i = 0; i < cells; i++) {
    const x = 2 + (i % 5) * size, y = 2 + Math.floor(i / 5) * size + (i >= 10 ? 12 : 0);
    body += `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    if (i < filled) body += `<circle data-item="dot" cx="${x + size / 2}" cy="${y + size / 2}" r="16" fill="${COLORS[second && i >= second.from ? second.color : color]}" ${line}/>`;
    else body += `<g data-empty="1"></g>`;
  }
  return svg(5 * size + 4, count * size + 4 + (cells > 10 ? 12 : 0), body, 'ramka z kropkami');
}

/** Patyczki: pełne pęczki po 5 i luźne. */
export function sticks(bundles: number, loose: number): string {
  let body = '', x = 8;
  const stick = (at: number) => `<rect data-item="stick" x="${at}" y="8" width="8" height="84" rx="4" fill="#E0A458" stroke="${INK}" stroke-width="2"/>`;
  for (let b = 0; b < bundles; b++) {
    for (let i = 0; i < 5; i++) body += stick(x + i * 9);
    body += `<rect data-bundle="1" x="${x - 3}" y="44" width="50" height="12" rx="4" fill="#DC2626" stroke="${INK}" stroke-width="2"/>`;
    x += 66;
  }
  for (let i = 0; i < loose; i++) { body += stick(x); x += 20; }
  return svg(x + 4, 100, body, 'patyczki');
}

const PIPS: Record<number, [number, number][]> = {
  0: [], 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 24], [28, 50], [28, 76], [72, 24], [72, 50], [72, 76]],
};
const pips = (n: number, x: number, y: number, size: number) => PIPS[n]!.map(([px, py]) => `<circle data-item="pip" cx="${x + (px * size) / 100}" cy="${y + (py * size) / 100}" r="${size * 0.09}" fill="${INK}"/>`).join('');
export const dice = (values: number[], size = 84) => svg(values.length * (size + 16) - 8, size + 8, values.map((n, i) =>
  `<rect x="${4 + i * (size + 16)}" y="4" width="${size}" height="${size}" rx="16" fill="#fff" stroke="${INK}" stroke-width="3"/>${pips(n, 4 + i * (size + 16), 4, size)}`).join(''), 'kostka do gry');

export const dominoBody = (a: number, b: number, x: number, y: number, size = 56) =>
  `<rect x="${x}" y="${y}" width="${size * 2}" height="${size}" rx="9" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${x + size} ${y + 6}v${size - 12}" ${line}/>${pips(a, x, y, size)}${pips(b, x + size, y, size)}`;
export const domino = (a: number, b: number, size = 56) => svg(size * 2 + 6, size + 6, dominoBody(a, b, 3, 3, size), `domino: ${a} i ${b}`);
/** Łańcuch domina, null to puste miejsce ze znakiem zapytania. */
export const dominoChain = (tiles: ([number, number] | null)[], size = 48) => svg(tiles.length * (size * 2 + 6) + 4, size + 6, tiles.map((tile, i) => {
  const x = 3 + i * (size * 2 + 6);
  return tile ? dominoBody(tile[0], tile[1], x, 3, size)
    : `<rect x="${x}" y="3" width="${size * 2}" height="${size}" rx="9" fill="#EDE9FE" stroke="#6D28D9" stroke-width="3" stroke-dasharray="7 6"/>${text('?', x + size, 3 + size / 2, 34, { color: '#6D28D9' })}`;
}).join(''), 'rząd kostek domina');

/** Kratki z liczbami albo słowami, null to znak zapytania. */
export function boxes(values: (string | number | null)[], options: { width?: number; mark?: number; size?: number; tones?: Record<number, Tone> } = {}): string {
  const width = options.width ?? 58, height = 58, size = options.size ?? 28;
  return svg(values.length * width + 4, height + 4, values.map((value, i) => {
    const x = 2 + i * width, name = options.tones?.[i] ?? (value === null || options.mark === i ? 'fiolet' : undefined), tone = name && TONES[name];
    return `<rect${value === null ? '' : ` data-cell="${value}"`} x="${x}" y="2" width="${width}" height="${height}" fill="${tone ? tone.bg : '#fff'}" stroke="${tone ? tone.fg : INK}" stroke-width="${tone ? 3 : 2}"/>${text(value ?? '?', x + width / 2, 2 + height / 2, size, { color: tone ? tone.fg : INK })}`;
  }).join(''), 'rząd kratek');
}

/** Cyfra jako obrazek, mirrored: odbita jak w lustrze. */
export const digit = (n: number, options: { mirrored?: boolean; size?: number } = {}) => {
  const size = options.size ?? 84, t = text(n, 0, 2, size * 0.85);
  return svg(size, size, `<g${options.mirrored ? ' data-mirrored="1"' : ''} data-digit="${n}" transform="translate(${size / 2} ${size / 2})${options.mirrored ? ' scale(-1 1)' : ''}">${t}</g>`, options.mirrored ? `cyfra ${n} odwrócona` : `cyfra ${n}`);
};

/** Ruchy przy pisaniu cyfry (pole 100 × 140). */
const STROKES: string[][] = [
  ['M50 18C18 18 18 122 50 122C82 122 82 18 50 18'],
  ['M30 46L60 18L60 122'],
  ['M26 46C26 8 76 8 76 44C76 70 42 92 24 122L80 122'],
  ['M28 30C40 8 76 14 74 42C73 60 58 66 46 66C62 66 80 74 78 96C76 126 34 130 24 106'],
  ['M50 18L22 86L82 86', 'M64 56L64 124'],
  ['M36 20L31 62C52 48 80 60 78 90C76 124 36 130 24 108', 'M36 20L82 20'],
  ['M66 18C36 40 24 70 24 92C24 132 78 132 78 94C78 62 34 62 26 88'],
  ['M24 20L78 20L44 122', 'M38 70L74 70'],
  ['M72 36C68 10 30 12 32 40C34 66 78 66 78 96C78 130 24 130 24 96C24 68 70 64 72 36'],
  ['M74 44C72 10 26 10 26 44C26 78 74 76 74 44C76 80 66 110 42 122'],
];
/** Cyfry z pętlą: grot w połowie drogi, bo start i koniec są w tym samym miejscu. Zawsze w dół. */
const WAY: Partial<Record<number, [number, number]>> = { 0: [26, 70], 8: [32, 42], 9: [26, 44] };
export function writing(n: number): string {
  const strokes = STROKES[n]!;
  const lines = strokes.map((d) => `<path d="${d}" fill="none" stroke="#C4B5FD" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#6D28D9" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"${WAY[n] && n !== 9 ? '' : ' marker-end="url(#grot)"'}/>`);
  const way = WAY[n], half = way ? `<path d="M${way[0] - 9} ${way[1] - 8}h18l-9 17z" fill="#6D28D9"/>` : '';
  const dots = strokes.map((d, i) => {
    const [, x, y] = d.match(/^M(\d+) (\d+)/)!.map(Number);
    // W piątce oba ruchy zaczynają się w jednym miejscu, więc druga kropka stoi obok pierwszej.
    const at = i > 0 && strokes[0]!.startsWith(`M${x} ${y}L`) ? x! + 21 : x!;
    return `<circle data-start="${i + 1}" cx="${at}" cy="${y}" r="10" fill="#15803D"/>${text(i + 1, at, y! + 1, 14, { color: '#fff' })}`;
  });
  // Najpierw wszystkie linie, potem kropki startu na wierzchu.
  return svg(110, 148, `<defs><marker id="grot" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="#6D28D9"/></marker></defs><g transform="translate(4 4)">${lines.join('')}${half}${dots.join('')}</g>`, `jak pisać cyfrę ${n}`);
}

export const arrow = (direction: 'left' | 'right' | 'up' | 'down', size = 76) => {
  const turn = { right: 0, down: 90, left: 180, up: 270 }[direction];
  const name = { left: 'w lewo', right: 'w prawo', up: 'w górę', down: 'w dół' }[direction];
  return svg(size, size, `<g data-direction="${direction}" transform="scale(${size / 100}) rotate(${turn} 50 50)"><path d="M10 38h44V16l38 34-38 34V62H10z" fill="#6D28D9" ${line}/></g>`, `strzałka ${name}`);
};

/** Figury płaskie. Wierzchołki w polu 100 × 100. */
export type Shape = 'circle' | 'square' | 'rect' | 'triangle';
export const SHAPES: Record<Shape, { one: string; few: string; many: string }> = {
  circle: { one: 'koło', few: 'koła', many: 'kół' },
  square: { one: 'kwadrat', few: 'kwadraty', many: 'kwadratów' },
  rect: { one: 'prostokąt', few: 'prostokąty', many: 'prostokątów' },
  triangle: { one: 'trójkąt', few: 'trójkąty', many: 'trójkątów' },
};
const TRIANGLES = ['50,10 92,86 8,86', '14,12 88,86 14,86', '30,14 94,70 8,84'];
export function shapeBody(kind: Shape, color: string, options: { turn?: number; variant?: number; scale?: number; x?: number; y?: number } = {}): string {
  const s = options.scale ?? 1, paint = `fill="${color}" ${line}`;
  const form = kind === 'circle' ? `<circle cx="50" cy="50" r="40" ${paint}/>`
    : kind === 'square' ? `<rect x="16" y="16" width="68" height="68" ${paint}/>`
      : kind === 'rect' ? `<rect x="6" y="28" width="88" height="44" ${paint}/>`
        : `<polygon points="${TRIANGLES[options.variant ?? 0]}" ${paint}/>`;
  return `<g data-shape="${kind}" transform="translate(${options.x ?? 0} ${options.y ?? 0}) scale(${s}) translate(50 50) scale(${options.turn ? 0.86 : 1}) rotate(${options.turn ?? 0}) translate(-50 -50)">${form}</g>`;
}
export const shape = (kind: Shape, color: Color, options: { turn?: number; variant?: number; size?: number; label?: string } = {}) => {
  const size = options.size ?? 84;
  return svg(size, size, shapeBody(kind, COLORS[color], { ...options, scale: size / 100 }), options.label ?? SHAPES[kind].one);
};

export type Solid = 'sphere' | 'cube' | 'cuboid' | 'cylinder' | 'cone';
export const SOLIDS: Record<Solid, { one: string; acc: string }> = {
  sphere: { one: 'kula', acc: 'kulę' }, cube: { one: 'sześcian', acc: 'sześcian' }, cuboid: { one: 'prostopadłościan', acc: 'prostopadłościan' },
  cylinder: { one: 'walec', acc: 'walec' }, cone: { one: 'stożek', acc: 'stożek' },
};
export function solid(kind: Solid, color: Color, size = 92): string {
  const c = COLORS[color], shade = `fill="#000" fill-opacity="0.18"`;
  const art: Record<Solid, string> = {
    sphere: `<circle cx="50" cy="50" r="40" fill="${c}" ${line}/><ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 5"/><circle cx="36" cy="32" r="8" fill="#fff" fill-opacity="0.6"/>`,
    cube: `<path d="M14 36L36 14h50L64 36zM64 36l22-22v50L64 86zM14 36h50v50H14z" fill="${c}" ${line}/><path d="M64 36l22-22v50L64 86z" ${shade}/>`,
    cuboid: `<path d="M4 46l18-16h74L78 46zM78 46l18-16v28L78 76zM4 46h74v30H4z" fill="${c}" ${line}/><path d="M78 46l18-16v28L78 76z" ${shade}/>`,
    cylinder: `<path d="M24 20v60c0 7 12 12 26 12s26-5 26-12V20z" fill="${c}" ${line}/><ellipse cx="50" cy="20" rx="26" ry="11" fill="${c}" ${line}/><ellipse cx="50" cy="20" rx="26" ry="11" fill="#fff" fill-opacity="0.35"/>`,
    cone: `<path d="M50 8L18 80c4 8 16 12 32 12s28-4 32-12z" fill="${c}" ${line}/><path d="M18 80c4-8 16-11 32-11s28 3 32 11" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 5"/>`,
  };
  return svg(size, size, `<g data-solid="${kind}" transform="scale(${size / 100})">${art[kind]}</g>`, SOLIDS[kind].one);
}

export type Cell = [number, number];
/** Figura z kwadracików: [kolumna, wiersz]. */
export function tiles(cells: Cell[], color: Color = 'violet', size = 30, options: { cols?: number; rowCount?: number; ghost?: Cell[]; label?: string } = {}): string {
  const all = [...cells, ...(options.ghost ?? [])];
  const cols = options.cols ?? Math.max(...all.map(([x]) => x)) + 1, rowCount = options.rowCount ?? Math.max(...all.map(([, y]) => y)) + 1;
  const body = (options.ghost ?? []).map(([x, y]) => `<rect data-ghost="1" x="${2 + x * size}" y="${2 + y * size}" width="${size}" height="${size}" fill="#fff" stroke="#9CA3AF" stroke-width="2" stroke-dasharray="4 4"/>`).join('')
    + cells.map(([x, y]) => `<rect data-tile="${x},${y}" x="${2 + x * size}" y="${2 + y * size}" width="${size}" height="${size}" fill="${COLORS[color]}" stroke="#fff" stroke-width="2"/>`).join('');
  return svg(cols * size + 4, rowCount * size + 4, body, options.label ?? 'figura z kwadracików');
}

/** Siatka z pokolorowanymi polami, axis: linia złożenia w połowie. */
export function pattern(cells: Cell[], cols: number, rowCount: number, color: Color, options: { axis?: boolean; size?: number; label?: string } = {}): string {
  const size = options.size ?? 24;
  let body = '';
  for (let y = 0; y < rowCount; y++) for (let x = 0; x < cols; x++) {
    const on = cells.some(([cx, cy]) => cx === x && cy === y);
    body += `<rect${on ? ` data-tile="${x},${y}"` : ''} x="${2 + x * size}" y="${6 + y * size}" width="${size}" height="${size}" fill="${on ? COLORS[color] : '#fff'}" stroke="#C9C2B0" stroke-width="1.5"/>`;
  }
  if (options.axis) body += `<path d="M${2 + (cols * size) / 2} 0v${rowCount * size + 12}" stroke="#B91C1C" stroke-width="3" stroke-dasharray="7 5"/>`;
  return svg(cols * size + 4, rowCount * size + 12, body, options.label ?? 'wzór na kratkach');
}

/** Ołówek o długości length jednostek, start w jednostce from. */
export const pencilBody = (length: number, color: string, x: number, y: number, unit: number) => {
  const w = length * unit;
  return `<g data-pencil="${length}" transform="translate(${x} ${y})"><path d="M0 4h10v20H0z" fill="#F9A8D4" ${line}/><path d="M10 4h${w - 30}v20H10z" fill="${color}" ${line}/><path d="M${w - 20} 4L${w} 14L${w - 20} 24z" fill="#F3D9B1" ${line}/><path d="M${w - 7} 10.5L${w} 14L${w - 7} 17.5z" fill="${INK}"/></g>`;
};
export const pencil = (length: number, color: Color, total: number, unit = 24, label = 'ołówek') => svg(total * unit + 6, 32, pencilBody(length, COLORS[color], 3, 2, unit), label);
export const brick = (x: number, y: number, unit: number) => `<rect data-unit="1" x="${x}" y="${y}" width="${unit}" height="22" rx="3" fill="#14B8C4" stroke="${INK}" stroke-width="2"/>`;

/** Huśtawka: tilt −1 lewa strona niżej, 1 prawa niżej, 0 równo. */
export function seesaw(left: string, right: string, tilt: -1 | 0 | 1): string {
  const turn = tilt * 12;
  return svg(250, 150, `<path d="M125 92L104 142h42z" fill="#92400E" ${line}/><g data-tilt="${tilt}" transform="rotate(${turn} 125 92)"><rect x="12" y="86" width="226" height="10" rx="5" fill="#E0A458" ${line}/>${put(left, 18, 26, 60)}${put(right, 172, 26, 60)}</g>`, 'huśtawka');
}

/** Waga w równowadze: rzecz po lewej, klocki po prawej. */
export function balance(id: string, blocks: number): string {
  const stack = Array.from({ length: blocks }, (_, i) => `<rect data-block="1" x="${168 + (i % 3) * 24}" y="${72 - Math.floor(i / 3) * 20}" width="22" height="18" rx="3" fill="#14B8C4" stroke="${INK}" stroke-width="2"/>`).join('');
  return svg(260, 140, `<path d="M126 60h8v62h-8zM96 122h68v10H96z" fill="#92400E" ${line}/><path d="M60 94h140" ${line}/><path d="M22 92h80l-10 14H32zM160 92h84l-10 14h-64z" fill="#D1D5DB" ${line}/>${put(id, 30, 28, 62)}${stack}`, 'waga w równowadze');
}

/** Monety i banknoty w złotych. */
export function money(value: number, size = 76): string {
  const body = value < 10
    ? `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 3}" fill="${value === 2 ? '#E3B23C' : '#D1D5DB'}" ${line}/>${value === 1 ? '' : `<circle cx="${size / 2}" cy="${size / 2}" r="${size * 0.32}" fill="${value === 2 ? '#E5E7EB' : '#E3B23C'}" stroke="${INK}" stroke-width="1.5"/>`}${text(value, size / 2, size / 2 - 6, size * 0.36)}${text('zł', size / 2, size / 2 + size * 0.2, size * 0.19)}`
    : `<rect x="3" y="10" width="${size * 1.7 - 6}" height="${size - 20}" rx="5" fill="${({ 10: '#C9B08A', 20: '#D8B4CF', 50: '#A9BFE3', 100: '#A8CFA3' } as Record<number, string>)[value]}" ${line}/>${text(`${value} zł`, size * 0.85, size / 2, size * 0.36)}`;
  return `<g data-money="${value}">${body}</g>`;
}
export const moneyWidth = (value: number, size = 76) => (value < 10 ? size : size * 1.7);
export function coins(values: number[], size = 76): string {
  let x = 0;
  const body = values.map((value) => { const g = `<g transform="translate(${x} 0)">${money(value, size)}</g>`; x += moneyWidth(value, size) + 6; return g; }).join('');
  return svg(x, size, body, values.map((value) => `${value} zł`).join(' i '));
}

/** Drzewo w czterech porach roku. */
export type Season = 'wiosna' | 'lato' | 'jesień' | 'zima';
export function season(name: Season, size = 110): string {
  const crown = (fill: string) => `<path d="M50 10c-16 0-22 10-22 18-12 2-16 12-14 20 2 12 14 16 36 16s34-4 36-16c2-8-2-18-14-20 0-8-6-18-22-18z" fill="${fill}" ${line}/>`;
  const dots = (fill: string, r = 4) => [[30, 42], [46, 26], [62, 34], [72, 48], [50, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`).join('');
  const branches = `<path d="M50 62V24M50 46L28 26M50 46l22-20M50 34L40 18M50 34l10-16" fill="none" stroke="#92400E" stroke-width="6" stroke-linecap="round"/>`;
  const trunk = '<path d="M43 56h14v34H43z" fill="#92400E"/>';
  const ground = (fill: string) => `<rect x="0" y="86" width="100" height="14" fill="${fill}"/>`;
  const art: Record<Season, string> = {
    wiosna: `${ground('#86EFAC')}${trunk}${crown('#BBF7D0')}${dots('#F9A8D4', 6)}<g fill="#F472B6"><circle cx="16" cy="88" r="4"/><circle cx="84" cy="90" r="4"/></g>`,
    lato: `${ground('#4ADE80')}${trunk}${crown('#15803D')}${dots('#DC2626', 5)}<circle cx="87" cy="14" r="8" fill="#FACC15" ${line}/>`,
    'jesień': `${ground('#D9A066')}${trunk}${crown('#EA580C')}${dots('#FACC15', 5)}<g fill="#EA580C" stroke="${INK}" stroke-width="1.5"><circle cx="16" cy="90" r="5"/><circle cx="30" cy="94" r="5"/><circle cx="78" cy="91" r="5"/></g>`,
    zima: `${ground('#F3F4F6')}${trunk}${branches}<g fill="#fff" stroke="#93C5FD" stroke-width="2"><circle cx="14" cy="16" r="4"/><circle cx="82" cy="14" r="4"/><circle cx="90" cy="46" r="4"/><circle cx="10" cy="54" r="4"/><circle cx="30" cy="70" r="4"/><circle cx="74" cy="70" r="4"/></g>`,
  };
  return svg(size, size, `<rect x="1" y="1" width="${size - 2}" height="${size - 2}" rx="10" fill="#DBEAFE"/><g transform="scale(${size / 100})">${art[name]}</g>`, name);
}

/** Niebo o różnych porach dnia. */
export type DayPart = 'rano' | 'w południe' | 'wieczorem' | 'w nocy';
/** Niebo ma też dwie pory z klas 1–3. */
export type SkyPart = DayPart | 'przed południem' | 'po południu';
export function sky(part: SkyPart, size = 100): string {
  const look: Record<SkyPart, [string, string]> = {
    rano: ['#FEF3C7', `<circle cx="28" cy="72" r="18" fill="#FACC15" ${line}/><path d="M0 74h100v26H0z" fill="#4ADE80"/>`],
    'przed południem': ['#DBEAFE', `<circle cx="38" cy="40" r="17" fill="#FACC15" ${line}/><path d="M0 74h100v26H0z" fill="#4ADE80"/>`],
    'po południu': ['#BAE6FD', `<circle cx="66" cy="42" r="17" fill="#FACC15" ${line}/><path d="M0 74h100v26H0z" fill="#4ADE80"/>`],
    'w południe': ['#BFDBFE', `<circle cx="50" cy="26" r="17" fill="#FACC15" ${line}/><path d="M0 74h100v26H0z" fill="#4ADE80"/>`],
    wieczorem: ['#FDBA74', `<circle cx="76" cy="74" r="18" fill="#EA580C" ${line}/><path d="M0 74h100v26H0z" fill="#3F7D4E"/>`],
    'w nocy': ['#1E2A52', `<path d="M60 14c-16 2-24 14-22 26s14 20 28 14c-12-2-16-10-16-20 0-8 4-16 10-20z" fill="#FDE68A"/><g fill="#fff"><circle cx="18" cy="20" r="2.5"/><circle cx="82" cy="18" r="2.5"/><circle cx="84" cy="52" r="2.5"/><circle cx="16" cy="56" r="2.5"/></g><path d="M0 74h100v26H0z" fill="#16213D"/>`],
  };
  return svg(size, size, `<clipPath id="niebo"><rect width="100" height="100" rx="10"/></clipPath><g transform="scale(${size / 100})" clip-path="url(#niebo)"><rect width="100" height="100" fill="${look[part][0]}"/>${look[part][1]}</g>`, part);
}
