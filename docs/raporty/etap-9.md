# Etap 9: poprawki działu „Kalendarz i czas” (uwagi Pawła 2026-12-18)

Gałąź `etap-9-kalendarz-poprawki`, bez pusha i bez merge. Opis zmian w `docs/content.md`, „Poprawki Pawła 2026-12-18”.

## Co zrobione
1. Pory dnia: zdanie „Pod obrazkami są godziny każdej pory dnia.”
2. Pory dnia: sześć scen SVG jednego krajobrazu (`src/lib/day-scenes.ts`). Zerówka zostaje przy starym `sky()` (kwadraty 1:1, prosty rysunek dla młodszych).
3. Zabawa „Ułóż plan dnia”: 5–8 zajęć, 19 zajęć w puli, kolejność sensowna (`src/lib/plan-day.ts`).
4. Pory dnia, poziom 3: losowy dzień (7), 4–8 czynności, osobne listy na dni szkolne i weekend, ciasny układ `compact`.
5. Dni tygodnia: kolory pola i słowa (pon. zielony, środa fioletowa, pt. niebieski), token `--color-mark-3`.
6. Dni tygodnia, „Za 10 dni”: wtorek fioletowy, piątek zielony; znacznik `[słowo|kolor]` (`src/lib/colored-text.ts`).
7. Dni tygodnia: zabawa „Jaki to będzie dzień?” (`DayGame.tsx`, `src/lib/day-game.ts`).
8. Ruchomy zegar: dwie próby, potem poprawny zegar i wytłumaczenie (`howToSet` w `src/lib/clock.ts`).
9. Zegar wskazówkowy: usunięta zabawa bez ekranu.
10. Godziny i minuty: „i tak dalej”.
11. Godziny i minuty: „stoi o 3 kreski dalej od 4”.
12. Dokumentacja i ten raport.

## Kontrole
- `npx astro check`: 0 błędów, 0 ostrzeżeń (5 podpowiedzi, takie same jak przed etapem).
- `npm run lint`: czysto.
- `npm test`: 26 plików, 390 testów, wszystkie przechodzą. Nowe: `tests/lib/colored-text.test.ts`, `clock-explain.test.ts` (144 godziny), `day-scenes.test.ts`, `plan-day.test.ts` (3000 ziaren), `day-game.test.ts` (4000 ziaren, odpowiedzi liczone prawdziwymi datami i `Intl`), rozszerzony `tests/generators/klasy13.test.ts` (500 ziaren poziomu 3).
- `npm run e2e -- --workers=3`: pierwszy przebieg 745 z 748 testów zielonych. Trzy porażki, wszystkie z moich zmian: (1) mój własny test planu dnia miał zły selektor wyspy, (2) i (3) istniejący test „telefon” w `zerowka.e2e.ts` wymaga przycisków odpowiedzi min. 48 px wysokości, a ja dałem 44 px. Poprawione (48 px, selektor), ponowiony przebieg samych testów z Kalendarza i czasu, zegara i zabaw: 35 z 35 zielonych. Pełnego zestawu po tej poprawce nie puszczano drugi raz (zmieniły się tylko wysokość przycisku w układzie `compact` i selektor jednego testu).
- Zrzuty 390×844 i 1280×800 obejrzane: sceny pór dnia, kolory dni, obie zabawy po złym wyborze, zegar po dwóch błędach, plan dnia z 8 zajęciami, ćwiczenie poziomu 3 z 8 czynnościami.

## Czego nie sprawdzono
- Prawdziwy telefon i prawdziwa klawiatura numeryczna (sprawdzone `inputMode="numeric"` w atrybutach, nie zachowanie systemu).
- Przeglądarki poza Chromium. Czytnik ekranu.
- Telefony o wysokości mniejszej niż 740 px (8 czynności mierzone na 390×844 i 360×740).

## Decyzje podjęte samodzielnie
- Sceny pór dnia tylko w lekcji klas 1–3 (nowy `scene()`), Zerówka zostaje przy `sky()`.
- Próba w zegarze liczy się, gdy czas na tarczy jest inny niż przy poprzednim „Sprawdź”. Pierwsze „Sprawdź” bez ruchu nie liczy się (komunikat „Najpierw przesuń wskazówki”).
- Zabawa z dniami: gdy dobry dzień to dzisiejszy (7 albo 14 dni), pole jest zielone z podpisem „dzisiaj”. Kliknięty zły dzień, który jest dzisiejszym, zostaje fioletowy.
- Pasek dni w zabawie: siatka 3 kolumny (pełne nazwy dni) tak jak `week()`, bo skróty nie mieściły się na telefonie przy 16 px.
- Plan dnia: dodatkowe reguły kolejności (obiad przed podwieczorkiem, kolacja przed kąpielą, kąpiel przed czytaniem, szkoła nie razem z wizytą u babci i zakupami).
- Punkty 5 i 6 w jednym commicie (wspólny mechanizm kolorów).

## Maksimum czynności w punkcie 4
8 (wszystkie wartości 4–8 się mieszczą, ok. 510 px od „Inne zadanie” do końca odpowiedzi na 390×844).
