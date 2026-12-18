// Treść lekcji działu „Wyrażenia algebraiczne” (docs/content.md). Układ strony: DataLesson.astro, zapis jak w procenty-tresc.ts.
import { patternById, patternSvg } from '../lib/patterns';
import type { PercentLesson } from './procenty-tresc';

/** Znak działania nie zostaje sam na końcu wiersza: „− 5y” trzyma się razem. */
const glue = (text: string) => text.replace(/ ([+−]) /g, ' $1\u00A0');
const glueLesson = (lesson: PercentLesson): PercentLesson => ({
  ...lesson, formal: glue(lesson.formal), simple: glue(lesson.simple), bigline: glue(lesson.bigline),
  sections: lesson.sections.map((section) => ({
    ...section, text: section.text.map(glue),
    ...(section.recipe ? { recipe: section.recipe.map(([a, b]): [string, string] => [a, glue(b)]) } : {}),
    ...(section.careful ? { careful: glue(section.careful) } : {}), ...(section.notice ? { notice: glue(section.notice) } : {}),
  })),
});

const lessons: Record<string, PercentLesson> = {
  'od-wzorkow-do-wzorow': {
    formal: '**Wyrażenie algebraiczne** to zapis z liczb i liter połączonych znakami działań, w którym mogą być też nawiasy. Litera (**zmienna**) oznacza liczbę. Przykłady: 3n + 1, 2a + 2b, x − 5.',
    simple: 'To przepis na obliczenie. Litera trzyma miejsce dla liczby, której jeszcze nie znasz albo która może się zmieniać.',
    bigline: '20x + 15: cena x biletów po 20 zł i popcornu za 15 zł',
    sections: [
      { id: 'zapis', title: 'Jak czytać zapis z literą', text: ['Między liczbą a literą nie piszesz kropki: 3n to 3 · n. Liczbę piszesz przed literą.', 'Jedynki nie piszesz: 1 · n to po prostu n.'], careful: '3n to mnożenie. Dla n = 5 masz 3 · 5 = 15, a nie 35.' },
      { id: 'wartosc', title: 'Obliczanie wartości wyrażenia', text: ['Przykład: ile zapłacisz za 4 bilety i popcorn? Policz wartość wyrażenia 20x + 15 dla x = 4.'], recipe: [['Wstaw liczbę za literę.', '20 · 4 + 15.'], ['Policz, najpierw mnożenie.', '80 + 15 = 95. Zapłacisz 95 zł.']], notice: 'Liczbę ujemną wstawiasz w nawiasie. Dla x = −2 wyrażenie 3x + 1 ma wartość 3 · (−2) + 1 = −5.' },
      { id: 'opis', title: 'Od słów do wyrażenia', text: ['Liczba o 5 większa od x to x + 5.', 'Liczba o 5 mniejsza od x to x − 5.', 'Liczba 5 razy większa od x to 5x.', 'Liczba 5 razy mniejsza od x to x : 5.', 'Nie wiesz, czy dodać, czy odjąć? Wstaw zwykłą liczbę. Liczba o 5 mniejsza od 12 to 12 − 5, więc liczba o 5 mniejsza od x to x − 5.'], careful: '„O 5 mniejsza od x” to x − 5, a nie 5 − x. Dla x = 12 pierwsze daje 7, a drugie −7.' },
      { id: 'wzorek', title: 'Od wzorka do wzoru', text: ['Przykład: z zapałek układamy kwadraty w jednym rzędzie. Ile zapałek ma figura numer n?'], picture: patternSvg(patternById('kwadraty')),
        recipe: [['Policz pierwsze figury.', 'Figura 1 ma 4 zapałki, figura 2 ma 7, a figura 3 ma 10.'], ['Sprawdź, ile przybywa.', 'Za każdym razem przybywają 3 zapałki. Dlatego we wzorze jest 3n.'], ['Dopasuj resztę.', 'Dla n = 1 samo 3n daje 3, a zapałek jest 4. Brakuje 1, więc wzór to 3n + 1.'], ['Sprawdź wzór na innej figurze.', 'Dla n = 3 masz 3 · 3 + 1 = 10. Zgadza się z rysunkiem.']],
        careful: 'Wzór n + 3 pasuje do figury 1, bo 1 + 3 = 4. Dla figury 2 daje już 5, a zapałek jest 7. Wzór zawsze sprawdź na dwóch figurach.' },
    ],
  },
  'suma-algebraiczna': {
    formal: '**Suma algebraiczna** to suma, której składnikami są liczby, litery albo ich iloczyny, np. 3x − 5y + 2. Każdy składnik razem ze swoim znakiem to **wyraz sumy**.',
    simple: 'Długie wyrażenie dzielisz na kawałki. Nowy kawałek zaczyna się przy każdym znaku + albo −, a ten znak należy do kawałka.',
    bigline: '3x − 5y + 2 ma wyrazy: 3x, −5y, 2',
    sections: [
      { id: 'wyrazy', title: 'Dlaczego minus należy do wyrazu', text: ['Odejmowanie to dodawanie liczby przeciwnej: 10 − 4 = 10 + (−4).', 'Tak samo jest z literami: 3x − 5y + 2 = 3x + (−5y) + 2. Dlatego to też jest suma, a jej drugim wyrazem jest −5y.', 'Gdy przed pierwszym wyrazem nic nie stoi, ma on znak plus.'], careful: 'W sumie 3x − 5y + 2 wyrazem jest −5y, a nie 5y. Zgubiony minus zmienia wynik.' },
      { id: 'wspolczynnik', title: 'Współczynnik', text: ['**Współczynnik** to liczba, przez którą mnożysz litery w wyrazie, razem ze znakiem. W wyrazie −5y współczynnik to −5.', 'Wyraz bez litery, np. 2, to **wyraz wolny**.'], careful: 'Gdy przed literą nie widać liczby, współczynnik to 1, a nie 0: x = 1 · x. Tak samo −x = −1 · x, więc współczynnik to −1.' },
      { id: 'podobne', title: 'Wyrazy podobne', text: ['**Wyrazy podobne** mają dokładnie takie same litery w takich samych potęgach. Mogą różnić się tylko współczynnikiem.', 'Podobne są: 5a i −2a, x i 7x, 3ab i ab. Dwie liczby bez liter, np. 4 i −9, też są podobne.', 'Nie są podobne: 5a i 5b, bo mają różne litery. Nie są podobne też 5a i 5 ani x^2 i x.'], careful: 'Patrzysz na litery, a nie na liczby. 5a i 5b mają tę samą liczbę, ale nie są podobne.' },
    ],
  },
  'opuszczanie-nawiasow': {
    formal: 'Gdy przed nawiasem stoi **plus**, opuszczasz nawias bez zmiany znaków: a + (b − c) = a + b − c. Gdy stoi **minus**, zmieniasz znak każdego wyrazu w nawiasie: a − (b − c) = a − b + c.',
    simple: 'Plus niczego nie zmienia. Minus odwraca wszystkie znaki w nawiasie: z plusa robi minus, a z minusa plus.',
    bigline: '7 − (x − 3) = 7 − x + 3',
    sections: [
      { id: 'dlaczego', title: 'Dlaczego minus zmienia znaki', text: ['Masz 20 zł. Kupujesz sok za 7 zł, ale z kuponem na 2 zł zniżki. Płacisz 7 − 2, więc zostaje ci 20 − (7 − 2) = 20 − 5 = 15 zł.', 'Możesz policzyć inaczej. Oddajesz całe 7 zł, a potem dostajesz 2 zł z powrotem: 20 − 7 + 2 = 15 zł.', 'Wychodzi to samo, więc 20 − (7 − 2) = 20 − 7 + 2. Minus przy dwójce zamienił się w plus.'] },
      { id: 'plus', title: 'Plus przed nawiasem', text: ['Przykład: 4x + (2y − 5).'], recipe: [['Popatrz na znak przed nawiasem.', 'Stoi plus, więc znaki zostają.'], ['Przepisz bez nawiasu.', '4x + 2y − 5.']] },
      { id: 'minus', title: 'Minus przed nawiasem', text: ['Przykład: 7 − (x − 3).'], recipe: [['Popatrz na znak przed nawiasem.', 'Stoi minus, więc każdy wyraz w nawiasie zmienia znak.'], ['Zmień znaki.', 'Wyrazy w nawiasie to x i −3. Po zmianie: −x i +3.'], ['Zapisz bez nawiasu.', '7 − x + 3.'], ['Sprawdź na liczbie.', 'Dla x = 5: 7 − (5 − 3) = 5 i 7 − 5 + 3 = 5. Zgadza się.']], careful: '7 − (x − 3) to nie 7 − x − 3. Minus zmienia znak każdego wyrazu w nawiasie, nie tylko pierwszego.' },
      { id: 'kilka', title: 'Kilka nawiasów i minus na początku', text: ['Każdy nawias opuszczasz osobno i patrzysz tylko na znak przed nim: 3a − (a − 4) + (2b − 1) = 3a − a + 4 + 2b − 1.', 'Minus na początku działa tak samo: −(x − 3) = −x + 3.'], notice: 'Pierwszy wyraz w nawiasie zwykle nie ma znaku, więc jest dodatni. Po minusie przed nawiasem staje się ujemny.' },
    ],
  },
  'porzadkowanie-wyrazow': {
    formal: '**Redukcja wyrazów podobnych** to zastąpienie ich jednym wyrazem. Dodajesz współczynniki, a litery przepisujesz: 3x + 4x = (3 + 4)x = 7x.',
    simple: 'Łączysz tylko to, co ma takie same litery. Trzy iksy i cztery iksy to siedem iksów.',
    bigline: '3x + 2y + 4x = 7x + 2y',
    sections: [
      { id: 'dlaczego', title: 'Dlaczego tak wolno', text: ['3x to x + x + x, a 4x to x + x + x + x. Razem x występuje 7 razy, więc 3x + 4x = 7x.', 'Nie wiesz, ile to jest x, ale wiesz, ile ich masz.'], careful: '3x + 2 to nie 5x. Dla x = 10 wyrażenie 3x + 2 ma wartość 32, a 5x ma wartość 50. Liczba 2 nie ma litery, więc zostaje osobno.' },
      { id: 'kroki', title: 'Krok po kroku', text: ['Przykład: 5x − 2y + 3 − x + 6y.'], recipe: [['Znajdź wyrazy podobne, razem ze znakami.', 'Z literą x: 5x i −x. Z literą y: −2y i 6y. Wyraz wolny: 3.'], ['Dodaj współczynniki.', 'Przy x masz 5 − 1 = 4, a przy y masz −2 + 6 = 4.'], ['Zapisz wynik.', '4x + 4y + 3. Nic więcej nie da się połączyć.']], careful: '5x − x to 4x, a nie 5. Samo x to 1x, więc liczysz 5 − 1.' },
      { id: 'nawiasy', title: 'Najpierw nawiasy', text: ['Przykład: 8a − (3a − 2) + 5.'], recipe: [['Opuść nawias.', 'Przed nawiasem stoi minus, więc znaki się zmieniają: 8a − 3a + 2 + 5.'], ['Dodaj wyrazy podobne.', '8a − 3a = 5a oraz 2 + 5 = 7.'], ['Zapisz wynik.', '5a + 7.']], notice: 'Gdy wyrazy podobne dają razem 0, znikają: 2x − 2x + 5 = 5.' },
    ],
  },
};

export const algebraContent: Record<string, PercentLesson> = Object.fromEntries(Object.entries(lessons).map(([slug, lesson]) => [slug, glueLesson(lesson)]));
