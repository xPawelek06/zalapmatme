# Gotowe cele dla Codexa (`/goal`)

Wklejasz jeden cel naraz, w folderze `E:\HomeProjects\matma`. Następny dopiero po
review (`docs/review.md`). Gdy skończy się limit: po odnowieniu `/goal resume`.
Postęp: `/status`.

## Etap 1
```
/goal Zrealizuj Etap 1 z docs/plan.md (szkielet strony). Najpierw przeczytaj AGENTS.md i wszystkie pliki w docs/, a wygląd strony głównej, nagłówka i stopki odtwórz według docs/mockups/glowna.html. Trzymaj się ich dokładnie; czego brakuje, zapisz w docs/pytania.md zamiast zgadywać. Commit po każdej funkcji. Gotowe, gdy wszystkie kryteria Etapu 1 są odhaczone, npm run check przechodzi, a raport jest w docs/raporty/etap-1.md. Nie zaczynaj Etapu 2.
```

## Etap 2
```
/goal Zrealizuj Etap 2 z docs/plan.md (silnik ćwiczeń + kolejność działań). Przeczytaj AGENTS.md, docs/architecture.md, docs/content.md (temat Kolejność działań) i docs/ui-design.md (widok tematu, Ćwiczenia). Wygląd i zachowanie ćwiczeń odtwórz według docs/mockups/temat.html. Pracujesz bez nadzoru: obowiązuje sekcja „Praca bez nadzoru” z AGENTS.md (gałąź etap-2, dziennik po każdym commicie, nie pytasz). Najpierw poprawki po Etapie 1: (1) id poziomów w src/data/topics.ts na nazwy z docs/content.md (kolejnosc-1, kolejnosc-2, kolejnosc-3); (2) odpowiedzi z docs/pytania.md: site domyślnie https://xpawelek06.github.io, base /zalapmatme, link „O stronie” usunięty z nawigacji. Gotowe, gdy kryteria Etapu 2 są odhaczone, testy 1000 ziaren na poziom z niezależnym ewaluatorem przechodzą, npm run check przechodzi, raport w docs/raporty/etap-2.md. Nie zaczynaj Etapu 3.
```

## Etap 3
```
/goal Zrealizuj Etap 3 z docs/plan.md (ułamki). Przeczytaj AGENTS.md, docs/content.md (Styl tłumaczenia, temat Ułamki) i docs/ui-design.md. Pracujesz bez nadzoru: obowiązuje sekcja „Praca bez nadzoru” z AGENTS.md (gałąź etap-3 z main, dziennik po każdym commicie, nie pytasz). Najpierw poprawki po review Etapu 2, każda osobnym commitem: (1) mnożenie w LaTeX zawsze jako \cdot, nie znak ·, w zadaniach i krokach; (2) kroki kolejności działań według „Stylu tłumaczenia”: jeden krok to jedno działanie, w kolejności nawias, potęga, mnożenie i dzielenie od lewej, dodawanie i odejmowanie; etykieta mówi co i dlaczego (np. „Najpierw mnożenie, bo ma pierwszeństwo przed dodawaniem”), ten sam typ kroku ma tę samą etykietę; bez zdania o sprawdzaniu, jeśli krok go nie pokazuje; dodaj test, że wartość każdego kroku równa się wynikowi; (3) poziom 2, forma a · b : c: a w zakresie 2–20; (4) przyciski ćwiczenia: zawsze jeden główny przycisk (akcent), czyli następny krok ucznia: bez zadania „Losuj zadanie”; przy zadaniu „Pokaż wynik” pod zadaniem; po wyniku „Pokaż rozwiązanie” i drugorzędny „Następne zadanie”; po rozwiązaniu główny „Następne zadanie”; „Inne zadanie” jako mały link w rogu karty zadania; opisz to w docs/ui-design.md; (5) kolor akcentu na próbę niebieski: --color-accent #1D4ED8, --color-accent-soft #DBEAFE w src/styles/tokens.css i w tabeli w docs/ui-design.md z dopiskiem „test 2026-12-09, do decyzji Pawła”, kontrast tekstu min. 4,5:1; (6) wyspa Exercise bierze poziomy z danych tematu (src/data/topics.ts), bez kolejności działań na sztywno. Potem Etap 3. Generatory tylko według specyfikacji, drugi sposób tylko tam, gdzie jest opisany. Gotowe, gdy kryteria Etapu 3 są odhaczone, npm run check przechodzi, raport w docs/raporty/etap-3.md. Nie zaczynaj Etapu 4.
```

## Etap 4
```
/goal Zrealizuj Etap 4 z docs/plan.md (kroki z obrazkiem, logo, graf, galeria). Przeczytaj AGENTS.md, docs/ui-design.md (Tokeny, Logo i nagłówek, Kroki z obrazkiem, Graf kolejności działań, Galeria podglądu) i docs/content.md (Zasady wspólne dla generatorów, tematy Kolejność działań i Ułamki). Wygląd odtwórz według docs/mockups/kroki-ulamki.html, docs/mockups/kolejnosc-graf.html i docs/mockups/logo/ (otwórz je i przeczytaj ich kod, liczby i teksty w krokach z mockupów są wzorem). Pracujesz bez nadzoru: obowiązuje sekcja „Praca bez nadzoru” z AGENTS.md (gałąź etap-4 z main, dziennik po każdym commicie, nie pytasz). Najpierw poprawki po review Etapu 3, każda osobnym commitem z testem: (1) „Uważaj” zawsze na liczbach z danego zadania, dla wszystkich typów zadań, błędny wynik tylko gdy sensowny; test: hint nie jest stałym tekstem, zawiera liczby zadania; (2) kroki ułamków pokazują liczby: krok NWW z definicją i wielokrotnościami („NWW(4, 7) = 28”), rozszerzanie z mnożnikami („28 : 4 = 7, więc pierwszy ułamek mnożysz przez 7”), skracanie z liczbą („dzielisz przez 6”), zamiana liczby mieszanej z rachunkiem („2·9 + 1 = 19”); test: żaden krok nie zawiera „tę samą liczbę” ani „NWW równemu”, krok rozszerzania zawiera oba mnożniki; (3) mnożenie i dzielenie: sposób 1 zawsze z krokiem „Sprawdź, czy da się skrócić na krzyż” (także gdy nic się nie skraca, wtedy zdanie z liczbami, że tu nic nie skrócisz), sposób 2 „najpierw pomnóż, potem skróć” tylko gdy na krzyż coś się skróciło; (4) dwie liczby mieszane to jeden krok z dwoma rachunkami; (5) wynik całkowity: ostatni krok „4/4 = 1”, nigdy 1/1 w zapisie; (6) wzory bez pionowych pasków przewijania. Potem w tej kolejności, każda rzecz osobnymi commitami: kolor śliwkowy (tokeny) i logo łapka z faviconem; przeglądarka kroków z obrazkiem dla kolejności działań i ułamków (generatory zwracają dane adnotacji, nie HTML; test: każdy krok ma dane obrazka, a liczby w adnotacjach zgadzają się z zapisem kroku); graf „schody” z przykładem na stronie kolejności działań; galeria /podglad/. Generatory tylko według specyfikacji. Gotowe, gdy kryteria Etapu 4 są odhaczone, npm run check przechodzi, a raport w docs/raporty/etap-4.md ma listę „Do sprawdzenia w przeglądarce”. Nie zaczynaj Etapu 5.
```

## Etap 4b (poprawki Etapu 4)
```
/goal Zrealizuj Etap 4b z docs/plan.md. Pracujesz dalej na gałęzi etap-4 (nie twórz nowej), obowiązuje sekcja „Praca bez nadzoru” z AGENTS.md (dziennik po każdym commicie w docs/raporty/etap-4b.md, nie pytasz). Przeczytaj AGENTS.md, w docs/ui-design.md sekcje Wzory wyglądu, Tokeny, Kroki z obrazkiem, Ścieżka tematu, Stopka, Galeria podglądu, a w docs/content.md Zasady wspólne dla generatorów oraz tematy Kolejność działań i Ułamki (przepisane 2026-12-10, wygrywają z tym, co jest w kodzie). Otwórz i przeczytaj kod docs/mockups/kolejnosc-graf.html i docs/mockups/ulamki-sciezka.html: ich const examples to dosłowne treści przykładów, a funkcja render to wzór historii kroków. Review Etapu 4 wykazał: obrazek kroku był kopią wzoru KaTeX bez adnotacji, a test porównywał pole z polem, z którego je skopiowano; kroki kolejności działań i mnożenia ułamków bez liczb; surowy LaTeX w „Uważaj”; stopka „matma”. Kolejność pracy, każda pozycja osobnym commitem z testem: (1) typy StepVisual i VNode dokładnie jak w docs/ui-design.md w src/generators/visual.ts, usuń StepIllustration i jego testy; (2) komponent StepVisual z adnotacjami box, mul, cross, cutN/cutD, list, pow, neg według mockupów; (3) generatory kolejności działań: wszystkie kroki poziomów 1–3 z box i stage, zdania na liczbach, nowy poziom 3 z formami i limitami, sposób 2 „Kilka części naraz” według algorytmu z docs/content.md; (4) generatory ułamków: nowe formy poziomów 1–3, wszystkie rodzaje kroków z listy w docs/content.md z adnotacjami (krok NWW pokazuje wyjściowe ułamki, nie rozszerzone), limity liczb, dzielenie dopiero od poziomu 2; (5) hint jako zwykły tekst bez LaTeX, nowy hint −a² z porównaniem do (−a)²; (6) testy niezależne: własny ewaluator i własna arytmetyka ułamków w tests/, wartość każdej linii visual.line równa answer, box.result równy wartości box.body, mul, cross i list liczone w teście, a nie przepisane z generatora, zakazane zdania, limity, 1000 ziaren na każdy typ i każdy sposób; (7) przeglądarka kroków: historia jako stan po kroku bez powtórzeń, plakietka „Stopień N”, lista „Pokaż wszystkie kroki naraz” z tym samym StepVisual; (8) TopicPath i przykłady z mockupów na stronach kolejności działań i ułamków zamiast schodów (dane w src/data/paths.ts i src/data/examples/), zakładki z samymi tytułami; (9) stopka; (10) galeria /podglad/ pokazuje wszystkie sposoby z nowymi obrazkami. Gotowe, gdy kryteria Etapu 4b w docs/plan.md są odhaczone, npm run check przechodzi, a raport w docs/raporty/etap-4b.md ma listę „Do sprawdzenia w przeglądarce” (adres + co kliknąć) i wypisane, czego nie zrobiłeś albo zrobiłeś inaczej niż spec. Nie zaczynaj Etapu 5.
```

## Etap 5
```
/goal Zrealizuj Etap 5 z docs/plan.md (potęgi). Przeczytaj AGENTS.md i docs/content.md (temat Potęgi). Gotowe, gdy kryteria Etapu 5 są odhaczone, npm run check przechodzi, raport w docs/raporty/etap-5.md. Nie zaczynaj Etapu 6.
```

## Etap 6
```
/goal Zrealizuj Etap 6 z docs/plan.md (pierwiastki). Przeczytaj AGENTS.md i docs/content.md (temat Pierwiastki). Testy ze sprawdzeniem odwrotnym. Gotowe, gdy kryteria Etapu 6 są odhaczone, npm run check przechodzi, raport w docs/raporty/etap-6.md. Nie zaczynaj Etapu 7.
```

## Etap 7
```
/goal Zrealizuj Etap 7 z docs/plan.md (wyjaśnienia jako szkice). Przeczytaj AGENTS.md i docs/content.md (sekcja Wyjaśnienia). Każde wyjaśnienie i wzór z reviewed: false, tylko punkty, definicje, wzory, przykłady i pułapki z docs/content.md, bez nowych treści matematycznych. Wygląd według docs/mockups/temat.html. Gotowe, gdy kryteria Etapu 7 są odhaczone, npm run check przechodzi, raport w docs/raporty/etap-7.md. Nie zaczynaj Etapu 8.
```

## Etap 8
```
/goal Zrealizuj Etap 8 z docs/plan.md (publikacja). Przeczytaj AGENTS.md, docs/ui-design.md (Dostępność) i docs/development.md. Nie pushuj i nie twórz repozytorium zdalnego: przygotuj workflow i listę kroków dla Pawła. Gotowe, gdy kryteria Etapu 7 są odhaczone, npm run check przechodzi, raport w docs/raporty/etap-8.md.
```
