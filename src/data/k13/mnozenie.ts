// Klasy 1–3, dział „Mnożenie i dzielenie”. Znak dzielenia to dwukropek, jak w szkole.
import { rows } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { pick } from '../../generators/zerowka/picture-task';
import { block, calc, count, fig, lesson, num, person, reviewLevels, type Draft, type Unit13 } from './helpers';

const r = (random: RandomSource, a: number, b: number) => random.int(a, b);
const ITEMS = [['apple', 'jabłko', 'jabłka', 'jabłek'], ['star', 'gwiazdkę', 'gwiazdki', 'gwiazdek'], ['ball', 'piłkę', 'piłki', 'piłek'], ['flower', 'kwiatek', 'kwiatki', 'kwiatków']] as const;
const grid = (rowsCount: number, perRow: number, id = 'apple') => rows(Array.from({ length: rowsCount * perRow }, () => id), { perRow, size: perRow > 6 ? 34 : 42, label: `${count(rowsCount, 'rząd', 'rzędy', 'rzędów')} po ${perRow}` });
const times = (a: number, b: number) => Array.from({ length: a }, () => b).join(' + ');

// Jedna „rodzina” tabliczki: mnożenie przez którąś z liczb z listy.
function tableLevels(by: number[]): [(r: RandomSource) => Draft, (r: RandomSource) => Draft, (r: RandomSource) => Draft] {
  const one = (random: RandomSource): Draft => { const b = pick(random, by), a = r(random, 1, 10); return calc(`Oblicz: ${a} · ${b}.`, a * b, [['Dodawanie', `${a} · ${b} to ${a} razy po ${b}${a <= 5 ? `: ${times(a, b)}` : ''}.`], ['Wynik', `${a} · ${b} = ${a * b}.`]], b === 10 ? 'Mnożysz przez 10: dopisz zero na końcu.' : b === 1 ? 'Liczba razy 1 to ta sama liczba.' : `Licz co ${b}: ${Array.from({ length: Math.min(a, 5) }, (_, i) => (i + 1) * b).join(', ')}${a > 5 ? '…' : ''}`); };
  const box = (random: RandomSource): Draft => { const b = pick(random, by), a = r(random, 2, 10); return calc(`Wpisz liczbę w okienko: ☐ · ${b} = ${a * b}.`, [num(a, 1, 'Okienko')], [['Ile razy?', `Ile razy po ${b} daje ${a * b}? ${a} · ${b} = ${a * b}.`]], `Szukasz, ile razy zmieści się ${b} w ${a * b}. To samo co ${a * b} : ${b}.`); };
  const story = (random: RandomSource): Draft => { const b = pick(random, by.filter((n) => n > 1)), a = r(random, 2, 9), [, sg, few, many] = pick(random, ITEMS); return calc(`W każdym z ${a} koszyków ${b >= 2 && b <= 4 ? 'są' : 'jest'} ${count(b, sg, few, many)}. Ile ich jest razem?`, [num(a * b, 1, 'Razem')], [['Działanie', `${a} razy po ${b}: ${a} · ${b}.`], ['Wynik', `${a} · ${b} = ${a * b}.`]], '„W każdym po tyle samo” to znak, że mnożysz.'); };
  return [one, box, story];
}

// ---- 1. Wprowadzenie ----
const intro1 = (random: RandomSource): Draft => { const a = r(random, 2, 4), b = r(random, 2, 5), [id] = pick(random, ITEMS); return calc(`Ile jest rzeczy na obrazku? Zapisz to jako ${a} · ${b}.`, a * b, [['Rzędy', `Są ${a} rzędy po ${b}.`], ['Dodaj', `${times(a, b)} = ${a * b}.`], ['Mnożenie', `${a} · ${b} = ${a * b}.`]], `Nie licz po jednym. Dodawaj całe rzędy po ${b}.`, grid(a, b, id)); };
const intro2 = (random: RandomSource): Draft => { const a = r(random, 2, 5), b = r(random, 2, 6); return calc(`Zamień dodawanie na mnożenie i oblicz: ${times(a, b)}.`, [num(a, 1, 'Ile razy'), num(b, 1, 'Po ile'), num(a * b, 1, 'Wynik')], [['Policz składniki', `Liczba ${b} powtarza się ${a} razy.`], ['Mnożenie', `${a} · ${b} = ${a * b}.`]], 'Mnożenie to skrót dodawania tych samych liczb.'); };
const intro3 = (random: RandomSource): Draft => { const a = r(random, 2, 5), b = r(random, 2, 5), { name, a: end } = person(random); return calc(`${name} kupił${end} ${count(a, 'paczkę', 'paczki', 'paczek')}, w każdej po ${count(b, 'cukierek', 'cukierki', 'cukierków')}. Ile cukierków kupił${end}?`, [num(a * b, 1, 'Cukierków')], [['Działanie', `${a} razy po ${b}: ${a} · ${b}.`], ['Wynik', `${times(a, b)} = ${a * b}.`]], 'Tyle samo w każdej paczce: mnożysz liczbę paczek przez to, co w jednej.'); };

// ---- 2. Przemienność ----
const comm1 = (random: RandomSource): Draft => { const a = r(random, 2, 5), b = r(random, a + 1, 7); return calc(`Uzupełnij: ${a} · ${b} = ${b} · ☐.`, [num(a, 1, 'Okienko')], [['Zamiana', `Przy mnożeniu kolejność nie zmienia wyniku: ${a} · ${b} = ${b} · ${a} = ${a * b}.`]], 'Obróć obrazek: rzędy stają się kolumnami, a rzeczy jest tyle samo.', grid(a, b)); };
const comm2 = (random: RandomSource): Draft => { const a = r(random, 2, 3), b = r(random, 6, 9); return calc(`Oblicz w pamięci: ${a} · ${b}. Łatwiej: ${b} · ${a}.`, a * b, [['Zamiana', `${a} · ${b} = ${b} · ${a}.`], ['Wynik', `${b} + ${b}${a === 3 ? ` + ${b}` : ''} = ${a * b}.`]], `Łatwiej dodać ${a} razy ${b} niż ${b} razy ${a}.`); };
const comm3 = (random: RandomSource): Draft => { const a = r(random, 3, 8), b = r(random, a + 1, 9); return calc(`Wiesz, że ${a} · ${b} = ${a * b}. Ile to ${b} · ${a}?`, a * b, [['Te same liczby', `Zamieniona kolejność, więc też ${a * b}.`]], 'Kolejność czynników nie zmienia iloczynu.'); };

// ---- dzielenie ----
const share1 = (random: RandomSource): Draft => { const b = r(random, 2, 5), a = r(random, 2, 6), n = a * b; return calc(`${count(n, 'jabłko', 'jabłka', 'jabłek')} dzielisz po równo dla ${b} dzieci. Ile dostanie każde dziecko? ${n} : ${b} = ?`, a, [['Rozdawaj po kolei', `Każde dziecko dostaje po jednym, aż jabłka się skończą.`], ['Sprawdź mnożeniem', `${b} · ${a} = ${n}, więc ${n} : ${b} = ${a}.`]], 'Dzielenie po równo: każdy musi dostać tyle samo.', grid(b, a)); };
const share2 = (random: RandomSource): Draft => { const b = r(random, 2, 9), a = r(random, 2, 9); return calc(`Oblicz: ${a * b} : ${b}.`, a, [['Pomyśl o mnożeniu', `Jaka liczba razy ${b} daje ${a * b}? ${a} · ${b} = ${a * b}.`], ['Wynik', `${a * b} : ${b} = ${a}.`]], 'Dzielenie sprawdzisz mnożeniem.'); };
const share3 = (random: RandomSource): Draft => { const b = r(random, 2, 6), a = r(random, 3, 9), { name, a: end } = person(random); return calc(`${name} podzielił${end} ${a * b} zł po równo na ${b} skarbonki. Ile złotych jest w jednej skarbonce?`, [num(a, 1, 'W jednej (zł)')], [['Działanie', `${a * b} : ${b}.`], ['Wynik', `${a * b} : ${b} = ${a}, bo ${a} · ${b} = ${a * b}.`]], 'Po równo na kilka części: dzielisz przez liczbę części.'); };
const fit1 = (random: RandomSource): Draft => { const b = r(random, 2, 5), a = r(random, 2, 6); return calc(`Masz ${count(a * b, 'jabłko', 'jabłka', 'jabłek')}. Pakujesz je do torebek po ${b}. Ile torebek zapełnisz? ${a * b} : ${b} = ?`, a, [['Odliczaj po ' + b, `Każda torebka zabiera ${count(b, 'jabłko', 'jabłka', 'jabłek')}. Ile razy ${b} mieści się w ${a * b}?`], ['Wynik', `${a} · ${b} = ${a * b}, więc ${count(a, 'torebka', 'torebki', 'torebek')}.`]], `Tym razem wiesz, ile jest w jednej torebce (${b}). Szukasz, ile torebek.`, grid(a, b)); };
const fit2 = (random: RandomSource): Draft => { const b = r(random, 2, 9), a = r(random, 2, 9); return calc(`Ile razy ${b} mieści się w ${a * b}?`, a, [['Mnożenie', `${a} · ${b} = ${a * b}.`], ['Wynik', `${a * b} : ${b} = ${a}.`]], 'Pytanie „ile razy się mieści” to dzielenie.'); };
const fit3 = (random: RandomSource): Draft => { const b = r(random, 4, 8), a = r(random, 2, 6); return calc(`Wstążka ma ${a * b} cm. Tniesz ją na kawałki po ${b} cm. Ile będzie kawałków?`, [num(a, 1, 'Kawałków')], [['Działanie', `${a * b} : ${b}.`], ['Wynik', `${a} · ${b} = ${a * b}, więc ${count(a, 'kawałek', 'kawałki', 'kawałków')}.`]], 'Wiesz, ile ma jeden kawałek, szukasz liczby kawałków.'); };

// ---- związek, reszta ----
const fam1 = (random: RandomSource): Draft => { const a = r(random, 2, 9), b = r(random, 2, 9); return calc(`${a} · ${b} = ${a * b}. Ile to ${a * b} : ${a}?`, b, [['Odwróć', `Dzielenie cofa mnożenie: ${a * b} : ${a} = ${b}.`]], 'Z jednego mnożenia masz od razu dwa dzielenia.'); };
const fam2 = (random: RandomSource): Draft => { const a = r(random, 2, 9), b = r(random, 2, 9); return calc(`Wpisz liczbę w okienko: ${a * b} : ☐ = ${b}.`, [num(a, 1, 'Okienko')], [['Mnożenie', `${b} · ☐ = ${a * b}, więc ☐ = ${a}.`]], 'Pomyśl: przez co podzielić, żeby wyszło tyle?'); };
const fam3 = (random: RandomSource): Draft => { const a = r(random, 2, 9), b = r(random, 2, 9); return calc(`Wpisz liczbę w okienko: ☐ : ${a} = ${b}.`, [num(a * b, 1, 'Okienko')], [['Odwróć', `Podzielono przez ${a} i wyszło ${b}. Pomnóż: ${b} · ${a} = ${a * b}.`]], 'Gdy brakuje liczby, którą dzielisz, mnożysz.'); };
const rest1 = (random: RandomSource): Draft => { const b = r(random, 2, 5), a = r(random, 2, 6), k = r(random, 1, b - 1), n = a * b + k; return calc(`Rozdajesz ${count(n, 'cukierek', 'cukierki', 'cukierków')} po równo ${b} dzieciom. Ile dostanie każde i ile zostanie?`, [num(a, 1, 'Każde dostanie'), num(k, 1, 'Zostanie')], [['Największe mnożenie', `${a} · ${b} = ${a * b}, a ${a + 1} · ${b} = ${(a + 1) * b} to już za dużo.`], ['Reszta', `${n} − ${a * b} = ${k}.`]], `Reszta musi być mniejsza od ${b}. Gdyby była większa, każdy dostałby jeszcze po jednym.`); };
const rest2 = (random: RandomSource): Draft => { const b = r(random, 3, 9), a = r(random, 2, 9), k = r(random, 1, b - 1), n = a * b + k; return calc(`Oblicz z resztą: ${n} : ${b}.`, [num(a, 1, 'Wynik'), num(k, 1, 'Reszta')], [['Największe mnożenie', `${a} · ${b} = ${a * b}.`], ['Reszta', `${n} − ${a * b} = ${k}, więc ${n} : ${b} = ${a} r. ${k}.`]], 'Reszta jest zawsze mniejsza od liczby, przez którą dzielisz.'); };
const rest3 = (random: RandomSource): Draft => { const b = 4, a = r(random, 2, 6), k = r(random, 1, b - 1), n = a * b + k; return calc(`${count(n, 'osoba', 'osoby', 'osób')} jedzie samochodami. W każdym samochodzie mieszczą się ${b} osoby. Ile samochodów potrzeba, żeby pojechali wszyscy?`, [num(a + 1, 1, 'Samochodów')], [['Dzielenie z resztą', `${n} : ${b} = ${a} r. ${k}.`], ['Reszta też jedzie', `Zostało jeszcze ${count(k, 'osoba', 'osoby', 'osób')}, więc potrzebny jest jeszcze jeden samochód: ${a + 1}.`]], 'Reszta to ludzie, których nie można zostawić. Pomyśl, co z nimi zrobić.'); };

// ---- większe liczby ----
const big1 = (up: boolean | null) => (random: RandomSource): Draft => { const a = r(random, 2, 9), b = r(random, 2, 9); if (up === null) { const { name, a: end } = person(random); return calc(`${name} kupił${end} ${a} biletów po ${b * 10} zł. Ile zapłacił${end}?`.replace(`${a} biletów`, count(a, 'bilet', 'bilety', 'biletów')), [num(a * b * 10, 10, 'Zapłacił' + end + ' (zł)')], [['Działanie', `${a} · ${b * 10}.`], ['Dziesiątki', `${a} · ${b} = ${a * b}, więc ${a * b * 10} zł.`]], 'Pomnóż bez zera, a zero dopisz na końcu.'); } return up ? calc(`Oblicz: ${a} · ${b * 10}.`, a * b * 10, [['Mnożenie bez zera', `${a} · ${b} = ${a * b}.`], ['Dziesiątki', `${a} · ${b} dziesiątek to ${a * b} dziesiątek, czyli ${a * b * 10}.`]], 'Pomnóż bez zera, a zero dopisz na końcu.') : calc(`Oblicz: ${a * b * 10} : ${a}.`, b * 10, [['Dziesiątki', `${a * b} dziesiątek : ${a} = ${b} dziesiątek.`], ['Wynik', `${b * 10}.`]], 'Dziel dziesiątki tak jak jedności.'); };
const big2 = (maxA: number) => (random: RandomSource): Draft => { const a = r(random, 2, maxA), t = r(random, 1, Math.min(4, Math.floor(99 / a / 10)) || 1), u = r(random, 1, 9), b = t * 10 + u; return calc(`Oblicz: ${a} · ${b}.`, a * b, [['Rozłóż', `${b} to ${t * 10} i ${u}.`], ['Pomnóż osobno', `${a} · ${t * 10} = ${a * t * 10} i ${a} · ${u} = ${a * u}.`], ['Dodaj', `${a * t * 10} + ${a * u} = ${a * b}.`]], 'Pomnóż dziesiątki i jedności osobno, potem dodaj.'); };
const big3 = (minA: number, maxA: number) => (random: RandomSource): Draft => { const a = r(random, minA, maxA), b = r(random, 11, Math.floor(99 / a)), n = a * b, t = Math.floor(n / a / 10) * 10 * a; return calc(`Oblicz: ${n} : ${a}.`, b, [['Rozłóż', `${n} to ${t} i ${n - t}.`], ['Podziel osobno', `${t} : ${a} = ${t / a} i ${n - t} : ${a} = ${(n - t) / a}.`], ['Dodaj', `${t / a} + ${(n - t) / a} = ${b}.`]], `Rozłóż liczbę na dwie, które łatwo podzielić przez ${a}.`); };

const T = (by: number[], title: string, slug: string, text: string, careful: string, picture?: string) => lesson(slug, title, `tabliczka: razy ${by.join(', ')}`, { blocks: [block('Jak zapamiętać', text, ...(picture ? [fig(picture)] : []))], careful }, { input: tableLevels(by) });

const lessons = [
  lesson('wprowadzenie', 'Wprowadzenie mnożenia', 'tyle samo kilka razy', { blocks: [
    block('Rzędy po tyle samo', 'Na obrazku są 3 rzędy po 4 jabłka. Możesz dodać: 4 + 4 + 4 = 12. Krócej zapiszesz to mnożeniem: 3 · 4 = 12. Czytasz: trzy razy cztery.', fig(grid(3, 4), '3 · 4 = 12')),
  ], careful: 'Mnożyć możesz tylko wtedy, gdy w każdej grupie jest tyle samo. 4 + 4 + 5 to nie jest 3 · 4.' }, { input: [intro1, intro2, intro3] }),
  lesson('przemiennosc', 'Przemienność mnożenia', '3 · 4 = 4 · 3', { blocks: [
    block('Obróć obrazek', '3 rzędy po 4 to tyle samo co 4 rzędy po 3. Dlatego 3 · 4 = 4 · 3 = 12.', fig(grid(3, 4), '3 · 4'), fig(grid(4, 3), '4 · 3')),
  ], careful: 'Zamieniać możesz przy mnożeniu, ale nie przy dzieleniu. 12 : 3 to nie to samo co 3 : 12.' }, { input: [comm1, comm2, comm3] }),
  T([1, 2, 3, 10], 'Mnożenie przez 1, 2, 3 i 10', 'przez-1-2-3-10', 'Razy 1: liczba się nie zmienia. Razy 2: podwajasz, 7 · 2 = 7 + 7. Razy 3: podwajasz i dodajesz jeszcze raz. Razy 10: dopisujesz zero, 6 · 10 = 60.', 'Nie myl razy 1 z dodawaniem 1. 8 · 1 = 8, a nie 9.'),
  T([4, 5], 'Mnożenie przez 4 i 5', 'przez-4-5', 'Razy 4 to dwa razy podwojone: 6 · 4 = 12 + 12 = 24. Razy 5 to połowa z razy 10: 8 · 10 = 80, więc 8 · 5 = 40. Wyniki razy 5 kończą się na 0 albo 5.', 'Sprawdź ostatnią cyfrę. Wynik razy 5, który nie kończy się na 0 ani 5, jest zły.'),
  T([6, 7], 'Mnożenie przez 6 i 7', 'przez-6-7', 'Razy 6 to razy 5 i jeszcze raz: 7 · 6 = 35 + 7 = 42. Razy 7 to razy 5 i jeszcze dwa razy: 8 · 7 = 40 + 16 = 56.', 'Te wyniki najłatwiej pomylić: 6 · 7 = 42, 7 · 7 = 49, 7 · 8 = 56. Powtarzaj je na głos.'),
  T([8, 9], 'Mnożenie przez 8 i 9', 'przez-8-9', 'Razy 8 to trzy razy podwojone: 6 · 8 → 12, 24, 48. Razy 9 to razy 10 i jeden raz mniej: 7 · 9 = 70 − 7 = 63.', 'W wynikach razy 9 cyfry sumują się do 9: 18, 27, 36, 45. To dobry sposób na sprawdzenie.'),
  T([2, 3, 4, 5, 6, 7, 8, 9], 'Tabliczka mnożenia', 'tabliczka', 'Tabliczka to wszystkie mnożenia liczb od 1 do 10. Połowy nie musisz się uczyć, bo 3 · 8 = 8 · 3. Ucz się po trochę i wracaj do trudnych.', 'Nie licz za każdym razem od zera. Gdy nie pamiętasz 7 · 8, weź znany wynik 7 · 7 = 49 i dodaj 7.'),
  lesson('dzielenie-podzial', 'Dzielenie przez podział', 'po równo dla kilku osób', { blocks: [
    block('Po równo', '12 jabłek dzielisz dla 3 dzieci. Rozdajesz po jednym, aż się skończą. Każde dostaje 4. Zapisujesz: 12 : 3 = 4. Czytasz: dwanaście podzielić przez trzy.', fig(grid(3, 4), '12 : 3 = 4')),
  ], careful: 'Dzielenie sprawdzisz mnożeniem: 3 · 4 = 12. Jeśli nie wychodzi, wynik jest zły.' }, { input: [share1, share2, share3] }),
  lesson('dzielenie-mieszczenie', 'Dzielenie przez mieszczenie', 'ile razy się mieści', { blocks: [
    block('Ile razy się mieści', '12 jabłek pakujesz do torebek po 4. Ile torebek? 4 mieści się w 12 trzy razy, więc 12 : 4 = 3.', fig(grid(3, 4), '12 : 4 = 3')),
  ], careful: 'Przeczytaj, co wiesz. Znasz liczbę części: szukasz, ile w jednej. Znasz ile w jednej: szukasz liczby części. Działanie to w obu przypadkach dzielenie.' }, { input: [fit1, fit2, fit3] }),
  lesson('mnozenie-a-dzielenie', 'Związek mnożenia i dzielenia', 'rodzina liczb', { blocks: [
    block('Rodzina liczb', '3, 4 i 12: 3 · 4 = 12, 4 · 3 = 12, 12 : 3 = 4, 12 : 4 = 3. Znasz tabliczkę mnożenia, to znasz też dzielenie.'),
  ], careful: 'Największa liczba z rodziny stoi zawsze na początku dzielenia.' }, { input: [fam1, fam2, fam3] }),
  lesson('reszta', 'Dzielenie z resztą', 'gdy nie da się po równo', { blocks: [
    block('Reszta', '14 cukierków dla 4 dzieci: każde dostaje 3, bo 3 · 4 = 12, i zostają 2. Zapis: 14 : 4 = 3 r. 2.'),
  ], careful: 'Reszta musi być mniejsza od liczby, przez którą dzielisz. Jeśli wyszła większa, każdy może dostać jeszcze po jednym.' }, { input: [rest1, rest2, rest3] }),
  lesson('pelne-dziesiatki', 'Przykłady typu 4 · 20 i 5 · 30', 'mnożenie i dzielenie dziesiątek', { blocks: [
    block('Dziesiątki', '4 · 20 to 4 razy 2 dziesiątki, czyli 8 dziesiątek: 80. Tak samo 80 : 4 = 20.'),
  ], careful: 'Dopisz tylko jedno zero. 5 · 30 = 150, a nie 1500.' }, { input: [big1(true), big1(false), big1(null)] }),
  lesson('dwucyfrowe-razy', 'Mnożenie liczb dwucyfrowych przez jednocyfrowe', 'np. 3 · 24', { blocks: [
    block('Po kawałku', '3 · 24: rozłóż 24 na 20 i 4. 3 · 20 = 60, 3 · 4 = 12, razem 72.'),
  ], careful: 'Pomnóż obie części, nie tylko dziesiątki. 3 · 24 to nie 3 · 20 + 4.' }, { input: [big2(3), big2(5), big2(9)] }),
  lesson('dwucyfrowe-przez', 'Dzielenie liczb dwucyfrowych przez jednocyfrowe', 'np. 72 : 3', { blocks: [
    block('Po kawałku', '72 : 3: rozłóż 72 na 60 i 12, bo obie łatwo podzielić przez 3. 60 : 3 = 20, 12 : 3 = 4, razem 24.'),
  ], careful: 'Wynik sprawdź mnożeniem: 3 · 24 = 72.' }, { input: [big3(2, 3), big3(3, 5), big3(4, 8)] }),
];
lessons.push(lesson('powtorzenie', 'Powtórzenie', 'zadania wymieszane ze wszystkich lekcji', { blocks: [
  block('W skrócie', 'Mnożenie to dodawanie tych samych liczb. Dzielenie cofa mnożenie i sprawdzasz je mnożeniem. Reszta jest mniejsza od dzielnika.'),
] }, reviewLevels(lessons)));

export const multiply: Unit13 = { slug: 'mnozenie-i-dzielenie', title: 'Mnożenie i dzielenie', section: 'Mnożenie i dzielenie', order: 6, description: '15 lekcji: tabliczka mnożenia, dzielenie, reszta', lessons };
