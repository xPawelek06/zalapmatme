// Lekcja 5 działu Ułamki: „Porównywanie ułamków”. Specyfikacja: docs/content.md („Lekcja 5”).
import { lcm } from '../../lib/fraction';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputField, InputTask } from '../input-task';
import { commonDenominatorStep, coprimeBelow, drawUntil, expandText, fr, MAX_DENOMINATOR, mx, type Pair, PEOPLE, pick, properFraction, wholeAndRest } from './shared';

type Sign = '<' | '=' | '>';
const sign = (a: number, b: number): Sign => (a < b ? '<' : a > b ? '>' : '=');
const signField = (answer: Sign, step: number): InputField => ({ kind: 'choice', label: 'Znak', options: ['<', '=', '>'], answer, step });

/** Poziom 1: ten sam mianownik albo ten sam licznik. */
export function generateLesson5Level1(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const d = random.int(3, 12);
    const [p, q] = drawUntil<Pair>(() => [random.int(1, d - 1), random.int(1, d - 1)], ([a, b]) => a !== b, [1, 2]);
    const s = sign(p, q);
    return {
      type: 'ulamki-l5-1', seed,
      prompt: `Wstaw znak: ${fr(p, d)} … ${fr(q, d)}`,
      fields: [signField(s, 1)],
      steps: [
        { label: 'Zobacz, co jest takie samo', text: `Oba ułamki mają mianownik ${d}, więc kawałki są tej samej wielkości.` },
        { label: 'Porównaj liczniki', text: `${p} ${s} ${q}, więc ${fr(p, d)} ${s} ${fr(q, d)}.` },
      ],
      hint: `Szeroka strona znaku stoi przy większej liczbie, a czubek przy mniejszej: ${fr(Math.min(p, q), d)} < ${fr(Math.max(p, q), d)}.`,
    };
  }
  const n = random.int(1, 9);
  const [d1, d2] = drawUntil<Pair>(() => [random.int(2, 12), random.int(2, 12)], ([a, b]) => a !== b && a > n && b > n, [10, 11]);
  const s = sign(d2, d1), small = Math.min(d1, d2), big = Math.max(d1, d2);
  return {
    type: 'ulamki-l5-1', seed,
    prompt: `Wstaw znak: ${fr(n, d1)} … ${fr(n, d2)}`,
    fields: [signField(s, 1)],
    steps: [
      { label: 'Zobacz, co jest takie samo', text: `Oba ułamki mają licznik ${n}, więc w obu bierzesz tyle samo kawałków.` },
      { label: 'Porównaj wielkość kawałków', text: `${small} < ${big}. Im mniejszy mianownik, tym większy kawałek, więc ${fr(n, d1)} ${s} ${fr(n, d2)}.` },
    ],
    hint: `Większy mianownik to mniejsze kawałki. Dlatego ${fr(n, big)} < ${fr(n, small)}, choć ${big} > ${small}.`,
  };
}

/** Dwa ułamki właściwe o różnych mianownikach i licznikach, ze wspólnym mianownikiem w limicie. */
function differentFractions(random: RandomSource): [Pair, Pair] {
  return drawUntil<[Pair, Pair]>(
    () => [properFraction(random, 2, 12), properFraction(random, 2, 12)],
    ([[p, a], [q, b]]) => a !== b && p !== q && lcm(a, b) <= MAX_DENOMINATOR, [[3, 4], [5, 6]]);
}

/** Dwa równe ułamki zapisane inaczej, np. 2/3 i 8/12. */
function equalFractions(random: RandomSource): [Pair, Pair] {
  const { base, k } = drawUntil(() => ({ base: properFraction(random, 2, 12), k: random.int(2, 6) }),
    (value) => value.base[1] * value.k <= MAX_DENOMINATOR, { base: [2, 3] as Pair, k: 4 });
  const expanded: Pair = [base[0] * k, base[1] * k];
  return random.int(0, 1) === 0 ? [base, expanded] : [expanded, base];
}

/** Poziom 2: różne mianowniki, czasem ułamki równe. */
export function generateLesson5Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const [[p, d1], [q, d2]] = random.int(1, 5) === 1 ? equalFractions(random) : differentFractions(random);
  const common = lcm(d1, d2), a = p * common / d1, b = q * common / d2, s = sign(a, b);
  return {
    type: 'ulamki-l5-2', seed,
    prompt: `Wstaw znak: ${fr(p, d1)} … ${fr(q, d2)}`,
    fields: [signField(s, 2)],
    steps: [
      commonDenominatorStep([d1, d2]),
      { label: 'Rozszerz ułamki', text: `${expandText(p, d1, common)} ${expandText(q, d2, common)}` },
      { label: 'Porównaj liczniki', text: `${a} ${s} ${b}, więc ${fr(p, d1)} ${s} ${fr(q, d2)}.` },
    ],
    hint: `Nie porównuj od razu liczników ${p} i ${q}: przy mianownikach ${d1} i ${d2} kawałki mają różną wielkość.`,
  };
}

function whoHasMore(seed: number, random: RandomSource): InputTask {
  const i = random.int(0, PEOPLE.length - 1), j = (i + random.int(1, PEOPLE.length - 1)) % PEOPLE.length;
  const [name1, gender] = PEOPLE[i]!, name2 = PEOPLE[j]![0], she = gender === 'f';
  const [[p, d1], [q, d2]] = differentFractions(random);
  const common = lcm(d1, d2), a = p * common / d1, b = q * common / d2, more = a > b ? name1 : name2;
  const story = pick(random, [
    `${name1} ${she ? 'przebiegła' : 'przebiegł'} ${fr(p, d1)} trasy, a ${name2} ${fr(q, d2)} tej samej trasy. Kto przebiegł więcej?`,
    `${name1} ${she ? 'przeczytała' : 'przeczytał'} ${fr(p, d1)} książki, a ${name2} ${fr(q, d2)} tej samej książki. Kto przeczytał więcej?`,
    `${name1} ${she ? 'zjadła' : 'zjadł'} ${fr(p, d1)} swojej pizzy, a ${name2} ${fr(q, d2)} takiej samej pizzy. Kto zjadł więcej?`,
  ]);
  return {
    type: 'ulamki-l5-3', seed,
    prompt: `${story} Sprowadź ułamki do najmniejszego wspólnego mianownika.`,
    fields: [
      { kind: 'frac', label: name1, answer: [a, common], step: 1 },
      { kind: 'frac', label: name2, answer: [b, common], step: 1 },
      { kind: 'choice', label: 'Więcej', options: [name1, name2], answer: more, step: 2 },
    ],
    steps: [
      commonDenominatorStep([d1, d2]),
      { label: 'Rozszerz ułamki', text: `${expandText(p, d1, common)} ${expandText(q, d2, common)}` },
      { label: 'Porównaj liczniki', text: `${a} ${sign(a, b)} ${b}, więc większy ułamek ma ${more}.` },
    ],
    hint: `Liczniki porównujesz dopiero przy wspólnym mianowniku ${common}. Same ${p} i ${q} nic nie mówią, bo kawałki mają różną wielkość.`,
  };
}

function orderThree(seed: number, random: RandomSource): InputTask {
  const fractions = drawUntil<Pair[]>(
    () => [properFraction(random, 2, 12), properFraction(random, 2, 12), properFraction(random, 2, 12)],
    (list) => new Set(list.map(([, d]) => d)).size === 3 && new Set(list.map(([n]) => n)).size > 1 && list.map(([, d]) => d).reduce(lcm) <= MAX_DENOMINATOR,
    [[1, 2], [2, 3], [3, 4]]);
  const common = fractions.map(([, d]) => d).reduce(lcm);
  const value = ([n, d]: Pair) => n * common / d;
  const sorted = [...fractions].sort((x, y) => value(x) - value(y));
  return {
    type: 'ulamki-l5-3', seed,
    prompt: `Ustaw od najmniejszego do największego: ${fractions.map(([n, d]) => fr(n, d)).join(', ')}. Wpisz te same ułamki, bez rozszerzania.`,
    fields: ['Najmniejszy', 'Środkowy', 'Największy'].map((label, index) => ({ kind: 'frac' as const, label, answer: sorted[index]!, step: 2 })),
    steps: [
      commonDenominatorStep(fractions.map(([, d]) => d)),
      { label: 'Rozszerz ułamki', text: fractions.map(([n, d]) => expandText(n, d, common)).join(' ') },
      { label: 'Ustaw liczniki', text: `${sorted.map(value).join(' < ')}, więc ${sorted.map(([n, d]) => fr(n, d)).join(' < ')}.` },
    ],
    hint: `Nie ustawiaj ułamków według samych mianowników ani samych liczników. Najpierw wspólny mianownik ${common}.`,
  };
}

function mixedAndImproper(seed: number, random: RandomSource): InputTask {
  const sameWhole = random.int(0, 2) > 0;
  const { w1, r1, d1, w2, r2, d2 } = drawUntil(() => {
    const a = random.int(2, 12), b = random.int(2, 12), w = random.int(1, 4);
    return { w1: w, r1: coprimeBelow(random, a), d1: a, w2: sameWhole ? w : w + (random.int(0, 1) === 0 ? 1 : -1), r2: coprimeBelow(random, b), d2: b };
  }, (v) => v.d1 !== v.d2 && v.w2 > 0 && lcm(v.d1, v.d2) <= MAX_DENOMINATOR, { w1: 2, r1: 1, d1: 3, w2: 2, r2: 1, d2: 4 });
  const n2 = w2 * d2 + r2, [w, r] = wholeAndRest(n2, d2);
  const common = lcm(d1, d2), a = r1 * common / d1, b = r2 * common / d2;
  const s = w1 === w2 ? sign(a, b) : sign(w1, w2);
  const steps = [
    { label: 'Zamień na liczbę mieszaną', text: `${n2} : ${d2} = ${w} reszta ${r}, więc ${fr(n2, d2)} = ${mx(w, r, d2)}.` },
    { label: 'Porównaj całości', text: w1 === w2
      ? `W obu liczbach część całkowita to ${w1}, więc porównujesz części ułamkowe.`
      : `${w1} ${s} ${w2}, więc ${mx(w1, r1, d1)} ${s} ${fr(n2, d2)}. Części ułamkowych nie musisz już porównywać.` },
  ];
  if (w1 === w2) steps.push({ label: 'Porównaj części ułamkowe', text: `${expandText(r1, d1, common)} ${expandText(r2, d2, common)} ${a} ${s} ${b}, więc ${mx(w1, r1, d1)} ${s} ${fr(n2, d2)}.` });
  return {
    type: 'ulamki-l5-3', seed,
    prompt: `Wstaw znak: ${mx(w1, r1, d1)} … ${fr(n2, d2)}`,
    fields: [signField(s, steps.length - 1)],
    steps,
    hint: `Najpierw zapisz obie liczby w ten sam sposób: ${fr(n2, d2)} = ${mx(w, r, d2)}.`,
  };
}

/** Poziom 3: kto więcej (z treścią), kolejność trzech ułamków, liczba mieszana i ułamek niewłaściwy. */
export function generateLesson5Level3(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [whoHasMore, orderThree, mixedAndImproper])(seed, random);
}

/** „Sprawdź się” na końcu lekcji 5. */
export const lesson5Check: InputTask = {
  type: 'ulamki-l5-sprawdz', seed: 0,
  prompt: 'Sprowadź oba ułamki do mianownika 15 i wstaw znak: {{2/3}} … {{3/5}}',
  fields: [
    { kind: 'frac', label: 'Pierwszy ułamek', answer: [10, 15], step: 0 },
    { kind: 'frac', label: 'Drugi ułamek', answer: [9, 15], step: 1 },
    signField('>', 2),
  ],
  steps: [
    { label: 'Rozszerz pierwszy', text: '15 : 3 = 5, więc {{2/3}} = {{10/15}}.' },
    { label: 'Rozszerz drugi', text: '15 : 5 = 3, więc {{3/5}} = {{9/15}}.' },
    { label: 'Porównaj liczniki', text: '10 > 9, więc {{2/3}} > {{3/5}}.' },
  ],
  hint: 'Liczniki porównujesz dopiero przy tym samym mianowniku.',
};
