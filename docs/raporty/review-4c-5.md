# Review Etapów 4c i 5 (2026-12-10)

Niezależny przegląd zmian `ee29aac..etap-4` (5 commitów). Kod nie był poprawiany.

## Jak sprawdzone
- `npm run check` u mnie: 0 błędów typów, lint czysty, 32 testy przechodzą, build 7 stron. Przechodzi.
- `/code-review` na `ee29aac..etap-4`: 5 uwag, każdą sprawdziłem na ziarnach i wpisałem niżej (z moją wagą).
- Zrzut zadań: tymczasowy test w `tests/_tmp/` wypisał ziarna 1–10 każdego typu (kroki, zdania, obrazki, podpowiedzi). Drugi test policzył podejrzane przypadki na ziarnach 1–1000. Kilkanaście zadań przeliczyłem sam (ułamki 3, ziarna 1–5 i 10; kolejność 3, ziarna 1, 5, 6; potęgi wszystkie 30). Wszystkie wyniki są poprawne. `tests/_tmp` usunięty.
- Zrzuty Edge headless: `/tematy/ulamki/`, `/tematy/kolejnosc-dzialan/`, `/tematy/potegi/`, `/podglad/` na 1280 px oraz w ramce `iframe` szerokiej na 390 px. Sam headless z oknem 390 px ucina prawą krawędź każdej strony. To fałszywy alarm (w ramce 390 px wszystko się mieści), ale telefon Pawła i tak rozstrzyga. Zrzuty leżą poza repo, w scratchpadzie sesji.
- Nie dało się sprawdzić bez klikania: przejścia krokami w przykładach na stronach tematów i „Pokaż wynik” w ćwiczeniach. Obrazki kroków oglądałem na `/podglad/`.

## Uwagi

### Krytyczne

**K1. Potęgi poziom 1: podpowiedź zaprzecza wynikowi.** `src/generators/potegi/level1.ts`, `valueTask`, ziarno 7 (`2²`). Podpowiedź brzmi: „2² to 2 mnożone przez siebie 2 razy, a nie 2 · 2 = 4”. Tymczasem 2² = 2 · 2 = 4, więc uczeń czyta, że dobry wynik jest zły. Dotyczy 34 na 1000 ziaren (każde 2², bo a · n = aⁿ tylko dla 2²). Przy a = n = 2 trzeba pominąć porównanie albo dać inny błędny przykład.

### Ważne

**W1. Wykładnik w obrazku kroku czyta się jak zwykła cyfra.** `src/components/exercise/StepVisual.tsx`, linia stylów 84 (`.result-box .visual-power sup{margin-top:4px}`), adres `/podglad/#potegi-3` (ziarna 1–2) i `#potegi-1`, ziarno 1.
- Pod strzałką wynik ma mniejszą czcionkę (.62em), a stałe 4 px marginesu spycha wykładnik do linii cyfr. Wynik 5⁸ wygląda jak „5₈” albo „58”, 6¹³ jak „6 13”. Na poziomach 2 i 3 potęg cały wynik jest potęgą, więc ten błąd jest w każdym kroku.
- W ramce wykładnik jest tylko trochę mniejszy i prawie nie podniesiony. „10²” wygląda jak „102”, a „12²” w kolejności 3 (ziarno 1, krok 4) jak „122”.
- Punkt (2) goalu 4c („wykładnik tuż przy nawiasie u góry, także w box.body”) jest więc spełniony tylko częściowo.

**W2. „Dwa razy 7” uczy błędu, przed którym ostrzega podpowiedź.** `potegi/level1.ts` (`expandStep`, `minusOutsideTask`), `potegi/level2.ts` (krok 1), `potegi/level3.ts` (`powerStep`). Przykłady: ziarno 1 poziomu 2 mówi „7² to dwa razy 7”, ziarno 5 poziomu 1 mówi „4³ to trzy razy 4”, ziarno 1 poziomu 3 mówi „(5²)⁴ to cztery razy 5²”. W mowie potocznej „dwa razy 7” to 14, czyli dokładnie pomyłka 7² = 7 · 2. Do tego „mnożysz 10 przez siebie dwa razy” bywa rozumiane jako 10 · 10 · 10. Słowniczek w `docs/content.md` mówi „ile razy ją mnożymy”, więc to także sprawa specu. Propozycja: „7² to 7 · 7, czyli dwie siódemki w mnożeniu” (przykład „Mnożenie potęg” już mówi „trzy dwójki”). Decyzja Pawła, potem poprawka słowniczka.

**W3. Potęgi poziomy 2 i 3: podpowiedź „X, a nie X”.** `potegi/level2.ts` (`product`, `quotient`), `potegi/level3.ts` (`productQuotient`). Ziarno 6 poziomu 2: „6⁴ : 6² = 6², a nie 6².” Ziarno 27 poziomu 3: „4² · 4² = 4⁴, a nie 4⁴.” Tak się dzieje, gdy m = n = 2 (2 + 2 = 2 · 2) albo m = 4, n = 2 (4 − 2 = 4 : 2). Dotyczy 38 na 1000 ziaren poziomu 2 i 6 na 1000 poziomu 3. Gdy błędny wykładnik równa się dobremu, porównanie trzeba pominąć.

**W4. Dwukropek w dwóch znaczeniach.** `potegi/level3.ts`, ziarna 3, 6 i 9: „6⁶ : 6²: 6 − 2 = 4.” Pierwszy `:` to dzielenie, drugi to znak przestankowy. W projekcie `:` znaczy dzielenie (AGENTS.md), więc uczeń może to przeczytać jako dwa dzielenia. To samo jest w „6⁹ · 6⁴: 9 + 4 = 13.” Propozycja: „Wykładniki: 6 − 2 = 4.”

**W5. Kolejność poziom 3: nadal mnożenie przez 1, przez 0 i przez (−1).** `src/generators/kolejnosc-dzialan/level3.ts:40` (`TRIVIAL`). Filtr sprawdza tylko zapis zadania, a nie wartość nawiasu po policzeniu. Ziarno 6: krok „3 · 1 = 3” (bo 6 − 5 = 1). Ziarno 75: „2 · 0 = 0”. Ziarno 15: „5 · (−1) = −5”. Ziarno 8: „10 : 10 = 1”. Mnożenie lub dzielenie przez 1 jest w 89 na 1000 ziaren. Punkt (8) goalu 4c nie jest spełniony.

**W6. Kolejność poziom 3: wynik pośredni poza zakresem ze specu.** `kolejnosc-dzialan/level3.ts:61` (`isValid`). Wyrażenie regularne `(?:= )(-?\d+)` zna tylko minus ASCII, a od 4c kroki piszą minus U+2212, więc ujemne wyniki pośrednie nie są sprawdzane. Ziarno 30: `−11² + 11 · (6 − 3)` daje −121, a spec pozwala na wyniki pośrednie od −100 do 400. Według code review to 29 na 3000 ziaren.

**W7. Ułamki poziom 3: formy i zakresy inne niż w specu, bez wpisu.** `src/generators/ulamki/level3.ts`, `drawCandidate`.
- Ziarna 2, 6, 10 (forma 1) dają `(a/b)² : c/d + e/f − g/h`, a spec ma `(a/b)² : c/d − e/f`.
- Ziarna 4, 8 (forma 3) dają `w p/d − (a/b)² · c/d + e/f`, a spec ma `a/b + c/d · e/f − w g/h`.
- Podstawa potęgi to `proper(4)`, czyli mianownik 2–4 i licznik 1–3. Spec mówi: licznik 1–4, mianownik 2–5.

Zmiana formy 3 ma powód (goal 4c każe dać potęgę w każdym ziarnie, a forma 3 ze specu jej nie ma). Mimo to nie ma jej w `docs/pytania.md` ani w „Różnicach” raportu 4c. Paweł powinien zatwierdzić formy, a potem trzeba je wpisać do `docs/content.md`.

**W8. „W 13 mieści się 6 2 razy”.** `src/generators/ulamki/shared.ts:166` i `ulamki/level3.ts` (krok „Wyłącz całości”), ziarna 1, 3, 7, 9 poziomu 3. Dwie liczby obok siebie czyta się jak „62”. Spec mówi „(dwa razy, trzy razy…)”. Dotyczy 499 na 1000 ziaren poziomu 3 i 108 na 1000 poziomu 2. Linia przyszła w commicie 4c `8843629`.

**W9. Kolejność, sposób „Kilka części naraz”: ostatni krok bez porównania.** `kolejnosc-dzialan/engine.ts`, każde zadanie z drugim sposobem (800 na 1000 ziaren poziomu 3), np. ziarno 1. Spec mówi: „Wynik: 47, ten sam, w 7 linijkach zamiast 9.” Jest samo „Wynik: −24.” To błąd sprzed 4c, ale właśnie przez to zdanie ten sposób ma w ogóle sens dla ucznia.

### Drobne

**D1. Ścieżka ułamków na telefonie zostaje w 2 kolumnach.** `src/components/TopicPath.astro:95–96`. Reguła `.path-row.many` z 900 px jest silniejsza niż `.path-row` z 640 px, więc jedna kolumna nigdy się nie włącza. Na zrzucie 390 px dwie kolumny wyglądają czytelnie, ale działa to inaczej, niż zamierzono. Jedną kolumnę albo dwie wybiera Paweł na telefonie.

**D2. Generatory potęg nie mają zadania awaryjnego.** `potegi/level1–3.ts`: pętle `for (;;)` bez limitu. Spec podaje zadania awaryjne (`5² = 25`, `3⁴ · 3² = 3⁶`, `(2³)² = 2⁶`). Dziś warunki zawsze dają się spełnić, więc nic się nie zawiesza, ale reguła wspólna ze specu nie jest spełniona.

**D3. Potęgi poziom 1: mało różnych zadań i powtórki.** Ziarna 8 i 9 dają to samo `2³` (raz z formy a³, raz z formy 2ⁿ). W 1000 ziaren jest tylko 52 różne zadania. Na poziom łatwy to wystarczy, ale formy a³ i 2ⁿ mogłyby nie dublować 2³.

**D4. Potęgi poziom 1: podpowiedź nie na liczbach zadania.** Ziarno 10 (`(−4)³`) i ziarno 5 (`−4³`) dostają podpowiedź o kwadracie: „−4² = −16, a (−4)² = 16”. Przy nieparzystym wykładniku (−4)³ = −4³, więc zdanie „Nawias decyduje” akurat tu nie działa. Spec chce podpowiedzi na liczbach z zadania.

**D5. Potęgi poziom 1, ułamek z licznikiem 1.** Ziarno 6: „(1/6)² = 1/36, a nie 1/6.” Błędny wynik jest tu tym samym ułamkiem co w zadaniu, więc porównanie nic nie pokazuje.

**D6. Potęgi: różne zdania wyniku.** Raz jest „Wynik: 10² = 100.” (ziarno 1), a raz „Wynik: 25.” (ziarno 4). Ten sam typ kroku powinien mieć jeden wzór.

**D7. Potęgi poziom 2, dzielenie: skracania nie widać.** Krok „Skróć te same czynniki” pokazuje tylko ramkę z wynikiem. Nie widać, które czynniki znikają (np. przekreślone, jak w ułamkach). Do rozważenia razem z W2.

**D8. Ułamki poziomy 1–2: krzyż bez „zostaje” i z ułamkiem 1/1.** Ziarno 5 poziomu 1 i ziarno 2 poziomu 2: „Dzielisz 3 i 3 przez 3.” bez „zostaje 1 i 1”, a w ramce mnożenia stoi „1/5 · 1/1”. Poziom 3 robi to już dobrze („zostaje 1 i 3”). Te same kroki mają różne zdania na różnych poziomach.

**D9. Ułamki poziom 3: dwa kroki scalone w jeden, inaczej niż w specu.** Spec ma osobne kroki „na krzyż” i „pomnóż” oraz osobne „NWW” (zapis bez zmian) i „rozszerz”. Poziom 3 scala je w „Skróć na krzyż, potem pomnóż” i „Znajdź wspólny mianownik” z mnożnikami. Poziomy 1–2 mają je osobno. Dla ucznia scalenie jest w porządku (mniej kroków), ale trzeba to wpisać do specu.

**D10. Ułamki poziom 3: zdanie powtórzone dwa razy.** Ziarna 5, 6, 7, 8, 10: „… nie mają wspólnego dzielnika, więc tej przekątnej nie skracasz.” stoi dwa razy z rzędu. Spec przy dwóch parach bez dzielnika mówi „Tu nic nie skrócisz.”

**D11. Ułamki poziom 3: mnożniki pod ramką rozszerzania są bardzo małe.** `/podglad/#ulamki-3`, ziarno 1, krok 5: „·2” i „·3” mają mniej niż 10 px.

**D12. Ułamki poziom 1: skracanie ma stopień 5 zamiast 6.** Ziarna 5 (sposób 2), 6, 7: plakietka „Stopień 5” przy „Skróć ułamek”. Spec daje skracaniu stopień 6. To błąd sprzed 4c.

**D13. Ułamki poziom 2: dwa różne zdania dla kroku NWW.** Ziarno 4 kończy się „…pierwszą wspólną: 18. NWW(9, 2) = 18.” (18 stoi dwa razy), a ziarno 7 wypisuje wielokrotności w zdaniu. Także zamiana liczby mieszanej to na poziomie 2 samo „1 · 4 = 4, 4 + 3 = 7.”, a na poziomie 3 pełne zdanie.

**D14. Podpowiedzi bez błędnego wyniku (sprzed 4c).** Kolejność 1 i 2, ułamki 1 i 2 (dodawanie). Np. „Najpierw wykonaj mnożenie lub dzielenie w 15 + 12 : 3. Wynik tego zadania to 19.” Spec chce „…to 15 + 4 = 19, a nie 27 : 3 = 9.”

**D15. Kolejność 3: etykieta „2 nawiasy naraz”.** Spec mówi „dwa nawiasy naraz” (słowem).

**D16. Przykład „Potęga potęgi” miesza dwie reguły.** `src/data/examples/potegi.ts`, krok 3: „Wykładniki się dodają: 3 + 3 = 6, czyli 3 · 2 = 6. W potędze potęgi wykładniki mnożysz.” Dodawanie i mnożenie w jednym zdaniu łatwo pomylić. Lepiej: „2³ · 2³ to 3 + 3 = 6 dwójek. Dwa razy po 3 to 3 · 2 = 6, dlatego w potędze potęgi mnożysz.”

## Odstępstwa od specu w Etapie 5: czy są sensowne dla ucznia 7. klasy

1. **Formy po kolei według ziarna.** W ćwiczeniach ziarno jest losowe (`crypto.getRandomValues`), więc uczeń i tak dostaje formy równo losowo. Kolejność ma znaczenie tylko w `/podglad/` i tam pomaga. **Sensowne.** Trzeba to dopisać do „Zasad wspólnych” w `docs/content.md`, bo dziś spec mówi „jednostajnie losowo”. Tak samo działa kolejność 3 i ułamki 3 z Etapu 4c.
2. **Węższe wykładniki.** Poziom 2: m + n ≤ 9 i m − n ≥ 2. Poziom 3: wykładniki 2–6. Rozpisanie 6⁹ : 6⁶ to już 15 czynników i na telefonie przewija się z paskiem (zrzut `/podglad/#potegi-2`, ziarno 2), więc limit ma sens. **Sensowne**, z jednym zastrzeżeniem: w 7. klasie uczy się, że a¹ = a, a zakaz wyniku a¹ i wykładnika 1 całkiem to pomija. Do decyzji Pawła, np. jedna forma z wynikiem a¹ na poziomie 3 i zdaniem „5¹ to po prostu 5”.
3. **Ścieżka potęg** (potęga potęgi → mnożenie i dzielenie potęg → wartość potęgi → dodawanie i odejmowanie). Dla zadań „zapisz jako jedną potęgę” kolejność jest dobra. Są dwa ryzyka.
   - Ścieżka kolejności działań mówi „najpierw potęgi, potem mnożenie”, a tu mnożenie potęg idzie przed wartością potęgi. Uczeń może pomyśleć, że jedna ścieżka przeczy drugiej. Warto dodać jedno zdanie: „2³ · 2² możesz też policzyć 8 · 4 = 32, wynik ten sam. Reguła wykładników jest szybsza.” Przykład „Mnożenie potęg” ma już takie sprawdzenie.
   - Stopień 4 (dodawanie i odejmowanie) nie pojawia się w żadnym ćwiczeniu, tylko w przykładzie „Minus i nawias”.
4. **7 przykładów.** Dobrze dobrane i poprawne rachunkowo (wszystkie przeliczone). Do poprawy jest tylko D16. Przykłady i ścieżka czekają na akceptację Pawła, jak pisze raport.

## Czy etap jest do odbioru

**Etap 4c: jeszcze nie.** Większość z 13 punktów działa: pełny wynik pod ramką, krzyż z makiety, kodowanie, plakietki, „1 1/20”, losowe ułamki 3 (844 różne zadania na 1000), ścieżka i zakładki. Brakuje jednak punktu (8), bo mnożenie przez 1 i 0 dalej jest (W5). Punkt (2) jest spełniony tylko częściowo, bo wykładnik w ramce i pod strzałką czyta się jak cyfra (W1). Nowy jest błąd „mieści się 6 2 razy” (W8) i wyniki pośrednie poza zakresem (W6). Formy ułamków 3 nie są zgodne ze specem i nie ma ich w pytaniach (W7). Do odbioru po poprawkach W1, W5, W6, W8 i po decyzji Pawła w W7.

**Etap 5: nie.** Wszystkie wyniki są poprawne i testy na BigInt działają, ale uczeń dostaje podpowiedź, że 2² to nie 4 (K1). Wynik-potęga pod strzałką wygląda jak indeks dolny (W1). Są też podpowiedzi „6², a nie 6²” (W3) i zdania „dwa razy 7” (W2). Do odbioru po poprawkach K1, W1, W3, W4 i po decyzji Pawła w W2 oraz w sprawie odstępstw 1–3 wyżej.

## Co poprawiono (Claude Code, 2026-12-10 wieczór)
- **K1, W3, D5:** podpowiedzi nie podają dobrego wyniku jako błędnego (2², 6⁴ : 6², 4² · 4², 1/q). Test w `review-4c.test.ts`.
- **W1:** wykładnik podniesiony i większy (.68em), także w ramce i pod strzałką; mnożniki pod ramką większe (D11). Zrzut przed/po w `zrzuty-4c/`.
- **W2:** potęgi mówią „2 czynniki 7 w mnożeniu”, „7² = 7 · 7”, zamiast „dwa razy 7”; poprawiony słowniczek w `docs/content.md` i przykłady na stronie potęg. Test pilnuje, żeby „dwa razy 7” nie wróciło.
- **W4:** „Wykładniki: 6 − 2 = 4” zamiast drugiego dwukropka.
- **W5, W6:** kolejność 3 sprawdza każdy krok (bez · 1, · 0, · (−1), x : x) i wyniki pośrednie z minusem U+2212.
- **W8:** „mieści się 6 dwa razy” (słowem do 20).
- **W9:** ostatni krok sposobu „naraz”: „ten sam co sposobem po kolei, ale w N krokach zamiast M”.
- **D2:** generatory potęg mają limit prób i zadania awaryjne ze specu.
- **D3:** a³ ma podstawę 3–5, więc 2³ nie dubluje się z 2ⁿ.
- **D4:** podpowiedź przy nieparzystym wykładniku mówi, że −4³ i (−4)³ dają to samo, a różnica jest przy kwadracie.
- **D6:** wynik w potęgach zawsze „Wynik: 100.”
- **D8:** krzyż na poziomach 1–2 mówi „zostaje 1 i 1”.
- **D10:** dwie pary bez dzielnika: jedno zdanie „Tu nic nie skrócisz.”
- **D12:** skracanie ma stopień 6.
- **D15:** „dwa nawiasy naraz” słowem.
- **D16:** przykład „Potęga potęgi” rozdziela dodawanie i mnożenie wykładników; przykład „Mnożenie potęg” mówi, że można też policzyć wartości (uwaga o ścieżce).
- **W7, D9:** formy i scalone kroki ułamków 3 wpisane do `docs/content.md`, pytanie o akceptację w `docs/pytania.md`.

## Nie poprawiono (do decyzji albo na później)
- **D1** (1 czy 2 kolumny na telefonie), **D7** (przekreślanie przy dzieleniu potęg), a¹: pytania w `docs/pytania.md`.
- **D13, D14:** różne zdania NWW i liczby mieszanej między poziomami ułamków, podpowiedzi bez błędnego wyniku w kolejności 1–2 i ułamkach 1–2. Błędy sprzed 4c, do jednego porządku zdań przy następnym etapie.
