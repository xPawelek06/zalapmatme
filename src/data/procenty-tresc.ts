// Treść lekcji działu „Procenty” (docs/content.md, „Dział: Procenty”). Zapis {{3/4}} to ułamek, ** to pogrubienie.
// Ramka `careful` = typowy błąd („Na co uważać”), `notice` = spostrzeżenie („Zwróć uwagę”).
/** Lekcja opisana danymi, wspólna dla działów „Procenty” i „Wyrażenia algebraiczne” (DataLesson.astro). */
import type { InputStep } from '../generators/input-task';

export interface PercentSection { id: string; title: string; text: string[]; recipe?: [string, string][]; careful?: string; notice?: string; picture?: string;
  /** kroki do przeklikiwania zamiast recipe */
  steps?: InputStep[];
  /** dwie kolumny przykładów z powodem: pasuje / nie pasuje */
  /** sposoby obok siebie, każdy z ponumerowanymi krokami, i zdania pod nimi */
  ways?: { title: string; items: string[] }[]; after?: string[];
  compare?: { yes: [string, [string, string][]]; no: [string, [string, string][]] } }
/** biglineSteps: przykład spod „Prościej” do przeklikiwania (wtedy bigline tylko opisuje wynik i go nie widać) */
export interface PercentLesson { formal: string; simple: string; bigline: string; biglineSteps?: InputStep[]; sections: PercentSection[] }

export const percentContent: Record<string, PercentLesson> = {
  'procenty-i-ulamki': {
    formal: '**Procent** to jedna setna część całości: 1% = {{1/100}} = 0,01.',
    simple: 'Dzielisz całość na 100 równych kawałków. Jeden taki kawałek to 1%, a cała całość to 100%.',
    bigline: '37% = {{37/100}} = 0,37',
    sections: [
      { id: 'dziesietne', title: 'Procent i ułamek dziesiętny', text: ['Procent to setne części, więc po przecinku stoją dwie cyfry: 45% = 0,45, a 7% = 0,07.', 'W drugą stronę mnożysz przez 100: 0,6 = 0,60 = 60%.'], careful: '7% to 0,07, a nie 0,7. Liczba 0,7 to 70%.' },
      { id: 'zwykle', title: 'Procent i ułamek zwykły', text: ['Przykład: zapisz 35% jako ułamek nieskracalny.'], recipe: [['Zapisz jako setne.', '35% = {{35/100}}.'], ['Skróć ułamek.', '35 i 100 dzielą się przez 5, więc {{35/100}} = {{7/20}}.']] },
      { id: 'na-procent', title: 'Ułamek zwykły na procenty', text: ['Przykład: zapisz {{3/4}} w procentach.'], recipe: [['Rozszerz do mianownika 100.', '100 : 4 = 25, więc {{3/4}} = {{75/100}}.'], ['Odczytaj procent.', '{{75/100}} = 75%.']], notice: 'Warto znać na pamięć: {{1/2}} = 50%, {{1/4}} = 25%, {{3/4}} = 75%, {{1/5}} = 20%, {{1/10}} = 10%.' },
      { id: 'wiecej', title: 'Więcej niż 100% i ułamki procentu', text: ['100% to cała liczba, czyli 1. Dlatego 150% = 1,5, a 200% = 2.', 'Procent może mieć przecinek. {{1/8}} = 1 : 8 = 0,125 = 12,5%.'] },
    ],
  },
  'jaki-to-procent': {
    formal: 'Żeby obliczyć, **jakim procentem** liczby a jest liczba b, zapisujesz ułamek {{b|a}} i mnożysz go przez 100%.',
    simple: 'Najpierw piszesz „ile z ilu” jako ułamek, a potem zamieniasz ten ułamek na procenty.',
    bigline: '{{6/24}} = {{1/4}} = 25%',
    sections: [
      { id: 'przyklad', title: 'Krok po kroku', text: ['Przykład: w klasie jest 25 uczniów, a 9 z nich ma psa. Jaki procent uczniów ma psa?'], recipe: [['Zapisz „ile z ilu”.', '9 z 25 to {{9/25}}.'], ['Rozszerz do mianownika 100.', '100 : 25 = 4, więc {{9/25}} = {{36/100}}.'], ['Odczytaj procent.', '{{36/100}} = 36%.']], careful: 'Na górze stoi część, a na dole całość. {{25/9}} to więcej niż 1, a część nie może być większa od całości.' },
      { id: 'dziwne', title: 'Gdy nie da się rozszerzyć do 100', text: ['Przykład: 3 z 8. Ósemki nie rozszerzysz do 100 liczbą całkowitą, więc dzielisz: 3 : 8 = 0,375 = 37,5%.'], notice: 'Gdy część jest większa od całości, wynik jest większy niż 100%. Przeczytane 50 stron przy planie 40 stron to 125% planu.' },
    ],
  },
  'procent-liczby': {
    formal: '**p% liczby a** to iloczyn {{p|100}} · a.',
    simple: 'Bierzesz tyle setnych części liczby, ile mówi procent.',
    bigline: '15% z 260 = {{15/100}} · 260 = 39',
    sections: [
      { id: 'szybko', title: 'Szybkie procenty', text: ['Niektóre procenty liczysz w pamięci: 50% to połowa, czyli dzielisz przez 2. 25% to ćwiartka, dzielisz przez 4. 10% to dziesiąta część, dzielisz przez 10. 1% to setna część, dzielisz przez 100.', 'Przykład: 10% z 340 to 340 : 10 = 34.'] },
      { id: 'przez-1', title: 'Przez 1%', text: ['Przykład: oblicz 15% liczby 260.'], recipe: [['Policz 1%.', '260 : 100 = 2,6.'], ['Pomnóż przez 15.', '2,6 · 15 = 39.']], careful: '15% z 260 to nie 260 − 15. Procent liczby to jej część, więc wynik jest mniejszy od 260.' },
    ],
  },
  'podwyzki-i-obnizki': {
    formal: 'Zmiana ceny **o p%** to zmiana o p% starej ceny. Po podwyżce o p% cena to (100 + p)% starej ceny, a po obniżce o p% to (100 − p)%.',
    simple: 'Najpierw liczysz, o ile złotych zmienia się cena, a potem dodajesz albo odejmujesz.',
    bigline: 'obniżka o 30%: 70% z 180 zł = 0,7 · 180 zł = 126 zł',
    sections: [
      { id: 'dwa-kroki', title: 'Dwa kroki', text: ['Przykład: rower kosztował 400 zł, cenę obniżono o 25%.'], recipe: [['Policz obniżkę.', '25% z 400 zł to 400 : 4 = 100 zł.'], ['Odejmij.', '400 − 100 = 300 zł.']], careful: '„O 25%” to nie „o 25 zł”. Obniżka to 25% ceny, czyli tutaj 100 zł.' },
      { id: 'jeden-krok', title: 'Jeden krok', text: ['Po obniżce o 30% zostaje 100% − 30% = 70% ceny. Buty za 180 zł kosztują więc 0,7 · 180 = 126 zł.', 'Po podwyżce o 15% cena to 115% starej, czyli mnożysz przez 1,15.'] },
      { id: 'dwie-zmiany', title: 'Dwie zmiany po kolei', text: ['Telewizor za 1000 zł podrożał o 10%, a potem potaniał o 10%. Po podwyżce: 1,1 · 1000 = 1100 zł. Po obniżce: 0,9 · 1100 = 990 zł.'], notice: 'Cena nie wróciła do 1000 zł. Druga zmiana liczy się od 1100 zł, a nie od 1000 zł.' },
    ],
  },
  'liczba-z-procentu': {
    formal: 'Gdy **p% liczby** jest równe b, to cała liczba (100%) jest równa b : p · 100.',
    simple: 'Znasz kawałek i wiesz, jaki to procent. Liczysz najpierw 1%, a potem całe 100%.',
    bigline: '30% to 18, więc 100% to 18 : 30 · 100 = 60',
    sections: [
      { id: 'przez-1', title: 'Przez 1%', text: ['Przykład: 30% pewnej liczby to 18. Jaka to liczba?'], recipe: [['Policz 1%.', '18 : 30 = 0,6.'], ['Policz 100%.', '0,6 · 100 = 60.']], notice: 'Szukasz całości, więc wynik jest większy niż 18.' },
      { id: 'cena-przed', title: 'Cena przed obniżką', text: ['Przykład: po obniżce o 20% kurtka kosztuje 160 zł. Ile kosztowała przed obniżką?'], recipe: [['Jaki to procent starej ceny?', '100% − 20% = 80%.'], ['Policz 1%.', '160 : 80 = 2 zł.'], ['Policz 100%.', '2 · 100 = 200 zł.']], careful: 'Nie dodawaj 20% do 160 zł. Wyjdzie 192 zł, a obniżkę liczono od starej ceny, nie od 160 zł.' },
    ],
  },
  'punkty-procentowe': {
    formal: '**Punkt procentowy** to różnica między dwoma procentami. Zmiana z 20% na 30% to wzrost o 10 punktów procentowych.',
    simple: 'Punkty procentowe odejmujesz jak zwykłe liczby. Procent zmiany porównuje różnicę ze starą wartością.',
    bigline: '20% → 30%: o 10 punktów procentowych, czyli o 50%',
    sections: [
      { id: 'o-ile', title: 'O ile procent więcej?', text: ['Przykład: bilet kosztował 40 zł, a teraz 50 zł.'], recipe: [['Policz różnicę.', '50 − 40 = 10 zł.'], ['Porównaj ze starą ceną.', '{{10/40}} = {{1/4}} = 25%. Bilet podrożał o 25%.']] },
      { id: 'niz', title: 'Więcej niż, mniej niż', text: ['Ola ma 40 naklejek, a Tomek 50. Tomek ma o {{10/40}} = 25% więcej niż Ola, ale Ola ma o {{10/50}} = 20% mniej niż Tomek.'], careful: 'Nie porównuj zawsze z większą liczbą. Liczbę, z którą porównujesz, wskazuje słowo „niż”.' },
      { id: 'punkty', title: 'Punkty procentowe', text: ['W zeszłym roku piłkę wybrało 20% uczniów, a w tym 30%. Różnica 30 − 20 = 10 to 10 punktów procentowych. Względem starej wartości to {{10/20}} = 50%.'], notice: 'W wiadomościach mówią „bezrobocie spadło o 2 punkty procentowe”, gdy spadło np. z 8% do 6%. To nie to samo co spadek o 2%.' },
    ],
  },
  'powtorzenie': {
    formal: 'Procent to setna część: p% = {{p|100}}.',
    simple: 'Prawie każde zadanie z procentami zaczynasz od pytania: co jest całością, czyli 100%?',
    bigline: 'część = procent · całość',
    sections: [
      { id: 'trzy', title: 'Trzy pytania', text: ['Znasz całość i procent, szukasz części: mnożysz. 20% z 50 = 0,2 · 50 = 10.', 'Znasz całość i część, szukasz procentu: dzielisz część przez całość. 10 z 50 to {{10/50}} = 20%.', 'Znasz część i procent, szukasz całości: przez 1%. 20% to 10, więc 1% to 0,5, a 100% to 50.'], careful: 'Zawsze sprawdź, od czego liczysz procent. Podwyżkę i obniżkę liczysz od starej ceny, a „o ile więcej niż” od liczby po słowie „niż”.' },
    ],
  },
};
