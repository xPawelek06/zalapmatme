# Review Etapu 4d

Zakres: gałąź `etap-4`, commity od `Szkic Etapu 4d`. Review wykonałem bez zmian w kodzie i bez commitów. Zrzuty są w `docs/raporty/zrzuty-review-4d/`.

## 1. Kontrola projektu

**OK.** `npm.cmd run check` zakończyło się kodem 0. `astro check`: 0 błędów, ostrzeżeń i podpowiedzi. ESLint przeszedł. Vitest: 11 plików, 89 testów zaliczonych. Build statyczny utworzył 9 stron. Użyłem `npm.cmd`, ponieważ PowerShell blokuje lokalny skrypt `npm.ps1` przez Execution Policy.

## 2. Specyfikacja i kod

**Błąd.** Większość treści, etykiety pól, trzy poziomy i ich formy zgadzają się ze specyfikacją. Tabela `src/lib/fraction-words.ts` zawiera formy dla mianowników 2–12 i 100 zgodne z tabelą w `docs/content.md`. Przykłady 1/2, 3/4, 5/8, 12/100, 21/100, 22/100, 25/100, 44/100 i 99/100 są też w niezależnej tabeli testowej.

Różnice i niezgodności:

1. `src/components/lessons/CzymJestUlamek.astro:50-51` pokazuje 3/0 i zdanie „Nie da się podzielić całości na 0 części”, ale nie ma zdania ze specyfikacji „3/0 to nie ułamek: nie da się podzielić całości na 0 części”. Odtworzenie: otwórz lekcję i sekcję „To nie są ułamki”.
2. `src/components/lessons/CzymJestUlamek.astro:54` rozdziela zdanie z makiety/specyfikacji kropką: „To nie są czwarte części. Kawałki muszą być równe.” Zamiast wymaganej dosłownej wersji z dwukropkiem. Odtworzenie: ta sama sekcja, druga karta.
3. `src/components/lessons/CzymJestUlamek.astro:78` rozwija zdanie o dzieleniu pizz między osoby, lecz nie zawiera dosłownie zdania „Każda dostaje 3/4 pizzy.”. W kodzie jest „Każda dostaje 3 części, czyli 3/4 pizzy.” Odtworzenie: otwórz sekcję „Ułamek to dzielenie”.
4. `src/generators/ulamki-lekcje/czym-jest-ulamek.ts:104` losuje dla formy 3a mianownik od 3 do 10. `docs/content.md` określa zakres 2–10. Odtworzenie: wygeneruj wiele zadań poziomu 3 i odfiltruj formę „Jaka część figury NIE jest zamalowana?”. Generator nie wygeneruje w tej formie przykładu z d=2.

## 3. Polski w 200 zadaniach każdego poziomu

**Błąd.** Wygenerowałem zadania typów `ulamki-l1-1`, `ulamki-l1-2` i `ulamki-l1-3` dla ziaren 1–200, łącznie 600 zadań. Znalazłem złą zgodę rodzaju przy liczniku 1 oraz skrótowy, nienaturalny szyk w stałym wzorze podpowiedzi poziomu 1. Przykłady:

1. Poziom 1, ziarno 1: „Mianownik to liczba wszystkich części: 1 zamalowane z 7 to 1/7, a nie 1/6.”. Przy liczebniku 1 powinno być „1 część zamalowana”.
2. Poziom 1, ziarno 2: „Mianownik to liczba wszystkich części: 3 zamalowane z 8 to 3/8, a nie 3/5.”. Brakuje rzeczownika „części”, przez co szyk jest urwany i zdanie brzmi nienaturalnie.

W zadaniach poziomu 2 podpowiedź umyślnie pokazuje błędną formę po słowach „a nie”, na przykład „pięć ósme”. Nie traktuję tego jako pomyłki generatora, bo pełni rolę wskazanego w specyfikacji kontrprzykładu. Pozostałe odczytane zdania poziomu 3 mają poprawny szyk i odmianę.

Lokalizacja wzoru podpowiedzi: `src/generators/ulamki-lekcje/czym-jest-ulamek.ts:41`. Powtórzenie błędu: wygeneruj zadanie poziomu 1 z ziarnem 1, a potem zmień ziarno na 2.

## 4. Niezależność testów

**Błąd.** Testy mają niezależne kontrole, ale nie wszystkie sprawdzają wartości niezależnie od generatora.

1. `tests/generators/lekcja1.test.ts:29-30,56-64`: `correctValues` kopiuje odpowiedzi bezpośrednio z pól generatora, a następnie `checkField` potwierdza, że te same wartości przechodzą. Test przejdzie, jeśli generator i sprawdzanie wspólnie zaakceptują błędną odpowiedź pola.
2. `tests/generators/lekcja1.test.ts:79-86`: test poziomu 1 niezależnie liczy ułamek z danych SVG, ale nie porównuje pola „Wszystkich części” ani pola „Zamalowanych części” z tymi danymi. Przykładowa mutacja, która ustawi `answer` pola „Wszystkich części” na złą liczbę i zostawi rysunek oraz ułamek bez zmian, przejdzie ten test i test `correctValues`.
3. `tests/generators/lekcja1.test.ts:88-100`: tabela kontrolna ma 31 par. Dla par spoza tabeli test nie porównuje odpowiedzi słownej z niezależnym wynikiem. Nie spełnia to pełnej kontroli wszystkich p=1–99 i d=2–10 lub 100 opisanej w `docs/content.md`. Błąd formy słownej ograniczony do nieujętej pary może przejść.
4. `tests/generators/lekcja1.test.ts:103-120`: test poziomu 3 sprawdza nieskracalność, część rysunków i przypadki z tortem, lecz nie sprawdza wszystkich wartości pól z niezależnie odczytanego promptu. Nie sprawdza też dolnej granicy d=2 dla formy 3a, dlatego obecny zakres 3–10 przechodzi.
5. `tests/lib/path-state.test.ts:15-19`: oczekiwany stopień pochodzi z `step.visual.stage`, po czym test weryfikuje funkcję stanu kart względem tego samego pola. Test przejdzie, gdy wartość `stage` w danych przykładu jest niepoprawna, ale funkcja poprawnie podświetla kartę wskazaną przez tę błędną wartość. Test przy linii 25 niezależnie sprawdza jedynie przykładowy układ `done`, `skip`, `active`.

## 5. CheckTask

**Błąd.** Przyciski „Sprawdź” i „Sprawdź rozwiązanie” są widoczne w każdym stanie. Etykiety pól, `aria-live`, sprawdzanie Enterem, normalizacja polskich znaków i podstawowe rozgałęzienia odpowiedzi są w kodzie. Jest jednak błąd przejścia między stanami:

1. `src/components/exercise/CheckTask.tsx:38-40`: po wyświetleniu pełnego rozwiązania `solution` pozostaje równe `full`. Jeśli potem uczeń sprawdzi częściowo dobrą odpowiedź, kod nie przełącza na `errors`, więc krok z błędem nie zostanie oznaczony. Odtworzenie: kliknij „Sprawdź rozwiązanie”, wpisz odpowiedź częściowo poprawną i kliknij „Sprawdź”.
2. Ta sama logika powoduje, że po otwarciu rozwiązania, a następnie wpisaniu wyłącznie błędnych odpowiedzi, pozostaje widoczna pełna lista kroków, mimo że spec wymaga komunikatu „Wszystko źle” bez kroków. Odtworzenie: kliknij „Sprawdź rozwiązanie”, wpisz błędne wartości we wszystkich polach i kliknij „Sprawdź”.

Weryfikacja pozostałych przypadków z kodu: puste pola w świeżym stanie pokazują komunikat; poprawne wszystkie pola dają „Dobrze!”; wszystkie błędne dają „Wszystko źle”; częściowo poprawne odpowiedzi pokazują kroki; po błędzie ponowne sprawdzenie przelicza odpowiedzi; brak ogonków jest akceptowany z przypomnieniem; Enter wywołuje `check()`. Test `tests/generators/lekcja1.test.ts:137-142` sprawdza tylko render przycisków i pól, nie wykonuje tych interakcji. Nie znalazłem testu automatyzującego zmianę stanu formularza.

## 6. Zrzuty Edge i porównanie widoków

**OK.** Wykonałem zrzuty sześciu stron w 1280 px oraz w ramce iframe o szerokości 390 px. Ramka ma okno Edge szerokości 490 px, zgodnie z ograniczeniem headless; jej wewnętrzny iframe ma 390 px. Wymiary pozwalają ocenić responsywny układ. Lekcja i lista lekcji zachowują układ makiety, a ścieżki podświetlają stopień z adresu. Nie zauważyłem obciętych kart ani przycisków w widocznych obszarach.

1. Lekcja 1: [1280 px](zrzuty-review-4d/lekcja1-1280.png), [iframe 390 px](zrzuty-review-4d/lekcja1-390.png).
2. Dział Ułamki: [1280 px](zrzuty-review-4d/dzial-ulamki-1280.png), [iframe 390 px](zrzuty-review-4d/dzial-ulamki-390.png).
3. Działania łączne, `#t=5&s=4`: [1280 px](zrzuty-review-4d/dzialania-laczne-1280.png), [iframe 390 px](zrzuty-review-4d/dzialania-laczne-390.png).
4. Kolejność działań, `#t=1&s=3`: [1280 px](zrzuty-review-4d/kolejnosc-dzialan-1280.png), [iframe 390 px](zrzuty-review-4d/kolejnosc-dzialan-390.png).
5. Potęgi: [1280 px](zrzuty-review-4d/potegi-1280.png), [iframe 390 px](zrzuty-review-4d/potegi-390.png).
6. Strona główna, `#ulamki`: [1280 px](zrzuty-review-4d/glowna-ulamki-1280.png), [iframe 390 px](zrzuty-review-4d/glowna-ulamki-390.png).

## 7. Dostępność

**OK.** `CheckTask.tsx:53-56,83` nadaje polom `aria-label`, wynikom `aria-live="polite"` i obsługuje Enter. `TopicPath.astro:86-89` ustawia `aria-current="step"` dla aktywnej karty. `src/pages/index.astro:28-29,65-66` używa natywnego `<details>/<summary>` z widocznym fokusem. Obsługa klawiatury `<details>` jest natywna dla tych elementów. Formularz ma etykiety dostępne przez `aria-label`, choć etykiety widoczne są osobnymi elementami tekstowymi, a nie połączonymi przez `label`.

## 8. Kodowanie źródeł

**OK.** `rg -n 'Ĺ|Ä|Â' src` nie znalazł żadnego wystąpienia.

## Błędy według powagi

1. **Średni:** odpowiedź częściowa po wcześniejszym otwarciu pełnego rozwiązania nie podświetla błędnego kroku; odpowiedź całkowicie błędna nadal pokazuje rozwiązanie. `src/components/exercise/CheckTask.tsx:38-40`.
2. **Średni:** poziom 3, forma 3a nie losuje mianownika 2 wymaganego przez zakres. `src/generators/ulamki-lekcje/czym-jest-ulamek.ts:104`.
3. **Niski:** podpowiedź poziomu 1 zawiera niezgodność „1 zamalowane” i urwany szyk. `src/generators/ulamki-lekcje/czym-jest-ulamek.ts:41`.
4. **Niski:** trzy zdania lekcji 1 nie są dosłownymi zdaniami specyfikacji. `src/components/lessons/CzymJestUlamek.astro:50-54,78`.
5. **Niski:** testy nie sprawdzają niezależnie wszystkich odpowiedzi pól, wszystkich par słownych ani zgodności etapu z działaniem w przykładzie. `tests/generators/lekcja1.test.ts:29-30,56-64,79-100`; `tests/lib/path-state.test.ts:15-19`.

## Odpowiedź na review (Claude Code, 2026-12-11)
1. **CheckTask po otwartym rozwiązaniu:** prawdziwy błąd, poprawiony. Każde „Sprawdź” ustawia widok kroków od nowa (`solutionAfterCheck`, `verdictFor`), test w `lekcja1.test.ts`.
2. **Forma 3a bez d = 2:** celowo (d = 2 zawsze daje 1/2, za łatwe na poziom trudny). Zakres 3–10 dopisany do `docs/content.md`.
3. **Podpowiedź poziomu 1 („1 zamalowane”):** prawdziwy błąd, poprawiony: „Zamalowanych części: 1, wszystkich: 7, więc 1/7…”.
4. **Trzy zdania lekcji 1 inne niż w specu:** kod ma brzmienie z makiety zatwierdzonej przez Pawła; to spec była nieaktualna. `docs/content.md` poprawiony.
5. **Testy:** dodane: wszystkie pary p < d (formy mianownika przez jawny zbiór liczników, nie tę samą regułę co kod), pola poziomu 1 z rysunku, pola poziomu 3 z rysunku albo treści zadania. Bez zmian: `path-state.test.ts` sprawdza funkcję podświetlania, a nie poprawność `stage` w danych przykładów (to treść przykładów z makiet, poza zakresem 4d).
