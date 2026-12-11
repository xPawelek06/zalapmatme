# Raport Etapu 5 (potęgi)

Wykonał Claude Code 2026-12-10, na prośbę Pawła od razu po Etapie 4c, na gałęzi `etap-4`.

## Co jest
- Generatory `potegi-1`, `potegi-2`, `potegi-3` w `src/generators/potegi/`, każdy krok z `visual` budowanym wprost (bez parsowania tekstu).
  - Poziom 1: a² (2–15), a³ (2–5), 2ⁿ (2–10), (−a)ⁿ, −aⁿ (a 2–5, n 2–3), (p/q)². Kroki: rozpisz jako mnożenie, pomnóż od lewej.
  - Poziom 2: aᵐ · aⁿ i aᵐ : aⁿ (a 2–10). Kroki: rozpisz obie potęgi, policz czynniki, reguła z nazwą.
  - Poziom 3: (aᵐ)ⁿ, (aᵐ)ⁿ · aᵏ, aᵐ · aⁿ : aᵏ (a 2–7, wykładniki 2–6). Kroki: reguła po regule, od lewej.
- Ścieżka tematu w `src/data/paths.ts` (potęga potęgi → mnożenie i dzielenie potęg → wartość potęgi → dodawanie i odejmowanie) i 7 przykładów w `src/data/examples/potegi.ts`. `TopicPath` ma teraz jedną gałąź dla wszystkich tematów.
- Testy `tests/generators/potegi.test.ts`: wynik liczony niezależnie na BigInt z zapisu zadania, limity wykładników, każda forma występuje, każdy krok ma liczbę i obrazek, podpowiedź na liczbach zadania bez LaTeX-a. Testy z `review-4c.test.ts` obejmują też potęgi.

## Różnice względem `docs/content.md`
- Formy wybierane po kolei według ziarna (ziarno 1 → forma 1, 2 → forma 2…), nie losowo. Dzięki temu galeria i kolejne losowania pokazują wszystkie formy.
- Poziom 2: m + n ≤ 9 przy mnożeniu i m − n ≥ 2 przy dzieleniu (spec: m, n 2–9). Przy większych wykładnikach rozpisanie ma kilkanaście czynników, a wynik a¹ wygląda dziwnie.
- Poziom 3: wykładniki 2–6 zamiast 1–6 (a¹ w zadaniu myli), wynik od a² do a²⁴.
- Ścieżki i przykładów dla potęg nie było w specu. Zaprojektowałem je sam według schematu z kolejności i ułamków: do akceptacji Pawła.

## Do sprawdzenia w przeglądarce
- `/tematy/potegi/`: wszystkie 7 przykładów, przejście krokami, podświetlanie kart ścieżki.
- `/tematy/potegi/#cwiczenia`: losowanie na poziomach 1–3, „Pokaż wynik” dla wyniku-potęgi (np. 7⁷).
- `/podglad/`: potęgi poziomy 1–3, ziarna 1–6 (minus przed potęgą, ułamek, rozpisane mnożenie, potęga potęgi).
