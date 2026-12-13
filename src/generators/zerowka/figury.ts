// Zerówka, dział „Figury”. Opis poziomów: docs/content.md, „Blok: Zerówka”.
import { COLORS, INK, pattern, put, shape, shapeBody, SHAPES, single, solid, SOLIDS, svg, text, THINGS, tiles, type Cell, type Color, type Shape, type Solid } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { countTo, countWord, numberOptions, pick, range, sample, shuffle, type PictureDraft, type PictureLevels, type PictureOption } from './picture-task';

const line = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const PAINTS: Color[] = ['red', 'blue', 'green', 'violet', 'orange'];

// ---- 1. Układanki z kwadracików ----
/** Każdy kształt inny także po obróceniu i odbiciu, żeby odpowiedź była jedna. */
export const PIECES: Cell[][] = [
  [[0, 0], [1, 0]],
  [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [3, 0]],
  [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]], [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]], [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]], [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2]], [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
];
const tileOption = (cells: Cell[], id: string, color: Color): PictureOption => ({ id, label: `figura z ${cells.length} kwadracików`, svg: tiles(cells, color, 24, { label: `figura z ${cells.length} kwadracików` }) });
function countTiles(random: RandomSource): PictureDraft {
  const cells = pick(random, PIECES), n = cells.length;
  return { prompt: 'Z ilu kwadracików jest ta figura?', picture: tiles(cells, pick(random, PAINTS), 46), options: numberOptions(random, n, 1, 7), answers: [String(n)], explain: `Dotykaj kwadracików rząd po rzędzie i licz: ${countTo(n)}.` };
}
function samePiece(random: RandomSource): PictureDraft {
  const [cells, ...others] = sample(random, PIECES.filter(({ length }) => length >= 3), 4), color = pick(random, PAINTS);
  return {
    prompt: 'Znajdź taką samą figurę.', picture: tiles(cells!, color, 34), options: shuffle(random, [tileOption(cells!, 'ok', color), ...others.map((other, i) => tileOption(other, String(i), color))]), answers: ['ok'],
    explain: `Policz kwadraciki w każdym rzędzie. Ta figura ma ich razem ${cells!.length} i tak samo muszą być ułożone.`,
  };
}
function missingPiece(random: RandomSource): PictureDraft {
  const [cols, rowCount] = pick(random, [[3, 3], [4, 3], [4, 2]] as const);
  const size = ([w, h]: [number, number]) => w <= cols && h <= rowCount;
  const box = (cells: Cell[]): [number, number] => [Math.max(...cells.map(([x]) => x)) + 1, Math.max(...cells.map(([, y]) => y)) + 1];
  const piece = pick(random, PIECES.filter((cells) => cells.length >= 2 && cells.length <= 5 && size(box(cells)))), [w, h] = box(piece);
  const dx = random.int(0, cols - w), dy = random.int(0, rowCount - h), hole: Cell[] = piece.map(([x, y]) => [x + dx, y + dy]);
  const inHole = ([x, y]: Cell) => hole.some(([a, b]) => a === x && b === y);
  const all: Cell[] = range(0, rowCount - 1).flatMap((y) => range(0, cols - 1).map((x): Cell => [x, y])), rest = all.filter((cell) => !inHole(cell));
  const others = sample(random, PIECES.filter((cells) => cells !== piece && Math.abs(cells.length - piece.length) <= 1), 2);
  return {
    prompt: 'Która część pasuje w puste miejsce? Części nie obracaj.', picture: tiles(rest, 'blue', 46, { cols, rowCount, ghost: hole }), options: shuffle(random, [tileOption(piece, 'ok', 'orange'), ...others.map((other, i) => tileOption(other, String(i), 'orange'))]), answers: ['ok'],
    explain: `Policz puste kratki. Jest ich ${piece.length}. Część musi mieć tyle samo kwadracików i taki sam kształt.`,
  };
}

// ---- 2. Koła, kwadraty, prostokąty i trójkąty ----
const ALL_SHAPES: Shape[] = ['circle', 'square', 'rect', 'triangle'];
const WHY: Record<Shape, string> = {
  circle: 'Koło jest okrągłe i nie ma rogów.', square: 'Kwadrat ma 4 rogi i 4 boki. Wszystkie boki są równe.',
  rect: 'Prostokąt ma 4 rogi. Ten ma dwa boki dłuższe i dwa krótsze.', triangle: 'Trójkąt ma 3 boki i 3 rogi.',
};
const shapeOption = (kind: Shape, id: string, color: Color, turn = 0, variant = 0): PictureOption => ({ id, label: SHAPES[kind].one, svg: shape(kind, color, { turn, variant }) });
/** Kwadrat też jest prostokątem, dlatego przy pytaniu o prostokąt nie ma kwadratów do wyboru. */
const othersThan = (kind: Shape) => ALL_SHAPES.filter((other) => other !== kind && !(kind === 'rect' && other === 'square'));
function nameShape(random: RandomSource): PictureDraft {
  const kind = pick(random, ALL_SHAPES);
  return { prompt: `Wskaż ${SHAPES[kind].one}.`, options: shuffle(random, [kind, ...othersThan(kind)]).map((entry) => shapeOption(entry, entry, pick(random, PAINTS))), answers: [kind], explain: WHY[kind] };
}
function allOfShape(random: RandomSource): PictureDraft {
  const kind = pick(random, ALL_SHAPES), good = random.int(2, 3), turns = [0, 15, 30, 45, 75, 340];
  const items = shuffle(random, range(0, 5).map((i) => i < good ? kind : pick(random, othersThan(kind))));
  return {
    prompt: `Wskaż wszystkie ${SHAPES[kind].few}.`, many: true, options: items.map((entry, i) => shapeOption(entry, String(i), pick(random, PAINTS), pick(random, turns), random.int(0, 2))), answers: items.flatMap((entry, i) => entry === kind ? [String(i)] : []),
    explain: `${WHY[kind].replace(' Ten ma', ' Każdy z tych ma')} Obrócona figura to dalej ta sama figura. Takich figur jest tu ${good}.`,
  };
}
const RIDDLES: [Shape, string][] = [
  ['circle', 'Nie mam żadnego rogu.'], ['circle', 'Wyglądam jak talerz widziany z góry.'], ['triangle', 'Mam 3 boki.'], ['triangle', 'Mam 3 rogi.'],
  ['square', 'Mam 4 rogi, a wszystkie moje boki są równe.'], ['square', 'Mam 4 równe boki i 4 rogi.'], ['rect', 'Mam 4 rogi. Dwa moje boki są dłuższe, a dwa krótsze.'], ['rect', 'Wyglądam jak drzwi. Mam dwa długie i dwa krótkie boki.'],
];
function riddle(random: RandomSource): PictureDraft {
  const [kind, clue] = pick(random, RIDDLES);
  return { prompt: `${clue} Którą figurą jestem?`, options: shuffle(random, ALL_SHAPES).map((entry) => shapeOption(entry, entry, pick(random, PAINTS))), answers: [kind], explain: WHY[kind] };
}

// ---- 3. Układanki z figur geometrycznych ----
interface Part { kind: Shape; x: number; y: number; w: number; h: number; color: Color }
const part = (kind: Shape, x: number, y: number, w: number, h: number, color: Color): Part => ({ kind, x, y, w, h, color });
export function drawParts(parts: Part[], width = 240, height = 190): string {
  return svg(width, height, parts.map(({ kind, x, y, w, h, color }) => {
    const paint = `data-shape="${kind}" fill="${COLORS[color]}" ${line}`;
    return kind === 'circle' ? `<circle cx="${x + w / 2}" cy="${y + w / 2}" r="${w / 2}" ${paint}/>` : kind === 'triangle' ? `<polygon points="${x + w / 2},${y} ${x + w},${y + h} ${x},${y + h}" ${paint}/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${paint}/>`;
  }).join(''), 'obrazek z figur');
}
const SCENES: Record<string, (random: RandomSource) => Part[]> = {
  house: (r) => [part('square', 60, 80, 100, 100, 'yellow'), part('triangle', 46, 18, 128, 62, 'red'), part('rect', 70, 124, 26, 56, 'orange'), ...range(0, r.int(0, 1)).map((i) => part('square', 118, 94 + i * 40, 28, 28, 'blue')), ...(r.int(0, 1) ? [part('circle', 192, 10, 40, 40, 'yellow')] : [])],
  spruce: (r) => { const n = r.int(2, 4); return [part('rect', 106, 12 + n * 38, 22, 44, 'orange'), ...range(0, n - 1).map((i) => part('triangle', 77 - i * 10, 8 + i * 38, 80 + i * 20, 44, 'green')), ...range(0, r.int(0, 2)).map((i) => part('circle', 108, 30 + i * 36, 18, 18, 'red')).slice(0, n)]; },
  train: (r) => { const n = r.int(1, 3); return range(0, n - 1).flatMap((i) => [part('rect', 8 + i * 78, 70, 70, 46, pick(r, PAINTS.filter((c) => c !== 'blue'))), part('square', 31 + i * 78, 80, 22, 22, 'blue'), part('circle', 14 + i * 78, 104, 24, 24, 'yellow'), part('circle', 48 + i * 78, 104, 24, 24, 'yellow')]); },
  castle: (r) => { const n = r.int(2, 3); return range(0, n - 1).flatMap((i) => [part('rect', 18 + i * 76, 72, 50, 108, 'violet'), part('triangle', 10 + i * 76, 22, 66, 50, 'red'), part('square', 33 + i * 76, 92, 20, 20, 'yellow')]); },
  boat: (r) => [part('rect', 40, 128, 160, 36, 'orange'), part('triangle', 66, 30, 52, 92, 'blue'), ...(r.int(0, 1) ? [part('triangle', 124, 56, 44, 66, 'red')] : []), part('circle', 190, 10, 40, 40, 'yellow'), ...range(0, r.int(0, 2)).map((i) => part('circle', 62 + i * 44, 137, 18, 18, 'blue'))],
};
const SCENE_NAMES: Record<string, string> = { house: 'domek', spruce: 'choinkę', train: 'pociąg', castle: 'zamek', boat: 'łódkę' };
const amount = (parts: Part[], kind: Shape) => parts.filter((entry) => entry.kind === kind).length;
function countInPicture(random: RandomSource): PictureDraft {
  const parts = SCENES[pick(random, Object.keys(SCENES))]!(random), kind = pick(random, (['circle', 'square', 'triangle'] as Shape[]).filter((entry) => amount(parts, entry) > 0)), n = amount(parts, kind);
  return { prompt: `Ile ${SHAPES[kind].many} jest na tym obrazku?`, picture: drawParts(parts), options: numberOptions(random, n, 0, 7), answers: [String(n)], explain: `${WHY[kind]} Dotykaj po kolei: ${countTo(n)}. Duże i małe liczą się tak samo.` };
}
const looseParts = (counts: number[]) => {
  const kinds = ALL_SHAPES.flatMap((kind, i) => range(1, counts[i]!).map(() => kind)), perRow = 4;
  return svg(Math.min(perRow, kinds.length) * 42 + 4, Math.ceil(kinds.length / perRow) * 42 + 4, kinds.map((kind, i) => shapeBody(kind, '#A78BFA', { scale: 0.4, x: 2 + (i % perRow) * 42, y: 2 + Math.floor(i / perRow) * 42 })).join(''), 'zestaw figur');
};
function whichParts(random: RandomSource): PictureDraft {
  const name = pick(random, Object.keys(SCENES).filter((entry) => entry !== 'train')); let parts = SCENES[name]!(random);
  while (parts.length > 7) parts = SCENES[name]!(random);
  const good = ALL_SHAPES.map((kind) => amount(parts, kind)), change = (at: number, by: number) => good.map((n, i) => (i === at ? n + by : n));
  const wrong = sample(random, range(0, 3).flatMap((i) => good[i]! > 0 ? [change(i, 1), ...(good[i]! > 1 ? [change(i, -1)] : [])] : []), 2);
  const say = (counts: number[]) => counts.flatMap((n, i) => n ? [countWord(n, SHAPES[ALL_SHAPES[i]!])] : []).join(', ');
  return {
    prompt: `Z których figur ułożysz ${SCENE_NAMES[name]} z obrazka?`, picture: drawParts(parts), options: shuffle(random, [{ id: 'ok', label: say(good), svg: looseParts(good) }, ...wrong.map((counts, i) => ({ id: String(i), label: say(counts), svg: looseParts(counts) }))]), answers: ['ok'],
    explain: `Policz osobno każdy rodzaj figur na obrazku: ${say(good)}.`,
  };
}
/** Dwie albo cztery części, które po zsunięciu dają jedną figurę. Punkty w polu 100 × 100 i kierunek rozsunięcia. */
const JOINS: { result: Shape; parts: [string, number, number][]; why: string }[] = [
  { result: 'square', parts: [['10,10 90,10 10,90', -9, -9], ['90,10 90,90 10,90', 9, 9]], why: 'Dwa takie trójkąty złożone dłuższym bokiem tworzą kwadrat.' },
  { result: 'rect', parts: [['2,28 98,28 2,76', -8, -6], ['98,28 98,76 2,76', 8, 6]], why: 'Te dwa trójkąty złożone dłuższym bokiem tworzą prostokąt.' },
  { result: 'rect', parts: [['2,26 50,26 50,74 2,74', -8, 0], ['50,26 98,26 98,74 50,74', 8, 0]], why: 'Dwa kwadraty obok siebie tworzą prostokąt.' },
  { result: 'square', parts: [['10,10 90,10 90,50 10,50', 0, -8], ['10,50 90,50 90,90 10,90', 0, 8]], why: 'Dwa takie prostokąty jeden pod drugim tworzą kwadrat.' },
  { result: 'square', parts: [['10,10 50,10 50,50 10,50', -7, -7], ['50,10 90,10 90,50 50,50', 7, -7], ['10,50 50,50 50,90 10,90', -7, 7], ['50,50 90,50 90,90 50,90', 7, 7]], why: 'Cztery małe kwadraty tworzą jeden duży kwadrat.' },
  { result: 'triangle', parts: [['50,14 50,86 8,86', -8, 0], ['50,14 92,86 50,86', 8, 0]], why: 'Te dwa trójkąty tworzą jeden większy trójkąt.' },
  { result: 'square', parts: [['10,10 90,10 50,50', 0, -9], ['90,10 90,90 50,50', 9, 0], ['90,90 10,90 50,50', 0, 9], ['10,90 10,10 50,50', -9, 0]], why: 'Cztery takie trójkąty tworzą kwadrat.' },
  { result: 'circle', parts: [['half-left', -8, 0], ['half-right', 8, 0]], why: 'Dwie połówki koła tworzą całe koło.' },
];
export function joinPicture(at: number, colors: Color[], turn: number, gap = 1): string {
  return svg(170, 170, `<g transform="translate(85 85) rotate(${turn}) translate(-60 -60) scale(1.2)">${JOINS[at]!.parts.map(([points, dx, dy], i) => {
    const paint = `fill="${COLORS[colors[i % colors.length]!]}" ${line} transform="translate(${dx * gap} ${dy * gap})"`;
    return points === 'half-left' ? `<path d="M50 10A40 40 0 0 0 50 90z" ${paint}/>` : points === 'half-right' ? `<path d="M50 10A40 40 0 0 1 50 90z" ${paint}/>` : `<polygon points="${points}" ${paint}/>`;
  }).join('')}</g>`, 'części figury');
}
function joinParts(random: RandomSource): PictureDraft {
  const at = random.int(0, JOINS.length - 1), { result, why } = JOINS[at]!, colors = sample(random, PAINTS, 2), turn = pick(random, [0, 90, 180, 270]);
  return { prompt: 'Zsuń te części razem. Jaka figura powstanie?', picture: joinPicture(at, colors, turn), options: shuffle(random, ALL_SHAPES).map((kind) => shapeOption(kind, kind, 'violet')), answers: [result], explain: why, explainPicture: joinPicture(at, colors, turn, 0) };
}

// ---- 4. Figury przestrzenne ----
const ALL_SOLIDS: Solid[] = ['sphere', 'cube', 'cuboid', 'cylinder', 'cone'];
const SOLID_WHY: Record<Solid, string> = {
  sphere: 'Kula jest okrągła z każdej strony, jak piłka.', cube: 'Sześcian ma 6 jednakowych ścian. Każda jest kwadratem.', cuboid: 'Prostopadłościan wygląda jak pudełko albo cegła.',
  cylinder: 'Walec wygląda jak puszka. Na górze i na dole ma koło.', cone: 'Stożek ma na dole koło, a na górze czubek.',
};
/** Sześcian też jest prostopadłościanem, dlatego te dwie bryły nie stoją razem przy pytaniu o jedną z nich. */
const solidsFor = (kind: Solid) => ALL_SOLIDS.filter((other) => other !== kind && !(kind === 'cuboid' && other === 'cube') && !(kind === 'cube' && other === 'cuboid'));
const solidOption = (kind: Solid, id: string, color: Color): PictureOption => ({ id, label: SOLIDS[kind].one, svg: solid(kind, color) });
function nameSolid(random: RandomSource): PictureDraft {
  const kind = pick(random, ALL_SOLIDS);
  return { prompt: `Wskaż ${SOLIDS[kind].acc}.`, options: shuffle(random, [kind, ...sample(random, solidsFor(kind), 3)]).map((entry) => solidOption(entry, entry, pick(random, PAINTS))), answers: [kind], explain: SOLID_WHY[kind] };
}
const OBJECTS: [string, string, Solid][] = [['ball', 'piłka', 'sphere'], ['orange', 'pomarańcza', 'sphere'], ['can', 'puszka', 'cylinder'], ['candle', 'świeca', 'cylinder'], ['die', 'kostka do gry', 'cube'], ['box', 'pudełko', 'cuboid'], ['book', 'książka', 'cuboid'], ['hat', 'czapka urodzinowa', 'cone']];
function solidAround(random: RandomSource): PictureDraft {
  const [id, name, kind] = pick(random, OBJECTS);
  return { prompt: `Jaki kształt ma ${name}?`, picture: single(id, 130, name), options: shuffle(random, [kind, ...sample(random, solidsFor(kind), 2)]).map((entry) => solidOption(entry, entry, pick(random, PAINTS))), answers: [kind], explain: SOLID_WHY[kind] };
}
function rollOrStand(random: RandomSource): PictureDraft {
  const roll = random.int(0, 1) === 0, rolls = (kind: Solid) => !['cube', 'cuboid'].includes(kind), kinds = [...sample(random, ['sphere', 'cylinder', 'cone'] as Solid[], random.int(2, 3)), ...(['cube', 'cuboid'] as Solid[])];
  const items = shuffle(random, kinds);
  return {
    prompt: roll ? 'Wskaż wszystkie bryły, które mogą się toczyć.' : 'Wskaż wszystkie bryły, które mają same płaskie ściany.', many: true, options: items.map((kind) => solidOption(kind, kind, pick(random, PAINTS))), answers: items.filter((kind) => rolls(kind) === roll),
    explain: roll ? 'Toczy się bryła, która ma okrągłą część: kula, walec i stożek. Walec i stożek trzeba najpierw położyć na boku.' : 'Same płaskie ściany mają sześcian i prostopadłościan. Nie potoczą się, jakkolwiek je położysz.',
  };
}

// ---- 5. Powtarzalne wzory ----
const COLOR_NAMES: Record<Color, string> = { red: 'czerwony', blue: 'niebieski', green: 'zielony', yellow: 'żółty', violet: 'fioletowy', orange: 'pomarańczowy' };
type Token = { id: string; label: string; draw: (x: number, size: number) => string; option: string };
const tokens = (random: RandomSource, count: number): Token[] => random.int(0, 1) === 0
  ? sample(random, THINGS, count).map(({ id, one }) => ({ id, label: one, draw: (x, size) => put(id, x, 8, size), option: single(id, 72) }))
  : sample(random, (['red', 'blue', 'green', 'yellow', 'violet'] as Color[]).flatMap((color) => (['circle', 'square', 'triangle'] as Shape[]).map((kind) => ({ color, kind }))), count).map(({ color, kind }, i) => ({ id: `t${i}`, label: `${SHAPES[kind].one}, kolor ${COLOR_NAMES[color]}`, draw: (x, size) => shapeBody(kind, COLORS[color], { scale: size / 100, x, y: 8 }), option: shape(kind, color, { size: 72 }) }));
const strip = (items: (Token | null)[], mark = -1) => svg(items.length * 54 + 8, 64, items.map((entry, i) => {
  const x = 6 + i * 54, frame = entry === null || i === mark ? `<rect x="${x - 1}" y="6" width="50" height="52" rx="6" fill="#EDE9FE" stroke="#6D28D9" stroke-width="2.5" stroke-dasharray="6 5"/>` : '';
  return `<g${entry ? ` data-token="${entry.id}"` : ' data-token="?"'}>${frame}${entry ? entry.draw(x, 48) : text('?', x + 24, 33, 32, { color: '#6D28D9' })}</g>`;
}).join(''), 'wzór');
const repeating = (units: number[][], middle: boolean) => (random: RandomSource): PictureDraft => {
  const unit = pick(random, units), kinds = tokens(random, Math.max(3, Math.max(...unit) + 1)), length = unit.length * 2 + (middle ? random.int(1, 2) : random.int(1, unit.length)) + (unit.length === 2 ? 1 : 0);
  const items = range(0, length - 1).map((i) => kinds[unit[i % unit.length]!]!), at = middle ? random.int(unit.length, length - 2) : length - 1;
  return {
    prompt: middle ? 'Czego brakuje w tym wzorze?' : 'Co będzie dalej w tym wzorze?', picture: strip(items.map((entry, i) => (i === at ? null : entry))), options: shuffle(random, kinds.slice(0, 3)).map(({ id, label, option }) => ({ id, label, svg: option })), answers: [items[at]!.id],
    explain: `Nazwij na głos wszystkie obrazki po kolei. Cały czas powtarza się ten sam kawałek z ${unit.length === 2 ? 'dwóch' : 'trzech'} obrazków. Sprawdź, co w nim teraz wypada.`, explainPicture: strip(items, at),
  };
};

// ---- 6. Symetria ----
const DOTS: [number, number][] = [[22, 26], [44, 40], [24, 62], [44, 78]];
export function butterfly(left: number[], right: number[], color: Color): string {
  const wing = `<path d="M62 50C50 6 4 4 8 34c2 16 22 18 54 16zM62 52C30 50 12 62 18 82c6 18 40 14 44-30z" fill="${COLORS[color]}" fill-opacity="0.55" ${line}/>`;
  const dots = (set: number[]) => set.map((i) => `<circle data-dot="${i}" cx="${DOTS[i]![0]}" cy="${DOTS[i]![1]}" r="6.5" fill="#FACC15" stroke="${INK}" stroke-width="2"/>`).join('');
  return svg(132, 108, `<g data-wing="left">${wing}${dots(left)}</g><g data-wing="right" transform="translate(132 0) scale(-1 1)">${wing}${dots(right)}</g><path d="M66 24v66" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M66 24C62 12 56 8 50 8M66 24c4-12 10-16 16-16" fill="none" ${line}/>`, 'motyl');
}
const subset = (random: RandomSource) => sample(random, [0, 1, 2, 3], random.int(1, 3)).sort();
function sameWings(random: RandomSource): PictureDraft {
  const color = pick(random, PAINTS), key = (set: number[]) => set.join(''), good = subset(random), options = [{ id: 'ok', label: 'motyl', svg: butterfly(good, good, color) }];
  for (let i = 0; i < 2; i++) { let [a, b] = [subset(random), subset(random)]; while (key(a) === key(b)) [a, b] = [subset(random), subset(random)]; options.push({ id: String(i), label: 'motyl', svg: butterfly(a, b, color) }); }
  return { prompt: 'Który motyl ma oba skrzydła takie same?', options: shuffle(random, options), answers: ['ok'], explain: 'Porównaj kropki na skrzydłach. Po obu stronach musi być ich tyle samo i w tych samych miejscach.' };
}
const mirror = (cells: Cell[], cols: number): Cell[] => cells.map(([x, y]) => [cols - 1 - x, y]);
const keyOf = (cells: Cell[]) => cells.map(([x, y]) => `${x}${y}`).sort().join(' ');
const HALF = 3, TALL = 4;
/** Bez czerwonego i pomarańczowego, bo na nich nie widać czerwonej linii złożenia. */
const FOLD_PAINTS: Color[] = ['blue', 'green', 'violet'];
const halfPattern = (random: RandomSource): Cell[] => sample(random, range(0, HALF * TALL - 1), random.int(4, 6)).map((i): Cell => [i % HALF, Math.floor(i / HALF)]);
const changeOne = (random: RandomSource, cells: Cell[]): Cell[] => { const free = range(0, HALF * TALL - 1).map((i): Cell => [i % HALF, Math.floor(i / HALF)]).filter(([x, y]) => !cells.some(([a, b]) => a === x && b === y)); return [...cells.slice(1), pick(random, free)]; };
const shift = (cells: Cell[]): Cell[] => cells.map(([x, y]) => [x + HALF, y]);
function otherHalf(random: RandomSource): PictureDraft {
  let left = halfPattern(random), right = mirror(left, HALF);
  while (keyOf(left) === keyOf(right)) { left = halfPattern(random); right = mirror(left, HALF); }
  let wrong = changeOne(random, right);
  while (keyOf(wrong) === keyOf(left)) wrong = changeOne(random, right);
  const color = pick(random, FOLD_PAINTS), option = (cells: Cell[], id: string) => ({ id, label: 'druga połowa', svg: pattern(cells, HALF, TALL, color, { size: 26 }) });
  return {
    prompt: 'Złóż kartkę wzdłuż czerwonej linii. Która połowa pasuje po prawej stronie?', picture: pattern(left, HALF * 2, TALL, color, { axis: true, size: 36 }), options: shuffle(random, [option(right, 'ok'), option(left, 'copy'), option(wrong, 'changed')]), answers: ['ok'],
    explain: 'Druga połowa jest jak odbicie w lustrze. To, co leży tuż przy linii po lewej, leży też tuż przy linii po prawej.', explainPicture: pattern([...left, ...shift(right)], HALF * 2, TALL, color, { axis: true, size: 36 }),
  };
}
function foldable(random: RandomSource): PictureDraft {
  const color = pick(random, FOLD_PAINTS), option = (left: Cell[], right: Cell[], id: string) => ({ id, label: 'wzór z linią', svg: pattern([...left, ...shift(right)], HALF * 2, TALL, color, { axis: true, size: 20 }) });
  const good = halfPattern(random), a = halfPattern(random); let b = halfPattern(random);
  while (keyOf(b) === keyOf(mirror(b, HALF))) b = halfPattern(random);
  return {
    prompt: 'Który wzór złożysz na pół wzdłuż czerwonej linii tak, że obie strony się pokryją?', options: shuffle(random, [option(good, mirror(good, HALF), 'ok'), option(a, changeOne(random, mirror(a, HALF)), '0'), option(b, b, '1')]), answers: ['ok'],
    explain: 'Sprawdzaj po jednym rzędzie. Kolorowe pola po obu stronach muszą być tak samo daleko od linii. Taki wzór jest symetryczny.',
  };
}

export const figury: PictureLevels[] = [
  [countTiles, samePiece, missingPiece],
  [nameShape, allOfShape, riddle],
  [countInPicture, whichParts, joinParts],
  [nameSolid, solidAround, rollOrStand],
  [repeating([[0, 1]], false), repeating([[0, 0, 1], [0, 1, 1], [0, 1, 2]], false), repeating([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]], true)],
  [sameWings, otherHalf, foldable],
];
