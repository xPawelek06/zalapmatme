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

### Etap 5: Potęgi
Stan: zrobiony przez Claude Code 2026-12-10, czeka na review i odbiór Pawła (raport `docs/raporty/etap-5.md`)
- [x] Generatory „Potęgi” poziomy 1–3 wg `docs/content.md` + testy (niezależne liczenie na BigInt)
- [x] Ścieżka tematu (4 stopnie) i 7 przykładów krok po kroku na stronie `/tematy/potegi/`
- [ ] Review drugiej sesji i odbiór Pawła

### Etap 6: Pierwiastki
Stan: do zrobienia
- [ ] Generatory „Pierwiastki” poziomy 1–3 wg `docs/content.md` + testy
      (sprawdzenie odwrotne: wynik podniesiony do potęgi daje liczbę spod pierwiastka).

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
- [ ] Workflow GitHub Actions wdrażający build na GitHub Pages (oficjalna metoda z dokumentacji Astro).
- [ ] Przegląd przed publikacją: brak sekretów i danych osobowych, README aktualne,
      dokumentacja zgodna z kodem, dostępność wg listy z `docs/ui-design.md`.
- [ ] Raport z listą rzeczy do zrobienia przez Pawła (utworzenie repo na GitHubie, push, włączenie Pages).

## Po MVP (kolejne cele, każdy osobno speców przed startem)
7a. „Dokończ rozwiązanie”: przykłady z wygaszanymi krokami od końca (backward fading), uczeń dopisuje brakujące kroki.
7b. Strona „Wszystkie wzory” (do druku) z trybem „Zakryj i sprawdź się” (przypominanie z pamięci), później powtórki rozłożone w czasie.
8. Kolejne tematy SP (procenty, liczby ujemne, ułamki dziesiętne, wyrażenia algebraiczne, Pitagoras), potem E8.
9. Cele z paskiem postępu (np. „Egzamin ósmoklasisty”), wymagania CKE wpisane ręcznie,
   postęp w `localStorage` (bez kont).
10. „Masz pytanie?”: AI wyjaśnia krok rozwiązania (koszt, limity, osobny backend, moderacja).
11. Liceum i matura, później studia.
12. Aplikacja mobilna, uczeń wpisuje własne rozwiązanie, AI wskazuje błąd.

## Otwarte (decyduje Paweł przed etapem 8)
- Domena (nazwa ustalona 2026-12-09: Załap Matmę, repo `zalapmatme`).
- Licencja kodu i treści.
- Co w stopce o autorze (imię, kontakt do korepetycji czy nic).
- „Zgłoś błąd” przy zadaniu (link do zadania w zgłoszeniu): dokąd trafia zgłoszenie (mail, formularz). Pomysł z 2026-12-10.
