// Opisy słowne do zapisania wyrażeniem (lekcja 1, poziom 2).
import { plural } from '../../lib/fraction-words';
import type { RandomSource } from '../../lib/random';
import { drawUntil, pick } from '../potegi-lekcje/shared';

export interface Story { prompt: string; answer: string; steps: [string, string][]; hint: string; almost?: { value: string; note: string } }

const years = (n: number) => `${n} ${plural(n, 'rok', 'lata', 'lat')}`;
const LETTER = 'Wstaw literę', NUMBER = 'Sprawdź na zwykłej liczbie';

function larger(random: RandomSource): Story {
  const k = random.int(2, 15);
  return { prompt: `Zapisz liczbę o ${k} większą od x.`, answer: `x + ${k}`,
    steps: [[NUMBER, `Liczba o ${k} większa od 20 to 20 + ${k}.`], [LETTER, `Zamiast 20 piszesz x: x + ${k}.`]],
    hint: `„O ${k} większa” to dodawanie. ${k}x to liczba ${k} razy większa, a nie o ${k} większa.`,
    almost: { value: `${k}x`, note: `${k}x to liczba ${k} razy większa. Tu ma być o ${k} większa.` } };
}
function smaller(random: RandomSource): Story {
  const k = random.int(2, 15);
  return { prompt: `Zapisz liczbę o ${k} mniejszą od x.`, answer: `x − ${k}`,
    steps: [[NUMBER, `Liczba o ${k} mniejsza od 20 to 20 − ${k}.`], [LETTER, `Zamiast 20 piszesz x: x − ${k}.`]],
    hint: `Odejmujesz od x, więc x stoi pierwsze: x − ${k}, a nie ${k} − x.`,
    almost: { value: `${k} − x`, note: `Odwrotna kolejność. Odejmujesz ${k} od x, więc x stoi pierwsze.` } };
}
function times(random: RandomSource): Story {
  const k = random.int(2, 12);
  return { prompt: `Zapisz liczbę ${k} razy większą od x.`, answer: `${k}x`,
    steps: [[NUMBER, `Liczba ${k} razy większa od 20 to ${k} · 20.`], [LETTER, `Zamiast 20 piszesz x: ${k} · x, czyli ${k}x.`]],
    hint: `„${k} razy większa” to mnożenie. x + ${k} to liczba o ${k} większa, a nie ${k} razy większa.`,
    almost: { value: `x + ${k}`, note: `x + ${k} to liczba o ${k} większa. Tu ma być ${k} razy większa.` } };
}
function cinema(random: RandomSource): Story {
  const a = random.int(15, 40), b = random.int(5, 14);
  return { prompt: `Bilet do kina kosztuje ${a} zł, a popcorn ${b} zł. Ile złotych kosztuje x biletów i jeden popcorn?`, answer: `${a}x + ${b}`,
    steps: [['Policz bilety', `x biletów po ${a} zł to ${a} · x, czyli ${a}x.`], ['Dodaj popcorn', `Popcorn kupujesz raz: ${a}x + ${b}.`]],
    hint: `Popcorn jest jeden, więc ${b} dodajesz raz i nie mnożysz go przez x.` };
}
function age(random: RandomSource): Story {
  const k = random.int(2, 9), older = random.int(0, 1) === 0, sign = older ? '+' : '−', word = older ? 'starszy' : 'młodszy';
  return { prompt: `Ola ma x lat. Jej brat jest o ${years(k)} ${word}. Ile lat ma brat?`, answer: `x ${sign} ${k}`,
    steps: [[NUMBER, `Gdyby Ola miała 14 lat, brat miałby 14 ${sign} ${k}.`], [LETTER, `Ola ma x lat, więc brat ma x ${sign} ${k}.`]],
    hint: `„O ${k} ${word}” to ${older ? 'dodawanie' : 'odejmowanie'}, a nie mnożenie przez ${k}.`,
    ...(older ? {} : { almost: { value: `${k} − x`, note: `Odwrotna kolejność. Odejmujesz ${k} od wieku Oli, więc x stoi pierwsze.` } }) };
}
function shop(random: RandomSource): Story {
  const a = random.int(2, 6), b = drawUntil(() => random.int(2, 6), (n) => n !== a, a + 1);
  return { prompt: `Zeszyt kosztuje x zł, a długopis y zł. Ile złotych kosztują razem ${a} ${plural(a, 'zeszyt', 'zeszyty', 'zeszytów')} i ${b} ${plural(b, 'długopis', 'długopisy', 'długopisów')}?`, answer: `${a}x + ${b}y`,
    steps: [['Policz zeszyty', `${a} · x, czyli ${a}x.`], ['Dodaj długopisy', `${b} · y to ${b}y, więc razem ${a}x + ${b}y.`]],
    hint: `x i y to różne ceny, więc nie łączysz ich w ${a + b}xy. Zostaje suma ${a}x + ${b}y.` };
}
function change(random: RandomSource): Story {
  const have = random.int(5, 10) * 10, price = random.int(3, 8);
  return { prompt: `Tomek ma ${have} zł. Kupuje x soków po ${price} zł. Ile złotych mu zostanie?`, answer: `${have} − ${price}x`,
    steps: [['Policz soki', `x soków po ${price} zł to ${price}x.`], ['Odejmij od tego, co miał', `${have} − ${price}x.`]],
    hint: `Odejmujesz wydane pieniądze od ${have} zł, więc ${have} stoi pierwsze: ${have} − ${price}x, a nie ${price}x − ${have}.`,
    almost: { value: `${price}x − ${have}`, note: `Odwrotna kolejność. Odejmujesz wydane pieniądze od ${have} zł.` } };
}
const FIGURES: [string, string, string][] = [
  ['kwadratu o boku a', '4a', 'Kwadrat ma 4 równe boki: a + a + a + a = 4a.'],
  ['trójkąta równobocznego o boku a', '3a', 'Ten trójkąt ma 3 równe boki: a + a + a = 3a.'],
  ['prostokąta o bokach a i b', '2a + 2b', 'Prostokąt ma dwa boki a i dwa boki b: a + a + b + b = 2a + 2b.'],
  ['trójkąta o bokach a, a i b', '2a + b', 'Są dwa boki a i jeden bok b: a + a + b = 2a + b.'],
];
function perimeter(random: RandomSource): Story {
  const [name, answer, text] = pick(random, FIGURES);
  return { prompt: `Zapisz obwód ${name}.`, answer, steps: [['Przypomnij sobie, czym jest obwód', 'Obwód to suma długości wszystkich boków.'], ['Dodaj boki', text]],
    hint: 'Obwód to dodawanie boków, a nie mnożenie ich przez siebie.' };
}

export const STORIES: ((random: RandomSource) => Story)[] = [larger, smaller, times, cinema, age, shop, change, perimeter];
