// Klasy 1–3, dział „Położenie i kierunki”. Same zadania z obrazkami.
import { ANIMALS, INK, put, svg, THINGS, type Item } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { childFromBehind, gridPicture, sides } from '../../generators/zerowka/polozenie';
import { pick, sample, shuffle, textOptions, type PictureDraft, type PictureLevel } from '../../generators/zerowka/picture-task';
import { block, fig, lesson, type Unit13 } from './helpers';

const ALL = [...ANIMALS, ...THINGS];
const r = (random: RandomSource, a: number, b: number) => random.int(a, b);
const itemOpts = (items: Item[]) => items.map(({ id, one }) => ({ id, label: one }));
const line = `stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;

type Dir = 'up' | 'down' | 'left' | 'right';
const STEP: Record<Dir, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
/** Pytanie o sąsiada w siatce 3 × 3: nazwy kierunków zależą od lekcji (nad/pod, północ/południe…). */
function neighbour(names: Record<Dir, string>, question: (dir: string, of: Item) => string, why: (dir: string, of: Item, answer: Item) => string): PictureLevel {
  return (random) => {
    const items = sample(random, ALL, 9);
    for (;;) {
      const at = r(random, 0, 8), dir = pick(random, Object.keys(STEP) as Dir[]), [dx, dy] = STEP[dir], x = (at % 3) + dx, y = Math.floor(at / 3) + dy;
      if (x < 0 || x > 2 || y < 0 || y > 2) continue;
      const end = y * 3 + x, answer = items[end]!, wrongIdx = [at, ...[0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => i !== at && i !== end && Math.abs((i % 3) - (at % 3)) + Math.abs(Math.floor(i / 3) - Math.floor(at / 3)) === 1)].slice(0, 3);
      return { prompt: question(names[dir], items[at]!), picture: gridPicture(items, at), options: shuffle(random, itemOpts([answer, ...wrongIdx.map((i) => items[i]!)])), answers: [answer.id], explain: why(names[dir], items[at]!, answer), explainPicture: gridPicture(items, at, end) };
    }
  };
}
const SPATIAL = { up: 'nad', down: 'pod', left: 'na lewo od', right: 'na prawo od' } as const;
// „nad kotem”, „na lewo od kota”: po „od” dopełniacz, po „nad/pod” narzędnik.
const relQ = (d: string, of: Item) => `Co jest ${d} ${d.endsWith(' od') ? of.gen : of.instr}?`;
const relWhy = (d: string, of: Item, a: Item) => `Zacznij od zaznaczonej kratki, tam jest ${of.one}. ${d.charAt(0).toUpperCase() + d.slice(1)} ${d.endsWith(' od') ? of.gen : of.instr} jest ${a.one}.`;
const rel = neighbour(SPATIAL, relQ, relWhy);
const between = (random: RandomSource): PictureDraft => {
  const items = sample(random, ALL, 5), at = r(random, 1, 3), answer = items[at]!;
  return { prompt: `Co stoi między: ${items[at - 1]!.one} i ${items[at + 1]!.one}?`, picture: svg(5 * 68 + 8, 76, items.map(({ id }, i) => put(id, 8 + i * 68, 8, 60)).join('')), options: shuffle(random, itemOpts(sample(random, items.filter((x) => x !== answer), 3).concat(answer))), answers: [answer.id], explain: `Znajdź obie rzeczy. To, co stoi pomiędzy nimi, to ${answer.one}.` };
};

// ---- lewa i prawa ----
const myHand = (random: RandomSource): PictureDraft => { const held = pick(random, THINGS.filter(({ id }) => id !== 'car')), left = r(random, 0, 1) === 0; return { prompt: `Widzisz plecy dziecka, stoi tak jak ty. W której ręce trzyma ${held.acc}?`, picture: childFromBehind(left ? 'left' : 'right', held.id, '#15803D'), options: textOptions(['w lewej', 'w prawej']), answers: [left ? 'w lewej' : 'w prawej'], explain: `Dziecko patrzy w tę samą stronę co ty, więc jego ${left ? 'lewa' : 'prawa'} ręka jest po twojej ${left ? 'lewej' : 'prawej'} stronie.` }; };
const mySide = (random: RandomSource): PictureDraft => { const [a, b] = sample(random, ALL, 2), left = r(random, 0, 1) === 0, answer = left ? a! : b!; return { prompt: `Co jest po ${left ? 'lewej' : 'prawej'} stronie kartki?`, picture: sides(a!.id, b!.id), options: itemOpts(shuffle(random, [a!, b!])), answers: [answer.id], explain: `Lewa ręka to ta, którą zwykle nie piszesz (u większości osób). Po ${left ? 'lewej' : 'prawej'} jest ${answer.one}.` }; };
const PARTS = [['lewe oko', 'prawe oko'], ['lewe ucho', 'prawe ucho'], ['lewa noga', 'prawa noga'], ['lewa ręka', 'prawa ręka']] as const;
const bodyWord = (random: RandomSource): PictureDraft => { const [l, p] = pick(random, PARTS), left = r(random, 0, 1) === 0; return { prompt: `Podnieś prawą rękę. Co masz po tej samej stronie: ${left ? `${l} czy ${p}` : `${p} czy ${l}`}?`, options: textOptions([l, p]), answers: [p], explain: `Wszystko, co jest po stronie prawej ręki, to prawa strona ciała: ${p}.` }; };

/** Dziecko twarzą do nas: jego prawa ręka jest po naszej lewej. */
function childFacing(hand: 'left' | 'right'): string {
  const raisedOnScreenLeft = hand === 'right';
  const arm = (screenLeft: boolean) => { const s = screenLeft ? -1 : 1, x = 130 + s * 26, up = screenLeft === raisedOnScreenLeft; return up ? `<path d="M${x} 104L${130 + s * 66} 66" stroke="#F3C9A5" stroke-width="13" stroke-linecap="round"/><circle cx="${130 + s * 70}" cy="60" r="10" fill="#F3C9A5" ${line}/>` : `<path d="M${x} 104L${130 + s * 46} 150" stroke="#F3C9A5" stroke-width="13" stroke-linecap="round"/>`; };
  return svg(260, 220, `${arm(true)}${arm(false)}<path d="M100 92h60l6 74H94z" fill="#DC2626" ${line}/><path d="M102 166h24v46h-20zM134 166h24l-4 46h-20z" fill="#2563EB" ${line}/><circle cx="130" cy="58" r="32" fill="#F3C9A5" ${line}/><circle cx="118" cy="54" r="4" fill="${INK}"/><circle cx="142" cy="54" r="4" fill="${INK}"/><path d="M118 70q12 10 24 0" fill="none" ${line}/>`, 'dziecko stoi twarzą do ciebie');
}
const other1 = (random: RandomSource): PictureDraft => { const right = r(random, 0, 1) === 0; return { prompt: 'To dziecko stoi twarzą do ciebie. Którą rękę podniosło?', picture: childFacing(right ? 'right' : 'left'), options: textOptions(['lewą', 'prawą']), answers: [right ? 'prawą' : 'lewą'], explain: `Dziecko patrzy na ciebie, więc jego strony są odwrócone. Ręka po twojej ${right ? 'lewej' : 'prawej'} stronie to jego ${right ? 'prawa' : 'lewa'} ręka.` }; };
const other2 = (random: RandomSource): PictureDraft => { const right = r(random, 0, 1) === 0; return { prompt: `Kolega stoi twarzą do ciebie i podnosi ${right ? 'prawą' : 'lewą'} rękę. Po której stronie (patrząc od ciebie) zobaczysz tę rękę?`, options: textOptions(['po mojej lewej', 'po mojej prawej']), answers: [right ? 'po mojej lewej' : 'po mojej prawej'], explain: 'Gdy ktoś stoi twarzą do ciebie, jego prawa strona jest po twojej lewej. Odwróć się tak jak on, a zobaczysz.' }; };
const other3 = (random: RandomSource): PictureDraft => (r(random, 0, 1) ? other1 : myHand)(random);

// ---- kartka, kratki ----
const SPOTS: [string, number, number][] = [['w lewym górnym rogu', 12, 12], ['w prawym górnym rogu', 168, 12], ['w lewym dolnym rogu', 12, 168], ['w prawym dolnym rogu', 168, 168], ['na środku', 90, 90]];
const sheet = (body: string) => svg(240, 240, `<rect x="2" y="2" width="236" height="236" rx="6" fill="#fff" ${line}/>${body}`, 'kartka');
const paper1 = (random: RandomSource): PictureDraft => { const items = sample(random, ALL, 5), at = r(random, 0, 4); return { prompt: `Co jest ${SPOTS[at]![0]} kartki?`, picture: sheet(SPOTS.map(([, x, y], i) => put(items[i]!.id, x, y, 60)).join('')), options: shuffle(random, itemOpts([items[at]!, ...sample(random, items.filter((_, i) => i !== at), 3)])), answers: [items[at]!.id], explain: `${SPOTS[at]![0].charAt(0).toUpperCase() + SPOTS[at]![0].slice(1)} jest ${items[at]!.one}.` }; };
const WALK = { up: 'w górę', down: 'w dół', left: 'w lewo', right: 'w prawo' } as const;
const paper2 = neighbour(WALK, (d, of) => `Zaczynasz w zaznaczonej kratce (${of.one}). Idziesz o 1 kratkę ${d}. Gdzie jesteś?`, (d, _of, a) => `Jedna kratka ${d} od zaznaczonej: ${a.one}.`);
const paper3 = (random: RandomSource): PictureDraft => {
  const items = sample(random, ALL, 9);
  for (;;) {
    const at = r(random, 0, 8), dx = r(random, -2, 2), dy = r(random, -2, 2), x = (at % 3) + dx, y = Math.floor(at / 3) + dy;
    if (x < 0 || x > 2 || y < 0 || y > 2 || dx === 0 || dy === 0) continue;
    const end = y * 3 + x, answer = items[end]!, wrong = sample(random, items.filter((i) => i !== answer), 3);
    const path = `${Math.abs(dx)} ${Math.abs(dx) === 1 ? 'kratkę' : 'kratki'} ${dx < 0 ? 'w lewo' : 'w prawo'} i ${Math.abs(dy)} ${Math.abs(dy) === 1 ? 'kratkę' : 'kratki'} ${dy < 0 ? 'w górę' : 'w dół'}`;
    return { prompt: `Zaczynasz w zaznaczonej kratce. Idziesz ${path}. Gdzie jesteś?`, picture: gridPicture(items, at), options: shuffle(random, itemOpts([answer, ...wrong])), answers: [answer.id], explain: `Idź palcem: najpierw ${path.split(' i ')[0]}, potem ${path.split(' i ')[1]}. Trafiasz na: ${answer.one}.`, explainPicture: gridPicture(items, at, end) };
  }
};

// ---- pion, poziom, skos ----
const LINES = { pion: 'M60 10v100', poziom: 'M10 60h100', skos: 'M18 102L102 18' } as const;
type LineKind = keyof typeof LINES;
const lineSvg = (kind: LineKind, color = '#6D28D9') => svg(120, 120, `<path d="${kind === 'skos' && color === '#EA580C' ? 'M18 18L102 102' : LINES[kind]}" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`, `linia: ${kind}`);
const lineName = (random: RandomSource): PictureDraft => { const k = pick(random, Object.keys(LINES) as LineKind[]); return { prompt: 'Jak biegnie ta linia?', picture: lineSvg(k, r(random, 0, 1) ? '#6D28D9' : '#EA580C'), options: textOptions(['pion', 'poziom', 'skos']), answers: [k], explain: k === 'pion' ? 'Linia z góry na dół, jak sznurek z ciężarkiem: to pion.' : k === 'poziom' ? 'Linia od lewej do prawej, jak powierzchnia wody w szklance: to poziom.' : 'Linia pochylona, ani pion, ani poziom: to skos.' }; };
const linePick = (random: RandomSource): PictureDraft => { const k = pick(random, Object.keys(LINES) as LineKind[]); return { prompt: `Która linia to ${k}?`, options: (['pion', 'poziom', 'skos'] as LineKind[]).map((id, i) => ({ id, label: `linia ${i + 1}`, svg: lineSvg(id) })), answers: [k], explain: 'Pion: z góry na dół. Poziom: od lewej do prawej. Skos: pochylona.' }; };
const THINGS_LINES: [string, LineKind][] = [['maszt flagi', 'pion'], ['słup latarni', 'pion'], ['pień drzewa', 'pion'], ['blat stołu', 'poziom'], ['powierzchnia wody w wannie', 'poziom'], ['półka na książki', 'poziom'], ['zjeżdżalnia', 'skos'], ['dach domu', 'skos'], ['drabina oparta o ścianę', 'skos']];
const lineWorld = (random: RandomSource): PictureDraft => { const [thing, k] = pick(random, THINGS_LINES); return { prompt: `Jak zwykle biegnie ${thing}: w pionie, w poziomie czy na skos?`, options: textOptions(['w pionie', 'w poziomie', 'na skos']), answers: [k === 'pion' ? 'w pionie' : k === 'poziom' ? 'w poziomie' : 'na skos'], explain: `${thing.charAt(0).toUpperCase() + thing.slice(1)}: ${k}.` }; };

// ---- z bliska i z daleka ----
const scene = (big: number, small: number, id: string, swap: boolean) => svg(300, 150, `<path d="M0 120h300" stroke="#86EFAC" stroke-width="40"/>${put(id, swap ? 190 : 20, 130 - big, big)}${put(id, swap ? 40 : 210, 110 - small, small)}`, 'dwie takie same rzeczy, bliżej i dalej');
const far1 = (random: RandomSource): PictureDraft => { const it = pick(random, ALL), swap = r(random, 0, 1) === 0, far = r(random, 0, 1) === 0; const leftIsBig = !swap; const answer = far ? (leftIsBig ? 'prawa' : 'lewa') : (leftIsBig ? 'lewa' : 'prawa'); return { prompt: `To dwie takie same rzeczy. Która jest ${far ? 'dalej' : 'bliżej'}: lewa czy prawa?`, picture: scene(110, 50, it.id, swap), options: textOptions(['lewa', 'prawa']), answers: [answer], explain: 'Rzeczy daleko wydają się mniejsze, a blisko większe. Naprawdę są tak samo duże.' }; };
const far2 = (random: RandomSource): PictureDraft => { const pairs: [string, string][] = [['wydaje się mniejszy', 'jest daleko'], ['wydaje się większy', 'jest blisko']], [seen, why] = pick(random, pairs); return { prompt: `Samochód ${seen} niż drugi, taki sam samochód. Co to znaczy?`, options: textOptions(['jest daleko', 'jest blisko', 'jest naprawdę mniejszy']), answers: [why], explain: 'Ten sam przedmiot z daleka wygląda na mniejszy, a z bliska na większy.' }; };
const far3 = (random: RandomSource): PictureDraft => { const it = pick(random, ALL); return { prompt: `Na obrazku są dwie takie same rzeczy (${it.one}). Ta z tyłu wygląda na mniejszą. Czy naprawdę jest mniejsza?`, picture: scene(110, 50, it.id, false), options: textOptions(['nie, jest dalej', 'tak, jest mniejsza']), answers: ['nie, jest dalej'], explain: 'To ta sama rzecz, tylko stoi dalej. Z daleka wszystko wygląda na mniejsze.' }; };

// ---- plan i strony świata ----
const PLAN = ['dom', 'szkoła', 'park', 'sklep', 'kościół', 'boisko', 'apteka', 'poczta', 'staw'] as const;
const PLAN_ICON: Record<string, string> = { dom: '🏠', szkoła: '🏫', park: '🌳', sklep: '🛒', kościół: '⛪', boisko: '⚽', apteka: '💊', poczta: '✉️', staw: '🦆' };
const planSvg = (order: string[], mark: number, end?: number, compass = false) => svg(compass ? 380 : 246, 246, order.map((name, i) => { const x = 3 + (i % 3) * 80, y = 3 + Math.floor(i / 3) * 80; return `<rect x="${x}" y="${y}" width="80" height="80" fill="${i === mark ? '#EDE9FE' : i === end ? '#DCFCE7' : '#fff'}" stroke="${i === mark ? '#6D28D9' : INK}" stroke-width="${i === mark ? 5 : 2}"/><text x="${x + 40}" y="${y + 42}" font-size="30" text-anchor="middle">${PLAN_ICON[name]}</text><text x="${x + 40}" y="${y + 70}" font-size="13" text-anchor="middle" fill="${INK}">${name}</text>`; }).join('') + (compass ? `<g transform="translate(316 123)" font-size="14" text-anchor="middle" fill="${INK}"><path d="M0 -36v72M-30 0h60" ${line}/><text y="-44" font-weight="700">północ</text><text y="54">południe</text><text x="-34" y="-8" text-anchor="end">zachód</text><text x="34" y="-8" text-anchor="start">wschód</text></g>` : ''), compass ? 'plan z różą wiatrów' : 'plan osiedla');
function planLevel(names: Record<Dir, string>, compass: boolean): PictureLevel {
  return (random) => {
    const order = shuffle(random, [...PLAN]);
    for (;;) {
      const at = r(random, 0, 8), dir = pick(random, Object.keys(STEP) as Dir[]), [dx, dy] = STEP[dir], x = (at % 3) + dx, y = Math.floor(at / 3) + dy;
      if (x < 0 || x > 2 || y < 0 || y > 2) continue;
      const end = y * 3 + x, answer = order[end]!, wrong = sample(random, order.filter((n, i) => i !== end && i !== at), 3);
      return { prompt: `Plan widzisz z góry. Co jest ${names[dir]} od: ${order[at]}?`, picture: planSvg(order, at, undefined, compass), options: shuffle(random, textOptions([answer, ...wrong])), answers: [answer], explain: `${compass ? 'Północ jest na górze planu, południe na dole, wschód po prawej, zachód po lewej. ' : ''}${names[dir].charAt(0).toUpperCase() + names[dir].slice(1)} od: ${order[at]} jest ${answer}.`, explainPicture: planSvg(order, at, end, compass) };
    }
  };
}
const plan1 = planLevel({ up: 'nad', down: 'pod', left: 'na lewo', right: 'na prawo' }, false);
const plan2 = (random: RandomSource): PictureDraft => { const order = shuffle(random, [...PLAN]), a = r(random, 0, 8); let b = r(random, 0, 8); while (b === a) b = r(random, 0, 8); const steps = Math.abs((a % 3) - (b % 3)) + Math.abs(Math.floor(a / 3) - Math.floor(b / 3)); return { prompt: `Idziesz po kratkach planu tylko w górę, w dół, w lewo albo w prawo. Ile najmniej kratek przejdziesz od: ${order[a]} do: ${order[b]}?`, picture: planSvg(order, a, b), options: shuffle(random, textOptions([...new Set([steps, steps + 1, Math.max(1, steps - 1), steps + 2])].map(String))), answers: [String(steps)], explain: `${Math.abs((a % 3) - (b % 3))} w bok i ${Math.abs(Math.floor(a / 3) - Math.floor(b / 3))} w górę albo w dół, razem ${steps}.` }; };
const COMPASS = { up: 'na północ', down: 'na południe', left: 'na zachód', right: 'na wschód' } as const;
const world1 = planLevel(COMPASS, true);
const SUN: [string, string][] = [['Słońce wschodzi na…', 'wschodzie'], ['Słońce zachodzi na…', 'zachodzie'], ['W południe w Polsce słońce jest na…', 'południu']];
const world2 = (random: RandomSource): PictureDraft => { const [q, a] = pick(random, SUN); return { prompt: q, options: textOptions(['wschodzie', 'zachodzie', 'południu', 'północy']), answers: [a], explain: 'Słońce wschodzi na wschodzie, w południe jest na południu, a zachodzi na zachodzie. Na północy w Polsce nie bywa.' }; };
const OPP: Record<string, string> = { północ: 'południe', południe: 'północ', wschód: 'zachód', zachód: 'wschód' };
const world3 = (random: RandomSource): PictureDraft => { const k = pick(random, Object.keys(OPP)); return { prompt: `Stoisz twarzą na ${k}. Co masz za plecami?`, options: textOptions(Object.keys(OPP)), answers: [OPP[k]!], explain: `Za plecami masz stronę przeciwną: ${k} i ${OPP[k]} są naprzeciw siebie.` }; };

const lessons = [
  lesson('wzajemne-polozenie', 'Wzajemne położenie obiektów', 'nad, pod, obok, między', { blocks: [block('Słowa położenia', 'Nad, pod, na lewo od, na prawo od, między. Zawsze mówisz, względem czego: kot jest nad psem, piłka między kotem a misiem.')], careful: '„Na lewo od” znaczy po lewej stronie tej rzeczy, patrząc tak jak ty, a nie jak ona.' }, { picture: [rel, between, rel] }),
  lesson('lewa-prawa-ja', 'Lewa i prawa strona własnego ciała', 'moja lewa i prawa ręka', { blocks: [block('Twoja lewa i prawa', 'Ręka, którą piszesz, to zwykle prawa (u osób leworęcznych lewa). Wszystko po jej stronie to twoja prawa strona: prawe oko, prawe ucho, prawa noga.')], careful: 'Gdy się obrócisz, lewa i prawa obracają się razem z tobą.' }, { picture: [mySide, bodyWord, myHand] }),
  lesson('lewa-prawa-inni', 'Lewa i prawa strona u innych osób', 'gdy ktoś stoi twarzą do ciebie', { blocks: [block('Odwrotnie', 'Gdy ktoś stoi twarzą do ciebie, jego prawa ręka jest po twojej lewej stronie. Gdy stoi plecami, jego strony są takie same jak twoje.', fig(childFacing('right'), 'podniesiona prawa ręka'))], careful: 'Przy osobie twarzą do ciebie odwróć się w myślach tak jak ona. Wtedy się nie pomylisz.' }, { picture: [other1, other2, other3] }),
  lesson('kartka', 'Lewa, prawa, góra, dół na kartce papieru', 'rogi kartki i ruch po kratkach', { blocks: [block('Kartka', 'Kartka ma górę, dół, lewą i prawą stronę oraz cztery rogi: lewy górny, prawy górny, lewy dolny i prawy dolny.')], careful: 'Kartka leży przed tobą, więc jej lewa strona jest po twojej lewej ręce.' }, { picture: [paper1, paper2, paper3] }),
  lesson('pion-poziom-skos', 'Pion, poziom, skos', 'jak biegną linie', { blocks: [block('Trzy kierunki', 'Pion biegnie z góry na dół, jak maszt flagi. Poziom od lewej do prawej, jak blat stołu. Skos jest pochylony, jak zjeżdżalnia.', fig(lineSvg('pion'), 'pion'), fig(lineSvg('poziom'), 'poziom'), fig(lineSvg('skos'), 'skos'))], careful: 'Linia pochylona tylko trochę to też skos.' }, { picture: [lineName, linePick, lineWorld] }),
  lesson('blisko-daleko', 'Obiekty widziane z bliska i z daleka', 'dalej znaczy mniejsze na obrazku', { blocks: [block('Blisko i daleko', 'Ta sama rzecz z bliska wygląda na dużą, a z daleka na małą. Dom na horyzoncie wygląda jak zabawka, ale wcale nie jest mały.')], careful: 'Mniejsza na obrazku nie znaczy mniejsza naprawdę.' }, { picture: [far1, far2, far3] }),
  lesson('plan', 'Widok z góry. Plan miasta', 'plan jak z lotu ptaka', { blocks: [block('Z góry', 'Plan pokazuje miejsce widziane z góry, jak z lotu ptaka. Na planie widać, co jest obok czego i jak dojść z jednego miejsca do drugiego.')], careful: 'Na planie liczysz kratki tylko w bok oraz w górę i w dół, bez chodzenia na skos.' }, { picture: [plan1, plan2, plan2] }),
  lesson('strony-swiata', 'Strony świata: północ, południe, wschód, zachód', 'N na górze mapy', { blocks: [block('Strony świata', 'Na mapie północ jest zwykle na górze, południe na dole, wschód po prawej, a zachód po lewej. Słońce wschodzi na wschodzie, a zachodzi na zachodzie.')], careful: 'Wschód jest po prawej tylko wtedy, gdy mapa ma północ na górze.' }, { picture: [world1, world2, world3] }),
];

export const position: Unit13 = { slug: 'polozenie-i-kierunki', title: 'Położenie i kierunki', section: 'Położenie i kierunki', order: 1, description: '8 lekcji: lewa i prawa, plan, strony świata', lessons };
