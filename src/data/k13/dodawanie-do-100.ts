// Klasy 1–3, dział „Dodawanie i odejmowanie do 100”. Każda lekcja to jeden sposób liczenia w pamięci.
import { frame } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { block, calc, count, fig, lesson, num, person, reviewLevels, type Draft, type Unit13 } from './helpers';

const r = (random: RandomSource, a: number, b: number) => random.int(a, b);

// ---- 1. 12 + 5 i 19 − 5 (bez przekraczania dziesiątki, do 20) ----
const teen1 = (random: RandomSource): Draft => { const u = r(random, 1, 7), b = r(random, 1, 9 - u); return calc(`Oblicz: ${10 + u} + ${b}.`, 10 + u + b, [['Rozłóż', `${10 + u} to 10 i ${u}.`], ['Dodaj jedności', `${u} + ${b} = ${u + b}.`], ['Dołóż dziesiątkę', `10 + ${u + b} = ${10 + u + b}.`]], 'Dziesiątka zostaje bez zmian. Liczysz tylko jedności.'); };
const teen2 = (random: RandomSource): Draft => { const u = r(random, 2, 9), b = r(random, 1, u); return calc(`Oblicz: ${10 + u} − ${b}.`, 10 + u - b, [['Rozłóż', `${10 + u} to 10 i ${u}.`], ['Odejmij od jedności', `${u} − ${b} = ${u - b}.`], ['Dołóż dziesiątkę', `10 + ${u - b} = ${10 + u - b}.`]], 'Odejmujesz od jedności, dziesiątka zostaje.'); };
const teen3 = (random: RandomSource): Draft => { const u = r(random, 1, 7), b = r(random, 1, 9 - u), { name, a } = person(random); return calc(`${name} miał${a} ${10 + u} zł. Dostał${a} od babci ${b} zł. Ile ma teraz?`, [num(10 + u + b, 1, 'Ma teraz (zł)')], [['Działanie', `${10 + u} + ${b}.`], ['Policz jedności', `${u} + ${b} = ${u + b}, więc ${10 + u + b} zł.`]], 'Dostał, czyli dodajesz.'); };

// ---- 2. Dodawanie z przekraczaniem progu (do 20) ----
const cross = (random: RandomSource) => { const a = r(random, 5, 9), b = r(random, 11 - a, 9); return [a, b] as const; };
const over1 = (random: RandomSource): Draft => { const [a, b] = cross(random), fill = 10 - a; return calc(`Oblicz: ${a} + ${b}.`, a + b, [['Dopełnij do 10', `Do 10 brakuje ${a}, czyli ${fill}. Rozłóż ${b} na ${fill} i ${b - fill}.`], ['Do dziesięciu', `${a} + ${fill} = 10.`], ['Dalej', `10 + ${b - fill} = ${a + b}.`]], 'Zatrzymaj się na 10. Od 10 dalej liczy się łatwo.', frame(a + b, 20, 'violet', { from: a, color: 'orange' })); };
const over2 = (random: RandomSource): Draft => { const [a, b] = cross(random), fill = 10 - a; return calc(`Oblicz: ${a} + ${b}.`, a + b, [['Dopełnij do 10', `${a} + ${fill} = 10.`], ['Reszta', `Z ${b} zostało ${b - fill}, więc 10 + ${b - fill} = ${a + b}.`]], 'Najpierw do 10, potem reszta.'); };
const over3 = (random: RandomSource): Draft => { const [a, b] = cross(random); return calc(`W autobusie jechało ${count(a, 'dziecko', 'dzieci', 'dzieci')}. Na przystanku wsiadło jeszcze ${b}. Ile dzieci jedzie teraz?`, [num(a + b, 1, 'Dzieci')], [['Działanie', `${a} + ${b}.`], ['Przez 10', `${a} + ${10 - a} = 10, a 10 + ${b - (10 - a)} = ${a + b}.`]], 'Wsiadło, czyli przybyło: dodajesz.'); };

// ---- 3. Odejmowanie z przekraczaniem progu ----
const under = (random: RandomSource) => { const u = r(random, 1, 8), b = r(random, u + 1, 9); return [10 + u, b, u] as const; };
const down1 = (random: RandomSource): Draft => { const [a, b, u] = under(random); return calc(`Oblicz: ${a} − ${b}.`, a - b, [['Zejdź do 10', `Rozłóż ${b} na ${u} i ${b - u}. ${a} − ${u} = 10.`], ['Dalej', `10 − ${b - u} = ${a - b}.`]], `Jedności ${u} to za mało, żeby odjąć ${b}. Najpierw zejdź do 10.`, frame(a, 20, 'violet')); };
const down2 = (random: RandomSource): Draft => { const [a, b, u] = under(random); return calc(`Oblicz: ${a} − ${b}.`, a - b, [['Do 10', `${a} − ${u} = 10.`], ['Reszta', `Z ${b} zostało ${b - u}, więc 10 − ${b - u} = ${a - b}.`]], 'Najpierw do 10, potem reszta.'); };
const down3 = (random: RandomSource): Draft => { const [a, b] = under(random); return calc(`Na drzewie siedziało ${a} wróbli. Odleciało ${b}. Ile zostało?`, [num(a - b, 1, 'Wróbli')], [['Działanie', `${a} − ${b}.`], ['Przez 10', `${a} − ${a - 10} = 10, a 10 − ${b - (a - 10)} = ${a - b}.`]], 'Odleciało, czyli ubyło: odejmujesz.'); };

// ---- 4. Pełne dziesiątki i jedności bez przekraczania ----
const tens1 = (random: RandomSource): Draft => { const a = r(random, 1, 8), b = r(random, 1, 9 - a), up = r(random, 0, 1) === 0, [x, y] = up ? [a, b] : [a + b, b]; return calc(`Oblicz: ${x * 10} ${up ? '+' : '−'} ${y * 10}.`, up ? (a + b) * 10 : a * 10, [['Licz dziesiątkami', `${x} ${up ? '+' : '−'} ${y} = ${up ? a + b : a}.`], ['Wynik', `${x * 10} ${up ? '+' : '−'} ${y * 10} = ${up ? (a + b) * 10 : a * 10}.`]], 'Liczysz dziesiątki tak jak jedności: 3 + 4 = 7, więc 30 + 40 = 70.'); };
const tens2 = (random: RandomSource): Draft => { const t = r(random, 2, 9), u = r(random, 1, 6), b = r(random, 1, 9 - u), up = r(random, 0, 1) === 0, a = t * 10 + u + (up ? 0 : b); return calc(`Oblicz: ${a} ${up ? '+' : '−'} ${b}.`, up ? a + b : a - b, [['Rozłóż', `${a} to ${t * 10} i ${a % 10}.`], ['Jedności', `${a % 10} ${up ? '+' : '−'} ${b} = ${up ? a % 10 + b : a % 10 - b}.`], ['Wynik', `${t * 10} + ${up ? a % 10 + b : a % 10 - b} = ${up ? a + b : a - b}.`]], 'Dziesiątki zostają, zmieniasz tylko jedności.'); };
const tens3 = (random: RandomSource): Draft => { const t = r(random, 1, 6), u = r(random, 1, 9), k = r(random, 1, 9 - t), up = r(random, 0, 1) === 0, a = (up ? t : t + k) * 10 + u; return calc(`Oblicz: ${a} ${up ? '+' : '−'} ${k * 10}.`, up ? a + k * 10 : a - k * 10, [['Licz dziesiątki', `${Math.floor(a / 10)} ${up ? '+' : '−'} ${k} = ${up ? Math.floor(a / 10) + k : Math.floor(a / 10) - k} dziesiątek.`], ['Jedności zostają', `Jedności ${u} się nie zmieniają, więc ${up ? a + k * 10 : a - k * 10}.`]], `Dodajesz albo odejmujesz pełne dziesiątki, więc jedności, tutaj ${u}, zostają takie same.`); };

// ---- 5. 26 + 7 i 23 − 7 (przez pełną dziesiątkę) ----
const jump1 = (random: RandomSource): Draft => { const t = r(random, 1, 8), u = r(random, 3, 9), b = r(random, 11 - u, 9), fill = 10 - u, a = t * 10 + u; return calc(`Oblicz: ${a} + ${b}.`, a + b, [['Do pełnej dziesiątki', `Do ${(t + 1) * 10} brakuje ${fill}. ${a} + ${fill} = ${(t + 1) * 10}.`], ['Reszta', `Z ${b} zostało ${b - fill}, więc ${(t + 1) * 10} + ${b - fill} = ${a + b}.`]], `Wynik przekracza ${(t + 1) * 10}, więc zmienia się też liczba dziesiątek.`); };
const jump2 = (random: RandomSource): Draft => { const t = r(random, 2, 9), u = r(random, 1, 7), b = r(random, u + 1, 9), a = t * 10 + u; return calc(`Oblicz: ${a} − ${b}.`, a - b, [['Do pełnej dziesiątki', `${a} − ${u} = ${t * 10}.`], ['Reszta', `Z ${b} zostało ${b - u}, więc ${t * 10} − ${b - u} = ${a - b}.`]], `Nie odejmuj ${u} − ${b} na odwrót. Jedności jest za mało, więc najpierw zejdź do ${t * 10}.`); };
const jump3 = (random: RandomSource): Draft => (r(random, 0, 1) === 0 ? jump1 : jump2)(random);

// ---- 6. Dodawanie i odejmowanie liczb dwucyfrowych ----
const two1 = (random: RandomSource): Draft => { const a = r(random, 11, 60), b = r(random, 11, Math.min(39, 99 - a)), t = Math.floor(b / 10) * 10, u = b % 10; return calc(`Oblicz: ${a} + ${b}.`, a + b, [['Rozłóż drugą liczbę', `${b} to ${t} i ${u}.`], ['Dodaj dziesiątki', `${a} + ${t} = ${a + t}.`], ['Dodaj jedności', `${a + t} + ${u} = ${a + b}.`]], 'Dodawaj po kawałku: najpierw dziesiątki, potem jedności.'); };
const two2 = (random: RandomSource): Draft => { const a = r(random, 40, 99), b = r(random, 11, a - 10), t = Math.floor(b / 10) * 10, u = b % 10; return calc(`Oblicz: ${a} − ${b}.`, a - b, [['Rozłóż drugą liczbę', `${b} to ${t} i ${u}.`], ['Odejmij dziesiątki', `${a} − ${t} = ${a - t}.`], ['Odejmij jedności', `${a - t} − ${u} = ${a - b}.`]], 'Odejmujesz po kawałku: najpierw dziesiątki, potem jedności.'); };
const two3 = (random: RandomSource): Draft => { const a = r(random, 25, 60), b = r(random, 12, 35), c = a + b, { name, a: end } = person(random); return calc(`${name} uzbierał${end} ${a} zł, a potem jeszcze ${b} zł. Rower kosztuje ${c + r(random, 5, 30)} zł. Ile już ma?`, [num(c, 1, 'Ma (zł)')], [['Dodaj', `${a} + ${b} = ${c} zł.`]], 'Cena roweru to dodatkowa liczba. Pytanie jest tylko o to, ile pieniędzy już ma.'); };

// ---- 7. O ile więcej, o ile mniej ----
const diff1 = (random: RandomSource): Draft => { const a = r(random, 30, 90), b = r(random, 10, a - 5); return calc(`O ile ${a} jest większe od ${b}?`, a - b, [['Odejmij', `${a} − ${b} = ${a - b}.`]], '„O ile większe” to różnica, więc odejmujesz.'); };
const diff2 = (random: RandomSource): Draft => { const a = r(random, 30, 70), b = r(random, 5, 25), up = r(random, 0, 1) === 0; return calc(`Jaka liczba jest o ${b} ${up ? 'większa' : 'mniejsza'} od ${a}?`, up ? a + b : a - b, [['Działanie', `${a} ${up ? '+' : '−'} ${b} = ${up ? a + b : a - b}.`]], 'O tyle większa: dodajesz. O tyle mniejsza: odejmujesz.'); };
const diff3 = (random: RandomSource): Draft => { const a = r(random, 28, 45), b = r(random, 2, 9); return calc(`Tata ma ${count(a + b, 'rok', 'lata', 'lat')}. Mama jest o ${count(b, 'rok', 'lata', 'lat')} młodsza. Ile lat ma mama? Ile lat mają razem?`, [num(a, 1, 'Mama ma'), num(2 * a + b, 2, 'Razem')], [['Młodsza, czyli mniej', `${a + b} − ${b} = ${a}.`], ['Razem', `${a + b} + ${a} = ${2 * a + b}.`]], 'Młodsza znaczy mniej lat, więc odejmujesz. „Razem” to dodawanie.'); };

const lessons = [
  lesson('nastki', 'Działania typu 12 + 5 i 19 − 5', 'jedności zmieniasz, dziesiątka zostaje', { blocks: [
    block('Dziesięć i jeszcze trochę', 'Liczba 14 to 10 i 4. Przy 14 + 3 dodajesz same jedności: 4 + 3 = 7, więc 14 + 3 = 17.', fig(frame(17, 20, 'violet', { from: 14, color: 'orange' }), '14 + 3 = 17')),
  ], careful: 'Nie dodawaj jedności do dziesiątki. 14 + 3 to nie 44 ani 47, tylko 17.' }, { input: [teen1, teen2, teen3] }),
  lesson('dodawanie-przez-10', 'Dodawanie do 20 z przekraczaniem progu', 'najpierw do 10, potem dalej', { blocks: [
    block('Przez dziesiątkę', 'Przy 8 + 5 zatrzymaj się na 10. Do 10 brakuje 2, więc rozłóż 5 na 2 i 3. 8 + 2 = 10, a 10 + 3 = 13.', fig(frame(13, 20, 'violet', { from: 8, color: 'orange' }), '8 + 5 = 13')),
  ], careful: 'Nie zapominaj o reszcie. Po dojściu do 10 dodaj jeszcze to, co zostało z drugiej liczby.' }, { input: [over1, over2, over3] }),
  lesson('odejmowanie-przez-10', 'Odejmowanie do 20 z przekraczaniem progu', 'najpierw do 10, potem dalej', { blocks: [
    block('Przez dziesiątkę', 'Przy 13 − 5 zejdź najpierw do 10. Z 13 do 10 jest 3, więc rozłóż 5 na 3 i 2. 13 − 3 = 10, a 10 − 2 = 8.', fig(frame(13, 20, 'violet'), '13 kropek')),
  ], careful: 'Nie odejmuj na odwrót. W 13 − 5 nie liczysz 5 − 3, bo jedności 3 to za mało.' }, { input: [down1, down2, down3] }),
  lesson('pelne-dziesiatki', 'Działania typu 30 + 40, 24 + 3 i 36 + 10', 'dziesiątki osobno, jedności osobno', { blocks: [
    block('Dziesiątkami', 'Dziesiątki liczysz jak jedności: 3 + 4 = 7, więc 30 + 40 = 70.'),
    block('Jedności albo dziesiątki', '24 + 3: zmieniasz jedności, 4 + 3 = 7, więc 27. 36 + 10: zmieniasz dziesiątki, 3 + 1 = 4, więc 46.'),
  ], careful: 'Nie dodawaj dziesiątek do jedności. 36 + 10 to 46, a nie 37.' }, { input: [tens1, tens2, tens3] }),
  lesson('przez-dziesiatke', 'Działania typu 26 + 7 i 23 − 7', 'przez pełną dziesiątkę', { blocks: [
    block('Do pełnej dziesiątki', '26 + 7: do 30 brakuje 4, więc 26 + 4 = 30, a zostało 3. 30 + 3 = 33.'),
    block('W dół', '23 − 7: zejdź do 20, czyli odejmij 3. Z 7 zostało 4, więc 20 − 4 = 16.'),
  ], careful: 'Pamiętaj, że zmienia się liczba dziesiątek. 26 + 7 to 33, a nie 23.' }, { input: [jump1, jump2, jump3] }),
  lesson('dwucyfrowe', 'Dodawanie i odejmowanie liczb dwucyfrowych', 'po kawałku: dziesiątki, potem jedności', { blocks: [
    block('Po kawałku', '45 + 28: rozłóż 28 na 20 i 8. 45 + 20 = 65, a 65 + 8 = 73.'),
    block('Odejmowanie', '72 − 35: rozłóż 35 na 30 i 5. 72 − 30 = 42, a 42 − 5 = 37.'),
  ], careful: 'Nie odejmuj mniejszej cyfry od większej w każdej kolumnie osobno. 72 − 35 to nie 43.' }, { input: [two1, two2, two3] }),
  lesson('o-ile', 'O ile więcej, o ile mniej', 'porównywanie przez odejmowanie', { blocks: [
    block('Różnica', 'Żeby sprawdzić, o ile 50 jest większe od 35, odejmij: 50 − 35 = 15.'),
  ], careful: '„O ile więcej” to odejmowanie, a „o tyle więcej od” to dodawanie. Przeczytaj pytanie dwa razy.' }, { input: [diff1, diff2, diff3] }),
];
lessons.push(lesson('powtorzenie', 'Powtórzenie', 'zadania wymieszane ze wszystkich lekcji', { blocks: [
  block('W skrócie', 'Przez 10 albo pełną dziesiątkę liczysz w dwóch krokach. Liczby dwucyfrowe dodajesz po kawałku: dziesiątki, potem jedności.'),
] }, reviewLevels(lessons)));

export const addTo100: Unit13 = { slug: 'dodawanie-do-100', title: 'Dodawanie i odejmowanie do 100', section: 'Dodawanie i odejmowanie do 100', order: 5, description: '8 lekcji: przez dziesiątkę, liczby dwucyfrowe', lessons };
