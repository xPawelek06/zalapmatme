# Plan projektu (od A do Z)

> Właściciel: Paweł. Spec i review: Claude. Kod: Codex. Ostatnia aktualizacja: 2026-12-09.

## Cel
Uczeń przy każdym temacie ma jasne wyjaśnienie z przykładami i nieograniczoną liczbę
zadań z rozwiązaniem krok po kroku. Najpierw dla uczniów Pawła, potem dla wszystkich.

**Cel MVP (ok. tydzień):** uczeń 7. klasy może sam ćwiczyć 4 tematy: kolejność
działań, ułamki, potęgi, pierwiastki. Strona działa na telefonie i komputerze,
jest opublikowana na GitHub Pages.

## Jak działa ćwiczenie (rdzeń strony)
1. Uczeń wybiera temat i poziom (1, 2, 3).
2. „Losuj zadanie”: zadanie generowane z szablonu, z losowymi liczbami.
3. Uczeń rozwiązuje na kartce.
4. „Pokaż wynik”: sam wynik (uczeń porównuje).
5. „Pokaż rozwiązanie”: kroki; gdy zadanie ma kilka metod, zakładki „Sposób 1”, „Sposób 2”.
6. „Następne zadanie”. Każde zadanie ma link z ziarnem losowania, więc Paweł może
   wysłać uczniowi dokładnie to samo zadanie.

Kolejność „najpierw sam, potem wynik, potem kroki” jest celowa: uczeń ma spróbować,
zanim zobaczy rozwiązanie.

## Czego NIE robimy (ustalone 2026-12-08)
- Automatycznego pobierania wymagań z CKE (zmieniają się raz w roku, wpisujemy ręcznie).
- AI do pytań przed etapem 10 (koszt API, ryzyko błędnej matematyki dla dzieci).
- Treści matematycznych bez sprawdzenia: generatory sprawdzają testy, wyjaśnienia
  człowiek (flaga `reviewed`).
- Całej wizji naraz: jeden etap = jeden cel `/goal`.

## Etapy
Każdy etap to osobny `/goal`. Po każdym: review Pawła i Claude (`docs/review.md`),
dopiero potem następny. Pole „Stan”: `do zrobienia` / `w toku` / `do review` / `zamknięty`.

### Etap 1: Szkielet strony
Stan: zamknięty (review 2026-12-09)
- [x] Projekt Astro + TS strict + React + MDX + Tailwind + KaTeX + Vitest, skrypt `npm run check`.
- [x] Struktura folderów jak w `docs/architecture.md`.
- [x] `src/styles/tokens.css` i fonty lokalne wg `docs/ui-design.md`.
- [x] Układ (nagłówek, stopka, link „Przejdź do treści”), strona główna z listą
      tematów czytaną z `src/data/topics.ts` (4 tematy MVP), strona tematu
      `/tematy/[slug]/` z tytułem i miejscem na wyjaśnienie i ćwiczenia, strona 404.
- [x] Ustawienia `site`/`base` pod GitHub Pages w jednym miejscu (`astro.config`),
      wszystkie linki działają z prefiksem `base`.
- [x] `npm run check` przechodzi.

### Etap 2: Silnik ćwiczeń + kolejność działań
Stan: zamknięty (review 2026-12-09, poprawki przeniesione na początek Etapu 3)
- [x] Generator liczb losowych z ziarnem (`src/lib/random.ts`), te same ziarno = to samo zadanie.
- [x] Typy odpowiedzi i zamiana na LaTeX (`src/lib/answers.ts`), formatowanie liczb po polsku.
- [x] Interfejs generatora i rejestr (`src/generators/index.ts`) wg `docs/architecture.md`.
- [x] Wyspa React `Exercise` wg `docs/ui-design.md` (poziomy, losuj, wynik, rozwiązanie,
      sposoby, następne, kopiuj link). Ziarno i typ w adresie (`?z=`).
- [x] Generatory „Kolejność działań” poziomy 1–3 wg `docs/content.md`.
- [x] Testy: dla każdego poziomu 1000 ziaren, wynik zgodny z niezależnym sprawdzeniem,
      zakresy liczb zgodne ze specyfikacją, brak dzielenia z resztą tam, gdzie zakazane.
- [x] Ćwiczenia widoczne na stronie tematu.

### Etap 3: Ułamki
Stan: zamknięty (review 2026-12-10, poprawki w Etapie 4)
- [x] Arytmetyka ułamków na liczbach całkowitych (bez floatów) w `src/lib/fraction.ts` + testy.
- [x] Generatory „Ułamki” poziomy 1–3 wg `docs/content.md`, z dwoma sposobami tam, gdzie opisano.
- [x] Testy jak w etapie 2 + wynik zawsze nieskracalny, mianownik dodatni.

### Etap 4: Kroki z obrazkiem, logo, graf, galeria (dodany 2026-12-10)
Stan: review 2026-12-10, przyjęte częściowo (logo, śliwka, przeglądarka, galeria, część poprawek E3). Reszta w Etapie 4b.

### Etap 4b: Poprawki Etapu 4, ścieżki tematów, nowe poziomy (dodany 2026-12-10)
  Stan: zamknięty (gałąź `etap-4`, 2026-12-10)
  - [x] Dane obrazka `StepVisual` według `docs/ui-design.md` (typy TS) + komponent `StepVisual`; `StepIllustration` usunięty.
- [x] Wszystkie kroki kolejności działań i ułamków (wszystkie poziomy i sposoby) według nowych opisów w `docs/content.md`, z adnotacjami i liczbami w zdaniach.
- [x] Nowe poziomy: kolejność 3 (długie), ułamki 1–3 (nowe formy, limity liczb); sposób 2 „Kilka części naraz” w kolejności.
  - [x] `hint` jako zwykły tekst, nowy hint −a².
- [x] Ścieżka tematu (`TopicPath`) z przykładami z mockupów na stronach kolejności i ułamków; schody usunięte.
  - [x] Historia kroków: stan po kroku, bez powtórzeń; plakietka stopnia przy kroku.
  - [x] Stopka.
- [x] Testy z `docs/content.md` („Test niezależny”, zakazane zdania, limity) na 1000 ziaren każdego typu.
  - [x] Raport z listą „Do sprawdzenia w przeglądarce” i adresami `/podglad/` dla każdego typu.

### Etap 4c: Poprawki po review 4b (dodany 2026-12-10)
Review 2026-12-10: Etap 4b odhaczony przez agenta, ale nieodebrany. Ramki pokazują tylko licznik wyniku, potęgi i skracanie na krzyż renderują się źle, „Wynik: 11/20” zamiast 1 1/20, zepsute kodowanie podpowiedzi, poziom 3 ułamków powtarza jeden przykład. Lista 13 błędów w goalu Etapu 4c w `docs/goals.md`.
- [x] Wszystkie 13 punktów z goalu poprawione, każdy z testem (zrobił Claude Code, raport `docs/raporty/etap-4c.md`)
- [x] Zrzuty przed/po każdej poprawki wyglądu w `docs/raporty/zrzuty-4c/`
- [ ] Niezależny review drugiej sesji (`docs/raporty/review-4c.md`)
- [ ] Odbiór Pawła w przeglądarce

### Etap 4d: Ułamki jako dział z lekcjami, lekcja 1 (dodany 2026-12-11, zrobił Claude Code tego samego dnia, raport `docs/raporty/etap-4d.md`)
Odbiór Pawła 2026-12-11: 4c i 5 nieodebrane. Decyzje Pawła:
1. Przykład krok po kroku ma wyglądać jak w makietach `kolejnosc-graf.html` i `ulamki-sciezka.html`: ścieżka sama podświetla stopień, na którym jesteś. To było w specu od 4b (`docs/ui-design.md`, „Ścieżka tematu”), kod tego nie robi.
2. Ułamki dzielimy na osobne lekcje, każda o jednej umiejętności (pomysł podejrzany na matemaksie: bierzemy tylko podział, żadnych treści). Lista w `docs/content.md`, „Dział: Ułamki”.
3. Każda lekcja: definicja formalna, pod nią to samo prostym językiem, rysunek z nazwami części (licznik, mianownik, kreska ułamkowa).
4. Kolejność pracy: lekcja 1, odbiór Pawła, lekcja 2, odbiór, potem reszta. Potęgi czekają do końca działu Ułamki (uwagi przy Etapie 5).
- [x] Przykład krok po kroku jak w makietach (kolejność działań, ułamki, potęgi): podświetlony stopień na ścieżce, bez plakietki „Stopień N”, bez „=” przyklejonego do pierwszej linii
- [x] Strona główna: klik w „Ułamki” rozwija listę lekcji (bez przechodzenia), lekcje niezrobione wyszarzone
- [x] Szablon strony lekcji (`docs/ui-design.md`, „Strona lekcji”), obecna strona ułamków jako lekcja 11
- [x] Lekcja 1 „Czym jest ułamek” wg `docs/content.md` i makiety `ulamki-lekcja-1.html`, ćwiczenia z polami do wpisania (3 poziomy) + testy niezależne
- [ ] Review Codexa (`docs/goals.md`, „Review 4d”)
- [ ] Odbiór Pawła w przeglądarce (dopiero potem lekcja 2)

### Etap 4e: Ułamki, lekcja 2 (2026-12-11, zrobił Claude Code, raport `docs/raporty/etap-4e.md`)
- [x] Makieta `docs/mockups/ulamki-lekcja-2.html` zatwierdzona przez Pawła (poprawki: „Na co uważać” z łapką, jaśniejsza uwaga o mianowniku)
- [x] Lekcja 2 „Ułamki właściwe, niewłaściwe i liczby mieszane”, ćwiczenia `ulamki-l2-1…3`, nowe pola: liczba mieszana i wybór
- [x] Ramka „Na co uważać” z łapką wszędzie (lekcje, zadania z polami, ćwiczenia tematów)
- [x] Testy niezależne `tests/generators/lekcja2.test.ts`
- [x] **Zrobione 2026-12-12 (uwaga Pawła 2026-12-11):** poziom 2 ma mieć same zadania „Zamień na liczbę mieszaną” (bez „albo całkowitą” i bez przypadku z resztą 0). Powód: przy reszcie 0 po samych polach (bez okienek ułamka) widać, że wynik będzie całkowity, więc zadanie podpowiada odpowiedź. Polecenie zawsze „Zamień na liczbę mieszaną: n/d”, pola zawsze „Wynik dzielenia”, „Reszta”, „Liczba mieszana”. Druga połowa poziomu 2 („Zamień na ułamek niewłaściwy”) zostaje. Poprawić też `docs/content.md` (Ćwiczenia lekcji 2) i test poziomu 2.
- [ ] Odbiór Pawła w przeglądarce (reszta lekcji 2 odebrana 2026-12-11: OK)
- [ ] Review Codexa (wąski goal, tylko czytanie plików)

### Etap 4f: Ułamki, lekcje 3–10 i 12 (2026-12-12, zrobił Claude Code, raport `docs/raporty/etap-4f.md`)
- [x] Lekcja 2, poziom 2: przy zamianie na ułamek niewłaściwy tylko pole na ułamek.
- [x] Strony lekcji 3, 4, 5, 6, 7, 8, 9, 10, 12 według schematu lekcji.
- [x] Po 3 poziomy ćwiczeń, każdy z innym rodzajem zadań.
- [x] Pole na ułamek dziesiętny, komunikat „Wartość jest dobra…”.
- [x] `npm run check` przechodzi.
- [x] Review (Claude Code w osobnej sesji, `docs/raporty/review-4f.md`): 6 poważnych i 15 drobnych uwag, wszystkie poprawione 2026-12-12.
- [ ] Odbiór Pawła, merge `etap-4e` i `etap-4f` do `main`.

### Etap 5: Potęgi
Stan: zrobiony przez Claude Code 2026-12-10, nieodebrany 2026-12-11 (raport `docs/raporty/etap-5.md`), przerobiony w Etapie 5b. Uwagi Pawła z odbioru:
- Na górze wstęp: definicja formalna potęgi, pod nią prostym językiem, rysunek z nazwami „podstawa” i „wykładnik”. Teraz „czym jest potęga” wyjaśnia tylko zakładka przykładu „Wartość potęgi”.
- −3² i (−3)²: tłumaczyć przez to, przy czym stoi wykładnik: w −3² przy samej trójce, więc potęgujesz 3, a minus zostaje przed wynikiem; w (−3)² przy nawiasie, w którym jest −3, więc potęgujesz −3. Zdanie „różnią się tylko nawiasem” niejasne.
- Ćwiczenia za łatwe: obecny poziom 3 → poziom 2, obecny 2 → poziom 1, nowy poziom 3 do zaprojektowania (kilka reguł naraz, ułamek i liczba dziesiętna do potęgi, minus z nawiasem w długim działaniu; formy do akceptacji Pawła).
- Przykłady liczone do końca (2⁵ = 32), gdy wynik ma najwyżej 4 cyfry; większe (3¹²) zostają potęgą. W ćwiczeniach różne polecenia: „Oblicz” albo „Zapisz w postaci jednej potęgi”.
- Pytania z `docs/pytania.md` (ścieżka potęg, a¹, przekreślanie przy dzieleniu potęg) wracają przy przeróbce.

- [x] Generatory „Potęgi” poziomy 1–3 wg `docs/content.md` + testy (niezależne liczenie na BigInt)
- [x] Ścieżka tematu (4 stopnie) i 7 przykładów krok po kroku (od Etapu 5b w lekcji „Działania na potęgach”)

### Etap 5b: Potęgi i pierwiastki jako dział z lekcjami (2026-12-13, zrobił Claude Code)
Zastępuje szkic 12 lekcji z 2026-12-12 i osobny Etap 6 (Pierwiastki). Lista to 10 lekcji ze spisu na stronie głównej.
- [x] Zapis potęg i pierwiastków w tekstach, pola na potęgę, pierwiastek, notację wykładniczą i liczbę całkowitą.
- [x] 10 stron lekcji, po 3 poziomy ćwiczeń i „Sprawdź się”.
- [x] Uwagi Pawła z odbioru Etapu 5 (wyżej) uwzględnione.
- [x] Playwright (`npm run e2e`) sprawdza sam każdą gotową lekcję z `src/data/topics.ts`, także wszystkie ułamki.
- [ ] Odbiór Pawła, potem merge do `main`.

### Etap 5c: Zerówka (2026-12-13, zrobił Claude Code)
- [x] 8 działów i 43 lekcje ze spisu, każda z wyjaśnieniem, zabawą bez ekranu i 3 poziomami zadań obrazkowych.
- [x] Testy liczące odpowiedzi z rysunku i Playwright dla każdej lekcji (komputer i telefon 360 px).
- [ ] Odbiór Pawła, potem merge do `main`.

### Etap 6: Kalendarz i czas, klasy 1–3 (2026-12-14, zrobił Claude Code, raport `docs/raporty/etap-6.md`)
- [x] 12 lekcji ze spisu, każda z wyjaśnieniem, zabawą bez ekranu i 3 poziomami zadań.
- [x] Ruchomy zegar w lekcjach 8, 9, 10 i 12, z zadaniem „Ustaw zegar”.
- [x] Testy liczące odpowiedzi osobno (kąty wskazówek, wbudowany `Date`) i Playwright dla każdej lekcji.
- [x] Opublikowane 2026-12-14 na prośbę Pawła.
- [ ] Odbiór Pawła (pt. 18.12), na żywej stronie.

### Etap 6b: Poprawki Pawła i dział Procenty (2026-12-15, zrobił Claude Code, gałąź `etap-7-procenty-poprawki`)
- [x] Kalendarz i czas, lekcja Pory dnia: 7 uwag Pawła (widełki godzin, rzeczowniki, przykład z minutami, 5 rzeczy w planie z miejscem z kolei, uwaga do ucznia, zabawa na ekranie). Opis w `docs/content.md`.
- [ ] Zdjęcia pór dnia (Canva: brak kredytów AI, tylko miniatury).
- [x] Ramki „Na co uważać” (błąd) i „Zwróć uwagę” (spostrzeżenie, żarówka), płynne przewijanie, większe odstępy w tabelach.
- [x] Dział Procenty, 7 lekcji (klasy 7–8), test niezależny.
- [ ] Odbiór Pawła, potem merge do `main` (= publikacja).
- [ ] Następny: cały blok klas 1–3 (nowy uczeń 4. klasy z zaległościami, start 22.12).

### Etap 6c: Klasy 1–3, pierwsze 8 działów (2026-12-15 wieczór, zrobił Claude Code, gałąź `etap-8-klasy13`)
- [x] Położenie i kierunki (8), Liczby od 0 do 10 (8), Dodawanie i odejmowanie do 10 (7), Liczby do 20 i do 100 (8), Dodawanie i odejmowanie do 100 (8), Mnożenie i dzielenie (15), Liczby do 1000 i większe (11), Figury geometryczne (10). Razem 75 lekcji, 225 typów zadań.
- [x] Wspólny szkielet `src/data/k13/` (jeden plik na dział: lekcje, treść, generatory), test `tests/generators/k13.test.ts` (400 ziaren na typ, liczy działania z polecenia własnym kalkulatorem).
- [ ] Sprawdzenie Playwrightem (Paweł aktualizuje przeglądarkę 16.12) i odbiór Pawła w piątek 18.12.
- [ ] Merge do `main` dopiero po odbiorze.
- [ ] Reszta bloku klas 1–3 (działy po Figurach: pieniądze, mierzenie, ułamki dla najmłodszych itd.).

### Etap 7: Wyjaśnienia (szkice)
Stan: do zrobienia
- [ ] Plik MDX dla każdego z 4 tematów wg punktów z `docs/content.md` (słowniczek, bloki „Wytłumacz na obrazku”), `reviewed: false`.
- [ ] Komponenty `Glossary` i `OnPicture` wg `docs/ui-design.md`.
- [ ] `src/data/formulas.ts` ze wzorami z `docs/content.md` (sekcja „Wzory”), `reviewed: false`,
      komponent `FormulaCard` (kolejność „najpierw zrozum”), sekcja „Wzory” na stronie tematu.
- [ ] Odnośniki „Wzór: …” przy krokach generatorów (`formulaId`) i kolory znaczące
      (`mark-1`, `mark-2`) w krokach opisanych w `docs/content.md`.
- [ ] Mechanizm: w buildzie produkcyjnym wyjaśnienie z `reviewed: false` się nie
      pokazuje (zamiast niego krótka informacja „Wyjaśnienie w przygotowaniu”),
      w `npm run dev` pokazuje się z wyraźnym paskiem „SZKIC, niesprawdzone”.
- [ ] Test sprawdzający ten mechanizm.

### Etap 8: Publikacja
Stan: do zrobienia
- [x] Workflow GitHub Actions wdrażający build na GitHub Pages (oficjalna metoda z dokumentacji Astro).
- [ ] Przegląd przed publikacją: brak sekretów i danych osobowych, README aktualne,
      dokumentacja zgodna z kodem, dostępność wg listy z `docs/ui-design.md`.
- [ ] Raport z listą rzeczy do zrobienia przez Pawła (utworzenie repo na GitHubie, push, włączenie Pages).

## Po MVP (kolejne cele, każdy osobno speców przed startem)
7a. „Dokończ rozwiązanie”: przykłady z wygaszanymi krokami od końca (backward fading), uczeń dopisuje brakujące kroki.
7b. Strona „Wszystkie wzory” (do druku) z trybem „Zakryj i sprawdź się” (przypominanie z pamięci), później powtórki rozłożone w czasie.
8. Kolejne tematy SP (procenty, liczby ujemne, wyrażenia algebraiczne, Pitagoras), potem E8. Ułamki dziesiętne weszły do działu Ułamki (2026-12-11).
9. Cele z paskiem postępu (np. „Egzamin ósmoklasisty”), wymagania CKE wpisane ręcznie,
   postęp w `localStorage` (bez kont).
10. „Masz pytanie?”: AI wyjaśnia krok rozwiązania (koszt, limity, osobny backend, moderacja).
11. Liceum i matura, później studia.
12. Aplikacja mobilna, uczeń wpisuje własne rozwiązanie, AI wskazuje błąd.
13. Pasek postępu nauki: osobno dla każdego działu i jeden ogólny dla całej strony (pomysł Pawła, 2026-12-13). Zapis jak w punkcie 9.
14. Wyszukiwarka na górze strony: wpisujesz temat albo dział i od razu do niego przechodzisz, bez klikania po klasach (pomysł Pawła, 2026-12-13).

## Otwarte (decyduje Paweł przed etapem 8)
- Domena (nazwa ustalona 2026-12-09: Załap Matmę, repo `zalapmatme`).
- Licencja kodu i treści.
- Co w stopce o autorze (imię, kontakt do korepetycji czy nic).
- „Zgłoś błąd” przy zadaniu (link do zadania w zgłoszeniu): dokąd trafia zgłoszenie (mail, formularz). Pomysł z 2026-12-10.
