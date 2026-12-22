// Treść lekcji działu „Wyrażenia algebraiczne” (docs/content.md). Układ strony: DataLesson.astro, zapis jak w procenty-tresc.ts.
import type { InputStep } from '../generators/input-task';
import { squaresInColors } from '../lib/patterns';
import type { PercentLesson } from './procenty-tresc';

/** Znak działania nie zostaje sam na końcu wiersza: „− 5y” trzyma się razem. */
const glue = (text: string) => text.replace(/ ([+−]) /g, ' $1\u00A0').replace(/ · /g, '\u00A0·\u00A0');
const glueSteps = (steps: InputStep[]): InputStep[] => steps.map((step) => ({ ...step, text: glue(step.text), ...(step.line ? { line: glue(step.line) } : {}) }));
/** [tytuł, wyjaśnienie, zapis na tym etapie] */
const play = (...list: [string, string, string][]): InputStep[] => list.map(([label, text, line]) => ({ label, text, line }));
const glueLesson = (lesson: PercentLesson): PercentLesson => ({
  ...lesson, formal: glue(lesson.formal), simple: glue(lesson.simple), bigline: glue(lesson.bigline),
  ...(lesson.biglineSteps ? { biglineSteps: glueSteps(lesson.biglineSteps) } : {}),
  sections: lesson.sections.map((section) => ({
    ...section, text: section.text.map(glue),
    ...(section.recipe ? { recipe: section.recipe.map(([a, b]): [string, string] => [a, glue(b)]) } : {}),
    ...(section.steps ? { steps: glueSteps(section.steps) } : {}),
    ...(section.ways ? { ways: section.ways.map(({ title, items }) => ({ title, items: items.map(glue) })) } : {}), ...(section.after ? { after: section.after.map(glue) } : {}),
    ...(section.careful ? { careful: glue(section.careful) } : {}), ...(section.notice ? { notice: glue(section.notice) } : {}),
  })),
});

const lessons: Record<string, PercentLesson> = {
  'od-wzorkow-do-wzorow': {
    formal: '**Wyrażenie algebraiczne** to zapis z liczb i liter połączonych znakami działań, w którym mogą być też nawiasy. Litera (**zmienna**) oznacza liczbę. Przykłady: 3n + 1, 2a + 2b, x − 5. Wyrażeniem jest też sama liczba albo sama litera, np. 7 albo x.',
    simple: 'To przepis na obliczenie. Litera trzyma miejsce dla liczby, której jeszcze nie znasz albo która może się zmieniać.',
    bigline: '20x + 15: cena x biletów po 20 zł i popcornu za 15 zł',
    sections: [
      { id: 'zapis', title: 'Jak czytać zapis z literą', text: ['Gdy między liczbą a literą nie ma żadnego znaku, jest tam mnożenie: 3n = 3 · n.', 'Liczbę piszesz przed literą. Jedynki nie piszesz: 1 · n = n.'], careful: 'Dla n = 5 wychodzi 3 · 5 = 15, a nie 35.' },
      { id: 'wartosc', title: 'Obliczanie wartości wyrażenia', text: ['Przykład: ile zapłacisz za 4 bilety i popcorn? Policz wartość wyrażenia 20x + 15 dla x = 4.'], steps: play(['Popatrz, gdzie stoi litera', 'x to liczba biletów. 20x to 20 · x.', '20[k1|x] + 15'], ['Wstaw liczbę za literę', 'Biletów jest 4, więc zamiast x piszesz 4. Teraz kropkę trzeba napisać.', '20 · [k1|4] + 15'], ['Najpierw mnożenie', '20 · 4 = 80. Tyle kosztują same bilety.', '[k1|80] + 15'], ['Potem dodawanie', '80 + 15 = 95. Zapłacisz 95 zł.', '95']), notice: 'Liczbę ujemną wstawiasz w nawiasie. Dla x = −2 wyrażenie 3x + 1 ma wartość 3 · (−2) + 1 = −5.' },
      { id: 'opis', title: 'Od słów do wyrażenia', text: ['Liczba o 5 większa od x to x + 5.', 'Liczba o 5 mniejsza od x to x − 5.', 'Liczba 5 razy większa od x to 5x.', 'Liczba 5 razy mniejsza od x to x : 5.', 'Nie wiesz, czy dodać, czy odjąć? Wstaw zwykłą liczbę. Liczba o 5 mniejsza od 12 to 12 − 5, więc liczba o 5 mniejsza od x to x − 5.'], careful: '„O 5 mniejsza od x” to x − 5, a nie 5 − x. Dla x = 12 pierwsze daje 7, a drugie −7.' },
      { id: 'wzorek', title: 'Od wzorka do wzoru', text: ['Układasz z zapałek kwadraty w jednym rzędzie. Ile zapałek ma figura numer n?', 'Zaczynasz od jednej szarej zapałki. Potem na każdy kwadrat dokładasz 3 zapałki w nowym kolorze.'], picture: squaresInColors(),
        steps: play(
          ['Figura 1: jeden kwadrat', 'Kładziesz 1 szarą zapałkę. Dokładasz 3 fioletowe i masz kwadrat. Figura 1 ma 4 zapałki, bo 1 + 3 = 4.', '[k0|1] [k1|+ 3] = 4'],
          ['Figura 2: dwa kwadraty', 'Do figury 1 dokładasz 3 zielone zapałki. Nie trzeba czterech, bo lewy bok drugiego kwadratu już stoi. Figura 2 ma 7 zapałek, bo 4 + 3 = 7.', '[k0|1] [k1|+ 3] [k2|+ 3] = 7'],
          ['Figura 3: trzy kwadraty', 'Do figury 2 dokładasz 3 pomarańczowe zapałki. Figura 3 ma 10 zapałek, bo 7 + 3 = 10.', '[k0|1] [k1|+ 3] [k2|+ 3] [k3|+ 3] = 10'],
          ['Zapisz figurę 3 krócej', 'W figurze 3 są 3 kwadraty, więc 3 zapałki dokładasz 3 razy. Zamiast 3 + 3 + 3 piszesz 3 · 3. Szara zapałka jest tylko jedna.', '3 · 3 [k0|+ 1] = 10'],
          ['Figura numer n', 'n to numer figury. Figura 1 ma 1 kwadrat, figura 2 ma 2 kwadraty, więc figura n ma n kwadratów. 3 zapałki dokładasz n razy, czyli masz 3 · n. Krócej piszesz 3n. Na koniec dodajesz 1 szarą zapałkę.', '3n [k0|+ 1]'],
          ['Sprawdź wzór', 'Weź figurę 2, czyli zamiast n wstaw 2. Wychodzi 7, tyle samo co na rysunku. Wzór działa.', '3 · [k1|2] + 1 = 7'],
        ),
        careful: 'Przybywają 3 zapałki, ale wzór to nie n + 3. Sprawdź na figurze 2: 2 + 3 = 5, a zapałek jest 7.' },
    ],
  },
  'suma-algebraiczna': {
    formal: '**Suma algebraiczna** to suma, której składnikami są liczby, litery albo ich iloczyny, np. 3x − 5y + 2. Każdy składnik razem ze swoim znakiem to **wyraz sumy**.',
    simple: 'Długie wyrażenie dzielisz na kawałki. Nowy kawałek zaczyna się przy każdym znaku + albo −, a ten znak należy do kawałka.',
    bigline: '[k1|3x] [k2|− 5y] [k3|+ 2]',
    sections: [
      { id: 'wyrazy', title: 'Dlaczego minus należy do wyrazu', text: ['Odejmowanie to dodawanie liczby przeciwnej: 10 − 4 = 10 + (−4).', 'Tak samo jest z literami: 3x − 5y + 2 = 3x + (−5y) + 2. Dlatego to też jest suma, a jej drugim wyrazem jest [k2|−5y].', 'Gdy przed pierwszym wyrazem nic nie stoi, ma on znak plus.'], careful: 'W sumie 3x − 5y + 2 wyrazem jest −5y, a nie 5y. Zgubiony minus zmienia wynik.' },
      { id: 'wspolczynnik', title: 'Współczynnik', text: ['**Współczynnik** to liczba, przez którą mnożysz litery w wyrazie, razem ze znakiem. W wyrazie −5y współczynnik to −5.', 'Wyraz bez litery, np. 2, to **wyraz wolny**.', 'Przykład: 3x − y + 2.'], steps: play(
        ['Podziel sumę na wyrazy', 'Nowy wyraz zaczyna się przy każdym znaku + albo −. Są tu trzy wyrazy.', '[k1|3x] [k2|− y] [k3|+ 2]'],
        ['Pierwszy wyraz', 'Przed x stoi liczba 3. Współczynnik to 3.', '3x = [k1|3] · x'],
        ['Drugi wyraz', 'Przed y stoi sam minus. −y to −1 · y, więc współczynnik to −1.', '−y = [k2|−1] · y'],
        ['Trzeci wyraz', '2 nie ma litery, więc to wyraz wolny.', '[k3|2]']),
        careful: 'Gdy przed literą nie stoi żadna liczba, współczynnik wynosi 1: x = 1 · x. Gdy stoi sam minus, współczynnik wynosi −1: −x = −1 · x.' },
      { id: 'podobne', title: 'Wyrazy podobne', text: ['**Wyrazy podobne** mają takie same litery, a każda litera ma taką samą potęgę. Liczby przed literami mogą być różne.', 'To jak z owocami: 5 jabłek i 2 jabłka policzysz razem, a 5 jabłek i 5 bananów już nie.', 'Przykład: 5a + 2b − 2a + 4.'], steps: play(
        ['Sprawdź litery w każdym wyrazie', 'Wyraz 5a ma literę a, 2b ma literę b, −2a ma literę a. Wyraz 4 nie ma litery.', '[k1|5a] [k2|+ 2b] [k1|− 2a] [k3|+ 4]'],
        ['Znajdź takie same litery', 'Literę a mają 5a i −2a. To wyrazy podobne. Liczby 5 i −2 mogą być różne.', '[k1|5a] i [k1|−2a]'],
        ['Sprawdź pozostałe', '2b ma inną literę, a 4 nie ma żadnej. Te wyrazy nie mają pary.', '[k2|2b] i [k3|4]']),
        compare: {
          yes: ['Podobne', [['5a i −2a', 'W obu jest a.'], ['3ab i ab', 'W obu są litery ab.'], ['4 i −9', 'To same liczby, bez liter.']]],
          no: ['Niepodobne', [['5a i 5b', 'Mają różne litery.'], ['5a i 5', 'Druga nie ma litery.'], ['x^2 i x', 'Litera x ma różne potęgi.']]],
        },
        careful: 'Porównuj litery, a nie liczby. 5a i 5b mają tę samą liczbę, ale nie są podobne.' },
    ],
  },
  'opuszczanie-nawiasow': {
    formal: 'Gdy przed nawiasem stoi **plus**, opuszczasz nawias bez zmiany znaków: a + (b − c) = a + b − c. Gdy stoi **minus**, zmieniasz znak każdego wyrazu w nawiasie: a − (b − c) = a − b + c.',
    simple: 'Plus niczego nie zmienia. Minus odwraca wszystkie znaki w nawiasie: z plusa robi minus, a z minusa plus.',
    bigline: '7 − (x − 3) = 7 − x + 3',
    sections: [
      { id: 'dlaczego', title: 'Dlaczego minus zmienia znaki', text: ['Masz 20 zł. Sok kosztuje 7 zł, ale masz kupon na 2 zł zniżki. Ile pieniędzy ci zostanie? Policz to na dwa sposoby.'],
        ways: [
          { title: 'Sposób 1: najpierw odejmij zniżkę', items: ['Sok z kuponem kosztuje 5 zł, bo 7 − 2 = 5.', 'Zostaje ci 15 zł, bo 20 − 5 = 15.', 'W jednym zapisie: 20 − (7 − 2). Nawias pokazuje, że 7 − 2 to jedna cena.'] },
          { title: 'Sposób 2: najpierw zapłać całe 7 zł', items: ['Zostaje ci 13 zł, bo 20 − 7 = 13.', 'Masz kupon, więc kasjer oddaje ci 2 zł. Masz teraz 15 zł, bo 13 + 2 = 15.', 'W jednym zapisie: 20 − 7 + 2.'] },
        ],
        after: ['**Porównaj.** W obu sposobach zostaje 15 zł, więc 20 − (7 − 2) = 20 − 7 + 2. W nawiasie przed dwójką stał minus, a teraz stoi plus, bo te 2 zł do ciebie wróciły.'] },
      { id: 'plus', title: 'Plus przed nawiasem', text: ['Przykład: 4x + (2y − 5).'], steps: play(
        ['Popatrz na znak przed nawiasem', 'Stoi plus, więc znaki w nawiasie zostają.', '4x [k1|+ (2y − 5)]'],
        ['Przepisz bez nawiasu', '2y dalej ma plus, a 5 dalej ma minus.', '4x [k1|+ 2y] [k1|− 5]']) },
      { id: 'minus', title: 'Minus przed nawiasem', text: ['Przykład: 7 − (x − 3).'], steps: play(
        ['Popatrz na znak przed nawiasem', 'Stoi minus, więc każdy wyraz w nawiasie zmieni znak.', '7 [k1|− (x − 3)]'],
        ['Pierwszy wyraz z nawiasu', 'W nawiasie stoi x. Nie widać przed nim znaku, czyli jest plus. Plus zmienia się w minus, więc piszesz −x.', '7 [k1|− x]'],
        ['Drugi wyraz z nawiasu', 'W nawiasie stoi −3. Minus zmienia się w plus, więc piszesz +3.', '7 [k1|− x] [k1|+ 3]'],
        ['Sprawdź na liczbie', 'Dla x = 5 z nawiasem wychodzi 7 − (5 − 3) = 5. Bez nawiasu wychodzi 7 − 5 + 3 = 5. Zgadza się.', '7 − x + 3']),
        careful: '7 − (x − 3) to nie 7 − x − 3. Minus zmienia znak każdego wyrazu w nawiasie, nie tylko pierwszego.' },
      { id: 'kilka', title: 'Kilka nawiasów i minus na początku', text: ['Przykład: 3x − (y − 4) + (2b − 1). Każdy nawias opuszczasz osobno i patrzysz tylko na znak przed nim.'], steps: play(
        ['Znajdź nawiasy', 'Każdy nawias ma swój kolor. Przed fioletowym stoi minus, a przed zielonym plus.', '3x [k1|− (y − 4)] [k2|+ (2b − 1)]'],
        ['Fioletowy nawias: minus', 'Zmieniasz znak każdego wyrazu w środku. y zmienia się w −y, a −4 zmienia się w +4.', '3x [k1|− y] [k1|+ 4] [k2|+ (2b − 1)]'],
        ['Zielony nawias: plus', 'Znaki zostają. 2b i −1 przepisujesz bez zmian.', '3x [k1|− y] [k1|+ 4] [k2|+ 2b] [k2|− 1]'],
        ['Zapisz wynik', 'Nie ma już nawiasów. Żadne dwa wyrazy z literami nie są podobne, bo litery są różne.', '3x − y + 4 + 2b − 1']),
        after: ['Minus na początku działa tak samo: −(x − 3) = −x + 3.'],
        notice: 'Pierwszy wyraz w nawiasie zwykle nie ma znaku, czyli jest dodatni: (y − 4) to (+y − 4). Dlatego po minusie przed nawiasem dostajesz −y.' },
    ],
  },
  'porzadkowanie-wyrazow': {
    formal: '**Redukcja wyrazów podobnych** to zastąpienie ich jednym wyrazem. Dodajesz współczynniki, a litery przepisujesz: 3x + 4x = (3 + 4)x = 7x.',
    simple: 'Łączysz tylko to, co ma takie same litery. Trzy iksy i cztery iksy to siedem iksów.',
    bigline: '3x + 2y + 4x = 7x + 2y',
    biglineSteps: play(
      ['Znajdź te same litery', '3x i 4x mają literę x, więc mają ten sam kolor. 2y ma inną literę.', '[k1|3x] [k2|+ 2y] [k1|+ 4x]'],
      ['Ustaw podobne obok siebie', 'Przesuwasz 4x razem z jego plusem. W dodawaniu kolejność nie ma znaczenia.', '[k1|3x] [k1|+ 4x] [k2|+ 2y]'],
      ['Dodaj liczby przed x', '3 + 4 = 7, więc z 3x i 4x robi się 7x.', '[k1|7x] [k2|+ 2y]'],
      ['Koniec', '2y nie ma pary, więc zostaje bez zmian. 7x i 2y mają różne litery, dlatego ich nie łączysz.', '7x + 2y']),
    sections: [
      { id: 'dlaczego', title: 'Dlaczego tak wolno', text: ['3x to x + x + x, a 4x to x + x + x + x. Razem x występuje 7 razy, więc 3x + 4x = 7x.', 'Nie wiesz, ile to jest x, ale wiesz, ile ich masz.'], careful: '3x + 2 to nie 5x. Dla x = 10 wyrażenie 3x + 2 ma wartość 32, a 5x ma wartość 50. Liczba 2 nie ma litery, więc zostaje osobno.' },
      { id: 'kroki', title: 'Krok po kroku', text: ['Przykład: 5x − 2y + 3 − x + 6y.'], steps: play(
        ['Znajdź wyrazy podobne, razem ze znakami', 'Ten sam kolor to wyrazy podobne. Z literą x: 5x i −x. Z literą y: −2y i 6y. Liczba 3 nie ma litery.', '[k1|5x] [k2|− 2y] [k3|+ 3] [k1|− x] [k2|+ 6y]'],
        ['Ustaw podobne obok siebie', 'Każdy wyraz przesuwasz razem z jego znakiem.', '[k1|5x] [k1|− x] [k2|− 2y] [k2|+ 6y] [k3|+ 3]'],
        ['Dodaj współczynniki przy x', 'Samo −x to −1 · x. Liczysz 5 − 1 = 4, więc masz 4x.', '[k1|4x] [k2|− 2y] [k2|+ 6y] [k3|+ 3]'],
        ['Dodaj współczynniki przy y', 'Liczysz −2 + 6 = 4, więc masz 4y.', '[k1|4x] [k2|+ 4y] [k3|+ 3]'],
        ['Zapisz wynik', 'Każdy kolor jest już tylko raz, więc nic więcej nie połączysz.', '4x + 4y + 3']),
        careful: '5x − x to 4x, a nie 5. Przed x nie stoi żadna liczba, więc współczynnik wynosi 1 i liczysz 5 − 1.' },
      { id: 'nawiasy', title: 'Najpierw nawiasy', text: ['Przykład: 8a − (3a − 2) + 5.'], steps: play(
        ['Popatrz na znak przed nawiasem', 'Stoi minus, więc każdy wyraz w nawiasie zmieni znak.', '8a [k1|− (3a − 2)] + 5'],
        ['Opuść nawias', '3a miało plus, więc teraz ma minus. −2 miało minus, więc teraz ma plus.', '8a [k1|− 3a] [k1|+ 2] + 5'],
        ['Znajdź wyrazy podobne', 'Teraz kolory pokazują wyrazy podobne: 8a i −3a oraz 2 i 5.', '[k2|8a] [k2|− 3a] [k3|+ 2] [k3|+ 5]'],
        ['Dodaj je', '8 − 3 = 5, więc masz 5a. Do tego 2 + 5 = 7.', '[k2|5a] [k3|+ 7]'],
        ['Zapisz wynik', '5a ma literę, a 7 nie ma, więc to koniec.', '5a + 7']),
        notice: 'Gdy wyrazy podobne dają razem 0, znikają: 2x − 2x + 5 = 5.' },
    ],
  },
};

export const algebraContent: Record<string, PercentLesson> = Object.fromEntries(Object.entries(lessons).map(([slug, lesson]) => [slug, glueLesson(lesson)]));
