// Lekcja 1 działu Ułamki: „Czym jest ułamek”. Specyfikacja: docs/content.md, „Ćwiczenia lekcji 1”.
import { gcd } from '../../lib/fraction';
import { barSvg, pieSvg, pizza } from '../../lib/fraction-pictures';
import { denominatorForm, denominatorReason, denominatorWord, equalPieces, fractionWords, numeratorWords } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import { play, type InputTask } from '../input-task';
import { cf } from './shared';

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
    steps: play(
      ['Policz wszystkie części', `Figura jest podzielona na równe części. Jest ich ${d}. Mianownik mówi, na ile równych części dzielisz całość, więc mianownik to ${d}.`, `{{□/[k2|${d}]}}`],
      ['Policz zamalowane części', `Zamalowanych części: ${p}. Licznik mówi, ile części bierzesz, więc licznik to ${p}.`, `{{[k1|${p}]/${d}}}`],
      ['Zapisz ułamek', `Licznik piszesz nad kreską, mianownik pod kreską. Wychodzi {{${p}/${d}}}, czyli ${fractionWords(p, d)}.`, cf(p, d)]),
    hint: `Mianownik to liczba wszystkich części, nie tylko niezamalowanych. Zamalowanych części: ${p}, wszystkich: ${d}, więc {{${p}/${d}}}, a nie {{${p}/${d - p}}}.`,
  };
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
      steps: play(
        ['Znajdź licznik', `Licznik czytasz pierwszy, jak zwykłą liczbę. „${numeratorWords(p)}” to ${p}.`, `{{[k1|${p}]/□}}`],
        ['Znajdź mianownik', `Mianownik czytasz drugi, jak nazwę części. „${denominatorWord(d, denominatorForm(p))}” to ${d}.`, `{{□/[k2|${d}]}}`],
        ['Zapisz ułamek', `Licznik piszesz nad kreską, mianownik pod kreską. Wychodzi {{${p}/${d}}}.`, cf(p, d)]),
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
    steps: play(
      ['Przeczytaj licznik', `Licznik to liczba nad kreską. ${p} czytasz: ${numeratorWords(p)}.`, `[k1|${numeratorWords(p)}] …`],
      ['Przeczytaj mianownik', `Mianownik to liczba pod kreską, czyli ${d}. ${denominatorReason(p, d)}`, `… [k2|${denominatorWord(d, form)}]`],
      ['Zapisz słowami', `Najpierw licznik, potem mianownik: ${name}.`, `[k1|${numeratorWords(p)}] [k2|${denominatorWord(d, form)}]`]),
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
      steps: play(
        ['Policz wszystkie części', `Figura jest podzielona na równe części. Jest ich ${d}, więc mianownik to ${d}.`, `{{□/[k2|${d}]}}`],
        ['Policz niezamalowane części', `Zamalowanych części: ${p}. Odejmujesz je od wszystkich: ${d} − ${p} = ${q}. Tyle części nie jest zamalowanych, więc licznik to ${q}.`, `[k2|${d}] − ${p} = [k1|${q}]`],
        ['Zapisz ułamek', `Licznik piszesz nad kreską, mianownik pod kreską. Wychodzi {{${q}/${d}}}, czyli ${fractionWords(q, d)}.`, cf(q, d)]),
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
        fields: [{ kind: 'frac', label: 'Ułamek', answer: [a, b], step: 2 }],
        steps: play(
          ['Nazwij liczby w dzieleniu', `Liczba przed znakiem dzielenia to dzielna, czyli to, co dzielisz. Tutaj ${a}. Liczba po znaku dzielenia to dzielnik, czyli przez ile dzielisz. Tutaj ${b}.`, `[k1|${a}] : [k2|${b}]`],
          ['Zamień znak dzielenia na kreskę', `Kreska ułamkowa znaczy to samo co znak dzielenia. Dzielna idzie nad kreskę, więc licznik to ${a}.`, `{{[k1|${a}]/□}}`],
          ['Zapisz ułamek', `Dzielnik idzie pod kreskę, więc mianownik to ${b}. Wychodzi ${a} : ${b} = {{${a}/${b}}}.`, `[k1|${a}] : [k2|${b}] = ${cf(a, b)}`]),
        hint: `${a} : ${b} to {{${a}/${b}}}, a nie {{${b}/${a}}}: liczba przed znakiem dzielenia idzie do licznika.`,
      };
    }
    return {
      type: 'ulamki-l1-3', seed,
      prompt: `Zapisz jako dzielenie: {{${a}/${b}}}`,
      layout: 'division',
      fields: [
        { kind: 'num', label: 'Dzielna', answer: a, step: 0 },
        { kind: 'num', label: 'Dzielnik', answer: b, step: 1 },
      ],
      steps: play(
        ['Znajdź dzielną', `Dzielna to liczba, którą dzielisz. Stoi nad kreską, czyli w liczniku: ${a}.`, `{{[k1|${a}]/${b}}}`],
        ['Znajdź dzielnik', `Dzielnik to liczba, przez którą dzielisz. Stoi pod kreską, czyli w mianowniku: ${b}.`, `{{${a}/[k2|${b}]}}`],
        ['Zapisz dzielenie', `Kreska ułamkowa znaczy to samo co znak dzielenia. Najpierw dzielna, potem dzielnik: {{${a}/${b}}} = ${a} : ${b}.`, `${cf(a, b)} = [k1|${a}] : [k2|${b}]`]),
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
    steps: play(
      ['Znajdź mianownik', `Mianownik mówi, na ile równych kawałków podzielono całość. Kawałków było ${d}, więc mianownik to ${d}.`, `{{□/[k2|${d}]}}`],
      ['Policz, ile zostało', `Od wszystkich kawałków odejmujesz zjedzone: ${d} − ${p} = ${q}. Pytanie jest o to, co zostało, więc licznik to ${q}.`, `[k2|${d}] − ${p} = [k1|${q}]`],
      ['Zapisz ułamek', `Licznik piszesz nad kreską, mianownik pod kreską. Wychodzi {{${q}/${d}}}, czyli ${fractionWords(q, d)}.`, cf(q, d)]),
    hint: `Pytanie jest o to, co zostało: ${d} − ${p} = ${q}, więc {{${q}/${d}}}, a nie {{${p}/${d}}}.`,
  };
}

/** „Sprawdź się” na końcu lekcji 1. */
export const lesson1Checks: InputTask[] = [{
  type: 'ulamki-l1-sprawdz', seed: 0,
  prompt: 'Pizza jest pokrojona na 8 równych kawałków. Zjadłeś 3. Jaką część pizzy zjadłeś, a jaka została?',
  fields: [
    { kind: 'frac', label: 'Zjadłeś', answer: [3, 8], step: 1 },
    { kind: 'frac', label: 'Zostało', answer: [5, 8], step: 3 },
  ],
  steps: play(
    ['Znajdź mianownik', 'Mianownik mówi, na ile równych części dzielisz całość. Pizza jest pokrojona na 8 równych kawałków, więc mianownik to 8.', '{{□/[k2|8]}}', pizza(0, 8, 130)],
    ['Zapisz, jaką część zjadłeś', 'Licznik mówi, ile części bierzesz. Zjadłeś 3 kawałki, więc licznik to 3. Zjadłeś {{3/8}} pizzy.', '{{*3/8}}', pizza(3, 8, 130)],
    ['Policz, ile kawałków zostało', 'Od wszystkich kawałków odejmujesz zjedzone: 8 − 3 = 5.', '[k2|8] − 3 = [k1|5]'],
    ['Zapisz, jaka część została', 'Pizza dalej jest pokrojona na 8 równych kawałków, więc mianownik to 8. Zostało 5 kawałków, więc licznik to 5. Zostało {{5/8}} pizzy.', '{{*5/8}}', pieSvg(8, { shaded: [3, 4, 5, 6, 7], size: 130, label: 'pizza, zamalowane 5 z 8 równych części' })]),
  hint: 'Zostało to wszystkie kawałki minus zjedzone: 8 − 3 = 5, więc {{5/8}}.',
}];
