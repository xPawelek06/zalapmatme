# Etap 10: Kalendarz i czas, druga partia uwag Pawła (2026-12-18)

Gałąź `etap-10-kalendarz-poprawki-2`, bez pusha i bez merge. Opis zmian w `docs/content.md`, „Poprawki Pawła 2026-12-18, druga partia”.

## Co zrobione (punkty zlecenia)
1. Pory dnia 3 + 3 (telefon 2 × 3), podpisy w dwóch liniach, 16 px.
2. Plan dnia: kafelki 48 px, 18 px, kółko 30 px; 8 zajęć z „Sprawdź” na jednym ekranie.
3. `week()` w dwóch układach (komputer 4 + 3, telefon 3 + 3 + 1), napisy min. 14 px na telefonie; kafelki `DayGame` 4 + 3 (telefon 3 kolumny).
4. Blok „Skróty dni”. 5. Pasek 7 skrótów w „Przedwczoraj i pojutrze”. 6. Pasek w „Za 10 dni”.
7. Szare wskazówki ucznia na głównym zegarze, legenda i wytłumaczenie pod zegarem, wskazówek nie da się ruszyć.
8. Ćwiczenia lekcji 8: poziomy 1 i 2 z wyborem, 3 z wpisywaniem (`mixedLevels`, `MixedExercise.tsx`).
9. Nowe „Na co uważać” (Godziny i minuty). 10. Południe i północ. 11. Usunięta „Zabawa bez ekranu” (Godziny i minuty).
12. Powiększanie zegarów w wyjaśnieniach (`<dialog>`). 13. Liczby z tarczy `[4|tarcza]`.
14. Ćwiczenia lekcji 9 (łatwy z zegara, średni z tekstu, trudny co do minuty, komunikat o + 12).
15. Pola „godzina : minuty” bez dopisków, ciemniejsze ramki wszystkich pól.
16–17. Zdania w „Skoki po osi czasu” i „Kiedy trzeba zacząć?”. 18. Usunięta „Zabawa bez ekranu” (Upływ czasu).
19. Zabawa „Która godzina będzie?” zamiast ruchomego zegara (wspólny `ClockPlay`, logika w `clock-game.ts`).
20. `storyLength`: jedno pole „minuty” poniżej godziny, inaczej „godziny” i „minuty”.
21. Dokumentacja (`docs/content.md`, ten raport).
22. Mapa kodu `docs/mapa-kodu.md` i sekcja w `AGENTS.md`.
23. Ruchomy zegar inny w każdej lekcji: słowami, cyframi co do minuty (`howToSetDigits`), „za…”, mieszany w powtórzeniu.

## Kontrole (końcowe, po ostatniej zmianie kodu)
Zob. sekcja „Wyniki” poniżej.

## Decyzje podjęte samodzielnie
- `week()` zwraca dwa rysunki w jednym `<div class="week">` (CSS pokazuje jeden), bo jeden rysunek SVG nie umie zmienić liczby kolumn. Test telefonu w `zerowka.e2e.ts` pomija ukryte rysunki.
- Kolejność złych odpowiedzi poziomu 2 lekcji 8 (zamienione wskazówki, godzina o 1 większa, minuty jako liczba z tarczy).
- Poziom 3 lekcji 8 w lekcji 12 (powtórzenie) jest zamieniany na wybór (`asChoice`).
- Liczby 1–12 na tarczy: kolor `#0B1220`, rozmiar 21, cienki obrys (fonty mają max. grubość 700); w tekście ten sam kolor i krój.
- W oknie powiększenia dopisałem zdanie „Policz małe kreski: jedna kreska to 1 minuta.” (poza listą, do wycięcia jednym wierszem w `KidLesson.astro`).
- Szare wskazówki są węższe od poprawnych, więc poprawna wskazówka leżąca dokładnie na szarej zasłania ją całkiem.
- Poziom łatwy lekcji 9 losuje przed południem 6:00–11:55, po południu 13:00–17:55, wieczór 18:00–21:55; poziom trudny te same godziny z każdą minutą.
- „Godziny i minuty”: ok. 70% minut spoza wielokrotności 5, godziny po połowie z 1–12 i z 13–21.

## Inne pomysły (nie robione)
- Ruchome zegary w Zerówce i klasach 4–8 nie mają zoomu; zoom dałby się włączyć dla wszystkich działów jedną zmianą warunku `zoomable`.
- Dźwięk albo drobna animacja przy poprawnym ustawieniu zegara.
- Test kontrastu CSS w Vitest wymaga `@types/node` (nie ma go w stosie), więc kontrast ramki sprawdza e2e.
