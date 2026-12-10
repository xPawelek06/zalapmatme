# Raport Etapu 4c (poprawki po review 4b)

Wykonał Claude Code (decyzja Pawła 2026-12-10: Codex ma mało limitu, a błędy są głównie w wyglądzie). Każda poprawka wyglądu ma zrzut w `docs/raporty/zrzuty-4c/`, a każdy błąd test w `tests/generators/review-4c.test.ts` albo `tests/components/StepVisual.test.tsx`.

## Commity
- `7dd4e38` (1–3, 13): pełny wynik pod ramką (było: sam licznik), potęga z wykładnikiem przy nawiasie, skracanie na krzyż w siatce z makiety, ścieżka ułamków w siatce 3 × 2, zakładki się zawijają, symbol „1½” zamiast „w”.
- `8843629` (4–6, 11–12): wynik „1 1/20” zamiast „11/20”, bez „02/7”, skrócony; etykieta „Wynik” bez powtórzenia; plakietki tylko dla stopni 1–6; naprawione kodowanie `kolejnosc-dzialan/shared.ts`; ramka działania pokazuje „3/7 − 1/7 ⇒ 2/7”; krok „Wyłącz całości” z ramką i zdaniem; dzielenie bez LaTeX-a w tekście, bez zadań typu 1/2 : 1/2.
- `8842cd6` (7–8): −a² ma ostatni krok dodawania, potęga w ramce, liczby ujemne „(−3)” ze znakiem U+2212, krok „naraz” z nowym zdaniem, formy poziomu 3 po kolei według ziarna, bez mnożenia i dzielenia przez 1.
- (9–10): ułamki poziom 3 losowane naprawdę (4 formy, każda z potęgą), krzyż od razu z wynikiem mnożenia, całość zapisywana jako ułamek bez listy wielokrotności 1, poprawione zdanie zamiany liczby mieszanej.

## Różnice względem goalu
- Forma −a² + b·(c − d) nie dostaje sposobu „Kilka części naraz”: według algorytmu z `docs/content.md` (wszystkie części na najniższym stopniu naraz) nie wychodzi tu krócej, więc sposób się nie pokazuje. Zostawione celowo.
- Krok „Sprawdź na krzyż” poprawiony tylko w poziomie 1 (dwie takie same pary). W poziomie 2 te same pary praktycznie nie występują.
- Generatory poziomów 1–2 nadal budują obrazek z tekstu kroku (spadek po Etapie 4b). Działa i test sprawdza wartości ramek, ale przy kolejnym temacie lepiej budować `visual` wprost, jak w poziomie 3.

## Do sprawdzenia w przeglądarce (Paweł)
- `/tematy/ulamki/`: ścieżka 3 × 2, zakładki, przejście wszystkich 6 przykładów.
- `/tematy/kolejnosc-dzialan/`: potęga w przykładzie „Prosty”.
- `/podglad/`: ułamki poziom 3, ziarna 1–8 (różne zadania, krzyż, ramki); kolejność poziom 3, ziarno 5 (−a²).
- Telefon: te same strony w wąskim oknie.
