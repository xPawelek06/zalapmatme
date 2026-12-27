# Mapa kodu Załap Matmę

> Spis, żeby przy małych poprawkach nie czytać całego repo. Aktualna po etapie 11 (`docs/raporty/etap-11.md`), 2026-12-22.
> Zmieniasz, dodajesz, usuwasz albo przenosisz plik lub ważny eksport: popraw tę mapę w tym samym commicie.
> Eksporty z jednym słowem opisu, szczegóły w kodzie i komentarzach nad funkcjami.

## Gdzie szukać czego
- Spis działów i lekcji (adresy, poziomy, typy zadań): `src/data/topics.ts` (Ułamki, Potęgi, Procenty, zbiór `topics`), `src/data/zerowka.ts`, `src/data/klasy13.ts` (Kalendarz i czas), `src/data/k13/index.ts` (pozostałe działy klas 1–3).
- Teksty lekcji klas 1–3: `src/data/klasy13-tresc.ts` (Kalendarz i czas), `src/data/k13/*.ts`, `src/data/zerowka-tresc.ts` (Zerówka, typy `KidBlock`/`KidContent`). Układ strony tych lekcji: `src/components/lessons/KidLesson.astro`.
- Teksty lekcji klas 4–8: `src/components/lessons/*.astro` (po jednym pliku na lekcję), Procenty i Wyrażenia algebraiczne: `src/data/procenty-tresc.ts`, `src/data/wyrazenia-tresc.ts` + wspólny układ `DataLesson.astro`. Przykłady do wyjaśnień: `src/data/examples/`.
- Generatory zadań: `src/generators/<dział>/`, rejestr `src/generators/index.ts` (`inputGenerators`, `generateInputTask`), obrazkowe `src/generators/zerowka/index.ts` (`pictureLevels`, `generatePictureTask`).
- Rodzaje ćwiczeń i poziomy: wpisywanie `LessonExercise.tsx` + `CheckTask.tsx`, wybór `PictureExercise.tsx` + `PictureTaskView.tsx`.
- Zabawy na ekranie: plan dnia `PlanDay.tsx` (+ `lib/plan-day.ts`), dni tygodnia `DayGame.tsx` (+ `lib/day-game.ts`), ruchomy zegar i „Która godzina będzie?” `ClockPlay.tsx` (+ `lib/clock-game.ts`).
- Zegary, osie czasu, słowa do godzin, wyjaśnienia „jak ustawić”: `src/lib/clock.ts`. Rysunki dla dzieci (rzeczy, kratki, napisy): `src/lib/kid-pictures.ts`, tydzień `week()`: `generators/zerowka/kalendarz.ts`.
- Kolory i style: tokeny `src/styles/tokens.css`, lekcje i ćwiczenia `lesson.css`, klasy 1–3 i zabawy `kids.css`. Kolorowe słowa w tekście: `lib/colored-text.ts`.
- Testy: `tests/` (Vitest, `npm test`), klikane `e2e/` (Playwright, `npm run e2e`). Publikacja: `.github/workflows/deploy.yml` (GitHub Pages). Specyfikacja: `docs/`.

## Chcesz zmienić X, idź do Y
- Samodzielne strony z zadaniami poza spisem, wysyłane linkiem: `public/zadania/{pierwiastki,figury,ulamki}/index.html` (fonty w `public/zadania/fonts/`). Pliki generowane poza repo, nie poprawiaj ich ręcznie.
- Lekcja sprawdzona przez Pawła (otwarta dla każdego, bez dopisku): dopisz adres w `src/data/sprawdzone.ts` (`reviewed`). Tam też skrót hasła do reszty (`PASSWORD_HASH`). Zasłona: `components/Blokada.astro`, zapamiętanie otwarcia: `BaseLayout.astro`, testy: `e2e/blokada.e2e.ts`, `tests/data/sprawdzone.test.ts`.
- Tekst wyjaśnienia lub „Na co uważać” w lekcji klas 1–3: `klasy13-tresc.ts` (`blocks`, `careful`), liczba z tarczy: `[4|tarcza]`, kolorowe słowo: `[wtorek|fiolet]`.
- Polecenie, odpowiedzi albo zakres liczb zadania: generator danej lekcji (`generators/klasy13/{kalendarz,zegar,czas,powtorzenie}.ts`), typ `klasy13-czas-l<lekcja>-<poziom>`.
- Który poziom wybiera, a który wpisuje: `src/data/klasy13.ts` (`inputLevels`, `pictureLevels`).
- Komunikat po złej odpowiedzi w polach: `CheckTask.tsx` (`VerdictView`), typowa pomyłka z własnym komunikatem: pole `almost` w `generators/input-task.ts`.
- Kroki do przeklikiwania w lekcji opisanej danymi: `steps` w sekcji (`wyrazenia-tresc.ts`), w zadaniu: `line` w `InputStep`. Dwie kolumny „pasuje / nie pasuje”: `compare`.
- Wpisywanie w dowolnej kolejności: `anyOrder`, uwaga tylko po błędzie: `hintField`, ramki w poleceniu po rozwiązaniu: `markedPrompt` (`InputTask`, sprawdza `checkFields`).
- Kroki zadań z ułamków: `play([tytuł, tekst, linia, rysunek])` w `generators/input-task.ts`, wspólne kroki (wspólny mianownik, skracanie, liczba mieszana) w `ulamki-lekcje/shared.ts`.
- Wygląd ramek pól do wpisania: `--color-input-border` w `tokens.css`, układ „godzina : minuty”: `lesson.css` (`.fields.division`).
- Wygląd i zachowanie ruchomego zegara (szare wskazówki, przyciski): `ClockPlay.tsx`, `faceBody` w `lib/clock.ts`, style `.clock-*` w `kids.css`.
- Powiększanie zegara (okno `<dialog>`, wyjaśnienia i ćwiczenia Kalendarza i czasu): `KidLesson.astro` (skrypt na dole), w ćwiczeniach `exercise/ZoomPicture.tsx`, style `.zoom-*` w `kids.css`.
- Nowa lekcja w dziale: wiersz w spisie (`klasy13.ts` itp.), treść, generatory, wpis w `inputGenerators` albo `pictureLevels`, test.

## Korzeń
- `astro.config.mjs`, `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`, `playwright.config.ts` (e2e buduje stronę i startuje podgląd na porcie 4325).
- `AGENTS.md` (zasady dla agenta), `README.md`, `docs/` (plan, architektura, treści, UI, rozwój, `raporty/etap-N.md`).

## src/pages, layouts
- `pages/index.astro` (lista działów, zwinięta przy wejściu; po powrocie z lekcji otwiera jej klasę i dział, klucz w `lib/last-lesson.ts`, zapis w `BaseLayout.astro`, testy `e2e/powrot.e2e.ts`), `pages/tematy/[slug]/[lesson].astro` (strona lekcji: wyjaśnienie + ćwiczenia, wybiera komponent ćwiczeń), `pages/tematy/` (strony tematów), `pages/podglad/index.astro` (podgląd typów zadań), `pages/404.astro`.
- `layouts/BaseLayout.astro`: wspólny układ strony.

## src/data
- `topics.ts`: `Topic`, `Lesson` (`inputLevels`/`pictureLevels`), `topics`, listy lekcji Ułamków, Potęg i Procentów.
- `klasy13.ts`: `timeTopic` (12 lekcji Kalendarza i czasu). `zerowka.ts`: lekcje Zerówki. `k13/`: działy klas 1–3 (`k13Content`, `k13PictureLevels`, `k13InputGenerators`).
- `curriculum.ts`: spis klas na stronie głównej. `paths.ts`: ścieżki tematów. `examples/`: przykłady kroków do wyjaśnień.

## src/generators
- `index.ts`: `generateTask`, `generateInputTask`, `inputGenerators`, `hasGenerators`. `input-task.ts`: `InputTask`, `InputField` (num, frac, int, power, root, sci, text, mixed, dec, expr, choice), `checkField`, `FieldResult`.
- `zerowka/picture-task.ts`: `PictureTask`, `checkChoice`, pomocnicze losowanie (`pick`, `shuffle`, `sample`, `range`, `textOptions`). `zerowka/*.ts`: lekcje Zerówki, `zerowka/kalendarz.ts`: `week`, `DAYS`, `year`.
- `klasy13/`: `kalendarz.ts` (lekcje 1–6, `partOf`, `DAY_PARTS`), `zegar.ts` (7 i 8: `clockLessons`), `czas.ts` (9–11: `timeLessons`), `powtorzenie.ts` (12: `reviewLesson`), `index.ts` (`timePictureLevels`).
- `ulamki/`, `ulamki-lekcje/`, `potegi/`, `potegi-lekcje/`, `kolejnosc-dzialan/`, `procenty/`: generatory starszych działów (`level1–3.ts`, `shared.ts`, po jednym pliku na lekcję).

- `wyrazenia/`: `wyrazenia.ts` (4 lekcje, `algebraGenerators`, `checks`, `algebraPools`), `opisy.ts` (historie: `STORIES` pierwsza runda, `STORIES_2` podobne na drugą).

## src/components
- `exercise/`: `CheckTask` (pola, werdykt, kroki), `StepPlayer` (kroki do przeklikiwania: w lekcjach pole `steps`, w zadaniach kroki z `line`), `LessonExercise`, `PictureExercise`, `PictureTaskView`, `ZoomPicture`, `Exercise` (stare tematy), `ReadFraction` (czytanie ułamków, lekcja 1), `Divisibility` (cechy podzielności, lekcja 4), `ReadDecimal` (czytanie dziesiętnych, lekcja 6), `PickExample` (wybór przykładu, lekcja 9), `ShiftComma` (przesuwanie przecinka, lekcja 10), `StepVisual`, `Uwaga`, `ClockPlay`, `PlanDay`, `DayGame`.
- `lessons/`: `KidLesson.astro` (klasy 1–3), pozostałe jedna lekcja na plik, `Definicja`, `Kroki` (przykład do przeklikania + „Na co uważać”), `SprawdzSie` (karty „Zadanie 1, 2…”), `Recipe`. Ogólne: `LessonList`, `TopicPath`, `OrderGraph`, `Uwaga.astro`.

## src/lib
- `clock.ts`: `at`, `faceBody`/`clock` (zegar, `ghost`), `display`, `timeline`, `spoken`, `official`, `howToSet`, `howToSetDigits`, `dayPart`, `lasting`. `clock-game.ts`: `drawQuestion`, `explainOf`, `drawWords`, `drawDigits`.
- `kid-pictures.ts`: `boxes`, `text`, `svg`, `TONES`, rysunki rzeczy. `colored-text.ts`: `colorParts`, `plainText`. `day-scenes.ts`/`day-photos.ts`: sceny pór dnia. `dates.ts`: daty, rzymskie, kostki dłoni.
- `plan-day.ts`, `day-game.ts`: logika zabaw. `divisibility.ts`: cechy podzielności. `decimal-steps.ts`: `readingSteps`, `shiftSteps`, `decimalWords`, `readTyped`. `fraction*.ts` (`pizza`, `picturesRow`, `denominatorReason`), `decimal.ts`, `answers.ts`, `lesson-text.ts` (`lessonText`), `uwaga.ts`, `path-state.ts`, `random.ts` (`createRandom`).

- `algebra.ts`: `sum`, `reduceTerms`, `parseExpression` (odpowiedź ucznia „3x − 5y”), `sameExpression`. `patterns.ts`: `PATTERNS` i `PATTERNS_2` (po 20 wzorków), `patternSvg`, `squaresInColors`.
- `marks.ts`: `markText` (też ułamki w kolorach „{{*3/4}}”), `markedSum`, `unmark` (kolorowe ramki wyrazów „[k1|3x]”, kolory `.tm.k0`–`.k4` w `lesson.css`). `task-queue.ts`: `taskQueue`, `variantOf` (zadania bez powtórek, pule w `taskPools` w `generators/index.ts`).

## tests i e2e
- `tests/generators/`: jeden plik na dział (`klasy13.test.ts` to Kalendarz i czas, wartości liczone osobno od generatora). `tests/lib/`: zegary, zabawy, kolory, sceny. `tests/data/`: spis lekcji.
- `e2e/`: `lekcje` (każda lekcja, poziomy), `zerowka` (obrazkowe), `kalendarz-zabawy`, `ruchomy-zegar` (zegar, zabawa, zoom), `krok-po-kroku`, `ulamki-zabawy` (klikane elementy lekcji 6, 9, 10), `powrot`, `wyrazenia` (przeklikiwanie, ramki, komunikaty); `helpers.ts`.
