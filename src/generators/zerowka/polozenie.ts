// Zerówka, dział „Położenie i kierunki”. Opis poziomów: docs/content.md, „Blok: Zerówka”.
import { ANIMALS, arrow, INK, put, svg, THINGS, type Item } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { itemOptions, pick, sample, shuffle, textOptions, type PictureDraft, type PictureLevels } from './picture-task';

const line = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const ALL = [...ANIMALS, ...THINGS];

// ---- 1. Strona lewa i prawa ----
export const sides = (left: string, right: string) => svg(300, 110, `${put(left, 10, 10, 90)}<path d="M150 5v100" stroke="#C9C2B0" stroke-width="3" stroke-dasharray="6 6"/>${put(right, 200, 10, 90)}`);
function leftRight(random: RandomSource): PictureDraft {
  const pair = sample(random, ALL, 2), left = random.int(0, 1) === 0, answer = pair[left ? 0 : 1]!;
  return {
    prompt: `Co jest po ${left ? 'lewej' : 'prawej'} stronie?`, picture: sides(pair[0]!.id, pair[1]!.id), options: shuffle(random, itemOptions(pair)), answers: [answer.id],
    explain: `Podnieś ${left ? 'lewą' : 'prawą'} rękę. Po tej stronie jest ${answer.one}.`,
  };
}
const NAMES = { left: 'w lewo', right: 'w prawo', up: 'w górę', down: 'w dół' } as const;
type Direction = keyof typeof NAMES;
function direction(random: RandomSource): PictureDraft {
  if (random.int(0, 1) === 0) {
    const answer = pick(random, ['left', 'right', 'up', 'down'] as Direction[]);
    return {
      prompt: `Która strzałka pokazuje ${NAMES[answer]}?`, options: shuffle(random, ['left', 'right', 'up', 'down'] as Direction[]).map((id) => ({ id, label: `strzałka ${NAMES[id]}`, svg: arrow(id) })), answers: [answer],
      explain: 'Przyłóż palec do strzałki i przesuń go tam, gdzie jest jej szpic.',
    };
  }
  const left = random.int(0, 1) === 0, x = random.int(20, 160);
  return {
    prompt: 'W którą stronę jedzie samochód?', picture: svg(280, 120, `<path d="M0 104h280" stroke="#9CA3AF" stroke-width="10"/>${put('car', x, 14, 100, { flip: left })}`),
    options: (['left', 'right'] as Direction[]).map((id) => ({ id, label: NAMES[id], svg: arrow(id) })), answers: [left ? 'left' : 'right'],
    explain: `Z przodu samochodu jest żółty reflektor. Samochód jedzie ${left ? 'w lewo' : 'w prawo'}.`,
  };
}
/** Dziecko odwrócone plecami, więc jego lewa ręka jest po tej samej stronie co nasza. */
export function childFromBehind(hand: 'left' | 'right', held: string, shirt: string): string {
  const up = (side: 'left' | 'right') => side === hand;
  const arm = (side: 'left' | 'right') => {
    const s = side === 'left' ? -1 : 1, x = 130 + s * 26;
    return up(side) ? `<path d="M${x} 104L${130 + s * 66} 70" stroke="#F3C9A5" stroke-width="13" stroke-linecap="round"/>` : `<path d="M${x} 104L${130 + s * 46} 150" stroke="#F3C9A5" stroke-width="13" stroke-linecap="round"/>`;
  };
  return svg(260, 220, `${arm('left')}${arm('right')}<path d="M100 92h60l6 74H94z" fill="${shirt}" ${line}/><path d="M102 166h24v46h-20zM134 166h24l-4 46h-20z" fill="#2563EB" ${line}/><circle cx="130" cy="58" r="32" fill="#7C4A21" ${line}/><path d="M130 30v54M114 36c-4 14-4 30 0 44M146 36c4 14 4 30 0 44" fill="none" stroke="#5B3414" stroke-width="3"/><g data-hand="${hand}">${put(held, hand === 'left' ? 18 : 182, 2, 60)}</g>`, 'dziecko widziane od tyłu');
}
function whichHand(random: RandomSource): PictureDraft {
  const held = pick(random, THINGS.filter(({ id }) => id !== 'car')), left = random.int(0, 1) === 0;
  return {
    prompt: `Widzisz plecy dziecka. W której ręce trzyma ${held.acc}?`, picture: childFromBehind(left ? 'left' : 'right', held.id, pick(random, ['#DC2626', '#15803D', '#FACC15', '#6D28D9'])),
    options: textOptions(['w lewej', 'w prawej']), answers: [left ? 'w lewej' : 'w prawej'],
    explain: `Stań tak samo jak to dziecko i podnieś tę samą rękę. To ${left ? 'lewa' : 'prawa'} ręka.`,
  };
}

// ---- 2. Orientacja na kartce ----
const sheet = (body: string, size = 240) => svg(size, size, `<rect x="2" y="2" width="${size - 4}" height="${size - 4}" rx="6" fill="#fff" ${line}/>${body}`, 'kartka papieru');
const PLACES: Record<string, [number, number]> = { 'na górze': [92, 10], 'na dole': [92, 174], 'po lewej stronie': [10, 92], 'po prawej stronie': [174, 92], 'na środku': [92, 92] };
function onSheet(random: RandomSource): PictureDraft {
  const what = pick(random, THINGS), answer = pick(random, Object.keys(PLACES)), [x, y] = PLACES[answer]!;
  return {
    prompt: `Gdzie na kartce jest ${what.one}?`, picture: sheet(put(what.id, x, y, 56)), options: textOptions([answer, ...sample(random, Object.keys(PLACES).filter((place) => place !== answer), 2)].sort()), answers: [answer],
    explain: `Połóż palec na środku kartki i przesuń go do obrazka. ${what.one.charAt(0).toUpperCase()}${what.one.slice(1)} jest ${answer}.`,
  };
}
const CORNERS: [string, string, number, number][] = [['lewym górnym', 'w lewo i w górę', 12, 12], ['prawym górnym', 'w prawo i w górę', 168, 12], ['lewym dolnym', 'w lewo i w dół', 12, 168], ['prawym dolnym', 'w prawo i w dół', 168, 168]];
export const cornersPicture = (ids: string[]) => sheet(CORNERS.map(([, , x, y], i) => put(ids[i]!, x, y, 60)).join(''));
function corners(random: RandomSource): PictureDraft {
  const items = sample(random, ALL, 4), at = random.int(0, 3), [name, way] = CORNERS[at]!;
  return {
    prompt: `Co jest w ${name} rogu kartki?`, picture: cornersPicture(items.map(({ id }) => id)), options: shuffle(random, itemOptions(items)), answers: [items[at]!.id],
    explain: `Od środka kartki idź palcem ${way}. Trafisz do rogu, w którym jest ${items[at]!.one}.`,
  };
}
export function gridPicture(items: Item[], start: number, end?: number): string {
  return svg(246, 246, items.map(({ id }, i) => {
    const x = 3 + (i % 3) * 80, y = 3 + Math.floor(i / 3) * 80, mark = i === start ? '#EDE9FE' : i === end ? '#DCFCE7' : '#fff';
    return `<rect data-pos="${i}" x="${x}" y="${y}" width="80" height="80" fill="${mark}" stroke="${i === start ? '#6D28D9' : INK}" stroke-width="${i === start ? 5 : 2}"/>${put(id, x + 13, y + 13, 54)}`;
  }).join(''), 'kratki z obrazkami');
}
function walk(random: RandomSource): PictureDraft {
  const items = sample(random, ALL, 9), start = random.int(0, 8), col = start % 3, row = Math.floor(start / 3);
  const dx = pick(random, [-1, 1].filter((d) => col + d >= 0 && col + d < 3)), dy = pick(random, [-1, 1].filter((d) => row + d >= 0 && row + d < 3));
  const end = start + dx + dy * 3, across = dx < 0 ? 'w lewo' : 'w prawo', along = dy < 0 ? 'w górę' : 'w dół';
  const wrong = [start + dx, start + dy * 3, ...items.map((_, i) => i).filter((i) => ![start, end, start + dx, start + dy * 3].includes(i))].slice(0, 3);
  return {
    prompt: `Zacznij od ${items[start]!.gen}. Idź o jedno pole ${across}, a potem o jedno pole ${along}. Co tam jest?`, picture: gridPicture(items, start), options: shuffle(random, itemOptions([end, ...wrong].map((i) => items[i]!))), answers: [items[end]!.id],
    explain: `O jedno pole ${across} jest ${items[start + dx]!.one}. Stamtąd o jedno pole ${along} jest ${items[end]!.one}.`, explainPicture: gridPicture(items, start, end),
  };
}

// ---- 3. Położenie względem innych obiektów ----
export type TablePlace = 'na stole' | 'pod stołem' | 'obok stołu';
export function table(id: string, place: TablePlace, leftSide = false): string {
  const at = { 'na stole': [130, 4], 'pod stołem': [130, 112], 'obok stołu': [leftSide ? 4 : 256, 112] }[place];
  return svg(320, 180, `<path d="M0 174h320" stroke="#C9C2B0" stroke-width="6"/><path d="M76 68h168v14H76zM86 82h12v90H86zM222 82h12v90h-12z" fill="#B4652B" ${line}/><g data-place="${place}">${put(id, at[0]!, at[1]!, 60)}</g>`, 'stół');
}
function aroundTable(random: RandomSource): PictureDraft {
  const what = pick(random, ALL.filter(({ id }) => id !== 'balloon')), places: TablePlace[] = ['na stole', 'pod stołem', 'obok stołu'], answer = pick(random, places);
  const why = { 'na stole': 'Blat stołu jest pod spodem', 'pod stołem': 'Blat stołu jest wyżej', 'obok stołu': 'Nie ma nad sobą ani pod sobą blatu' }[answer];
  return { prompt: `Gdzie jest ${what.one}?`, picture: table(what.id, answer, random.int(0, 1) === 1), options: textOptions(places), answers: [answer], explain: `${why}, więc ${what.one} jest ${answer}.` };
}
export type BoxPlace = 'w pudełku' | 'na pudełku' | 'obok pudełka' | 'za pudełkiem' | 'przed pudełkiem';
export function box(id: string, place: BoxPlace): string {
  const closed = `<path d="M92 72h120v92H92z" fill="#D29B57" ${line}/><path d="M142 72h20v34h-20z" fill="#F5E3C8" ${line}/>`;
  const open = `<path d="M92 92h120v-14H92z" fill="#7C4A21" ${line}/>`, front = `<path d="M92 92h120v72H92z" fill="#D29B57" ${line}/><path d="M92 92L64 78M212 92l28-14" ${line}/>`;
  const body = { 'w pudełku': open + put(id, 118, 34, 70) + front, 'na pudełku': closed + put(id, 117, 2, 70), 'obok pudełka': closed + put(id, 226, 96, 68), 'za pudełkiem': put(id, 160, 24, 84) + closed, 'przed pudełkiem': closed + put(id, 116, 100, 76) }[place];
  return svg(304, 184, `<path d="M0 172h304" stroke="#C9C2B0" stroke-width="6"/><g data-place="${place}">${body}</g>`, 'pudełko');
}
function aroundBox(random: RandomSource): PictureDraft {
  const what = pick(random, ALL.filter(({ id }) => id !== 'balloon'));
  const answer = pick(random, ['w pudełku', 'na pudełku', 'obok pudełka', 'za pudełkiem', 'przed pudełkiem'] as BoxPlace[]);
  const options: BoxPlace[] = ['za pudełkiem', 'przed pudełkiem'].includes(answer) ? ['za pudełkiem', 'przed pudełkiem', 'obok pudełka'] : ['w pudełku', 'na pudełku', 'obok pudełka'];
  const why = { 'w pudełku': 'Pudełko jest otwarte, a obrazek wystaje ze środka', 'na pudełku': 'Całe pudełko jest pod spodem', 'obok pudełka': 'Stoi z boku i niczego nie zasłania', 'za pudełkiem': 'Pudełko zasłania kawałek obrazka', 'przed pudełkiem': 'Obrazek zasłania kawałek pudełka' }[answer];
  return { prompt: `Gdzie jest ${what.one}?`, picture: box(what.id, answer), options: textOptions(options), answers: [answer], explain: `${why}, więc ${what.one} jest ${answer}.` };
}
export const line5 = (items: Item[], extra = '') => svg(items.length * 68 + 8, 76, items.map(({ id }, i) => put(id, 8 + i * 68, 8, 60)).join('') + extra);
function between(random: RandomSource): PictureDraft {
  const items = sample(random, ALL, 5), at = random.int(1, 3), [a, b] = [items[at - 1]!, items[at + 1]!];
  return {
    prompt: `Co jest między ${a.instr} a ${b.instr}?`, picture: line5(items), options: shuffle(random, itemOptions([items[at]!, ...items.filter((_, i) => Math.abs(i - at) > 1).slice(0, 1), a])), answers: [items[at]!.id],
    explain: `Z jednej strony jest ${a.one}, z drugiej ${b.one}. W środku jest ${items[at]!.one}.`,
  };
}

// ---- 4. Nad i pod, przed i za ----
export const shelf = (items: Item[]) => svg(150, items.length * 80 + 8, items.map(({ id }, i) => `${put(id, 45, 8 + i * 80, 60)}<path d="M10 ${76 + i * 80}h130" stroke="#92400E" stroke-width="7" stroke-linecap="round"/>`).join(''), 'półki');
function aboveBelow(random: RandomSource): PictureDraft {
  const items = sample(random, ALL, 4), above = random.int(0, 1) === 0, at = above ? random.int(1, 3) : random.int(0, 2), answer = items[at + (above ? -1 : 1)]!;
  return {
    prompt: `Co jest na półce tuż ${above ? 'nad' : 'pod'} ${items[at]!.instr}?`, picture: shelf(items), options: shuffle(random, itemOptions(items.filter((_, i) => i !== at))), answers: [answer.id],
    explain: `„${above ? 'Nad' : 'Pod'}” znaczy ${above ? 'wyżej' : 'niżej'}. Znajdź ${items[at]!.acc} i przesuń palec o jedną półkę ${above ? 'w górę' : 'w dół'}. Jest tam ${answer.one}.`,
  };
}
export const queue = (items: Item[], toRight: boolean) => {
  const n = items.length, width = n * 68 + 110;
  return svg(width, 104, `<path d="M0 98h${width}" stroke="#C9C2B0" stroke-width="6"/>${items.map(({ id }, i) => put(id, (toRight ? 0 : 104) + i * 68, 34, 60)).join('')}<g data-goal="${toRight ? 'right' : 'left'}">${put('house', toRight ? width - 92 : 2, 6, 90)}</g>`, 'zwierzęta idą do domu');
};
function inQueue(random: RandomSource): PictureDraft {
  const items = sample(random, ANIMALS, 4), toRight = random.int(0, 1) === 0, front = random.int(0, 1) === 0, step = (front ? 1 : -1) * (toRight ? 1 : -1);
  const at = pick(random, [0, 1, 2, 3].filter((i) => i + step >= 0 && i + step < 4)), answer = items[at + step]!;
  return {
    prompt: `Zwierzęta idą do domu. Kto idzie tuż ${front ? 'przed' : 'za'} ${items[at]!.instr}?`, picture: queue(items, toRight), options: shuffle(random, itemOptions(items.filter((_, i) => i !== at))), answers: [answer.id],
    explain: `Dom jest po ${toRight ? 'prawej' : 'lewej'} stronie, więc tam jest początek kolejki. Tuż ${front ? 'przed' : 'za'} ${items[at]!.instr} idzie ${answer.one}.`,
  };
}
function shelfBetween(random: RandomSource): PictureDraft {
  const items = sample(random, ALL, 5), at = random.int(1, 3), [top, bottom] = [items[at - 1]!, items[at + 1]!];
  return {
    prompt: `Co jest pod ${top.instr} i jednocześnie nad ${bottom.instr}?`, picture: shelf(items), options: shuffle(random, itemOptions([items[at]!, ...items.filter((_, i) => Math.abs(i - at) > 1).slice(0, 2)])), answers: [items[at]!.id],
    explain: `Pod ${top.instr}, czyli niżej. Nad ${bottom.instr}, czyli wyżej. Na półce między nimi jest ${items[at]!.one}.`,
  };
}

export const polozenie: PictureLevels[] = [
  [leftRight, direction, whichHand],
  [onSheet, corners, walk],
  [aroundTable, aroundBox, between],
  [aboveBelow, inQueue, shelfBetween],
];
