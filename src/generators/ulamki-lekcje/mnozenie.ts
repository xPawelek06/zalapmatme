// Lekcja 8 działu Ułamki: „Mnożenie”. Specyfikacja: docs/content.md („Lekcja 8”).
import { gcd } from '../../lib/fraction';
import { plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import { play, type InputTask } from '../input-task';
import { cf, coprimeBelow, drawUntil, fr, improperStep, MAX_DENOMINATOR, multiplySteps, mx, type Pair, pick, pickPerson, properFraction, resultField, simplifySteps, SIMPLEST } from './shared';

/** Ułamek z liczby: jedna część, potem tyle części, ile mówi licznik. */
const ofNumberSteps = (p: number, d: number, total: number) => play(
  ['Policz jedną część', `Mianownik to ${d}, więc dzielisz ${total} na ${plural(d, `${d} równą część`, `${d} równe części`, `${d} równych części`)}. ${total} : ${d} = ${total / d}. Tyle ma jedna część.`, `${total} : [k2|${d}] = ${total / d}`],
  ['Weź tyle części, ile mówi licznik', `Licznik to ${p}, więc bierzesz ${p} razy po ${total / d}. ${p} · ${total / d} = ${p * total / d}.`, `[k1|${p}] · ${total / d} = ${p * total / d}`]);

/** Mianownik, licznik i liczba, która dzieli się przez ten mianownik. */
function partOfNumber(random: RandomSource, denominators: number[], drawTotal: () => number): { p: number; d: number; total: number } {
  const d = pick(random, denominators);
  const p = drawUntil(() => coprimeBelow(random, d), (value) => value > 1 || d === 2, 1);
  return { p, d, total: drawUntil(drawTotal, (value) => value % d === 0, 120) };
}

const ofNumberHint = (p: number, d: number, total: number) => `Ułamek z liczby to mnożenie: ${fr(p, d)} · ${total}. Dzielisz przez mianownik ${d}, a mnożysz przez licznik ${p}, nie odwrotnie.`;

/** Poziom 1: liczba razy ułamek, ułamek z liczby albo dwa ułamki, w których nic się nie skraca. */
export function generateLesson8Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const form = random.int(0, 2);
  if (form === 2) {
    const { p, d, total } = partOfNumber(random, [2, 3, 4, 5, 6, 8, 10], () => random.int(12, 80));
    return {
      type: 'ulamki-l8-1', seed,
      prompt: `Oblicz ${fr(p, d)} z liczby ${total}.`,
      fields: [{ kind: 'num', label: 'Wynik', answer: total / d * p, step: 1 }],
      steps: ofNumberSteps(p, d, total),
      hint: ofNumberHint(p, d, total),
    };
  }
  if (form === 0) {
    const { k, p, d } = drawUntil(() => { const [n, m] = properFraction(random, 2, 12); return { k: random.int(2, 9), p: n, d: m }; },
      (value) => (value.k * value.p) % value.d !== 0, { k: 3, p: 2, d: 7 });
    const n = k * p, tail = simplifySteps(n, d);
    return {
      type: 'ulamki-l8-1', seed,
      prompt: `Oblicz: ${k} · ${fr(p, d)}. ${SIMPLEST}`,
      fields: [resultField('Wynik', n, d, tail.length)],
      steps: [...play(['Pomnóż licznik', `Liczbę mnożysz tylko przez licznik: ${k} · ${p} = ${n}. Mianownik ${d} zostaje: ${fr(n, d)}.`, `[k3|${k}] · ${cf(p, d)} = {{*[k3|${k}] · ${p}|${d}}} = ${cf(n, d)}`]), ...tail],
      hint: `Przez ${k} mnożysz tylko licznik. Gdy pomnożysz też mianownik, wyjdzie ${fr(n, k * d)}, a to dalej ${fr(p, d)}, tylko rozszerzone.`,
    };
  }
  const [[p, d], [q, e]] = drawUntil<[Pair, Pair]>(() => [properFraction(random, 2, 7), properFraction(random, 2, 7)],
    ([[a, b], [c, f]]) => gcd(a, f) === 1 && gcd(c, b) === 1 && b * f <= MAX_DENOMINATOR, [[2, 3], [4, 5]]);
  return {
    type: 'ulamki-l8-1', seed,
    prompt: `Oblicz: ${fr(p, d)} · ${fr(q, e)}`,
    fields: [{ kind: 'frac', label: 'Wynik', answer: [p * q, d * e], step: 2 }],
    steps: play(
      ['Pomnóż liczniki', `Licznik mnożysz przez licznik: ${p} · ${q} = ${p * q}. To nowy licznik.`, `[k1|${p}] · [k1|${q}] = [k1|${p * q}]`],
      ['Pomnóż mianowniki', `Mianownik mnożysz przez mianownik: ${d} · ${e} = ${d * e}. To nowy mianownik.`, `[k2|${d}] · [k2|${e}] = [k2|${d * e}]`],
      ['Zapisz wynik', `${fr(p, d)} · ${fr(q, e)} = ${fr(p * q, d * e)}.`, `${cf(p, d)} · ${cf(q, e)} = {{*${p} · ${q}|${d} · ${e}}} = ${cf(p * q, d * e)}`]),
    hint: `Przy mnożeniu nie szukasz wspólnego mianownika. Mnożysz ${p} · ${q} na górze i ${d} · ${e} na dole.`,
  };
}

/** Dwa ułamki ze skracaniem na krzyż. */
function crossTask(seed: number, random: RandomSource): InputTask {
  const [first, second] = drawUntil<[Pair, Pair]>(() => [properFraction(random, 3, 15), properFraction(random, 3, 15)], ([[a, b], [c, d]]) => {
    const g1 = gcd(a, d), g2 = gcd(c, b);
    return g1 * g2 > 1 && (b / g2) * (d / g1) <= MAX_DENOMINATOR;
  }, [[4, 9], [3, 8]]);
  const { steps, result } = multiplySteps(first, second);
  const [a, b] = first, [c, d] = second;
  return {
    type: 'ulamki-l8-2', seed,
    prompt: `Oblicz: ${fr(a, b)} · ${fr(c, d)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', ...result, steps.length - 1)],
    steps,
    hint: `Na krzyż sprawdzasz pary licznik i mianownik: ${a} i ${d} oraz ${c} i ${b}. Skracasz tę, która ma wspólny dzielnik większy od 1. Liczników ${a} i ${c} nie skracasz ze sobą.`,
  };
}

/** Liczba mieszana razy ułamek albo dwie liczby mieszane. */
function mixedTask(seed: number, random: RandomSource): InputTask {
  const { w, r, d, v, q, e } = drawUntil(() => {
    const [x, m] = properFraction(random, 2, 6), [y, k] = properFraction(random, 2, 6);
    return { w: random.int(1, 3), r: x, d: m, v: random.int(0, 2), q: y, e: k };
  }, (t) => {
    const n = (t.w * t.d + t.r) * (t.v * t.e + t.q), m = t.d * t.e, g = gcd(n, m);
    return m / g > 1 && m / g <= MAX_DENOMINATOR;
  }, { w: 2, r: 1, d: 4, v: 0, q: 2, e: 5 });
  const first: Pair = [w * d + r, d], second: Pair = [v * e + q, e];
  const { steps, result } = multiplySteps(first, second);
  const all = [improperStep(w, r, d, v > 0 ? 'Zamień pierwszą liczbę na ułamek niewłaściwy' : 'Zamień na ułamek niewłaściwy'), ...(v > 0 ? [improperStep(v, q, e, 'Zamień drugą liczbę na ułamek niewłaściwy')] : []), ...steps, ...simplifySteps(...result)];
  return {
    type: 'ulamki-l8-2', seed,
    prompt: `Oblicz: ${mx(w, r, d)} · ${v > 0 ? mx(v, q, e) : fr(q, e)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', ...result, all.length - 1)],
    steps: all,
    hint: `Nie mnóż osobno całości i osobno ułamków. Najpierw zamień ${mx(w, r, d)} na ${fr(...first)}.`,
  };
}

/** Poziom 2: raz skracanie na krzyż, raz liczby mieszane. */
export function generateLesson8Level2(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [crossTask, mixedTask])(seed, random);
}

/** Z treścią: ułamek z liczby, a przy `rest` jeszcze to, co zostaje. */
function partStory(seed: number, random: RandomSource, rest: boolean): InputTask {
  const scene = random.int(0, 2);
  // Przy połowie reszta jest taka sama jak część, więc pytanie „ile zostało” niczego by nie sprawdzało.
  const { p, d, total } = partOfNumber(random, rest ? [3, 4, 5, 6, 8, 10] : [2, 3, 4, 5, 6, 8, 10],
    () => [random.int(16, 30), 50 * random.int(4, 24), 10 * random.int(6, 18)][scene]!);
  const { name, she } = pickPerson(random);
  const scenes: { story: string; part: [string, string]; rest: [string, string] }[] = [
    { story: `Klasa liczy ${total} ${plural(total, 'osobę', 'osoby', 'osób')}. Dziewczyny to ${fr(p, d)} klasy.`, part: ['Ile jest dziewczyn?', 'Dziewczyn'], rest: ['Ilu jest chłopców?', 'Chłopców'] },
    { story: `Rower kosztuje ${total} zł. ${name} ma już ${fr(p, d)} tej kwoty.`, part: ['Ile to złotych?', 'Złotych'], rest: ['Ile złotych jeszcze brakuje?', 'Brakuje (zł)'] },
    { story: `Film trwa ${total} minut. ${name} ${she ? 'obejrzała' : 'obejrzał'} już ${fr(p, d)} filmu.`, part: ['Ile to minut?', 'Minut'], rest: ['Ile minut zostało do końca?', 'Zostało minut'] },
  ];
  const { story, ...ask } = scenes[scene]!, [question, label] = rest ? ask.rest : ask.part, part = total / d * p, left = total - part;
  return {
    type: 'ulamki-l8-3', seed,
    prompt: `${story} ${question}`,
    fields: [{ kind: 'num', label, answer: rest ? left : part, step: rest ? 2 : 1 }],
    steps: [...ofNumberSteps(p, d, total), ...(rest ? play(['Odejmij od całości', `Pytanie jest o to, co zostaje poza tą częścią. ${total} − ${part} = ${left}.`, `${total} − [k1|${part}] = ${left}`]) : [])],
    hint: rest ? `${part} to jeszcze nie odpowiedź, bo tyle ma ${fr(p, d)} z ${total}. Pytanie jest o resztę, więc odejmujesz: ${total} − ${part} = ${left}.` : ofNumberHint(p, d, total),
  };
}

/** Z treścią: część z części, czyli ułamek razy ułamek. */
function partOfPart(seed: number, random: RandomSource): InputTask {
  const [whole, taken] = drawUntil<[Pair, Pair]>(() => [properFraction(random, 2, 10), properFraction(random, 2, 6)],
    ([[a, b], [c, d]]) => (a !== c || b !== d) && b * d / (gcd(c, b) * gcd(a, d)) <= MAX_DENOMINATOR, [[3, 4], [2, 3]]);
  const { name, she } = pickPerson(random), A = fr(...whole), C = fr(...taken);
  const story = pick(random, [
    `W pudełku zostało ${A} pizzy. ${name} ${she ? 'zjadła' : 'zjadł'} ${C} tego, co zostało. Jaką część całej pizzy ${she ? 'zjadła' : 'zjadł'} ${name}?`,
    `Warzywa rosną na ${A} ogrodu. Pomidory zajmują ${C} tej części. Jaką część całego ogrodu zajmują pomidory?`,
    `${name} ${she ? 'przeczytała' : 'przeczytał'} ${A} książki, z tego ${C} w sobotę. Jaką część całej książki ${she ? 'przeczytała' : 'przeczytał'} ${name} w sobotę?`,
  ]);
  const { steps, result } = multiplySteps(taken, whole);
  return {
    type: 'ulamki-l8-3', seed,
    prompt: `${story} ${SIMPLEST}`,
    fields: [resultField('Wynik', ...result, steps.length)],
    steps: [...play(['Zapisz działanie', `Szukasz ${C} z ${A}. Część z części liczysz mnożeniem: ${C} · ${A}.`, `${cf(...taken)} · ${cf(...whole)}`]), ...steps],
    hint: `${C} to część tego, co opisuje ${A}, a nie część całości. Dlatego mnożysz, a wynik jest mniejszy niż ${A}.`,
  };
}

/** Poziom 3: same zadania z treścią: ułamek z liczby, ile zostało, część z części. */
export function generateLesson8Level3(seed: number): InputTask {
  const random = createRandom(seed);
  const form = random.int(0, 2);
  return form === 2 ? partOfPart(seed, random) : partStory(seed, random, form === 1);
}

/** „Sprawdź się” na końcu lekcji 8: dwa osobne zadania. */
export const lesson8Checks: InputTask[] = [
  {
    type: 'ulamki-l8-sprawdz', seed: 0,
    prompt: `Oblicz: {{5/6}} · {{3/10}}. ${SIMPLEST}`,
    fields: [resultField('Iloczyn', 1, 4, 2)],
    steps: multiplySteps([5, 6], [3, 10]).steps,
    hint: 'Gdy wyszło {{15/60}}, wartość jest dobra, ale trzeba ją jeszcze skrócić. Po skróceniu na krzyż liczysz na mniejszych liczbach.',
  },
  {
    type: 'ulamki-l8-sprawdz', seed: 1,
    prompt: 'Oblicz {{2/3}} z liczby 24.',
    fields: [{ kind: 'num', label: 'Wynik', answer: 16, step: 1 }],
    steps: ofNumberSteps(2, 3, 24),
    hint: 'Dzielisz przez mianownik 3, a mnożysz przez licznik 2, nie odwrotnie.',
  },
];
