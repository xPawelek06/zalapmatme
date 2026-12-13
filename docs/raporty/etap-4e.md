# Raport Etapu 4e (2026-12-11, Claude Code)

Lekcja 2 działu Ułamki według zatwierdzonej makiety `docs/mockups/ulamki-lekcja-2.html`.

## Co zrobione
1. Strona `/tematy/ulamki/wlasciwe-niewlasciwe-mieszane/` (`src/components/lessons/WlasciweNiewlasciweMieszane.astro`), treść 1:1 z makiety. Lekcja 2 widoczna jako gotowa na liście lekcji.
2. Nowe rodzaje pól w `InputTask`/`CheckTask`: `mixed` (część całkowita + ułamek, 3 okienka) i `choice` (przyciski). `fieldParts`, `checkField` obsługują oba.
3. `richText`: `{{2 3/4}}` rysuje liczbę mieszaną. Nowe `fractionHtml`, `mixedHtml`, `piesSvg` w `src/lib/fraction-pictures.ts`.
4. Generatory `ulamki-l2-1…3` (`src/generators/ulamki-lekcje/wlasciwe-niewlasciwe-mieszane.ts`), zakresy w `docs/content.md`.
5. Ramka „Na co uważać” z łapką zamiast „Uważaj:” w lekcjach (`Uwaga.astro`), zadaniach z polami (`exercise/Uwaga.tsx`), ćwiczeniach tematów (`Exercise.tsx`), galerii i jednym przykładzie kolejności działań. Na telefonie tekst pod napisem.
6. Odmiana po liczbie `plural`, `equalPieces` (`src/lib/fraction-words.ts`). Poprawiony błąd w lekcji 1: „Tort podzielono na 4 równych kawałków” → „na 4 równe kawałki” (dotyczyło d = 4, nie złapał go review 4d).
7. Galeria `/podglad/`: 30 ziaren każdego poziomu lekcji 2.
8. Testy `tests/generators/lekcja2.test.ts`: odmiana, liczba mieszana słowami, pola mieszane i wybór, poziom 1 liczony z rysunku i z porównania, poziomy 2–3 liczone z treści zadania (dzielenie z resztą pętlą, nie wzorem z kodu), każdy rodzaj zadania występuje, brak „4 kawałków”. `npm run check`: 0 błędów, 102 testy, build.

## Odstępstwa od makiety
- Karty „właściwy / niewłaściwy” mają minimalną szerokość 200 px zamiast 230 px, żeby trzy mieściły się w rzędzie na stronie (strona jest węższa niż makieta).
- Zadanie z pizzą losuje imię (Kasia, Tomek, Ola, Kuba, Zosia, Bartek) i liczby.

## Poprawka po odbiorze (2026-12-11)
Paweł: poziomy ćwiczeń były do siebie podobne. Teraz poziom 1 to tylko rozpoznawanie właściwy/niewłaściwy, poziom 2 zamiany w obie strony (z resztą 0), poziom 3 tylko zadania z treścią w kilku krokach (zjedzone kawałki, ciasta babci, dokupiona pizza). Liczby mieszane w treści bez skracalnych części. Testy liczą każdy krok z treści zadania, sprawdzają odmianę „kawałki/kawałków”, „ciasta/ciast” i rodzaj czasownika („zjadł/zjadła”). 105 testów.
