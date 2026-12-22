# Etap 11: poprawki ułamków i powrót do lekcji (uwagi Pawła, 2026-12-22)

Gałąź `poprawki-ulamki-powrot`.

## Co zrobione
1. Strona główna: klasy zwinięte przy wejściu, po powrocie z lekcji otwarta jej klasa i dział, ekran na wysokości lekcji.
2. Ułamki, lekcje 1–10 i 12: wszystkie przykłady, „Sprawdź się” i ćwiczenia (3 poziomy) mają kroki do przeklikania z kolorowymi ramkami. Lekcja 11 zostaje ze ścieżką tematu, dostała definicję.
3. Lekcja 1: czytanie ułamków do klikania (`ReadFraction`), nazwy dzielna, dzielnik, iloraz.
4. Lekcja 2: nowe tłumaczenie „bo jedno koło ma 4 ćwiartki”, poziom 1 z trzema odpowiedziami i dużymi liczbami.
5. Lekcje 3 i 4: pizze zamiast pasków, definicje NWW i NWD, cechy podzielności krok po kroku (`Divisibility`).
6. Lekcja 5: jeden przykład pod drugim, liczby mieszane z krokami, nowe „Sprawdź się”.
7. „Sprawdź się”: jedno polecenie na kartę (`SprawdzSie.astro`). Polecenia pełnym zdaniem.
8. Sprawdzone lekcje spoza ułamków: definicja w „Kolejności działań”, kroki w „Sumie algebraicznej” (współczynnik, wyrazy podobne), wyjątek dla godziny 12 w „Godzinach i minutach”, jak mówić 4:15 i 4:45 w „Zegarze wskazówkowym”.

## Zapis treści
- `{{*3/4}}`: licznik fioletowy, mianownik zielony. `{{*2 3/4}}`: całości niebieskie. `{{*3 · [k3|2]|4 · [k3|2]}}`: mnożnik pomarańczowy. `{{[k1|4]/9}}`: kolor tylko w ramce.
- `InputStep.picture`: rysunek pod krokiem.
- Krótkie działanie z wynikiem („5 > 2”, „2 · 4 = 8”) stoi w jednym wierszu, długie łamie się przed „=”.
