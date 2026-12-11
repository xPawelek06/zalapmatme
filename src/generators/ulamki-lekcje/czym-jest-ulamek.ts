// Lekcja 1 działu Ułamki: „Czym jest ułamek”. Specyfikacja: docs/content.md, „Ćwiczenia lekcji 1”.
import { gcd } from '../../lib/fraction';
import { barSvg, pieSvg } from '../../lib/fraction-pictures';
import { denominatorForm, denominatorWord, equalPieces, fractionWords, numeratorWords } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputTask } from '../input-task';

function pickShaded(random: RandomSource, parts: number, count: number): number[] {
  const all = Array.from({ length: parts }, (_, index) => index);
  for (let i = all.length - 1; i > 0; i--) {
    const j = random.int(0, i);
    [all[i], all[j]] = [all[j]!, all[i]!];
  }
  return all.slice(0, count).sort((a, b) => a - b);
}

function picture(random: RandomSource, parts: number, shaded: number[]): string {
  return random.int(0, 1) === 0 ? barSvg(parts, { shaded }) : pieSvg(parts, { shaded, size: 150 });
}

/** Poziom 1: jaką część figury zamalowano. */
export function generateLesson1Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const d = random.int(2, 10);
  const p = random.int(1, d - 1);
  const shaded = pickShaded(random, d, p);
  return {
    type: 'ulamki-l1-1', seed,
    prompt: 'Jaką część figury zamalowano?',
    picture: picture(random, d, shaded),
    fields: [
      { kind: 'num', label: 'Wszystkich części', answer: d, step: 0 },
      { kind: 'num', label: 'Zamalowanych części', answer: p, step: 1 },
      { kind: 'frac', label: 'Ułamek', answer: [p, d], step: 2 },
    ],
    steps: [
      { label: 'Policz wszystkie części', text: `Wszystkich części: ${d}. To mianownik.` },
      { label: 'Policz zamalowane części', text: `Zamalowanych części: ${p}. To licznik.` },
      { label: 'Zapisz ułamek', text: `{{${p}/${d}}}, czyli ${fractionWords(p, d)}.` },
    ],
    hint: `Mianownik to liczba wszystkich części, nie tylko niezamalowanych. Zamalowanych części: ${p}, wszystkich: ${d}, więc {{${p}/${d}}}, a nie {{${p}/${d - p}}}.`,
  };
}

function denominatorStepText(p: number, d: number): string {
  const word = denominatorWord(d, denominatorForm(p));
  if (p === 1) return `Licznik to 1, więc mówisz „${word}”.`;
  if (p <= 4) return `Licznik to ${p}, a przy 2, 3, 4 mówisz „${word}”.`;
  if (p <= 21) return `Licznik jest od 5 do 21, więc mówisz „${word}”.`;
  return `Licznik jest od 22 w górę, więc patrzysz na ostatnią cyfrę. To ${p % 10}, więc mówisz „${word}”.`;
}

/** Poziom 2: zapis cyframi albo słowami. */
export function generateLesson1Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const words = random.int(0, 1) === 1;
  const d = random.int(1, 4) === 1 ? 100 : random.int(words ? 3 : 2, 10);
  const p = random.int(1, d - 1);
  const name = fractionWords(p, d);
  if (!words) {
    return {
      type: 'ulamki-l1-2', seed,
      prompt: `Zapisz cyframi: ${name}.`,
      fields: [
        { kind: 'num', label: 'Licznik', answer: p, step: 0 },
        { kind: 'num', label: 'Mianownik', answer: d, step: 1 },
      ],
      steps: [
        { label: 'Znajdź licznik', text: `„${numeratorWords(p)}” to licznik: ${p}.` },
        { label: 'Znajdź mianownik', text: `„${denominatorWord(d, denominatorForm(p))}” to mianownik: ${d}.` },
        { label: 'Zapisz ułamek', text: `{{${p}/${d}}}` },
      ],
      hint: `${capitalize(name)} to {{${p}/${d}}}, a nie {{${d}/${p}}}: najpierw czytasz licznik.`,
    };
  }
  const form = denominatorForm(p);
  const wrongForm = form === 'gen' ? 'pl' : 'gen';
  return {
    type: 'ulamki-l1-2', seed,
    prompt: `Zapisz słowami: {{${p}/${d}}}`,
    fields: [
      { kind: 'text', label: 'Licznik słowami', answer: numeratorWords(p), step: 0 },
      { kind: 'text', label: 'Mianownik słowami', answer: denominatorWord(d, form), step: 1 },
    ],
    steps: [
      { label: 'Przeczytaj licznik', text: `${p} czytasz: ${numeratorWords(p)}.` },
      { label: 'Przeczytaj mianownik', text: denominatorStepText(p, d) },
      { label: 'Zapisz słowami', text: `${name}.` },
    ],
    hint: `Forma mianownika zależy od licznika: ${name}, a nie ${numeratorWords(p)} ${denominatorWord(d, wrongForm)}.`,
  };
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Poziom 3: niezamalowana część, ułamek jako dzielenie, zadanie z tortem. Wynik zawsze nieskracalny. */
export function generateLesson1Level3(seed: number): InputTask {
  const random = createRandom(seed);
  const form = random.int(0, 2);
  if (form === 0) {
    let d: number, p: number;
    do { d = random.int(3, 10); p = random.int(1, d - 1); } while (gcd(d - p, d) !== 1);
    const q = d - p;
    const shaded = pickShaded(random, d, p);
    return {
      type: 'ulamki-l1-3', seed,
      prompt: 'Jaka część figury NIE jest zamalowana?',
      picture: picture(random, d, shaded),
      fields: [
        { kind: 'num', label: 'Wszystkich części', answer: d, step: 0 },
        { kind: 'num', label: 'Niezamalowanych części', answer: q, step: 1 },
        { kind: 'frac', label: 'Ułamek', answer: [q, d], step: 2 },
      ],
      steps: [
        { label: 'Policz wszystkie części', text: `Wszystkich części: ${d}. To mianownik.` },
        { label: 'Policz niezamalowane części', text: `Zamalowanych części: ${p}, więc niezamalowanych: ${d} − ${p} = ${q}. To licznik.` },
        { label: 'Zapisz ułamek', text: `{{${q}/${d}}}, czyli ${fractionWords(q, d)}.` },
      ],
      hint: `Pytanie jest o niezamalowane części: ${d} − ${p} = ${q}, więc {{${q}/${d}}}, a nie {{${p}/${d}}}.`,
    };
  }
  if (form === 1) {
    let b: number, a: number;
    do { b = random.int(2, 12); a = random.int(1, b - 1); } while (gcd(a, b) !== 1);
    if (random.int(0, 1) === 0) {
      return {
        type: 'ulamki-l1-3', seed,
        prompt: `Zapisz jako ułamek: ${a} : ${b}`,
        fields: [{ kind: 'frac', label: 'Ułamek', answer: [a, b], step: 1 }],
        steps: [
          { label: 'Kreska ułamkowa to dzielenie', text: `Kreska ułamkowa znaczy to samo co znak dzielenia.` },
          { label: 'Zapisz ułamek', text: `Dzielna ${a} idzie do licznika, dzielnik ${b} do mianownika: ${a} : ${b} = {{${a}/${b}}}.` },
        ],
        hint: `${a} : ${b} to {{${a}/${b}}}, a nie {{${b}/${a}}}: liczba przed znakiem dzielenia idzie do licznika.`,
      };
    }
    return {
      type: 'ulamki-l1-3', seed,
      prompt: `Zapisz jako dzielenie: {{${a}/${b}}}`,
      layout: 'division',
      fields: [
        { kind: 'num', label: 'Dzielna', answer: a, step: 1 },
        { kind: 'num', label: 'Dzielnik', answer: b, step: 1 },
      ],
      steps: [
        { label: 'Kreska ułamkowa to dzielenie', text: `Kreska ułamkowa znaczy to samo co znak dzielenia.` },
        { label: 'Zapisz dzielenie', text: `Licznik ${a} to dzielna, mianownik ${b} to dzielnik: {{${a}/${b}}} = ${a} : ${b}.` },
      ],
      hint: `{{${a}/${b}}} to ${a} : ${b}, a nie ${b} : ${a}: licznik idzie przed znak dzielenia.`,
    };
  }
  let d: number, p: number;
  do { d = random.int(4, 12); p = random.int(1, d - 1); } while (gcd(d - p, d) !== 1);
  const q = d - p;
  const [thing, thingGen] = [['tort', 'tortu'], ['pizzę', 'pizzy'], ['czekoladę', 'czekolady']][random.int(0, 2)]!;
  return {
    type: 'ulamki-l1-3', seed,
    prompt: `${capitalize(thing)} podzielono na ${equalPieces(d)}. Zjedzono ${p}. Jaka część ${thingGen} została?`,
    fields: [
      { kind: 'num', label: 'Wszystkich kawałków', answer: d, step: 0 },
      { kind: 'num', label: 'Zostało kawałków', answer: q, step: 1 },
      { kind: 'frac', label: 'Ułamek', answer: [q, d], step: 2 },
    ],
    steps: [
      { label: 'Znajdź mianownik', text: `Wszystkich równych kawałków: ${d}. To mianownik.` },
      { label: 'Policz, ile zostało', text: `Kawałków, które zostały: ${d} − ${p} = ${q}. To licznik.` },
      { label: 'Zapisz ułamek', text: `{{${q}/${d}}}, czyli ${fractionWords(q, d)}.` },
    ],
    hint: `Pytanie jest o to, co zostało: ${d} − ${p} = ${q}, więc {{${q}/${d}}}, a nie {{${p}/${d}}}.`,
  };
}

/** „Sprawdź się” na końcu lekcji 1 (stałe zadanie z docs/content.md). */
export const lesson1Check: InputTask = {
  type: 'ulamki-l1-sprawdz', seed: 0,
  prompt: 'Pizza jest pokrojona na 8 równych kawałków. Zjadłeś 3. Jaką część pizzy zjadłeś, a jaka została?',
  fields: [
    { kind: 'frac', label: 'Zjadłeś', answer: [3, 8], step: 0 },
    { kind: 'frac', label: 'Zostało', answer: [5, 8], step: 1 },
  ],
  steps: [
    { label: 'Zjedzona część', text: 'Pizza ma 8 kawałków, zjadłeś 3: {{3/8}}.' },
    { label: 'Co zostało', text: '8 − 3 = 5 kawałków: {{5/8}}.' },
  ],
  hint: 'Zostało to wszystkie kawałki minus zjedzone: 8 − 3 = 5, więc {{5/8}}.',
};
