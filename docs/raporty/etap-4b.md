# Raport Etapu 4b

## Dziennik commitów

- `13e9eaf` Dodaj typy danych wizualizacji kroków. `npm run check` przeszło.
- `c0163b3` Renderuj adnotacje wizualne kroków. `npm run check` przeszło.
- `5adb788` Dodaj długie działania i metodę równoległą. `npm run check` przeszło.
- `7f959cc` Dodaj formy mnożenia i ułamków mieszanych. `npm run check` przeszło.
- `5133354` Usuń LaTeX z podpowiedzi ułamków. `npm run check` przeszło.
- `67fde81` Sprawdź niezależnie wizualizacje ułamków. `npm run check` przeszło.
- `9369755` Pokaż historię po każdym kroku. `npm run check` przeszło.
- `58cd91a` Dodaj stopkę z logo i prawami autorskimi. `npm run check` przeszło.
- `259558d` Pokaż wszystkie sposoby w galerii. `npm run check` przeszło.
- `4a80bf6` Dodaj ścieżki i przykłady tematów. `npm run check` przeszło.
- `29f7c47` Popraw liczby i limity kroków ułamków. `npm run check` przeszło.
- `5ec39ea` Wymagaj wizualizacji w każdym kroku. `npm run check` przeszło.

Do testów komponentu dodano `@vitejs/plugin-react` oraz `vitest.config.ts`. Plugin jest narzędziem deweloperskim potrzebnym do renderowania JSX w Vitest.

## Do sprawdzenia w przeglądarce

- `/tematy/kolejnosc-dzialan/`: w sekcji „Wyjaśnienie” przełącz „Prosty”, „Trudny” i „Trudny, szybciej”, następnie przejdź krokami do wyniku.
- `/tematy/ulamki/`: przełącz wszystkie sześć przykładów, sprawdź listy NWW, skracanie na krzyż, a następnie przejdź wstecz i dalej.
- `/podglad/#kolejnosc-1`, `/podglad/#kolejnosc-2`, `/podglad/#kolejnosc-3`: sprawdź przykłady 1–30, sposoby rozwiązania, plakietki stopni i wizualizacje.
- `/podglad/#ulamki-1`, `/podglad/#ulamki-2`, `/podglad/#ulamki-3`: sprawdź przykłady 1–30, listy, mnożniki, skracanie na krzyż i wszystkie sposoby.

Kontrola wizualna w prawdziwej przeglądarce nie została wykonana. Dostępna kontrola to `npm run check`, w tym statyczny build.

## Różnice względem specyfikacji i praca niedokończona

- Kontroli wizualnej w prawdziwej przeglądarce nie wykonano. Wskazane wyżej ścieżki i czynności są checklistą do ręcznego odbioru.
- Generatory zachowują własne formatowanie kroków i różnią się kolejnością commitów od kolejności punktów zlecenia. Każdy punkt był kontrolowany osobno przed commitem, a końcowy `npm run check` przechodzi.
- Testy przykładów przekształcają mockupowe zapisy do danych `StepVisual`; treści zdań i tytuły są zachowane. Fragmenty źródłowe mockupów pozostają w plikach danych jako `mockupExamples`, a eksport `examples` używany przez widoki ma format `StepVisual`.
- Decyzje: źródłowe przykłady pozostają w repo jako dosłowne dane mockupów, a widoki korzystają z ich przekształcenia do `StepVisual`; ścieżka tematu, ćwiczenia i galeria renderują wspólnym komponentem React. `docs/pytania.md` nie zawiera nowych pytań dla Etapu 4b; pytania z Etapu 1 mają zapisane odpowiedzi.
- Nie zmieniono specyfikacji ani zakresu Etapu 5. Etap 5 nie został rozpoczęty.
- `43db696` Odnotuj postęp Etapu 4b. `npm run check` przeszło.
- `ea1613f` Dodaj długie formy ułamków z potęgami. `npm run check` przeszło.
- `7399b2d` Użyj wspólnego obrazka w ścieżkach tematów. `npm run check` przeszło.
- `8b0c22c` Uzupełnij raport Etapu 4b. `npm run check` przeszło.
- Kontrola końcowa: `npm run check` przeszło, 7 plików testowych i 18 testów; Astro check bez błędów, ostrzeżeń i podpowiedzi; statyczny build utworzył 7 stron. W zbudowanym HTML nie ma `matma ·` ani `matma.`; w `src` i `tests` nie ma `StepIllustration`.
