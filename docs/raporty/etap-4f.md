# Raport Etapu 4f (2026-12-12, Claude Code)

Pozostałe lekcje działu Ułamki: 3–10 i 12. Robione naraz, bez makiet, na prośbę Pawła.

## Co zrobione
1. Dziewięć stron lekcji w `src/components/lessons/`. Wspólne klocki: `Definicja.astro` (definicja i „Prościej”), `Recipe.astro` (kroki), `lessonText` (ułamki, ułamki z działaniem, pogrubienie).
2. Generatory `ulamki-l3-1` … `ulamki-l12-3` (bez 11) w `src/generators/ulamki-lekcje/`, wspólne funkcje w `shared.ts`, ułamki dziesiętne liczone na liczbach całkowitych w `src/lib/decimal.ts` (bez błędów typu 0,1 + 0,2).
3. Pole `dec` i komunikat „Wartość jest dobra, ale zapis nie jest taki, jak w poleceniu”.
4. Rysunek `gridSvg` (kwadrat 100 pól, prostokąt do mnożenia).
5. Działania w tekście nie łamią się w połowie na końcu wiersza (także w lekcjach 1 i 2).
6. Lekcja 2, poziom 2: samo pole na ułamek.
7. Galeria `/podglad/` pokazuje wszystkie nowe poziomy z numerem i nazwą lekcji.

## Jak sprawdzone
- `tests/generators/lekcje3-12.test.ts` ma własną arytmetykę i czyta liczby z tekstów dla ucznia: 1000 zadań na poziom, wszystkie równości i nierówności w krokach i podpowiedziach, odpowiedzi liczone z treści polecenia, odmiana, limity. Ten sam kalkulator sprawdza rachunki w treści dziewięciu lekcji.
- Celowo zepsute rozszerzanie ułamka: 7 testów nie przeszło, czyli test łapie zły rachunek.
- Zrzuty ekranu każdej lekcji na komputerze i na szerokości 390 px. Poziomy 2 i 3 przeklikane skryptem (zła odpowiedź, rozwiązanie), bez poziomego przewijania.

## Decyzje do potwierdzenia przez Pawła
- Dobra wartość w innej postaci nie jest uznana, ale ma osobny komunikat.
- Lekcja 12 nie losuje zadań z lekcji 11 (inny wygląd ćwiczenia).

## Nie sprawdzone
- Prawdziwy telefon i czytnik ekranu.
