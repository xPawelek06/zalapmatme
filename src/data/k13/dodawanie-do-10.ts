// Klasy 1–3, dział „Dodawanie i odejmowanie do 10”.
import { frame, rows } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { pick } from '../../generators/zerowka/picture-task';
import { block, calc, count, fig, lesson, num, person, reviewLevels, type Draft, type Unit13 } from './helpers';

/** Dwie różne liczby, suma najwyżej max. */
const pair = (random: RandomSource, max = 10, min = 1) => { for (;;) { const a = random.int(min, max - min), b = random.int(min, max - a); if (a !== b || max - min < 3) return [a, b] as const; } };
const dots = (a: number, b: number) => frame(a + b, 10, 'violet', { from: a, color: 'orange' });

// ---- 1. Dodawanie ----
const add1 = (random: RandomSource): Draft => { const [a, b] = pair(random); return calc(`Policz kropki. Ile ich jest razem? ${a} + ${b} = ?`, a + b, [['Policz fioletowe', `Fioletowych jest ${a}.`], ['Doliczaj pomarańczowe', `Od ${a} licz dalej ${b}: ${Array.from({ length: b }, (_, i) => a + i + 1).join(', ')}.`], ['Wynik', `${a} + ${b} = ${a + b}.`]], 'Nie licz wszystkiego od nowa. Zacznij od większej grupy i doliczaj resztę.', dots(a, b)); };
const add2 = (random: RandomSource): Draft => { const [a, b] = pair(random); return calc(`Oblicz: ${a} + ${b}.`, a + b, [['Zacznij od większej liczby', `Większa jest ${Math.max(a, b)}.`], ['Doliczaj', `${Math.max(a, b)} i jeszcze ${Math.min(a, b)} to ${a + b}.`]], 'Wynik dodawania jest większy od każdej z dodawanych liczb.'); };
const add3 = (random: RandomSource): Draft => {
  const [a, b] = pair(random, 10, 2), { name, a: end } = person(random), thing = pick(random, [['naklejek', 'naklejki', 'naklejkę'], ['kulek', 'kulki', 'kulkę'], ['kredek', 'kredki', 'kredkę']] as const);
  return calc(`${name} miał${end} ${count(a, thing[2], thing[1], thing[0])}. Dostał${end} jeszcze ${b}. Ile ma teraz?`, [num(a + b, 1, 'Ma teraz')], [['Zapisz działanie', `Dostał${end}, czyli przybyło: ${a} + ${b}.`], ['Policz', `${a} + ${b} = ${a + b}.`]], '„Dostał”, „przybyło”, „razem” to znak, że dodajesz.');
};

// ---- 2. Przemienność ----
const swap1 = (random: RandomSource): Draft => { const [a, b] = pair(random); return calc(`Uzupełnij: ${a} + ${b} = ${b} + ☐.`, [num(a, 1, 'Okienko')], [['Zamień kolejność', `Gdy zamienisz liczby miejscami, suma się nie zmienia. Po prawej stoi już ${b}, więc brakuje ${a}.`], ['Sprawdź', `${a} + ${b} = ${a + b} i ${b} + ${a} = ${a + b}.`]], 'Przy dodawaniu kolejność nie ma znaczenia. Przy odejmowaniu już ma.'); };
const swap2 = (random: RandomSource): Draft => { const a = random.int(1, 2), b = random.int(6, 10 - a); return calc(`Oblicz w pamięci: ${a} + ${b}. Łatwiej policzysz ${b} + ${a}.`, a + b, [['Zamień kolejność', `${a} + ${b} = ${b} + ${a}.`], ['Dolicz małą liczbę', `${b} i jeszcze ${a} to ${a + b}.`]], 'Do dużej liczby łatwiej doliczyć małą niż odwrotnie.'); };
const swap3 = (random: RandomSource): Draft => { const [a, b] = pair(random, 10, 2), c = a + b; return calc(`Wiesz, że ${a} + ${b} = ${c}. Ile to ${b} + ${a}? Nie licz, pomyśl.`, c, [['Te same liczby', `To te same liczby w innej kolejności, więc wynik też ${c}.`]], 'Kolejność dodawanych liczb nie zmienia wyniku.'); };

// ---- 3. Odejmowanie ----
const sub = (random: RandomSource) => { const a = random.int(3, 10), b = random.int(1, a - 1); return [a, b] as const; };
const take = (a: number, b: number) => rows(Array.from({ length: a }, () => 'apple'), { perRow: 5, size: 44, crossed: b, label: `jabłka: ${a}, skreślone: ${b}` });
const sub1 = (random: RandomSource): Draft => { const [a, b] = sub(random); return calc(`Było ${count(a, 'jabłko', 'jabłka', 'jabłek')}. Skreślone zjedzono. Ile zostało? ${a} − ${b} = ?`, a - b, [['Policz skreślone', `Skreślonych jest ${b}.`], ['Policz te, które zostały', `${a} − ${b} = ${a - b}.`]], 'Odejmujesz, czyli zabierasz. Wynik jest mniejszy niż liczba, od której zaczynasz.', take(a, b)); };
const sub2 = (random: RandomSource): Draft => { const [a, b] = sub(random); return calc(`Oblicz: ${a} − ${b}.`, a - b, [['Licz do tyłu', `Od ${a} cofnij się o ${b}: ${Array.from({ length: b }, (_, i) => a - i - 1).join(', ')}.`], ['Wynik', `${a} − ${b} = ${a - b}.`]], 'Licząc do tyłu, nie liczysz liczby, od której zaczynasz. Pierwszy krok od 7 to 6.'); };
const sub3 = (random: RandomSource): Draft => { const [a, b] = sub(random), { name, a: end } = person(random); return calc(`${name} miał${end} ${a} zł. Wydał${end} ${b} zł na lody. Ile pieniędzy ${end ? 'jej' : 'mu'} zostało?`, [num(a - b, 1, 'Zostało (zł)')], [['Zapisz działanie', `Wydał${end}, czyli ubyło: ${a} − ${b}.`], ['Policz', `${a} − ${b} = ${a - b} zł.`]], '„Wydał”, „zjadł”, „zostało” to znak, że odejmujesz.'); };

// ---- 4. Związek dodawania i odejmowania ----
const link1 = (random: RandomSource): Draft => { const [a, b] = pair(random, 10, 1), c = a + b; return calc(`${a} + ${b} = ${c}. Ile to ${c} − ${b}?`, a, [['Odwróć dodawanie', `Do ${a} dodałeś ${b} i wyszło ${c}. Gdy zabierzesz te ${b}, wracasz do ${a}.`]], 'Odejmowanie cofa dodawanie. Z jednego dodawania masz od razu dwa odejmowania.'); };
const link2 = (random: RandomSource): Draft => { const [a, b] = pair(random, 10, 1), c = a + b; return calc(`Sprawdź odejmowanie dodawaniem. ${c} − ${b} = ?`, a, [['Policz', `${c} − ${b} = ${a}.`], ['Sprawdź', `${a} + ${b} = ${c}, więc dobrze.`]], 'Wynik odejmowania dodany do liczby, którą odjąłeś, musi dać liczbę, od której zaczynałeś.'); };
const link3 = (random: RandomSource): Draft => { const [a, b] = pair(random, 10, 1), c = a + b; return calc(`Liczby ${a}, ${b} i ${c} tworzą rodzinę. Ile to ${c} − ${a}?`, b, [['Rodzina liczb', `${a} + ${b} = ${c}, ${b} + ${a} = ${c}, ${c} − ${a} = ${b}, ${c} − ${b} = ${a}.`]], `W rodzinie największa liczba, tutaj ${c}, jest zawsze wynikiem dodawania.`); };

// ---- 5. Okienko ----
const box1 = (random: RandomSource): Draft => { const [a, b] = pair(random); return calc(`Wpisz liczbę w okienko: ${a} + ☐ = ${a + b}.`, [num(b, 1, 'Okienko')], [['Ile brakuje?', `Od ${a} do ${a + b} brakuje ${b}.`], ['Sprawdź', `${a} + ${b} = ${a + b}.`]], 'W okienku jest to, co trzeba dołożyć. Zapytaj: ile brakuje do wyniku?'); };
const box2 = (random: RandomSource): Draft => { const [a, b] = sub(random), first = random.int(0, 1) === 0; return first ? calc(`Wpisz liczbę w okienko: ☐ − ${b} = ${a - b}.`, [num(a, 1, 'Okienko')], [['Odwróć', `Od liczby w okienku zabrano ${b} i zostało ${a - b}. Dodaj z powrotem: ${a - b} + ${b} = ${a}.`]], 'Gdy brakuje liczby, od której odejmujesz, dodajesz.') : calc(`Wpisz liczbę w okienko: ${a} − ☐ = ${a - b}.`, [num(b, 1, 'Okienko')], [['Ile zabrano?', `Od ${a} do ${a - b} jest ${b}.`]], 'Liczysz, ile trzeba zabrać, żeby z większej liczby zrobić mniejszą.'); };
const box3 = (random: RandomSource): Draft => { const a = random.int(1, 4), b = random.int(1, 4), c = random.int(a + b + 1, 10); return calc(`Wpisz liczbę w okienko: ${a} + ${b} + ☐ = ${c}.`, [num(c - a - b, 1, 'Okienko')], [['Dodaj znane', `${a} + ${b} = ${a + b}.`], ['Ile brakuje?', `Od ${a + b} do ${c} brakuje ${c - a - b}.`]], 'Najpierw dodaj liczby, które znasz, a potem szukaj brakującej.'); };

// ---- 6. O ile więcej, o ile mniej ----
const more1 = (random: RandomSource): Draft => { const a = random.int(1, 8), b = random.int(1, 2), up = random.int(0, 1) === 0 || a <= b; return calc(`Jaka liczba jest o ${b} ${up ? 'większa' : 'mniejsza'} od ${a}?`, up ? a + b : a - b, [['Działanie', `O ${b} ${up ? 'więcej to dodaj' : 'mniej to odejmij'}: ${a} ${up ? '+' : '−'} ${b} = ${up ? a + b : a - b}.`]], '„O ile więcej” to dodawanie, „o ile mniej” to odejmowanie.'); };
const more2 = (random: RandomSource): Draft => { const a = random.int(5, 7), b = random.int(2, 3), { name, she } = person(random); return calc(`${name} ma ${a} lat. ${she ? 'Jej' : 'Jego'} brat jest o ${b} lata starszy. Ile lat ma brat?`, [num(a + b, 1, 'Lat')], [['Starszy, czyli więcej lat', `${a} + ${b} = ${a + b}.`]], 'Starszy znaczy, że ma więcej lat, więc dodajesz.'); };
const more3 = (random: RandomSource): Draft => { const a = random.int(2, 9), b = random.int(1, a - 1); return calc(`Kasia ma ${count(a, 'kredkę', 'kredki', 'kredek')}, a Janek ${b}. O ile więcej kredek ma Kasia?`, [num(a - b, 1, 'O ile więcej')], [['Porównaj', `Różnica to ${a} − ${b} = ${a - b}.`]], `Pytanie „o ile więcej” to odejmowanie, a nie dodawanie. ${a} + ${b} to wszystkie kredki razem.`); };

const lessons = [
  lesson('dodawanie', 'Dodawanie. Suma liczb', 'dokładanie i doliczanie', { blocks: [
    block('Dodawanie', 'Dodajesz, gdy coś przybywa albo łączysz dwie grupy. Wynik dodawania to suma. 3 + 4 = 7 czytasz: trzy dodać cztery równa się siedem.', fig(dots(3, 4), '3 + 4 = 7')),
    block('Doliczanie', 'Nie licz wszystkiego od początku. Zapamiętaj większą liczbę i doliczaj mniejszą na palcach: 6, a potem 7, 8, 9. Tak 6 + 3 = 9.'),
  ], careful: 'Nie zaczynaj doliczania od liczby, którą już masz. Przy 6 + 3 pierwszy krok to 7, a nie 6.' }, { input: [add1, add2, add3] }),
  lesson('przemiennosc', 'Przemienność dodawania', 'kolejność nie zmienia wyniku', { blocks: [
    block('Zamiana miejscami', 'Gdy zamienisz dodawane liczby miejscami, wynik jest taki sam: 2 + 5 = 7 i 5 + 2 = 7. Dlatego zawsze możesz zacząć od większej liczby.', fig(dots(2, 5), '2 + 5'), fig(dots(5, 2), '5 + 2')),
  ], careful: 'Nie zamieniaj liczb przy odejmowaniu. 7 − 2 = 5, a 2 − 7 to zupełnie co innego.' }, { input: [swap1, swap2, swap3] }),
  lesson('odejmowanie', 'Odejmowanie. Różnica liczb', 'zabieranie i liczenie do tyłu', { blocks: [
    block('Odejmowanie', 'Odejmujesz, gdy coś ubywa: zjadasz, wydajesz, oddajesz. Wynik odejmowania to różnica. 7 − 3 = 4 czytasz: siedem odjąć trzy równa się cztery.', fig(take(7, 3), '7 − 3 = 4')),
    block('Liczenie do tyłu', 'Przy 8 − 3 zacznij od 8 i cofaj się o 3: 7, 6, 5. Wynik to 5.'),
  ], careful: 'Nie odejmuj mniejszej liczby od większej w złej kolejności. W 9 − 4 zaczynasz od 9.' }, { input: [sub1, sub2, sub3] }),
  lesson('dodawanie-a-odejmowanie', 'Związek dodawania i odejmowania', 'rodzina liczb i sprawdzanie', { blocks: [
    block('Rodzina liczb', 'Liczby 3, 4 i 7 tworzą rodzinę: 3 + 4 = 7, 4 + 3 = 7, 7 − 3 = 4, 7 − 4 = 3. Znasz jedno działanie, to znasz wszystkie cztery.'),
    block('Sprawdzanie', 'Odejmowanie sprawdzisz dodawaniem. 9 − 5 = 4, bo 4 + 5 = 9.'),
  ], careful: 'Nie zgaduj wyniku odejmowania. Sprawdź go dodawaniem, to zajmuje chwilę.' }, { input: [link1, link2, link3] }),
  lesson('okienko', 'Działania z okienkiem', 'np. 5 + ☐ = 7', { blocks: [
    block('Czego brakuje?', 'W działaniu 5 + ☐ = 7 nie znasz jednej liczby. Zapytaj: ile trzeba dołożyć do 5, żeby było 7? Brakuje 2, bo 5 + 2 = 7.', fig(frame(7, 10, 'violet', { from: 5, color: 'orange' }), '5 + 2 = 7')),
    block('Okienko na początku', 'W ☐ − 3 = 4 od liczby w okienku zabrano 3 i zostały 4. Dodaj z powrotem: 4 + 3 = 7.'),
  ], careful: 'Nie wpisuj wyniku do okienka. W 5 + ☐ = 7 w okienku nie stoi 7, tylko to, czego brakuje do 7.' }, { input: [box1, box2, box3] }),
  lesson('o-ile-wiecej', 'O 1 więcej, o 2 mniej', 'porównywanie liczb działaniem', { blocks: [
    block('O ile więcej', 'Liczba o 2 większa od 5 to 5 + 2 = 7. Liczba o 2 mniejsza od 5 to 5 − 2 = 3.'),
    block('O ile się różnią', 'Pytanie „o ile więcej ma Kasia niż Janek?” to odejmowanie. Kasia 7, Janek 4: 7 − 4 = 3. Kasia ma o 3 więcej.'),
  ], careful: '„O ile więcej” to nie „ile razem”. Przy porównywaniu odejmujesz.' }, { input: [more1, more2, more3] }),
];
lessons.push(lesson('powtorzenie', 'Powtórzenie', 'zadania wymieszane ze wszystkich lekcji', { blocks: [
  block('W skrócie', 'Dodajesz, gdy przybywa, odejmujesz, gdy ubywa. Kolejność przy dodawaniu nie ma znaczenia. Odejmowanie sprawdzisz dodawaniem.'),
] }, reviewLevels(lessons)));

export const addTo10: Unit13 = { slug: 'dodawanie-do-10', title: 'Dodawanie i odejmowanie do 10', section: 'Dodawanie i odejmowanie do 10', order: 3, description: '7 lekcji: dodawanie, odejmowanie, okienka', lessons };
