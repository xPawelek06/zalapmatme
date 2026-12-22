// Lekcja 5 działu Ułamki: „Porównywanie ułamków”. Specyfikacja: docs/content.md („Lekcja 5”).
import { lcm } from '../../lib/fraction';
import { createRandom, type RandomSource } from '../../lib/random';
import { play, type InputField, type InputStep, type InputTask } from '../input-task';
import { cf, cm, commonDenominatorSteps, coprimeBelow, drawUntil, expandStep, fr, mixedSteps, MAX_DENOMINATOR, mx, type Pair, PEOPLE, pick, properFraction, wholeAndRest } from './shared';

type Sign = '<' | '=' | '>';
const sign = (a: number, b: number): Sign => (a < b ? '<' : a > b ? '>' : '=');
const signField = (answer: Sign, step: number): InputField => ({ kind: 'choice', label: 'Znak', options: ['<', '=', '>'], answer, step });

const askSign = (a: string, b: string, what = 'ułamki') => `Wstaw znak <, > albo = między ${what}: ${a} … ${b}`;

/** Poziom 1: ten sam mianownik albo ten sam licznik. */
export function generateLesson5Level1(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const d = random.int(3, 12);
    const [p, q] = drawUntil<Pair>(() => [random.int(1, d - 1), random.int(1, d - 1)], ([a, b]) => a !== b, [1, 2]);
    const s = sign(p, q);
    return {
      type: 'ulamki-l5-1', seed,
      prompt: askSign(fr(p, d), fr(q, d)),
      fields: [signField(s, 2)],
      steps: play(
        ['Zobacz, co jest takie samo', `Oba ułamki mają mianownik ${d}, więc kawałki są tej samej wielkości.`, `{{${p}/[k2|${d}]}} … {{${q}/[k2|${d}]}}`],
        ['Porównaj liczniki', `Licznik mówi, ile jest kawałków. ${p} ${s} ${q}.`, `[k1|${p}] ${s} [k1|${q}]`],
        ['Wstaw znak', `Kawałki są takie same, więc większy jest ułamek z większym licznikiem: ${fr(p, d)} ${s} ${fr(q, d)}.`, `${cf(p, d)} ${s} ${cf(q, d)}`]),
      hint: `Szeroka strona znaku stoi przy większej liczbie, a czubek przy mniejszej: ${fr(Math.min(p, q), d)} < ${fr(Math.max(p, q), d)}.`,
    };
  }
  const n = random.int(1, 9);
  const [d1, d2] = drawUntil<Pair>(() => [random.int(2, 12), random.int(2, 12)], ([a, b]) => a !== b && a > n && b > n, [10, 11]);
  const s = sign(d2, d1), small = Math.min(d1, d2), big = Math.max(d1, d2);
  return {
    type: 'ulamki-l5-1', seed,
    prompt: askSign(fr(n, d1), fr(n, d2)),
    fields: [signField(s, 2)],
    steps: play(
      ['Zobacz, co jest takie samo', `Oba ułamki mają licznik ${n}, więc w obu bierzesz tyle samo kawałków.`, `{{[k1|${n}]/${d1}}} … {{[k1|${n}]/${d2}}}`],
      ['Porównaj mianowniki', `${small} < ${big}. Gdy dzielisz całość na mniej części, każda część jest większa. Większe kawałki ma więc ułamek z mianownikiem ${small}.`, `[k2|${small}] < [k2|${big}]`],
      ['Wstaw znak', `Kawałków jest tyle samo, więc większy jest ułamek z większymi kawałkami: ${fr(n, d1)} ${s} ${fr(n, d2)}.`, `${cf(n, d1)} ${s} ${cf(n, d2)}`]),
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

/** Porównanie ułamków o różnych mianownikach w sześciu małych krokach. */
export function compareSteps([p, d1]: Pair, [q, d2]: Pair): InputStep[] {
  const common = lcm(d1, d2), a = p * common / d1, b = q * common / d2, s = sign(a, b);
  return [
    ...commonDenominatorSteps([d1, d2]),
    expandStep('Rozszerz pierwszy ułamek', p, d1, common),
    expandStep('Rozszerz drugi ułamek', q, d2, common),
    ...play(
      ['Porównaj liczniki', `Teraz oba ułamki mają mianownik ${common}, więc kawałki są tej samej wielkości. Porównujesz same liczniki: ${a} ${s} ${b}.`, `${cf(a, common)} ${s} ${cf(b, common)}`],
      ['Wróć do ułamków z zadania', `To te same liczby, tylko inaczej zapisane, więc ${fr(p, d1)} ${s} ${fr(q, d2)}.`, `${cf(p, d1)} ${s} ${cf(q, d2)}`]),
  ];
}

/** Poziom 2: różne mianowniki, czasem ułamki równe. */
export function generateLesson5Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const [[p, d1], [q, d2]] = random.int(1, 5) === 1 ? equalFractions(random) : differentFractions(random);
  const common = lcm(d1, d2), a = p * common / d1, b = q * common / d2, s = sign(a, b);
  return {
    type: 'ulamki-l5-2', seed,
    prompt: askSign(fr(p, d1), fr(q, d2)),
    fields: [signField(s, 5)],
    steps: compareSteps([p, d1], [q, d2]),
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
    prompt: `${story} Najpierw rozszerz oba ułamki do najmniejszego wspólnego mianownika.`,
    fields: [
      { kind: 'frac', label: name1, answer: [a, common], step: 2 },
      { kind: 'frac', label: name2, answer: [b, common], step: 3 },
      { kind: 'choice', label: 'Więcej', options: [name1, name2], answer: more, step: 4 },
    ],
    steps: [
      ...commonDenominatorSteps([d1, d2]),
      expandStep('Rozszerz pierwszy ułamek', p, d1, common),
      expandStep('Rozszerz drugi ułamek', q, d2, common),
      ...play(['Porównaj liczniki', `Mianowniki są takie same, więc porównujesz liczniki: ${a} ${sign(a, b)} ${b}. Większy ułamek ma ${more}.`, `${cf(a, common)} ${sign(a, b)} ${cf(b, common)}`]),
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
    fields: ['Najmniejszy', 'Środkowy', 'Największy'].map((label, index) => ({ kind: 'frac' as const, label, answer: sorted[index]!, step: 6 })),
    steps: [
      ...commonDenominatorSteps(fractions.map(([, d]) => d)),
      ...fractions.map(([n, d], index) => expandStep(`Rozszerz ${['pierwszy', 'drugi', 'trzeci'][index]!} ułamek`, n, d, common)),
      ...play(
        ['Ustaw liczniki od najmniejszego', `Mianowniki są takie same, więc patrzysz na liczniki: ${sorted.map(value).join(' < ')}.`, sorted.map((pair) => cf(value(pair), common)).join(' < ')],
        ['Wróć do ułamków z zadania', `Zapisujesz te same ułamki bez rozszerzania: ${sorted.map(([n, d]) => fr(n, d)).join(' < ')}.`, sorted.map(([n, d]) => cf(n, d)).join(' < ')]),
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
  const steps: InputStep[] = [...mixedSteps(n2, d2), ...play(w1 === w2
    ? ['Porównaj części całkowite', `W obu liczbach część całkowita to ${w1}, więc o wyniku decydują części ułamkowe.`, `{{[k4|${w1}] ${r1}/${d1}}} … {{[k4|${w}] ${r}/${d2}}}`]
    : ['Porównaj części całkowite', `${w1} ${s} ${w2}, więc ${mx(w1, r1, d1)} ${s} ${fr(n2, d2)}. Części ułamkowych nie musisz już porównywać.`, `{{[k4|${w1}] ${r1}/${d1}}} ${s} {{[k4|${w}] ${r}/${d2}}}`])];
  if (w1 === w2) steps.push(
    ...commonDenominatorSteps([d1, d2]),
    expandStep('Rozszerz pierwszą część ułamkową', r1, d1, common),
    expandStep('Rozszerz drugą część ułamkową', r2, d2, common),
    ...play(
      ['Porównaj liczniki', `Mianowniki są takie same, więc porównujesz liczniki: ${a} ${s} ${b}.`, `${cf(a, common)} ${s} ${cf(b, common)}`],
      ['Wróć do liczb z zadania', `Całości są równe, więc znak jest taki sam jak między częściami ułamkowymi: ${mx(w1, r1, d1)} ${s} ${fr(n2, d2)}.`, `${cm(w1, r1, d1)} ${s} ${cf(n2, d2)}`]));
  return {
    type: 'ulamki-l5-3', seed,
    prompt: askSign(mx(w1, r1, d1), fr(n2, d2), 'liczby'),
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
export const lesson5Checks: InputTask[] = [{
  type: 'ulamki-l5-sprawdz', seed: 0,
  prompt: 'Porównaj ułamki {{2/3}} i {{3/5}}. Najpierw rozszerz oba do mianownika 15. Potem wstaw między nie znak <, > albo =.',
  layout: 'compare',
  fields: [
    { kind: 'frac', label: '2/3 to', answer: [10, 15], step: 0 },
    signField('>', 2),
    { kind: 'frac', label: '3/5 to', answer: [9, 15], step: 1 },
  ],
  steps: [
    expandStep('Rozszerz pierwszy ułamek', 2, 3, 15),
    expandStep('Rozszerz drugi ułamek', 3, 5, 15),
    ...play(
      ['Porównaj liczniki', 'Mianowniki są takie same, więc kawałki są tej samej wielkości. Porównujesz same liczniki: 10 > 9.', '{{*10/15}} > {{*9/15}}'],
      ['Wróć do ułamków z zadania', 'To te same liczby, tylko inaczej zapisane, więc {{2/3}} > {{3/5}}.', '{{*2/3}} > {{*3/5}}']),
  ],
  hint: 'Nie porównuj od razu liczników 2 i 3. Przy mianownikach 3 i 5 kawałki mają różną wielkość.',
}];
