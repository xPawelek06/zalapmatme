// Lekcja 2 działu Ułamki: „Ułamki właściwe, niewłaściwe i liczby mieszane”.
// Specyfikacja: docs/content.md („Lekcja 2”), wygląd: docs/mockups/ulamki-lekcja-2.html.
import { fractionWords, plural } from '../../lib/fraction-words';
import { createRandom } from '../../lib/random';
import { play, type InputTask } from '../input-task';
import { cf, cm, coprimeBelow, fr, improperSteps, mixedSteps, mx, PEOPLE } from './shared';

/** Liczba mieszana słowami, np. „dwa i trzy czwarte” (część całkowita do 12). */
const WHOLE_WORDS = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć', 'jedenaście', 'dwanaście'];
export function mixedWords(whole: number, n: number, d: number): string {
  return `${WHOLE_WORDS[whole]} i ${fractionWords(n, d)}`;
}

const KINDS = ['ułamek właściwy', 'ułamek niewłaściwy', 'liczba mieszana'];

/** Poziom 1: ułamek właściwy, niewłaściwy czy liczba mieszana. Połowa zadań ma duże liczby (Paweł 2026-12-22). */
export function generateLesson2Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const d = random.int(0, 1) === 0 ? random.int(2, 12) : random.int(13, 150);
  const kind = random.int(0, 3); // 0 mniejszy, 1 równy, 2 większy licznik, 3 liczba mieszana
  if (kind === 3) {
    const w = random.int(1, 20), r = random.int(1, d - 1);
    return {
      type: 'ulamki-l2-1', seed,
      prompt: `Co to za liczba: ${mx(w, r, d)}?`,
      fields: [{ kind: 'choice', label: 'To jest', options: KINDS, answer: KINDS[2]!, step: 2 }],
      steps: play(
        ['Sprawdź, czy przed ułamkiem stoi liczba', `Tak, przed ułamkiem stoi ${w}. To część całkowita.`, `{{[k4|${w}] ${r}/${d}}}`],
        ['Popatrz na ułamek obok', `Licznik ${r} jest mniejszy od mianownika ${d}, więc ${fr(r, d)} to ułamek właściwy.`, `[k1|${r}] < [k2|${d}]`],
        ['Nazwij liczbę', 'Część całkowita i ułamek właściwy obok siebie to liczba mieszana.', cm(w, r, d)]),
      hint: `${mx(w, r, d)} zawiera ułamek właściwy, ale cała liczba nie jest ułamkiem właściwym. Jest większa od 1, bo ma część całkowitą ${w}.`,
    };
  }
  const n = kind === 0 ? random.int(d > 12 ? Math.floor(d / 2) : 1, d - 1) : kind === 1 ? d : random.int(d + 1, 2 * d + 3);
  const proper = n < d, name = proper ? KINDS[0]! : KINDS[1]!;
  const relation = proper ? 'mniejszy od mianownika' : n === d ? 'równy mianownikowi' : 'większy od mianownika';
  return {
    type: 'ulamki-l2-1', seed,
    prompt: `Co to za liczba: ${fr(n, d)}?`,
    fields: [{ kind: 'choice', label: 'To jest', options: KINDS, answer: name, step: 2 }],
    steps: play(
      ['Sprawdź, czy przed ułamkiem stoi liczba', 'Nie stoi, więc to nie jest liczba mieszana. Zostaje ułamek właściwy albo niewłaściwy.', cf(n, d)],
      ['Porównaj licznik z mianownikiem', `Licznik to ${n}, a mianownik to ${d}. Licznik jest ${relation}.`, `[k1|${n}] ${proper ? '<' : n === d ? '=' : '>'} [k2|${d}]`],
      ['Nazwij liczbę', proper
        ? 'Licznik jest mniejszy od mianownika, więc to ułamek właściwy. Jest mniejszy od 1.'
        : n === d ? 'Licznik jest równy mianownikowi, więc to ułamek niewłaściwy. Jest równy 1.' : 'Licznik jest większy od mianownika, więc to ułamek niewłaściwy. Jest większy od 1.', n === d ? `${cf(n, d)} = 1` : `${cf(n, d)} ${proper ? '<' : '>'} 1`]),
    hint: 'Właściwy ma licznik mniejszy od mianownika. Gdy licznik równa się mianownikowi albo jest większy, ułamek jest niewłaściwy. Liczba mieszana ma przed ułamkiem część całkowitą.',
  };
}

/** Poziom 2: ułamek niewłaściwy na liczbę mieszaną (zawsze z resztą, bez wyniku całkowitego) i odwrotnie. */
export function generateLesson2Level2(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const d = random.int(2, 12), w = random.int(1, 9);
    // Bez reszty 0: przy wyniku całkowitym same pola zdradzałyby odpowiedź (uwaga Pawła 2026-12-11).
    const r = coprimeBelow(random, d);
    const n = w * d + r;
    return {
      type: 'ulamki-l2-2', seed,
      prompt: `Zamień na liczbę mieszaną: {{${n}/${d}}}`,
      fields: [
        { kind: 'num', label: 'Wynik dzielenia', answer: w, step: 0 },
        { kind: 'num', label: 'Reszta', answer: r, step: 0 },
        { kind: 'mixed', label: 'Liczba mieszana', answer: [w, r, d], step: 1 },
      ],
      steps: mixedSteps(n, d),
      hint: `Mianownik się nie zmienia: w {{${n}/${d}}} i w {{${w} ${r}/${d}}} jest ten sam mianownik ${d}.`,
    };
  }
  const d = random.int(3, 12), w = random.int(1, 9), r = coprimeBelow(random, d);
  const n = w * d + r;
  return {
    type: 'ulamki-l2-2', seed,
    prompt: `Zamień na ułamek niewłaściwy: {{${w} ${r}/${d}}}`,
    fields: [
      { kind: 'frac', label: 'Ułamek', answer: [n, d], step: 2 },
    ],
    steps: improperSteps(w, r, d),
    hint: `{{${w} ${r}/${d}}} to ${w} + {{${r}/${d}}}. Mnożysz ${w} · ${d}, a nie ${w} · ${r}.`,
  };
}

const pieces = (count: number) => `${count} ${plural(count, 'kawałek', 'kawałki', 'kawałków')}`;
/** Całe pizze i kawałki z ułamka policzone razem, dwa kroki. */
const piecesAtStart = (w: number, r: number, d: number): [string, string, string][] => [
  ['Zamień całe pizze na kawałki', `Jedna pizza to ${pieces(d)}. Całych pizz jest ${w}, więc liczysz ${w} · ${d} = ${w * d}.`, `[k4|${w}] · [k2|${d}] = ${w * d}`],
  ['Dodaj kawałki z ułamka', `{{${r}/${d}}} pizzy to jeszcze ${pieces(r)}. Razem ${w * d} + ${r} = ${w * d + r}.`, `${w * d} + [k1|${r}] = ${w * d + r}`],
];
const PIZZA_PARTS = [4, 6, 8, 10, 12];

function toMixedParts(q: number, d: number): [number, number] { return [Math.floor(q / d), q % d]; }

/** Poziom 3: zadania z treścią, kilka kroków (kawałki, odejmowanie, zamiana). */
export function generateLesson2Level3(seed: number): InputTask {
  const random = createRandom(seed);
  const [name, gender] = PEOPLE[random.int(0, PEOPLE.length - 1)]!;
  const ate = gender === 'm' ? 'zjadł' : 'zjadła';
  const form = random.int(0, 2);
  if (form === 0) {
    const d = PIZZA_PARTS[random.int(0, PIZZA_PARTS.length - 1)]!, w = random.int(1, 4), r = coprimeBelow(random, d);
    const n = w * d + r, e = random.int(2, n - 1), q = n - e;
    return {
      type: 'ulamki-l2-3', seed,
      prompt: `${name} ma {{${w} ${r}/${d}}} pizzy. Każdą pizzę pokrojono na ${pieces(d)}. Na kolację ${ate} ${pieces(e)}. Ile kawałków zostało i jaki to ułamek pizzy?`,
      fields: [
        { kind: 'num', label: 'Kawałków na początku', answer: n, step: 1 },
        { kind: 'num', label: 'Zostało kawałków', answer: q, step: 2 },
        { kind: 'frac', label: 'Zostało pizzy', answer: [q, d], step: 3 },
      ],
      steps: play(
        ...piecesAtStart(w, r, d),
        ['Odejmij zjedzone kawałki', `${n} − ${e} = ${q}. Tyle kawałków zostało.`, `${n} − [k3|${e}] = [k1|${q}]`],
        ['Zapisz ułamek', `Jeden kawałek to {{1/${d}}} pizzy, więc mianownik to ${d}. Licznik to liczba kawałków, czyli ${q}. Zostało {{${q}/${d}}} pizzy.`, cf(q, d)]),
      hint: `Najpierw zamień {{${w} ${r}/${d}}} na kawałki. Nie odejmuj ${e} od ${w}: ${e} to kawałki, a ${w} to całe pizze.`,
    };
  }
  if (form === 1) {
    const d = random.int(6, 12), w = random.int(2, 5);
    let e: number, q: number;
    do { e = random.int(2, w * d - d - 1); q = w * d - e; } while (q % d === 0);
    const [w2, r2] = toMixedParts(q, d);
    const cakes = `${w} ${plural(w, 'ciasto', 'ciasta', 'ciast')}`;
    return {
      type: 'ulamki-l2-3', seed,
      prompt: `Babcia upiekła ${cakes}. Każde pokroiła na ${pieces(d)}. Goście zjedli ${pieces(e)}. Ile ciasta zostało? Zapisz jako liczbę mieszaną.`,
      fields: [
        { kind: 'num', label: 'Kawałków na początku', answer: w * d, step: 0 },
        { kind: 'num', label: 'Zostało kawałków', answer: q, step: 1 },
        { kind: 'mixed', label: 'Zostało ciasta', answer: [w2, r2, d], step: 4 },
      ],
      steps: [...play(
        ['Policz wszystkie kawałki', `Jedno ciasto to ${pieces(d)}. Ciast jest ${w}, więc liczysz ${w} · ${d} = ${w * d}.`, `[k4|${w}] · [k2|${d}] = ${w * d}`],
        ['Odejmij zjedzone kawałki', `${w * d} − ${e} = ${q}. Tyle kawałków zostało.`, `${w * d} − [k3|${e}] = [k1|${q}]`],
        ['Zapisz ułamek', `Jeden kawałek to {{1/${d}}} ciasta, więc zostało {{${q}/${d}}} ciasta.`, cf(q, d)]), ...mixedSteps(q, d)],
      hint: `Jeden kawałek to {{1/${d}}} ciasta, bo każde ciasto ma ${pieces(d)}. ${pieces(q)} to {{${q}/${d}}}, a to zamieniasz dzieleniem z resztą.`,
    };
  }
  const d = PIZZA_PARTS[random.int(0, PIZZA_PARTS.length - 1)]!, w = random.int(1, 3), b = random.int(1, 2);
  let r: number, e: number, f: number;
  do { r = coprimeBelow(random, d); e = random.int(2, w * d + r - 1); f = w * d + r - e + b * d; } while (f % d === 0);
  const n = w * d + r, after = n - e;
  const [w2, r2] = toMixedParts(f, d);
  const brought = b === 1 ? 'jedną całą pizzę' : 'dwie całe pizze';
  return {
    type: 'ulamki-l2-3', seed,
    prompt: `${name} ma {{${w} ${r}/${d}}} pizzy, każda pokrojona na ${pieces(d)}. Na kolację ${ate} ${pieces(e)}, a potem mama przyniosła jeszcze ${brought}. Ile pizzy ma teraz? Zapisz jako liczbę mieszaną.`,
    fields: [
      { kind: 'num', label: 'Kawałków na początku', answer: n, step: 1 },
      { kind: 'num', label: 'Po kolacji', answer: after, step: 2 },
      { kind: 'num', label: 'Kawałków teraz', answer: f, step: 4 },
      { kind: 'mixed', label: 'Pizzy teraz', answer: [w2, r2, d], step: 6 },
    ],
    steps: [...play(
      ...piecesAtStart(w, r, d),
      ['Odejmij zjedzone kawałki', `${n} − ${e} = ${after}. Tyle kawałków zostało po kolacji.`, `${n} − [k3|${e}] = [k1|${after}]`],
      ['Zamień przyniesione pizze na kawałki', `Cała pizza to ${pieces(d)}. Mama przyniosła ${b === 1 ? 'jedną' : 'dwie'}, więc liczysz ${b} · ${d} = ${b * d}.`, `[k4|${b}] · [k2|${d}] = ${b * d}`],
      ['Dodaj przyniesione kawałki', `${after} + ${b * d} = ${f}. To {{${f}/${d}}} pizzy, bo jeden kawałek to {{1/${d}}} pizzy.`, `[k1|${after}] + ${b * d} = [k1|${f}]`]), ...mixedSteps(f, d)],
    hint: `Licz wszystko w kawałkach, a na końcu zamień na liczbę mieszaną. Przyniesioną pizzę też zamieniasz na kawałki: ${b} · ${d} = ${b * d}.`,
  };
}

/** „Sprawdź się” na końcu lekcji 2: dwa osobne zadania. */
export const lesson2Checks: InputTask[] = [
  {
    type: 'ulamki-l2-sprawdz', seed: 0,
    prompt: 'Ułamek niewłaściwy {{7/3}} zamień na liczbę mieszaną.',
    fields: [{ kind: 'mixed', label: 'Liczba mieszana', answer: [2, 1, 3], step: 1 }],
    steps: mixedSteps(7, 3),
    hint: 'Mianownik się nie zmienia: w {{7/3}} i w {{2 1/3}} stoi 3.',
  },
  {
    type: 'ulamki-l2-sprawdz', seed: 1,
    prompt: 'Liczbę mieszaną {{2 1/5}} zamień na ułamek niewłaściwy.',
    fields: [{ kind: 'frac', label: 'Ułamek niewłaściwy', answer: [11, 5], step: 2 }],
    steps: improperSteps(2, 1, 5),
    hint: 'Mnożysz całości przez mianownik, czyli 2 · 5, a nie przez licznik.',
  },
];
