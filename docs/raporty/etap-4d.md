# Raport Etapu 4d (2026-12-11, Claude Code)

Zakres: dział Ułamki z lekcjami, lekcja 1 „Czym jest ułamek” z ćwiczeniami do wpisywania, przykład krok po kroku jak w makietach. Wzór wyglądu: `docs/mockups/ulamki-lekcja-1.html` (zatwierdzony przez Pawła po 3 rundach poprawek), `kolejnosc-graf.html`, `ulamki-sciezka.html`.

## Co zrobione
1. **Ścieżka i przykład krok po kroku** (`src/components/TopicPath.astro`, `src/lib/path-state.ts`): karty jak w makiecie (numer w kółku, symbol, nazwa), bieżący stopień podświetlony (`aria-current="step"`), wcześniejsze użyte .45, pominięte .25. Bez plakietki „Stopień N”. „=” nie stoi przed pierwszą linią historii. Zakładki jako przyciski, „Wstecz” i „Dalej” jak w makiecie, „Po co ta kolejność?” pod przyciskami. `#t=<zakładka>&s=<krok>` w adresie otwiera dany krok.
2. **Błąd z 4b naprawiony przy okazji:** ramka w podstawie potęgi (np. `(3 + [2·4])²`) zostawała w historii jako ramka. Nowa funkcja `resolveBoxes` (`src/generators/visual.ts`) zamienia ramki rekurencyjnie, użyta w `TopicPath` i `Exercise`.
3. **Dane działu** (`src/data/topics.ts`, `fractionLessons`): 12 lekcji, gotowe 1 i 11.
4. **Strony:** `/tematy/ulamki/` to strona działu z listą lekcji; `/tematy/ulamki/czym-jest-ulamek/` lekcja 1; `/tematy/ulamki/dzialania-laczne/` lekcja 11 (dotychczasowa treść tematu Ułamki: ścieżka 6 stopni + ćwiczenia `ulamki-1…3`).
5. **Strona główna:** „Ułamki” to `<details>` z listą lekcji, niezrobione wyszarzone z „wkrótce”; `#ulamki` w adresie otwiera listę.
6. **Lekcja 1** (`src/components/lessons/CzymJestUlamek.astro`): definicja, „Prościej”, rysunek 3/4 z podpisami, nie-przykłady, czytanie, tabela odmiany (bez analogii z książkami), ułamek to dzielenie, 4/4 i 0/4, „Sprawdź się” z polami.
7. **Zadania z polami** (`src/generators/input-task.ts`, `src/components/exercise/CheckTask.tsx`, `LessonExercise.tsx`): ✓/✗ przy polach, ocena całości, przy części dobrze kroki z podświetlonym błędem, przyciski zawsze widoczne.
8. **Generatory lekcji 1** (`src/generators/ulamki-lekcje/czym-jest-ulamek.ts`), zapis słowny (`src/lib/fraction-words.ts`, tabela na sztywno, mianowniki 2–12 i 100), rysunki SVG (`src/lib/fraction-pictures.ts`).
9. **Galeria** `/podglad/`: 30 ziaren każdego poziomu lekcji 1.
10. **Testy** (`tests/generators/lekcja1.test.ts`, `tests/lib/path-state.test.ts`): 31 par kontrolnych zapisu słownego wpisanych ręcznie, liczenie części na rysunku z SVG, wynik = zamalowane / wszystkie liczone z rysunku, nieskracalność na poziomie 3, „zostało = wszystkie − zjedzone” z treści zadania, każda karta ścieżki aktywna dokładnie przy swoim stopniu, render `CheckTask`. `npm run check`: 0 błędów, 89 testów, build 9 stron.

## Odstępstwa od specu
- Kroki ćwiczeń mówią liczby bez odmiany („Zamalowanych części: 3.” zamiast „Zamalowane są 3.”), bo zdanie musi być poprawne także dla 1 i 2. Wpisane do `docs/content.md`.
- Zadanie z tortem losuje też pizzę i czekoladę (różnorodność).
- Poziom 2, „Zapisz słowami”: bez mianownika 2 (1/2 to też „połowa”, dwa pola słów by się nie zgadzały).
- Ścieżka na telefonie: kolejność działań i potęgi w kolumnie ze strzałkami w dół, ułamki (6 kart) w 2 kolumnach. Decyzja Pawła przy lekcji 11 nadal otwarta.

## Do sprawdzenia w przeglądarce (`npm run dev`, potem adresy)
1. `http://localhost:4321/zalapmatme/` → kliknij „Ułamki”: rozwija się 12 lekcji, działają 1 i 11.
2. `/zalapmatme/tematy/ulamki/czym-jest-ulamek/` → przeczytaj całą lekcję; w „Sprawdź się” wpisz 3/8 i 5/8, kliknij „Sprawdź”; potem zmień jedną liczbę i sprawdź znowu.
3. Ta sama strona, „Ćwiczenia”: każdy poziom, „Inne zadanie”, celowo jedna zła odpowiedź (kroki z „Tu jest błąd”), „Sprawdź rozwiązanie”, słowa bez ogonków na poziomie 2.
4. `/zalapmatme/tematy/kolejnosc-dzialan/` → „Trudny”, klikaj „Dalej”: podświetla się stopień, historia bez ramek i bez „=” przed pierwszą linią.
5. `/zalapmatme/tematy/ulamki/dzialania-laczne/` → „Długie działanie”, „Dalej”: ścieżka 6 kart.
6. To samo na telefonie (szerokość ok. 390 px).

Zrzuty, które oglądałem przy pracy (nie w repo, tymczasowe): lekcja 1 w 1280 px i w ramce 390 px, kolejność działań krok 4 „Trudny”, lekcja 11 krok 5 „Długie działanie”, lista lekcji rozwinięta, „Sprawdź się” wszystko dobrze i ćwiczenie wszystko źle na prawdziwej stronie.
