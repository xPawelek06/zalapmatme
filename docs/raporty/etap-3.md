# Etap 3: Ułamki

## Co zrobiono

- Dodano arytmetykę ułamków na liczbach całkowitych: skracanie, NWD, NWW, dodawanie, odejmowanie, mnożenie, dzielenie oraz zamianę liczby mieszanej na ułamek niewłaściwy.
- Dodano generatory poziomów 1–3 zgodne z formami, zakresami, warunkami i pułapkami w `docs/content.md`.
- Dodano drugi sposób dla poziomu 2 tylko wtedy, gdy NWW mianowników różni się od ich iloczynu.
- Dodano skracanie na krzyż w poziomie 3 tylko wtedy, gdy NWD licznika i przeciwnego mianownika jest większy od 1.
- Podłączono generatory do rejestru. Wyspa ćwiczeń pobiera typy poziomów z danych tematu, więc ćwiczenia Ułamków działają na stronie tematu.
- Wykonano sześć osobnych poprawek po review Etapu 2. Zapis mnożenia w LaTeX, poprawne kroki i testy ich wartości, zakres poziomu 2, główne akcje ćwiczeń, niebieski akcent oraz poziomy przekazywane z danych tematu.

## Pliki

`src/lib/fraction.ts`, `src/generators/ulamki/`, `src/generators/index.ts`, `src/components/exercise/Exercise.tsx`, `src/pages/tematy/[slug].astro`, `src/styles/tokens.css`, `src/generators/kolejnosc-dzialan/`, `tests/lib/fraction.test.ts`, `tests/generators/`, `tests/data/topics.test.ts`, `docs/ui-design.md`, `docs/plan.md`.

## Kontrole

- Testy sprawdzają po 1000 ziaren każdego poziomu Ułamków niezależnym ewaluatorem ułamków na parach liczb całkowitych.
- Testy sprawdzają zakresy liczb, wszystkie formy, warunki dołączenia drugiej metody, zgodność każdego kroku z wynikiem, mianownik dodatni i wynik nieskracalny.
- Testy kolejności działań weryfikują zapis `\cdot`, pojedyncze operacje w krokach i wartość każdego kroku.
- `npm run check` przechodzi: Astro i TypeScript bez błędów ani ostrzeżeń, lint, testy i build.
- Kontrast sprawdzono dla białego tekstu na akcencie `#1D4ED8` (6,70:1), głównego tekstu na tle `#DBEAFE` (12,72:1) i tekstu pomocniczego na tym tle (5,08:1).

## Nie sprawdzono

- Ręcznego klikania strony w przeglądarce. Nie było dostępnego narzędzia przeglądarki. Build wygenerował stronę Ułamków z wyspą `Exercise`, jej trzema typami oraz pustym stanem.

## Decyzje i pytania

- Kolor niebieski pozostaje próbą do decyzji Pawła, zgodnie z opisem w tabeli `docs/ui-design.md`.
- Brak nowych pytań. Generatory i ich zakresy wynikają z `docs/content.md`.

## Dziennik commitów

- `885497c715b4c1bb65232906c96e8de3d73028b7` | Zapisuj mnożenie w LaTeX jako cdot | `npm run check` przeszło.
- `01b92ff6b06ecf5c64a9a6adeb8b2595023dea85` | Popraw kroki kolejności działań | `npm run check` przeszło.
- `0924a55c375c42687801680546acc2c00c0a19b0` | Ogranicz liczbę w generatorze poziomu 2 | `npm run check` przeszło.
- `6a2ff5a0454e0d72cee7f8989704469f37c9b82b` | Uprość główne akcje ćwiczeń | `npm run check` przeszło.
- `d6c210ed9ba5aba8647cb4fdddb36ce8a6c82540` | Wypróbuj niebieski kolor akcentu | `npm run check` przeszło.
- `7c13a9059944b0f704cc4e9919fd16f387527343` | Pobieraj poziomy ćwiczeń z tematu | `npm run check` przeszło.
- `399dfaf860345bbd5106469aeb30d73de064e925` | Dodaj arytmetykę ułamków całkowitych | `npm run check` przeszło.
- `f08d57624fe94ae99be9d0b49c54bc8da8c08456` | Dodaj generatory ułamków poziomów 1 do 3 | `npm run check` przeszło.
- `9767802ea10ffbe533fc775d5ab78686b81927fe` | Zachowaj formę podczas losowania ułamków | `npm run check` przeszło.
- `a513716ad5efc88b42d0c9cafca3ba8572863726` | Sprawdź ćwiczenia dla tematu ułamków | `npm run check` przeszło.
- `f847de6b3d3c6ffeefa199ae79451c3853946199` | Odhacz kryteria Etapu 3 | `npm run check` przeszło.
