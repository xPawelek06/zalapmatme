# Raport: Etap 6, Kalendarz i czas (klasy 1–3), 2026-12-14

Gałąź `etap-6-kalendarz`, zrobił Claude Code. Opublikowane 2026-12-14 na prośbę Pawła, odbiór w pt. 18.12 na żywej stronie.

## Co zrobione
1. 12 lekcji działu „Kalendarz i czas” ze spisu klas 1–3: wyjaśnienie, zabawa bez ekranu, „Na co uważać”, 3 poziomy zadań.
2. Ruchomy zegar (`ClockPlay.tsx`): przeciąganie wskazówek, przyciski i zadanie „Ustaw zegar”.
3. Zegar wskazówkowy, elektroniczny i oś czasu rysowane w `src/lib/clock.ts`.

## Jak sprawdzone
- `tests/generators/klasy13.test.ts`: 500 zadań na poziom. Godziny z kątów wskazówek, daty przez wbudowany `Date`, rachunki w krokach i w treści lekcji liczone osobno.
- Celowo zepsute „wpół do”: 3 testy nie przeszły, czyli test łapie błąd.
- Playwright: każda lekcja na komputerze i na 360 px, ruchomy zegar osobno.
- Zrzuty ekranu wybranych lekcji (4, 5, 8, 9, 10).

## Nie sprawdzone
- Prawdziwy telefon i tablet (przeciąganie palcem), czytnik ekranu.
- Czy teksty są zrozumiałe dla trzecioklasisty. Uwagi „Na co uważać” są bez źródła.
