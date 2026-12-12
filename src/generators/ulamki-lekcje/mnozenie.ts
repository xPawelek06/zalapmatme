// Lekcja 8 działu Ułamki: „Mnożenie”. Specyfikacja: docs/content.md („Lekcja 8”).
import { gcd } from '../../lib/fraction';
import { plural } from '../../lib/fraction-words';
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { coprimeBelow, drawUntil, fr, improperText, MAX_DENOMINATOR, multiplySteps, mx, type Pair, pick, pickPerson, properFraction, resultField, simplifySteps, SIMPLEST } from './shared';

/** Poziom 1: liczba razy ułamek albo dwa ułamki, w których nic się nie skraca. */
export function generateLesson8Level1(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const { k, p, d } = drawUntil(() => { const [n, m] = properFraction(random, 2, 12); return { k: random.int(2, 9), p: n, d: m }; },
      (value) => (value.k * value.p) % value.d !== 0, { k: 3, p: 2, d: 7 });
    const n = k * p, tail = simplifySteps(n, d);
    return {
      type: 'ulamki-l8-1', seed,
      prompt: `Oblicz: ${k} · ${fr(p, d)}. ${SIMPLEST}`,
      fields: [resultField('Wynik', n, d, tail.length)],
      steps: [{ label: 'Pomnóż licznik', text: `${k} · ${p} = ${n}. Mianownik ${d} zostaje: ${fr(n, d)}.` }, ...tail],
      hint: `Przez ${k} mnożysz tylko licznik. Gdy pomnożysz też mianownik, wyjdzie ${fr(n, k * d)}, a to dalej ${fr(p, d)}, tylko rozszerzone.`,
    };
  }
  const [[p, d], [q, e]] = drawUntil<[Pair, Pair]>(() => [properFraction(random, 2, 7), properFraction(random, 2, 7)],
    ([[a, b], [c, f]]) => gcd(a, f) === 1 && gcd(c, b) === 1 && b * f <= MAX_DENOMINATOR, [[2, 3], [4, 5]]);
  return {
    type: 'ulamki-l8-1', seed,
    prompt: `Oblicz: ${fr(p, d)} · ${fr(q, e)}`,
    fields: [{ kind: 'frac', label: 'Wynik', answer: [p * q, d * e], step: 2 }],
    steps: [
      { label: 'Pomnóż liczniki', text: `${p} · ${q} = ${p * q}.` },
      { label: 'Pomnóż mianowniki', text: `${d} · ${e} = ${d * e}.` },
      { label: 'Zapisz wynik', text: `${fr(p, d)} · ${fr(q, e)} = ${fr(p * q, d * e)}.` },
    ],
    hint: `Przy mnożeniu nie szukasz wspólnego mianownika. Mnożysz ${p} · ${q} na górze i ${d} · ${e} na dole.`,
  };
}

/** Poziom 2: dwa ułamki ze skracaniem na krzyż. */
export function generateLesson8Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const [first, second] = drawUntil<[Pair, Pair]>(() => [properFraction(random, 3, 15), properFraction(random, 3, 15)], ([[a, b], [c, d]]) => {
    const g1 = gcd(a, d), g2 = gcd(c, b);
    return g1 * g2 > 1 && (b / g2) * (d / g1) <= MAX_DENOMINATOR;
  }, [[4, 9], [3, 8]]);
  const { steps, result } = multiplySteps(first, second);
  const [a, b] = first, [c, d] = second;
  return {
    type: 'ulamki-l8-2', seed,
    prompt: `Oblicz: ${fr(a, b)} · ${fr(c, d)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', ...result, 1)],
    steps,
    hint: `Na krzyż sprawdzasz pary licznik i mianownik: ${a} i ${d} oraz ${c} i ${b}. Skracasz tę, która ma wspólny dzielnik większy od 1. Liczników ${a} i ${c} nie skracasz ze sobą.`,
  };
}

/** Poziom 3: liczby mieszane oraz ułamek z liczby (z treścią). */
export function generateLesson8Level3(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const { w, r, d, v, q, e } = drawUntil(() => {
      const [x, m] = properFraction(random, 2, 6), [y, k] = properFraction(random, 2, 6);
      return { w: random.int(1, 3), r: x, d: m, v: random.int(0, 2), q: y, e: k };
    }, (t) => {
      const n = (t.w * t.d + t.r) * (t.v * t.e + t.q), m = t.d * t.e, g = gcd(n, m);
      return m / g > 1 && m / g <= MAX_DENOMINATOR;
    }, { w: 2, r: 1, d: 4, v: 0, q: 2, e: 5 });
    const first: Pair = [w * d + r, d], second: Pair = [v * e + q, e];
    const { steps, result } = multiplySteps(first, second);
    const tail = simplifySteps(...result);
    return {
      type: 'ulamki-l8-3', seed,
      prompt: `Oblicz: ${mx(w, r, d)} · ${v > 0 ? mx(v, q, e) : fr(q, e)}. ${SIMPLEST}`,
      fields: [resultField('Wynik', ...result, 2 + tail.length)],
      steps: [
        { label: 'Zamień na ułamek niewłaściwy', text: `${improperText(w, r, d)}${v > 0 ? ` ${improperText(v, q, e)}` : ''}` },
        ...steps, ...tail,
      ],
      hint: `Nie mnóż osobno całości i osobno ułamków. Najpierw zamień ${mx(w, r, d)} na ${fr(...first)}.`,
    };
  }
  const scene = random.int(0, 3);
  const d = pick(random, [2, 3, 4, 5, 6, 8, 10]);
  const p = drawUntil(() => coprimeBelow(random, d), (value) => value > 1 || d === 2, 1);
  const total = drawUntil(() => [random.int(16, 30), 50 * random.int(4, 24), 10 * random.int(6, 18), random.int(20, 60)][scene]!,
    (value) => value % d === 0, 120);
  const { name, she } = pickPerson(random);
  const scenes: [string, string][] = [
    [`Klasa liczy ${total} ${plural(total, 'osobę', 'osoby', 'osób')}. Dziewczyny to ${fr(p, d)} klasy. Ile jest dziewczyn?`, 'Dziewczyn'],
    [`Rower kosztuje ${total} zł. ${name} ma już ${fr(p, d)} tej kwoty. Ile to złotych?`, 'Złotych'],
    [`Film trwa ${total} minut. ${name} ${she ? 'obejrzała' : 'obejrzał'} już ${fr(p, d)} filmu. Ile to minut?`, 'Minut'],
    [`Oblicz ${fr(p, d)} z liczby ${total}.`, 'Wynik'],
  ];
  const [prompt, label] = scenes[scene]!, part = total / d;
  return {
    type: 'ulamki-l8-3', seed, prompt,
    fields: [{ kind: 'num', label, answer: part * p, step: 1 }],
    steps: [
      { label: 'Policz jedną część', text: `Dzielisz ${total} na ${plural(d, `${d} równą część`, `${d} równe części`, `${d} równych części`)}, czyli ${total} : ${d} = ${part}.` },
      { label: 'Weź tyle części, ile mówi licznik', text: `${p} · ${part} = ${p * part}.` },
    ],
    hint: `Ułamek z liczby to mnożenie: ${fr(p, d)} · ${total}. Dzielisz przez mianownik ${d}, a mnożysz przez licznik ${p}, nie odwrotnie.`,
  };
}

/** „Sprawdź się” na końcu lekcji 8. */
export const lesson8Check: InputTask = {
  type: 'ulamki-l8-sprawdz', seed: 0,
  prompt: 'Oblicz {{5/6}} · {{3/10}} w najprostszej postaci oraz {{2/3}} z liczby 24.',
  fields: [
    resultField('Iloczyn', 1, 4, 0),
    { kind: 'num', label: 'Ułamek z liczby', answer: 16, step: 1 },
  ],
  steps: [
    { label: 'Skróć na krzyż i pomnóż', text: '5 i 10 dzielisz przez 5, czyli 5 : 5 = 1 i 10 : 5 = 2. 3 i 6 dzielisz przez 3, czyli 3 : 3 = 1 i 6 : 3 = 2. {{1/2}} · {{1/2}} = {{1/4}}.' },
    { label: 'Policz ułamek z liczby', text: '24 : 3 = 8, potem 2 · 8 = 16.' },
  ],
  hint: 'Gdy wyszło {{15/60}}, wartość jest dobra, tylko trzeba ją jeszcze skrócić. Po skróceniu na krzyż liczysz na mniejszych liczbach.',
};
