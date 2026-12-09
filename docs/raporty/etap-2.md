# Etap 2: Silnik ćwiczeń i kolejność działań

## Co zrobiono

- Dodano deterministyczny generator liczb losowych, typy odpowiedzi i zapis odpowiedzi w LaTeX.
- Dodano rejestr oraz generatory kolejności działań dla poziomów 1, 2 i 3.
- Dodano wyspę React z wyborem poziomu, losowaniem, stopniowym odsłanianiem wyniku i kroków, linkiem z ziarnem oraz kopiowaniem linku.
- Poprawiono identyfikatory poziomów tematu na `kolejnosc-1`, `kolejnosc-2` i `kolejnosc-3`.
- Ustawiono domyślny adres `https://xpawelek06.github.io`, prefiks `/zalapmatme` oraz usunięto link „O stronie” z nawigacji zgodnie z odpowiedziami w `docs/pytania.md`.

## Pliki

`astro.config.mjs`, `src/data/topics.ts`, `src/layouts/BaseLayout.astro`, `src/lib/random.ts`, `src/lib/answers.ts`, `src/generators/index.ts`, `src/generators/kolejnosc-dzialan/`, `src/components/exercise/Exercise.tsx`, `src/pages/tematy/[slug].astro`, `tests/generators/kolejnosc.test.ts`, `docs/plan.md`.

## Kontrole

- Testy sprawdzają 1000 ziaren na każdy poziom niezależnym ewaluatorem wyrażeń. Sprawdzają także powtarzalność ziarna, zakresy i dzielenie bez reszty.
- `npm run check`: typy bez błędów i ostrzeżeń, lint, testy oraz build przeszły.

## Nie sprawdzono

- Ręcznego klikania strony w przeglądarce. W tej sesji nie było dostępnego narzędzia przeglądarki. Build statyczny zakończył się poprawnie.

## Decyzje i rozbieżności

- Ćwiczenia zaczynają się od pustego stanu zgodnie z `docs/ui-design.md`. Makieta pokazuje przykładowe zadanie od razu, lecz dokument widoku określa pusty stan przed pierwszym losowaniem.
- Poziom 1 jest wybrany początkowo. Odpowiada etykiecie „łatwy” i nie ujawnia uczniowi zadania przed naciśnięciem przycisku.
- Generator używa przykładu awaryjnego z treści po 100 nieudanych próbach losowania.

## Pytania

- Brak nowych pytań. Odpowiedzi z Etapu 1 zapisane w `docs/pytania.md` zostały wdrożone.

## Dziennik commitów

- `22b15c247d1e5cc7eb64ad13abc5494b900f4212` | Dodaj silnik ćwiczeń kolejności działań | `npm run check` przeszło.
