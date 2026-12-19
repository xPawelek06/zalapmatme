// Opisy słowne do zapisania wyrażeniem (lekcja 1, poziom 2).
import { plural } from '../../lib/fraction-words';
import type { RandomSource } from '../../lib/random';
import type { InputStep } from '../input-task';
import { drawUntil } from '../potegi-lekcje/shared';

export interface Story { prompt: string; answer: string; steps: InputStep[]; hint: string; almost?: { value: string; note: string } }
type StoryMaker = (random: RandomSource) => Story;

const years = (n: number) => `${n} ${plural(n, 'rok', 'lata', 'lat')}`;
const LETTER = 'Wstaw literę', NUMBER = 'Sprawdź na zwykłej liczbie';
/** [tytuł, wyjaśnienie, zapis na tym etapie] */
const steps = (...list: [string, string, string][]): InputStep[] => list.map(([label, text, line]) => ({ label, text, line }));
const other = (random: RandomSource, from: number, to: number, than: number) => drawUntil(() => random.int(from, to), (n) => n !== than, than + 1);

/** Cena razy liczba sztuk plus coś doliczone raz. */
const perUnit = (prompt: string, a: number, b: number, unit: [string, string], once: [string, string], hint: string): Story => ({
  prompt, answer: `${a}x + ${b}`, hint,
  steps: steps([unit[0], `${unit[1]} to ${a} · x, czyli ${a}x.`, `[k1|${a}x]`], [once[0], once[1], `[k1|${a}x] [k2|+ ${b}]`]),
});
/** Od tego, co było, odejmujesz x razy to samo. */
const takeAway = (prompt: string, have: number, a: number, label: string, text: string, what: string): Story => ({
  prompt, answer: `${have} − ${a}x`,
  steps: steps([label, `${text} to ${a} · x, czyli ${a}x.`, `[k1|${a}x]`], ['Odejmij od tego, co było na początku', `Na początku jest ${have}, więc ${have} stoi pierwsze.`, `${have} [k1|− ${a}x]`]),
  hint: `Odejmujesz ${what} od ${have}, więc ${have} stoi pierwsze: ${have} − ${a}x, a nie ${a}x − ${have}.`,
  almost: { value: `${a}x − ${have}`, note: `Odwrotna kolejność. Odejmujesz ${what} od ${have}.` },
});
/** x i stała liczba: najpierw na zwykłej liczbie, potem z literą. */
const shift = (prompt: string, sign: '+' | '−', k: number, on: number, example: string, letter: string, hint: string): Story => ({
  prompt, answer: `x ${sign} ${k}`, hint,
  steps: steps([NUMBER, example, `[k1|${on}] ${sign} ${k}`], [LETTER, letter, `[k1|x] ${sign} ${k}`]),
  ...(sign === '−' ? { almost: { value: `${k} − x`, note: `Odwrotna kolejność. Odejmujesz ${k} od x, więc x stoi pierwsze.` } } : {}),
});
/** Obwód: same boki, potem krótszy zapis. */
const perimeter = (name: string, answer: string, sides: string, text: string): Story => ({
  prompt: `Zapisz obwód ${name}.`, answer, hint: 'Obwód to dodawanie boków, a nie mnożenie ich przez siebie.',
  steps: steps(['Dodaj wszystkie boki', 'Obwód to suma długości wszystkich boków.', sides], ['Zapisz krócej', text, answer]),
});
/** Ktoś wysiada, ktoś wsiada: k to różnica. */
function passengers(where: string, off: number, on: number): Story {
  const k = Math.abs(on - off), more = on > off, answer = `x ${more ? '+' : '−'} ${k}`;
  return { prompt: `${where} jedzie x osób. Na przystanku ${plural(off, 'wysiada', 'wysiadają', 'wysiada')} ${off}, a ${plural(on, 'wsiada', 'wsiadają', 'wsiada')} ${on}. Ile osób jedzie dalej?`, answer,
    steps: steps(['Zapisz po kolei', 'Kto wysiada, tego odejmujesz. Kto wsiada, tego dodajesz.', `x [k1|− ${off}] [k2|+ ${on}]`], ['Policz same liczby', `Osób jest teraz o ${k} ${more ? 'więcej' : 'mniej'}, bo ${Math.max(on, off)} − ${Math.min(on, off)} = ${k}.`, answer]),
    hint: more ? `Wsiadło więcej osób, niż wysiadło, więc na końcu jest plus: x + ${k}, a nie x − ${k}.` : `Wysiadło więcej osób, niż wsiadło, więc na końcu jest minus: x − ${k}, a nie x + ${k}.` };
}

/** Pierwsza runda: 20 różnych historii. Ten sam numer w STORIES_2 to historia podobna, ale z innym wzorem. */
export const STORIES: StoryMaker[] = [
  (random) => { const k = random.int(2, 15); return { ...shift(`Zapisz liczbę o ${k} większą od x.`, '+', k, 20, `Liczba o ${k} większa od 20 to 20 + ${k}.`, 'Zamiast 20 piszesz x.', `„O ${k} większa” to dodawanie. ${k}x to liczba ${k} razy większa, a nie o ${k} większa.`),
    almost: { value: `${k}x`, note: `${k}x to liczba ${k} razy większa. Tu ma być o ${k} większa.` } }; },
  (random) => { const k = random.int(2, 15); return shift(`Zapisz liczbę o ${k} mniejszą od x.`, '−', k, 20, `Liczba o ${k} mniejsza od 20 to 20 − ${k}.`, 'Zamiast 20 piszesz x.', `Odejmujesz od x, więc x stoi pierwsze: x − ${k}, a nie ${k} − x.`); },
  (random) => { const k = random.int(2, 12); return { prompt: `Zapisz liczbę ${k} razy większą od x.`, answer: `${k}x`,
    steps: steps([NUMBER, `Liczba ${k} razy większa od 20 to ${k} · 20.`, `${k} · [k1|20]`], [LETTER, `Zamiast 20 piszesz x. Kropkę pomijasz, więc ${k} · x to ${k}x.`, `${k}[k1|x]`]),
    hint: `„${k} razy większa” to mnożenie. x + ${k} to liczba o ${k} większa, a nie ${k} razy większa.`, almost: { value: `x + ${k}`, note: `x + ${k} to liczba o ${k} większa. Tu ma być ${k} razy większa.` } }; },
  (random) => { const a = random.int(15, 40), b = random.int(5, 14); return perUnit(`Bilet do kina kosztuje ${a} zł, a popcorn ${b} zł. Ile złotych kosztuje x biletów i jeden popcorn?`, a, b, ['Policz bilety', `x biletów po ${a} zł`], ['Dodaj popcorn', `Popcorn kupujesz raz, więc dodajesz ${b}.`], `Popcorn jest jeden, więc ${b} dodajesz raz i nie mnożysz go przez x.`); },
  (random) => { const k = random.int(2, 9); return shift(`Ola ma x lat. Jej brat jest o ${years(k)} starszy. Ile lat ma brat?`, '+', k, 14, `Gdyby Ola miała 14 lat, brat miałby 14 + ${k}.`, 'Ola ma x lat, więc zamiast 14 piszesz x.', `„O ${k} starszy” to dodawanie, a nie mnożenie przez ${k}.`); },
  (random) => { const a = random.int(2, 6), b = other(random, 2, 6, a); return { prompt: `Zeszyt kosztuje x zł, a długopis y zł. Ile złotych kosztują razem ${a} ${plural(a, 'zeszyt', 'zeszyty', 'zeszytów')} i ${b} ${plural(b, 'długopis', 'długopisy', 'długopisów')}?`, answer: `${a}x + ${b}y`,
    steps: steps(['Policz zeszyty', `${a} · x, czyli ${a}x.`, `[k1|${a}x]`], ['Dodaj długopisy', `${b} · y, czyli ${b}y.`, `[k1|${a}x] [k2|+ ${b}y]`]), hint: `x i y to różne ceny, więc nie łączysz ich w ${a + b}xy. Zostaje suma ${a}x + ${b}y.` }; },
  (random) => { const have = random.int(5, 10) * 10, a = random.int(3, 8); return takeAway(`Tomek ma ${have} zł. Kupuje x soków po ${a} zł. Ile złotych mu zostanie?`, have, a, 'Policz soki', `x soków po ${a} zł`, 'wydane pieniądze'); },
  () => perimeter('kwadratu o boku a', '4a', 'a + a + a + a', 'Kwadrat ma 4 równe boki, więc a występuje 4 razy.'),
  () => perimeter('trójkąta równobocznego o boku a', '3a', 'a + a + a', 'Ten trójkąt ma 3 równe boki, więc a występuje 3 razy.'),
  () => perimeter('prostokąta o bokach a i b', '2a + 2b', '[k1|a + a] [k2|+ b + b]', 'Prostokąt ma dwa boki a i dwa boki b.'),
  (random) => { const a = random.int(2, 5), b = random.int(6, 12); return perUnit(`Za wejście do taksówki płacisz ${b} zł, a potem ${a} zł za każdy kilometr. Ile złotych kosztuje przejazd x kilometrów?`, a, b, ['Policz kilometry', `x kilometrów po ${a} zł`], ['Dodaj opłatę za wejście', `Płacisz ją raz, więc dodajesz ${b}.`], `Opłatę ${b} zł płacisz raz, więc nie mnożysz jej przez x.`); },
  (random) => { const a = random.int(5, 20), b = random.int(4, 15) * 10; return perUnit(`Ania ma ${b} zł i co tydzień odkłada ${a} zł. Ile złotych będzie miała po x tygodniach?`, a, b, ['Policz odkładane pieniądze', `x tygodni po ${a} zł`], ['Dodaj to, co już ma', `Na początku miała ${b} zł.`], `${b} zł Ania miała od początku, więc dodajesz je raz i nie mnożysz przez x.`); },
  (random) => { const off = random.int(2, 6); return passengers('W autobusie', off, off + random.int(2, 7)); },
  (random) => { const days = random.int(3, 9), pages = random.int(15, 30) * 10; return takeAway(`Książka ma ${pages} stron. Przez ${days} dni czytasz po x stron dziennie. Ile stron zostanie?`, pages, days, 'Policz przeczytane strony', `${days} dni po x stron`, 'przeczytane strony'); },
  (random) => { const a = random.int(2, 9), b = random.int(2, 9); return perUnit(`W każdym pudełku jest x kredek. Masz ${a} ${plural(a, 'pudełko', 'pudełka', 'pudełek')} i jeszcze ${b} ${plural(b, 'kredkę', 'kredki', 'kredek')} luzem. Ile masz kredek?`, a, b, ['Policz kredki w pudełkach', `${a} razy x kredek`], ['Dodaj kredki luzem', `Jest ich ${b}.`], `x to kredki w jednym pudełku, więc przez ${a} mnożysz tylko x.`); },
  (random) => { const a = random.int(3, 5), b = random.int(2, 6); return perUnit(`Ola ma x lat. Jej mama ma ${a} razy tyle lat i jeszcze ${years(b)}. Ile lat ma mama?`, a, b, [`Weź ${a} razy wiek Oli`, `${a} razy x`], ['Dodaj resztę', `Na końcu dodajesz ${b}.`], `Najpierw mnożysz x przez ${a}, potem dodajesz ${b}. Samej liczby ${b} nie mnożysz.`); },
  (random) => { const k = random.int(5, 20); return { prompt: `Sznurek ma x centymetrów. Odcinasz dwa kawałki po ${k} cm. Ile centymetrów zostaje?`, answer: `x − ${2 * k}`,
    steps: steps(['Odejmij oba kawałki', `Każdy kawałek ma ${k} cm.`, `x [k1|− ${k}] [k1|− ${k}]`], ['Zapisz krócej', `Razem odcinasz ${2 * k} cm, bo 2 · ${k} = ${2 * k}.`, `x − ${2 * k}`]), hint: `Są dwa kawałki, więc odejmujesz ${2 * k}, a nie ${k}.`, almost: { value: `x − ${k}`, note: 'To długość po odcięciu jednego kawałka. Odcinasz dwa.' } }; },
  (random) => { const k = random.int(2, 12); return shift(`Rano było x stopni. Do południa temperatura spadła o ${k} ${plural(k, 'stopień', 'stopnie', 'stopni')}. Ile stopni było w południe?`, '−', k, 20, `Gdyby rano było 20 stopni, w południe byłoby 20 − ${k}.`, 'Zamiast 20 piszesz x.', `Temperatura spadła, więc odejmujesz od x: x − ${k}, a nie ${k} − x.`); },
  () => ({ prompt: 'Drużyna dostaje 3 punkty za wygraną i 1 punkt za remis. Wygrała x meczów i zremisowała y meczów. Ile ma punktów?', answer: '3x + y',
    steps: steps(['Policz punkty za wygrane', 'x meczów po 3 punkty to 3 · x, czyli 3x.', '[k1|3x]'], ['Dodaj punkty za remisy', 'y meczów po 1 punkcie to 1 · y, czyli samo y.', '[k1|3x] [k2|+ y]']), hint: 'Za remis jest 1 punkt, więc piszesz samo y. Jedynki przed literą nie piszesz.' }),
  (random) => { const b = random.int(1, 2); return perUnit(`Masz x monet po 5 zł i jedną monetę ${b} zł. Ile masz złotych?`, 5, b, ['Policz piątki', 'x monet po 5 zł'], ['Dodaj ostatnią monetę', `Jest jedna, więc dodajesz ${b}.`], 'x to liczba monet, a nie pieniędzy. Każda z nich jest warta 5 zł, więc mnożysz 5 · x.'); },
];

export const STORIES_2: StoryMaker[] = [
  (random) => { const a = random.int(2, 5), k = random.int(2, 15); return { prompt: `Zapisz liczbę o ${k} większą od ${a}x.`, answer: `${a}x + ${k}`,
    steps: steps(['Zapisz liczbę, od której zaczynasz', `To ${a}x.`, `[k1|${a}x]`], [`Dodaj ${k}`, `„O ${k} większa” to dodawanie.`, `[k1|${a}x] [k2|+ ${k}]`]), hint: `Nie łączysz tego w ${a + k}x, bo ${k} nie ma litery x.` }; },
  (random) => { const a = random.int(2, 5), k = random.int(2, 15); return { prompt: `Zapisz liczbę o ${k} mniejszą od ${a}x.`, answer: `${a}x − ${k}`,
    steps: steps(['Zapisz liczbę, od której zaczynasz', `To ${a}x.`, `[k1|${a}x]`], [`Odejmij ${k}`, `„O ${k} mniejsza” to odejmowanie.`, `[k1|${a}x] [k2|− ${k}]`]), hint: `Odejmujesz od ${a}x, więc ${a}x stoi pierwsze: ${a}x − ${k}, a nie ${k} − ${a}x.`, almost: { value: `${k} − ${a}x`, note: `Odwrotna kolejność. Odejmujesz ${k} od ${a}x.` } }; },
  (random) => { const a = random.int(2, 9), b = random.int(2, 9); return perUnit(`Mnożysz liczbę x przez ${a}, a potem dodajesz ${b}. Zapisz to wyrażeniem.`, a, b, ['Najpierw mnożenie', `${a} razy x`], ['Potem dodawanie', `Dodajesz ${b}.`], `Mnożysz samo x. Liczby ${b} nie mnożysz przez ${a}.`); },
  (random) => { const a = random.int(12, 25), b = random.int(5, 12); return { prompt: `Bilet ulgowy kosztuje ${a} zł, a popcorn ${b} zł. Ile złotych kosztuje x biletów i dwa popcorny?`, answer: `${a}x + ${2 * b}`,
    steps: steps(['Policz bilety', `x biletów po ${a} zł to ${a} · x, czyli ${a}x.`, `[k1|${a}x]`], ['Dodaj dwa popcorny', `2 · ${b} = ${2 * b}.`, `[k1|${a}x] [k2|+ ${2 * b}]`]), hint: `Popcorny są dwa, więc dodajesz ${2 * b}, a nie ${b}.`, almost: { value: `${a}x + ${b}`, note: 'To cena z jednym popcornem. Kupujesz dwa.' } }; },
  (random) => { const k = random.int(2, 9); return shift(`Ola ma x lat. Jej brat jest o ${years(k)} młodszy. Ile lat ma brat?`, '−', k, 14, `Gdyby Ola miała 14 lat, brat miałby 14 − ${k}.`, 'Ola ma x lat, więc zamiast 14 piszesz x.', `„O ${k} młodszy” to odejmowanie od wieku Oli: x − ${k}, a nie ${k} − x.`); },
  (random) => { const a = random.int(2, 6); return { prompt: `Kilogram jabłek kosztuje x zł, a kilogram gruszek y zł. Ile złotych kosztują razem ${a} kg jabłek i 1 kg gruszek?`, answer: `${a}x + y`,
    steps: steps(['Policz jabłka', `${a} · x, czyli ${a}x.`, `[k1|${a}x]`], ['Dodaj gruszki', '1 · y to samo y.', `[k1|${a}x] [k2|+ y]`]), hint: `x i y to różne ceny, więc nie łączysz ich w ${a + 1}xy.` }; },
  (random) => { const n = random.int(2, 5), price = random.int(3, 9); return { prompt: `Tomek ma x zł. Kupuje ${n} ${plural(n, 'sok', 'soki', 'soków')} po ${price} zł. Ile złotych mu zostanie?`, answer: `x − ${n * price}`,
    steps: steps(['Policz soki', `Kosztują razem ${n * price} zł, bo ${n} · ${price} = ${n * price}.`, `[k1|${n * price}]`], ['Odejmij od tego, co miał', 'Tomek miał x zł, więc x stoi pierwsze.', `x [k1|− ${n * price}]`]), hint: `Odejmujesz od x, więc x stoi pierwsze: x − ${n * price}, a nie ${n * price} − x.`, almost: { value: `${n * price} − x`, note: 'Odwrotna kolejność. Odejmujesz wydane pieniądze od x.' } }; },
  () => perimeter('sześciokąta, który ma wszystkie boki równe a', '6a', 'a + a + a + a + a + a', 'Boków jest 6, więc a występuje 6 razy.'),
  () => perimeter('trójkąta o bokach a, a i b', '2a + b', '[k1|a + a] [k2|+ b]', 'Są dwa boki a i jeden bok b.'),
  (random) => { const k = random.int(3, 9); return perimeter(`prostokąta o bokach a i ${k}`, `2a + ${2 * k}`, `[k1|a + a] [k2|+ ${k} + ${k}]`, `Są dwa boki a i dwa boki ${k}, a ${k} + ${k} = ${2 * k}.`); },
  (random) => { const a = random.int(4, 9), b = random.int(10, 20); return perUnit(`Wypożyczenie roweru kosztuje ${b} zł na start i ${a} zł za każdą godzinę. Ile złotych zapłacisz za x godzin?`, a, b, ['Policz godziny', `x godzin po ${a} zł`], ['Dodaj opłatę na start', `Płacisz ją raz, więc dodajesz ${b}.`], `Opłatę ${b} zł płacisz raz, więc nie mnożysz jej przez x.`); },
  (random) => { const have = random.int(10, 20) * 10, a = random.int(5, 15); return takeAway(`Ania ma ${have} zł i co tydzień wydaje ${a} zł. Ile złotych jej zostanie po x tygodniach?`, have, a, 'Policz wydane pieniądze', `x tygodni po ${a} zł`, 'wydane pieniądze'); },
  (random) => { const on = random.int(2, 6); return passengers('W tramwaju', on + random.int(2, 7), on); },
  (random) => { const days = random.int(3, 9), done = random.int(2, 9) * 10; return perUnit(`Masz już przeczytane ${done} stron książki. Przez następne ${days} dni czytasz po x stron dziennie. Ile stron będzie przeczytanych?`, days, done, ['Policz następne dni', `${days} dni po x stron`], ['Dodaj to, co już przeczytane', `To ${done} stron.`], `${done} stron jest już przeczytanych, więc dodajesz je raz i nie mnożysz przez ${days}.`); },
  (random) => { const a = random.int(2, 9), b = random.int(2, 9); return { prompt: `W każdym pudełku było x kredek. Masz ${a} ${plural(a, 'pudełko', 'pudełka', 'pudełek')}, ale ${b} ${plural(b, 'kredka się zgubiła', 'kredki się zgubiły', 'kredek się zgubiło')}. Ile masz kredek?`, answer: `${a}x − ${b}`,
    steps: steps(['Policz pełne pudełka', `${a} razy x kredek to ${a} · x, czyli ${a}x.`, `[k1|${a}x]`], ['Odejmij zgubione', `Zgubionych jest ${b}.`, `[k1|${a}x] [k2|− ${b}]`]), hint: `Odejmujesz zgubione kredki od wszystkich: ${a}x − ${b}, a nie ${b} − ${a}x.`, almost: { value: `${b} − ${a}x`, note: 'Odwrotna kolejność. Odejmujesz zgubione kredki od wszystkich.' } }; },
  (random) => { const a = random.int(3, 5), b = random.int(2, 4); return { prompt: `Ola ma x lat. Jej mama ma o ${years(b)} mniej niż ${a} razy tyle co Ola. Ile lat ma mama?`, answer: `${a}x − ${b}`,
    steps: steps([`Weź ${a} razy wiek Oli`, `To ${a} · x, czyli ${a}x.`, `[k1|${a}x]`], [`Odejmij ${b}`, `Mama ma o ${b} mniej niż ${a}x.`, `[k1|${a}x] [k2|− ${b}]`]), hint: `Odejmujesz od ${a}x, więc ${a}x stoi pierwsze: ${a}x − ${b}, a nie ${b} − ${a}x.`, almost: { value: `${b} − ${a}x`, note: `Odwrotna kolejność. Odejmujesz ${b} od ${a}x.` } }; },
  (random) => { const k = random.int(5, 15), m = other(random, 5, 15, k); return { prompt: `Deska ma x centymetrów. Odcinasz z niej kawałek ${k} cm i kawałek ${m} cm. Ile centymetrów zostaje?`, answer: `x − ${k + m}`,
    steps: steps(['Odejmij oba kawałki', 'Każdy odejmujesz od całej deski.', `x [k1|− ${k}] [k2|− ${m}]`], ['Zapisz krócej', `Razem odcinasz ${k + m} cm, bo ${k} + ${m} = ${k + m}.`, `x − ${k + m}`]), hint: `Nie wystarczy odjąć jednego kawałka. Odejmujesz oba, czyli razem ${k + m}.` }; },
  (random) => { const k = random.int(2, 12); return shift(`Rano było x stopni. Do południa temperatura wzrosła o ${k} ${plural(k, 'stopień', 'stopnie', 'stopni')}. Ile stopni było w południe?`, '+', k, 10, `Gdyby rano było 10 stopni, w południe byłoby 10 + ${k}.`, 'Zamiast 10 piszesz x.', `„Wzrosła o ${k}” to dodawanie, a nie mnożenie przez ${k}.`); },
  (random) => { const a = random.int(2, 5) * 10, b = random.int(2, 9); return { prompt: `W grze dostajesz ${a} punktów za poziom i ${b} ${plural(b, 'punkt', 'punkty', 'punktów')} za monetę. Masz za sobą x poziomów i y monet. Ile masz punktów?`, answer: `${a}x + ${b}y`,
    steps: steps(['Policz punkty za poziomy', `x poziomów po ${a} punktów to ${a}x.`, `[k1|${a}x]`], ['Dodaj punkty za monety', `y monet po ${b} to ${b}y.`, `[k1|${a}x] [k2|+ ${b}y]`]), hint: `Poziomy i monety liczysz osobno, więc nie łączysz ich w ${a + b}xy.` }; },
  (random) => { const a = [10, 20, 50][random.int(0, 2)]!; return { prompt: `Masz x banknotów po ${a} zł i y monet po 5 zł. Ile masz złotych?`, answer: `${a}x + 5y`,
    steps: steps(['Policz banknoty', `x banknotów po ${a} zł to ${a}x.`, `[k1|${a}x]`], ['Dodaj monety', 'y monet po 5 zł to 5y.', `[k1|${a}x] [k2|+ 5y]`]), hint: `x i y to liczby banknotów i monet, a nie złotówki. Dlatego mnożysz je przez ${a} i przez 5.` }; },
];
