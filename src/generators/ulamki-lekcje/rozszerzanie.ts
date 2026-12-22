// Lekcja 3 działu Ułamki: „Rozszerzanie ułamków”. Specyfikacja: docs/content.md („Lekcja 3”).
import { lcm } from '../../lib/fraction';
import { equalPieces, plural } from '../../lib/fraction-words';
import { createRandom } from '../../lib/random';
import { play, type InputTask } from '../input-task';
import { cf, cfBy, commonDenominatorSteps, coprimeBelow, drawUntil, expandStep, fr, MAX_DENOMINATOR, type Pair, pick, pickPerson, properFraction } from './shared';

/** Rozszerzenie przez podaną liczbę w trzech małych krokach. */
const byNumberSteps = (p: number, d: number, k: number) => play(
  ['Pomnóż licznik', `Rozszerzyć przez ${k} to pomnożyć licznik i mianownik przez ${k}. Najpierw licznik: ${p} · ${k} = ${p * k}.`, `{{*${p} · [k3|${k}]|□}}`],
  ['Pomnóż mianownik', `Mianownik też mnożysz przez ${k}, czyli ${d} · ${k} = ${d * k}.`, cfBy(p, d, '·', k)],
  ['Zapisz ułamek', `Licznik to ${p * k}, a mianownik to ${d * k}. Wychodzi ${fr(p, d)} = ${fr(p * k, d * k)}.`, `${cf(p, d)} = ${cfBy(p, d, '·', k)} = ${cf(p * k, d * k)}`]);

/** Rozszerzenie do podanego mianownika w trzech małych krokach. */
const toDenominatorSteps = (p: number, d: number, k: number) => play(
  ['Sprawdź, przez ile mnożysz mianownik', `Mianownik ma się zmienić z ${d} na ${d * k}. Dzielisz nowy przez stary: ${d * k} : ${d} = ${k}. Mnożysz więc przez ${k}.`, `[k2|${d * k}] : [k2|${d}] = [k3|${k}]`],
  ['Pomnóż licznik przez tę liczbę', `Licznik też mnożysz przez ${k}, czyli ${p} · ${k} = ${p * k}.`, `[k1|${p}] · [k3|${k}] = [k1|${p * k}]`],
  ['Zapisz ułamek', `Licznik to ${p * k}, a mianownik to ${d * k}. Wychodzi ${fr(p, d)} = ${fr(p * k, d * k)}.`, `${cf(p, d)} = ${cfBy(p, d, '·', k)} = ${cf(p * k, d * k)}`]);

/** Poziom 1: rozszerz przez podaną liczbę. */
export function generateLesson3Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const [p, d] = properFraction(random, 2, 10);
  const k = random.int(2, 6);
  return {
    type: 'ulamki-l3-1', seed,
    prompt: `Ułamek ${fr(p, d)} rozszerz przez ${k}.`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [p * k, d * k], step: 2 }],
    steps: byNumberSteps(p, d, k),
    hint: `Mnożysz i licznik, i mianownik, więc wychodzi ${fr(p * k, d * k)}. Gdy pomnożysz sam licznik, wyjdzie ${fr(p * k, d)}, a gdy sam mianownik, ${fr(p, d * k)}. Oba te wyniki są błędne.`,
  };
}

/** Poziom 2: rozszerz do podanego mianownika albo licznika. */
export function generateLesson3Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const toDenominator = random.int(0, 1) === 0;
  const [p, d] = drawUntil<Pair>(() => properFraction(random, 3, 12), ([n]) => toDenominator || n > 1, [2, 3]);
  const k = random.int(2, 8);
  const n2 = p * k, d2 = d * k;
  return {
    type: 'ulamki-l3-2', seed,
    prompt: toDenominator
      ? `Ułamek ${fr(p, d)} rozszerz tak, żeby mianownik był równy ${d2}.`
      : `Ułamek ${fr(p, d)} rozszerz tak, żeby licznik był równy ${n2}.`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [n2, d2], step: 2 }],
    steps: toDenominator ? toDenominatorSteps(p, d, k) : play(
      ['Sprawdź, przez ile mnożysz licznik', `Licznik ma się zmienić z ${p} na ${n2}. Dzielisz nowy przez stary: ${n2} : ${p} = ${k}. Mnożysz więc przez ${k}.`, `[k1|${n2}] : [k1|${p}] = [k3|${k}]`],
      ['Pomnóż mianownik przez tę liczbę', `Mianownik też mnożysz przez ${k}, czyli ${d} · ${k} = ${d2}.`, `[k2|${d}] · [k3|${k}] = [k2|${d2}]`],
      ['Zapisz ułamek', `Licznik to ${n2}, a mianownik to ${d2}. Wychodzi ${fr(p, d)} = ${fr(n2, d2)}.`, `${cf(p, d)} = ${cfBy(p, d, '·', k)} = ${cf(n2, d2)}`]),
    hint: toDenominator
      ? `Z ${d} zrobiło się ${d2}, bo pomnożyliśmy przez ${k}. Licznik też mnożysz przez ${k}, a nie dodajesz do niego ${d2 - d}.`
      : `Z ${p} zrobiło się ${n2}, bo pomnożyliśmy przez ${k}. Mianownik też mnożysz przez ${k}, a nie dodajesz do niego ${n2 - p}.`,
  };
}

const TOTALS = [[6, 8, 10, 12], [12, 16, 18, 20, 24, 30], [20, 24, 30, 36, 40, 50, 60]];

/** Poziom 3: zadania z treścią i wspólny mianownik dwóch ułamków. */
export function generateLesson3Level3(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const { name, she } = pickPerson(random);
    const scene = random.int(0, 2);
    const total = pick(random, TOTALS[scene]!);
    const d = pick(random, [2, 3, 4, 5, 6, 8, 9, 10].filter((value) => value < total && total % value === 0));
    const p = coprimeBelow(random, d), k = total / d, count = p * k;
    const ate = she ? 'zjadła' : 'zjadł';
    const scenes: [string, string][] = [
      [`Pizza jest pokrojona na ${equalPieces(total)}. ${name} ${ate} ${fr(p, d)} pizzy. Ile to kawałków?`, 'Kawałków'],
      [`Tabliczka czekolady ma ${total} ${plural(total, 'kostkę', 'kostki', 'kostek')}. ${name} ${ate} ${fr(p, d)} tabliczki. Ile to kostek?`, 'Kostek'],
      [`Parking ma ${total} ${plural(total, 'miejsce', 'miejsca', 'miejsc')}. Samochody zajęły ${fr(p, d)} parkingu. Ile to miejsc?`, 'Miejsc'],
    ];
    const [prompt, label] = scenes[scene]!;
    return {
      type: 'ulamki-l3-3', seed, prompt,
      fields: [{ kind: 'num', label, answer: count, step: 2 }],
      steps: play(
        ['Sprawdź, przez ile mnożysz', `Wszystkich części jest ${total}, więc nowy mianownik to ${total}. Dzielisz ${total} : ${d} = ${k}, więc mnożysz przez ${k}.`, `[k2|${total}] : [k2|${d}] = [k3|${k}]`],
        ['Rozszerz ułamek', `Licznik też mnożysz przez ${k}, czyli ${p} · ${k} = ${count}. Wychodzi ${fr(p, d)} = ${fr(count, total)}.`, `${cf(p, d)} = ${cfBy(p, d, '·', k)} = ${cf(count, total)}`],
        ['Odczytaj licznik', `Licznik mówi, ile części bierzesz. To ${count} z ${total}.`, `{{[k1|${count}]/${total}}}`]),
      hint: `Odpowiedź to nie ${p}. W ${fr(p, d)} całość ma ${d} części, a tu części jest ${total}.`,
    };
  }
  const [[p, d1], [q, d2]] = drawUntil<[Pair, Pair]>(
    () => [properFraction(random, 2, 12), properFraction(random, 2, 12)],
    ([[, a], [, b]]) => a !== b && lcm(a, b) <= MAX_DENOMINATOR, [[3, 4], [5, 6]]);
  const common = lcm(d1, d2);
  return {
    type: 'ulamki-l3-3', seed,
    prompt: `Sprowadź ułamki ${fr(p, d1)} i ${fr(q, d2)} do najmniejszego wspólnego mianownika.`,
    fields: [
      { kind: 'frac', label: 'Pierwszy ułamek', answer: [p * common / d1, common], step: 2 },
      { kind: 'frac', label: 'Drugi ułamek', answer: [q * common / d2, common], step: 3 },
    ],
    steps: [
      ...commonDenominatorSteps([d1, d2]),
      expandStep('Rozszerz pierwszy ułamek', p, d1, common),
      expandStep('Rozszerz drugi ułamek', q, d2, common),
    ],
    hint: common === d1 * d2
      ? `Każdy ułamek rozszerzasz osobno: ${fr(p, d1)} przez ${common / d1}, a ${fr(q, d2)} przez ${common / d2}.`
      : `${d1} · ${d2} = ${d1 * d2} też jest wspólnym mianownikiem, ale nie najmniejszym. Najmniejszy to ${common}.`,
  };
}

/** „Sprawdź się” na końcu lekcji 3: dwa osobne zadania. */
export const lesson3Checks: InputTask[] = [
  {
    type: 'ulamki-l3-sprawdz', seed: 0,
    prompt: 'Ułamek {{3/5}} rozszerz przez 3.',
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [9, 15], step: 2 }],
    steps: byNumberSteps(3, 5, 3),
    hint: 'Przez 3 mnożysz i licznik, i mianownik, a nie tylko licznik.',
  },
  {
    type: 'ulamki-l3-sprawdz', seed: 1,
    prompt: 'Ułamek {{3/5}} rozszerz tak, żeby mianownik był równy 20.',
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [12, 20], step: 2 }],
    steps: toDenominatorSteps(3, 5, 4),
    hint: 'Z 5 do 20 brakuje 15, ale nie dodajesz 15 do licznika. Licznik mnożysz przez 4, tak samo jak mianownik.',
  },
];
