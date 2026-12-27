# Treści: generatory zadań i wyjaśnienia

> To jedyne źródło treści matematycznych. Agent nie dodaje typów zadań, zakresów
> ani pułapek spoza tego pliku. Brakuje czegoś: `docs/pytania.md`.

## Styl tłumaczenia (najważniejsza sekcja treści)
Strona ma tłumaczyć jak nauczyciel „z darem”. Zasady oparte na badaniach (źródła na
końcu sekcji). Dotyczą wyjaśnień (MDX), kroków rozwiązań, `hint` i tekstów UI.
Kroki opisane przy tematach to **logika** (co robimy po kolei); słowa dobierasz według zasad niżej.

### Dwie warstwy
1. **Wersja główna: poprawna i zrozumiała naraz.** Matematycznie precyzyjna, ale
   na poziomie czytania ucznia (krótkie zdania, „ty”, każde pojęcie zdefiniowane).
2. **„Wytłumacz na obrazku”** (rozwijany blok pod daną częścią wyjaśnienia): ten sam
   pomysł na konkrecie (kafelki, pizza, pasek, kostki) i w mniejszych krokach, z
   wyraźnym połączeniem obrazka z zapisem matematycznym na końcu. **Nie** używa
   luźniejszych słów: obowiązują te same definicje.

### Zasady
1. **Żadnego słowa bez definicji.** Potoczne skróty („wychodzi ładnie”, „to się
   skraca”, „przerzuć na drugą stronę”) są zakazane, bo nowicjusz nie wie, co znaczą,
   a później prowadzą do błędów. Pojęcie pada pierwszy raz zawsze z definicją ze
   „Słowniczka” danego tematu, potem używasz go konsekwentnie, tym samym słowem.
2. **Definicja = poprawna + prosta + przykład + nie-przykład.** Np. „Liczba kwadratowa
   to wynik mnożenia liczby całkowitej przez samą siebie, np. 36 = 6·6. Liczba 2 nie
   jest kwadratowa, bo żadna liczba całkowita razy sama siebie nie daje 2.”
3. **Etykieta kroku:** każdy krok rozwiązania zaczyna się krótkim tytułem mówiącym,
   PO CO go robimy (pole `label`, np. „Znajdź liczbę kwadratową schowaną w 72”),
   pod nim 1–3 zdania szczegółów i zapis. Te same typy kroków mają te same etykiety
   we wszystkich zadaniach danego poziomu (uczeń widzi schemat).
4. **Rozwiązane przykłady:** w wyjaśnieniu kilka różnych przykładów tego samego typu,
   każdy z pełnymi krokami. Tylko poprawne rozwiązania (błędy pokazuje `hint`).
5. **Jedno zdanie, jedna myśl,** do ok. 15 słów. „Ty”, tryb rozkazujący („policz”,
   „sprawdź”). Zakazane: „zauważmy, że”, „należy”, „wobec tego”, „zatem”, strona bierna.
6. **Dlaczego, nie tylko jak:** reguła ma krótkie „bo…” pokazane na liczbach (rozpisanie
   mnożenia, sprawdzenie odwrotne), nie wyprowadzenie z literami.
7. **Tekst przy wzorze:** zdanie i zapis, którego dotyczy, stoją obok siebie w tym samym kroku.
8. **Prawdziwie:** żadnych reguł, które „wygasają” w starszych klasach („mnożenie zawsze
   zwiększa”, „pierwiastek to połowa”). Wyjątki ważne w tej klasie mówisz wprost.
9. **Sprawdzenie na końcu,** gdzie się da: „Sprawdź: 6√2 = √36 · √2 = √72. Zgadza się.”
10. **Jedno pytanie „sprawdź się” na koniec wyjaśnienia,** nie przy każdym kroku.

### Poziom formalności według klas (Paweł, 2026-12-16)
Obowiązuje przy pisaniu każdej nowej lekcji i przy każdej poprawce istniejącej.
- **Klasy 4–8** (ułamki, potęgi, pierwiastki, procenty itd.): najpierw **formalna
  definicja** (pełna, poprawna, z nazwą pojęcia), pod nią **„Prościej”**: to samo
  lekkim językiem, tak żeby wolniej ucząca się osoba też to załapała.
- **Zerówka i klasy 1–3:** tylko prosty język, bez formalnych definicji. Formalne
  **nazwy** zostają (składnik, suma, dzielna, dzielnik, iloraz, czynnik, mnożna…),
  wprowadzane przy przykładzie.
- **Poprawność matematyczna i zapis zawsze na najwyższym poziomie**, w każdej klasie.
  Upraszczamy słowa, nigdy matematykę.

### Najmniejsze kroki (Paweł, 2026-12-22)
- Każdy przykład, „Sprawdź się” i ćwiczenie w klasach 4–8 ma kroki do przeklikania. Jeden krok to jeden mały ruch: co robisz, dlaczego („bo…”) i działanie na liczbach.
- Ten sam kolor zawsze znaczy to samo: licznik fioletowy, mianownik zielony, mnożnik albo dzielnik pomarańczowy, całości niebieskie.
- Rysunek pokazuje tę rzecz, o której mówi tekst (pizza to koło, nie pasek).
- Jedno polecenie na zadanie, pełnym zdaniem: „Ułamek 3/5 rozszerz przez 3.”
- „Na co uważać” podaje też dobry wynik, nie tylko błąd.
- Poziom 1 sprawdza wszystkie pojęcia z lekcji.

### Zapis wzorów (KaTeX; uwaga nauczycielki matematyki, 2026-12-16)
- Wzory „piętrowe” (ułamek w nawiasie z potęgą, pierwiastek z ułamka, ułamek
  piętrowy, nawias wokół wyrażenia z ułamkiem) piszemy w KaTeX, np.
  `\left( \frac{2}{3} \right)^3`, żeby nawiasy i kreski obejmowały całość.
- **Zakazane:** zwykły znak „(” albo „)” postawiony obok własnego komponentu ułamka
  (`.fr`). Nawias wtedy nie rośnie razem z ułamkiem (błąd w lekcji „Potęga ułamka”).
- Istniejące wzory przepisujemy na KaTeX **przy odbiorze i poprawkach danego działu**,
  nie wszystkie naraz (decyzja Pawła 2026-12-17).
- `hint` zostaje zwykłym tekstem (zasada w „Zasady wspólne dla generatorów”).

### Przykład kroku (wzór dla wszystkich)
> **Krok 1. Znajdź liczbę kwadratową schowaną w 72**
> Liczba kwadratowa to wynik mnożenia liczby całkowitej przez samą siebie: 1, 4, 9, 16,
> 25, 36, 49… (np. 36 = 6·6). Pierwiastek z niej to liczba całkowita: √36 = 6.
> Szukamy największej liczby kwadratowej, przez którą 72 dzieli się bez reszty. To 36, bo 72 : 36 = 2.
> `72 = 36 · 2`

Źródła: Karp, Bush, Dougherty, „13 Rules That Expire” (NCTM 2014); IES Mathematics
Intervention Toolkit (definicja przyjazna uczniowi); metaanaliza worked examples
(Educational Psychology Review 2023); Margulieux, Catrambone (subgoal labels);
Fyfe i in. 2014 (concreteness fading); Kalyuga, Chandler, Sweller (split-attention).

## Słowniczki tematów (definicje do użycia dosłownie albo bardzo blisko)
Format: **pojęcie**: definicja. Przykład. Nie-przykład.

### Kolejność działań
- **Wyrażenie**: zapis z liczb i znaków działań, który da się policzyć. Np. 5 + 3·4. Nie: „5 + =” (nie da się policzyć).
- **Kolejność działań**: umowa, w jakiej kolejności liczymy działania, żeby każdy dostał ten sam wynik: nawiasy, potęgi, mnożenie i dzielenie, dodawanie i odejmowanie.
- **Definicja na stronie tematu:** kolejność wykonywania działań to umowa, dzięki której każde wyrażenie ma tylko jeden wynik.
- **Od lewej do prawej**: gdy obok siebie stoją działania z tej samej grupy (mnożenie i dzielenie albo dodawanie i odejmowanie), liczymy je w kolejności, w jakiej czytamy. Np. 12 : 3 · 2 = 4 · 2 = 8. Nie: 12 : 6 = 2.

### Ułamki
- **Licznik i mianownik**: w ułamku 3/4 mianownik (4, na dole) mówi, na ile równych części dzielimy całość; licznik (3, na górze) mówi, ile takich części bierzemy.
- **Ułamek właściwy**: licznik mniejszy od mianownika, np. 3/4 (mniej niż całość). Nie: 5/4.
- **Ułamek niewłaściwy**: licznik większy od mianownika albo równy, np. 5/4 (więcej niż całość albo dokładnie całość).
- **Liczba mieszana**: całości i ułamek właściwy razem, np. 1¼ = 1 + 1/4.
- **Skracanie ułamka**: dzielenie licznika i mianownika przez tę samą liczbę naturalną większą od 1, przez którą obie dzielą się bez reszty. **Wartość się nie zmienia**, zmienia się tylko zapis: 2/4 = 1/2 (połowa pizzy to wciąż połowa).
- **Rozszerzanie ułamka**: mnożenie licznika i mianownika przez tę samą liczbę; wartość też się nie zmienia: 1/2 = 3/6.
- **Wspólny mianownik**: taki sam mianownik dwóch ułamków, otrzymany przez rozszerzanie. Np. 1/2 i 1/3 → 3/6 i 2/6.
- **NWW (najmniejsza wspólna wielokrotność)**: najmniejsza liczba, która dzieli się bez reszty przez obie liczby. NWW(4, 6) = 12. Nie 24: ona też się dzieli, ale nie jest najmniejsza.
- **Odwrotność**: ułamek z zamienionym licznikiem i mianownikiem; liczba razy jej odwrotność daje 1. Odwrotność 2/3 to 3/2, bo 2/3 · 3/2 = 1.

### Potęgi
- **Potęga**: krótszy zapis mnożenia tej samej liczby przez siebie. 3⁴ = 3·3·3·3 = 81. Nie: 3⁴ to nie 3·4.
- **Podstawa**: liczba, którą mnożymy (w 3⁴ to 3). **Wykładnik**: ile razy podstawa stoi w mnożeniu jako czynnik (w 3⁴ to 4: 3 · 3 · 3 · 3). Nie pisz „3 razy 4” ani „dwa razy 7”: w mowie to znaczy mnożenie przez wykładnik (review 4c/5, W2).
- **Liczba kwadratowa**: wynik mnożenia liczby całkowitej przez samą siebie, np. 36 = 6². Nie: 2.

### Pierwiastki
- **Liczba całkowita**: liczba bez części ułamkowej: …, −2, −1, 0, 1, 2, … Nie: 1,5 ani 1/2.
- **Liczba kwadratowa**: jak w Potęgach (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, …).
- **Pierwiastek kwadratowy** z liczby a (zapis √a): liczba nieujemna, która pomnożona przez siebie daje a. √49 = 7, bo 7·7 = 49. Nie: −7 (jest ujemna), ani 24,5 (to połowa 49).
- **Pierwiastek sześcienny** z a (zapis ∛a): liczba, która pomnożona przez siebie trzy razy daje a. ∛8 = 2, bo 2·2·2 = 8; ∛(−8) = −2.
- **Liczba pierwsza**: liczba większa od 1, która dzieli się bez reszty tylko przez 1 i przez samą siebie: 2, 3, 5, 7, 11… Nie: 9 (dzieli się przez 3).
- **Rozkład na czynniki pierwsze**: zapisanie liczby jako mnożenia samych liczb pierwszych. 72 = 2·2·2·3·3.
- **Wyłączanie czynnika przed pierwiastek**: zapisanie np. √72 jako 6√2. Wartość się nie zmienia, tylko zapis.

## Zasady wspólne dla generatorów
- Każdy poziom ma kilka **form**. Forma zależy od ziarna po kolei: `(ziarno − 1) mod liczba form` (od 4c i Etapu 5). W ćwiczeniach ziarno jest losowe, więc uczeń i tak dostaje formy losowo, a galeria pokazuje wszystkie po kolei.
- Gdy wylosowane liczby łamią warunek (np. wynik ujemny tam, gdzie zakazany), losuj
  dalej z tego samego RNG (deterministycznie). Po 100 nieudanych próbach zwróć
  stały przykład podany przy formie (test ma wykazać, że to się nie zdarza w 1000 ziaren).
- Postać wyniku: liczba całkowita, jeśli się da; ułamek zawsze nieskracalny; ułamek
  niewłaściwy wypisany jako liczba mieszana (np. 7/4 → 1¾ jako `1\frac{3}{4}`).
- Kroki: każdy krok to 1–2 krótkie zdania według „Stylu tłumaczenia” + zapis po kroku.
  Ostatni krok kończy się wynikiem, a gdy się da, krótkim sprawdzeniem.
- `hint` = pułapka z listy przy danej formie, pokazywana pod rozwiązaniem jako „Uważaj:”.
  **Zawsze na liczbach z tego zadania** (od 2026-12-10, uwaga Pawła: stały przykład 1/2 + 1/3 przy każdym zadaniu myli). Teksty `hint` przy formach niżej to wzory: liczby w nich zastąp liczbami zadania. Błędny wynik („to nie 4/11”) pokazuj tylko, gdy wychodzi sensowna liczba (dodatni mianownik, nie zero w mianowniku); inaczej samo zdanie z liczbami zadania. `hint` tylko przy formach, w których ta pułapka może wystąpić.
- **Krok pokazuje liczby, nie samą regułę** (od 2026-12-10): każdy rachunek z kroku stoi w zdaniach na liczbach zadania („28 : 4 = 7, więc pierwszy ułamek mnożysz przez 7”, „2·9 + 1 = 19”, „dzielisz licznik i mianownik przez 6”). Zakazane: „pomnóż przez tę samą liczbę”, „podziel przez wspólny dzielnik” bez podania liczby.
- **Jeden krok na jedną czynność, nie na jedną liczbę:** ta sama czynność na dwóch liczbach (np. zamiana dwóch liczb mieszanych) to jeden krok z dwoma rachunkami.
- **Pojęcie w kroku = definicja przy pierwszym użyciu w danym zadaniu** (np. NWW, NWD, odwrotność), krótko, ze „Słowniczka”.
- **Obrazek kroku:** każdy krok ma `visual: StepVisual` według `docs/ui-design.md` („Kroki z obrazkiem”, typy TS); które adnotacje w którym kroku, opisane przy tematach niżej w nawiasach kwadratowych.
- **`hint` to zwykły tekst, nie LaTeX** (błąd z Etapu 4: w „Uważaj” było widać `−1^{2}` i `1\frac{1}{2}`): ułamki jako „3/7”, liczby mieszane „2 1/4”, potęgi Unicode „5²”, mnożenie „·”. Test: żaden `hint` nie zawiera `\`, `{`, `}`, `^`.
- **Zakazane w zdaniach kroków (test na 1000 ziaren każdego typu i każdego sposobu, błąd z Etapu 4):** „Wykonaj to działanie”, „Pomnóż liczniki przez siebie”, „Wykonaj działanie na licznikach”, „przez mianownik drugiego”, „tę samą liczbę”, „NWW równemu”, „mnożysz przez 1”, rachunek zamiany na mieszaną w postaci „1·20 + 7 = 27”. Każde zdanie kroku (`text`) zawiera co najmniej jedną liczbę, a każdy wynik z `box` i każdy mnożnik `mul` stoi w `text` tego kroku.
- **Limity liczb (decyzja Pawła 2026-12-10):** ćwiczenie ma uczyć tematu, nie żmudnego liczenia. Limity przy poziomach niżej są twarde (test na 1000 ziaren sprawdza każdą liczbę w każdym `visual.line`).
- **Wynik całkowity:** gdy ułamek po skróceniu ma mianownik 1, ostatni krok to „4/4 = 1” (nie zostawiaj 1/1).
- Drugi sposób (`methods[1]`) tylko tam, gdzie jest opisany niżej, i tylko gdy
  daje inne kroki niż sposób 1.
- Kolejność działań (używana w wielu tematach): nawiasy → potęgi i pierwiastki →
  mnożenie i dzielenie od lewej → dodawanie i odejmowanie od lewej.

---

## Temat: Kolejność działań (`kolejnosc-dzialan`, klasy 4–6)

**Wszystkie poziomy:** ścieżka 4 stopni (1 nawiasy, 2 potęgi i pierwiastki, 3 mnożenie i dzielenie od lewej, 4 dodawanie i odejmowanie od lewej). Jeden krok = jedno działanie: `visual.line` to całe wyrażenie, liczona część w `box` z wynikiem, `stage` = stopień tej części. **Zdania kroku zawsze na liczbach**, wzór (z mockupu „Trudny”): label „Stopień 3, od lewej.”, text „Pierwsze od lewej jest dzielenie: 121 : 11 = 11.”; w nawiasie „W nawiasie też obowiązuje kolejność: najpierw mnożenie 2 · 4 = 8, dopiero potem dodawanie.”; potęga „11² = 11 · 11 = 121.”. Ostatni krok (stage 99): „Wynik: 47.” `hint` na liczbach z zadania, np. „Nie licz po kolei od lewej: 6 + 2 · 5 to 6 + 10 = 16, a nie 8 · 5 = 40.”

**Sposób 2 „Kilka części naraz”** (decyzja Pawła 2026-12-10, mockup „Trudny, szybciej”): na poziomach 2 i 3, tylko gdy w co najmniej jednym kroku liczą się naraz ≥ 2 części (inaczej brak sposobu 2). Algorytm: podziel wyrażenie na składniki rozdzielone + i − poza nawiasami. W każdej rundzie weź z każdego składnika jego następne działanie (według kolejności wewnątrz składnika) i wykonaj naraz wszystkie, których stopień jest równy najniższemu stopniowi wśród nich; każde w osobnym `box` w tej samej linii. Stopień 4 (+ i − między składnikami) zawsze po jednym, od lewej. Zdanie przy kroku z kilkoma `box`: „Stopień 1, dwa nawiasy naraz. Drugi nawias nie zależy od pierwszego, więc liczysz oba w tej samej linijce: 2 · 4 = 8 i 8 − 5 = 3.” Ostatni krok: „Wynik: 47, ten sam, w 7 linijkach zamiast 9. Uważaj: naraz licz tylko części rozdzielone znakiem + lub −, albo osobne nawiasy.” (liczby linijek wyliczone). Test: wynik sposobu 2 = wynik sposobu 1; sposób 2 ma mniej kroków.

### Poziom 1 (`kolejnosc-1`): dwa działania, bez nawiasów (bez zmian)
Formy: `a + b·c`, `a − b·c`, `a + b:c`, `a − b:c`, `b·c + a`, `b:c − a`.
- a: 1–30; b, c: 2–10. Przy dzieleniu b = c·k, k: 2–10 (zawsze bez reszty). Wynik ≥ 0. Awaryjny: `5 + 3·4 = 17`.
- Kroki: 1) mnożenie albo dzielenie [box, stage 3]; 2) dodawanie albo odejmowanie [box, stage 4]; 3) „Wynik: …” [stage 99].

### Poziom 2 (`kolejnosc-2`): trzy działania, mnożenie i dzielenie od lewej, nawiasy (bez zmian w formach)
Formy: `a : b · c`, `a · b : c`, `(a + b) : c · d`, `(a − b) : c · d`, `a − b · c : d`.
- Liczby 2–20 (a do 100 przy formach z dzieleniem na początku). Dzielenie bez reszty, wyniki pośrednie ≥ 0, wynik 0–200. Awaryjny: `(18 − 6) : 3 · 2 = 8`.
- `hint` (formy z `:` i `·` obok siebie): „Mnożenie i dzielenie są równorzędne, licz od lewej: 12 : 3 · 2 = 4 · 2 = 8, a nie 12 : 6 = 2.” (liczby zadania).

### Poziom 3 (`kolejnosc-3`): długie wyrażenia (zmiana 2026-12-10, Paweł: „żeby trzeba było się chwilę zastanowić”)
4–5 liczb, kilka nawiasów, potęga, co najmniej 3 różne z czterech działań. Formy:
`a − (b + c·d)² : e + f·(g − h)`, `(a + b)·c − d² : e`, `a·(b − c)² − (d + e) : f`, `(a − b)² : c + d·e − f`, `−a² + b·(c − d)`.
- Liczby 1–12, podstawa potęgi (po policzeniu nawiasu) 2–12, wykładnik 2 (3 tylko gdy podstawa ≤ 5). Dzielenie bez reszty. Każdy wynik pośredni od −100 do 400, wynik końcowy od −100 do 200.
- Awaryjny: `40 − (3 + 2·4)² : 11 + 6·(8 − 5) = 47` (mockup).
- `hint`: formy z nawiasem z mnożeniem w środku: „W nawiasie też obowiązuje kolejność: (3 + 2 · 4) to 3 + 8 = 11, a nie 5 · 4 = 20.”; forma `−a² + …`: „−5² to −(5 · 5) = −25, a (−5)² = (−5) · (−5) = 25. Potęga dotyczy tylko liczby tuż pod nią.” (liczby zadania; błąd z Etapu 4: „potęga dotyczy tylko podstawy 1: 1 · 1 = 1” bez porównania z (−a)² nic nie uczy, a = 1 wyklucz).

**Test niezależny:** osobny ewaluator wyrażeń w `tests/`: wartość KAŻDEJ linii `visual.line` (po zamianie `box` na `body`) równa `answer`; wartość każdego `box.body` równa `box.result`; `stage` każdego `box` zgodny z rodzajem działania (nawias 1, potęga 2, · i : 3, + i − 4).

---

## Dział: Ułamki (lekcje; zatwierdzone przez Pawła 2026-12-11 na makiecie `docs/mockups/ulamki-lekcja-1.html`)
Decyzja Pawła 2026-12-11: zamiast jednego tematu „Ułamki” osobne lekcje, każda o jednej umiejętności. Adres lekcji `/tematy/ulamki/<slug>/`.

| Nr | Slug | Tytuł | Opis (jedna linijka na liście) |
|---|---|---|---|
| 1 | `czym-jest-ulamek` | Czym jest ułamek | licznik, mianownik, kreska ułamkowa, jak czytać |
| 2 | `wlasciwe-niewlasciwe-mieszane` | Ułamki właściwe, niewłaściwe i liczby mieszane | zamiana w obie strony |
| 3 | `rozszerzanie` | Rozszerzanie ułamków | ten sam ułamek, inny zapis |
| 4 | `skracanie` | Skracanie ułamków | najprostszy zapis ułamka |
| 5 | `porownywanie` | Porównywanie ułamków | który większy i dlaczego |
| 6 | `ulamki-dziesietne` | Ułamki dziesiętne | zapis, czytanie, zamiana na zwykłe i odwrotnie |
| 7 | `dodawanie-odejmowanie` | Dodawanie i odejmowanie | ten sam i różne mianowniki |
| 8 | `mnozenie` | Mnożenie | skracanie na krzyż, ułamek z liczby |
| 9 | `dzielenie` | Dzielenie | mnożenie przez odwrotność |
| 10 | `dzialania-dziesietne` | Działania na ułamkach dziesiętnych | dodawanie, odejmowanie, mnożenie, dzielenie |
| 11 | `dzialania-laczne` | Działania łączne | długie działania, ścieżka 6 stopni (obecny temat „Ułamki”, ćwiczenia `ulamki-1…3`) |
| 12 | `wszystko-naraz` | Wszystko naraz | zadania mieszane ze wszystkich lekcji |

Dlaczego dziesiętne na 6. miejscu: zamiana 3/4 = 75/100 = 0,75 wymaga rozszerzania i skracania (lekcje 3, 4), a działania na dziesiętnych (10) idą po działaniach na zwykłych, żeby lekcje 11 i 12 mieszały oba zapisy. Zakres porównany z wymaganiami podstawy programowej SP (skracanie i rozszerzanie, wspólny mianownik, porównywanie, zamiana zwykłe ↔ dziesiętne, cztery działania na zwykłych, mieszanych i dziesiętnych).

**Schemat każdej lekcji:** definicja formalna → „Prościej” (to samo prostym językiem) → rysunek z podpisanymi częściami → krótkie sekcje wyjaśnienia → (gdy lekcja jest algorytmem) ścieżka i przykład krok po kroku → jedno pytanie „Sprawdź się” → ćwiczenia na 3 poziomach. Przykłady zawsze policzone do końca.

### Lekcja 1: Czym jest ułamek (`czym-jest-ulamek`)
**Definicja:** „Ułamek zwykły to liczba zapisana w postaci a/b, gdzie a i b są liczbami naturalnymi, a b jest różne od zera. Liczbę a nazywamy licznikiem, liczbę b mianownikiem, a kreskę między nimi kreską ułamkową.”

**Prościej:** „Mianownik (na dole) mówi, na ile równych części dzielisz całość. Licznik (na górze) mówi, ile takich części bierzesz. W 3/4 dzielisz całość na 4 równe części i bierzesz 3 z nich.”

**Rysunek z podpisami:** duży ułamek 3/4, trzy strzałki z podpisami: „licznik: ile części bierzesz”, „kreska ułamkowa: znaczy to samo co dzielenie”, „mianownik: na ile równych części dzielisz całość”. Obok koło podzielone na 4 równe części, 3 zamalowane, podpis „3/4 koła”.

**Nie-przykłady** (nagłówek „To nie są ułamki”, brzmienie z zatwierdzonej makiety): 3/0 z czerwonym ✗ i „Nie da się podzielić całości na 0 części. Dlatego mianownik nigdy nie jest zerem.” Rysunek: koło pocięte na 4 nierówne kawałki, podpis „To nie są czwarte części. Kawałki muszą być równe.”

Sekcje wyjaśnienia (każda 1–3 krótkie zdania + zapis albo rysunek):
1. **Jak czytać ułamek.** „Licznik czytasz jak liczbę: jedna, dwie, trzy. Mianownik czytasz jak część: druga, trzecia, czwarta.” Tabela: 1/2 jedna druga (inaczej połowa), 1/3 jedna trzecia, 1/4 jedna czwarta (inaczej ćwierć), 2/5 dwie piąte, 5/8 pięć ósmych, 1/10 jedna dziesiąta, 7/10 siedem dziesiątych, 3/100 trzy setne. Pod tabelą podsekcja „Dlaczego raz „ósme”, a raz „ósmych”?”: „Mianownik mówisz w różnej formie. Forma zależy od licznika:” i tabela (licznik / mianownik mówisz tak / przykłady): 1 → ósma, setna (1/8 jedna ósma); 2, 3, 4 → ósme, setne (3/8 trzy ósme); od 5 do 21 → ósmych, setnych (5/8 pięć ósmych, 12/100 dwanaście setnych); od 22 w górę → patrzysz na ostatnią cyfrę: 2, 3, 4 to setne, inna to setnych (22/100 dwadzieścia dwie setne, 25/100 dwadzieścia pięć setnych). Bez analogii z liczeniem rzeczy (Paweł 2026-12-11: „książki” mają inne końcówki i mylą).
2. **Ułamek to dzielenie.** „Kreska ułamkowa znaczy to samo co znak dzielenia: 3/4 = 3 : 4.” Na konkrecie: „3 pizze dzielisz równo między 4 osoby. Każdą pizzę kroisz na 4 części i każda osoba bierze po jednej części z każdej pizzy. Każda dostaje 3 części, czyli 3/4 pizzy.” Rysunek: 3 koła, każde na 4 części, kolory osób.
3. **Wszystkie części i żadna.** „4/4 to wszystkie 4 części, czyli cała pizza: 4/4 = 1. 0/4 to żadna część: 0/4 = 0.” Jedno zdanie zapowiedzi: „Ułamki większe od całości, jak 5/4, poznasz w lekcji 2.”
4. **Sprawdź się:** „Pizza jest pokrojona na 8 równych kawałków. Zjadłeś 3. Jaką część pizzy zjadłeś, a jaka została?” Dwa pola ułamka („Zjadłeś” 3/8, „Zostało” 5/8), sprawdzanie jak w ćwiczeniach.

Bez ścieżki i przykładu krok po kroku: lekcja 1 uczy pojęcia, nie algorytmu.

**Odmiana zapisu słownego (dane dla generatora, wpisane na sztywno, nie składane regułą z głowy):**
- Licznik: 1 → „jedna”, 2 → „dwie”, pozostałe jak zwykła liczba („trzy”, „dwanaście”, „dwadzieścia jeden”, „dwadzieścia dwie”). Gdy licznik kończy się na 2 (poza 12), piszesz „dwie”: „dwadzieścia dwie”, „trzydzieści dwie”.
- Mianownik, trzy formy: po liczniku 1 (mianownik l.poj.), po liczniku kończącym się na 2, 3, 4 poza 12–14 (mianownik l.mn.), w pozostałych przypadkach, także 21, 31… (dopełniacz l.mn.):

| d | po 1 | po 2–4 | po 5+ |
|---|---|---|---|
| 2 | druga | drugie | drugich |
| 3 | trzecia | trzecie | trzecich |
| 4 | czwarta | czwarte | czwartych |
| 5 | piąta | piąte | piątych |
| 6 | szósta | szóste | szóstych |
| 7 | siódma | siódme | siódmych |
| 8 | ósma | ósme | ósmych |
| 9 | dziewiąta | dziewiąte | dziewiątych |
| 10 | dziesiąta | dziesiąte | dziesiątych |
| 11 | jedenasta | jedenaste | jedenastych |
| 12 | dwunasta | dwunaste | dwunastych |
| 100 | setna | setne | setnych |

Przykłady kontrolne (do testu): 1/2 „jedna druga”, 3/4 „trzy czwarte”, 5/8 „pięć ósmych”, 12/100 „dwanaście setnych”, 21/100 „dwadzieścia jeden setnych”, 22/100 „dwadzieścia dwie setne”, 25/100 „dwadzieścia pięć setnych”, 44/100 „czterdzieści cztery setne”, 99/100 „dziewięćdziesiąt dziewięć setnych”.

**Ćwiczenia lekcji 1** (poziomy `ulamki-l1-1`, `ulamki-l1-2`, `ulamki-l1-3`, komponent `LessonExercise` + `CheckTask`, typ `InputTask` w `src/generators/input-task.ts`). Uczeń **wpisuje** odpowiedzi w pola, jedno pole na każdy krok (decyzja Pawła 2026-12-11, zachowanie w `docs/ui-design.md`, „Zadanie z polami”). Pola: poziom 1 „Wszystkich części”, „Zamalowanych części”, „Ułamek”; poziom 2 cyframi „Licznik”, „Mianownik”, słowami „Licznik słowami”, „Mianownik słowami” (mianownik 2 tylko przy cyframi, bo „połowa”); poziom 3 (a) „Wszystkich części”, „Niezamalowanych części”, „Ułamek”, (b) „Ułamek” albo „Dzielna” : „Dzielnik”, (c) „Wszystkich kawałków”, „Zostało kawałków”, „Ułamek”. Kroki mówią liczby bez odmiany przez liczbę („Zamalowanych części: 3.”), żeby zdanie było poprawne dla każdej liczby. Formy zadań:
- **Poziom 1 (łatwy): „Jaką część figury zamalowano?”** Rysunek: pasek albo koło (losowo) podzielone na d równych części, d 2–10, zamalowane p, p od 1 do d−1, zamalowane części mogą nie stać obok siebie. Wynik: p/d i zapis słowny. Kroki: „Policz wszystkie części: 8. To mianownik.” → „Policz zamalowane części: 3. To licznik.” → „Wynik: 3/8, czyli trzy ósme.” `hint`: „Mianownik to liczba wszystkich części, nie tylko niezamalowanych. Zamalowanych części: 3, wszystkich: 8, więc 3/8, a nie 3/5.” (liczby z zadania; bez „3 zamalowane”, bo przy 1 byłby błąd odmiany, review 4d).
- **Poziom 2 (średni)**, dwie formy po równo: „Zapisz cyframi: pięć ósmych.” i „Zapisz słowami: 7/10.” d 2–10 albo 100 (100 w ok. 1/4 losowań), p od 1 do d−1. Kroki: „Pięć to licznik, ósmych to mianownik 8.” → wynik; przy słowach krok nazywa końcówkę: „Licznik 7, czyli 5 albo więcej: końcówka -ych, siedem dziesiątych.” `hint`: „Pięć ósmych to 5/8, a nie 8/5: najpierw czytasz licznik.”
- **Poziom 3 (trudny)**, trzy formy po równo: (a) „Jaka część figury NIE jest zamalowana?” z rysunkiem, d 3–10 (d = 2 daje zawsze 1/2, za łatwe na poziom trudny), wynik (d−p)/d, krok „Wszystkich części 8, zamalowane 3, niezamalowane 8 − 3 = 5.”; (b) „Zapisz jako ułamek: 3 : 7.” albo „Zapisz jako dzielenie: 5/9.” (po równo), d 2–12; (c) „Tort pokrojono na 12 równych kawałków. Zjedzono 5. Jaka część tortu została?” d 4–12, wynik (d−p)/d. Na tym poziomie losuj tylko tak, żeby wynik był nieskracalny (skracanie to lekcja 4). `hint` (a), (c): „Zostało to wszystkie części minus zjedzone: 12 − 5 = 7, więc 7/12.”

**Test niezależny:** tabela odmiany w teście wpisana osobno od generatora, wszystkie przykłady kontrolne wyżej; dla każdej pary p 1–99, d 2–10 i 100, p < d: zapis słowny = zapis z tabeli testu; rysunek ma dokładnie d części i dokładnie p zamalowanych (liczone w danych rysunku); poziom 3: NWD(licznik, mianownik) = 1; 1000 ziaren na poziom bez wyjątku.

### Lekcja 2: Ułamki właściwe, niewłaściwe i liczby mieszane (`wlasciwe-niewlasciwe-mieszane`)
Treść lekcji: dosłownie z zatwierdzonej makiety `docs/mockups/ulamki-lekcja-2.html` (Paweł 2026-12-11), kod `src/components/lessons/WlasciweNiewlasciweMieszane.astro`. Kolejno: definicje właściwego i niewłaściwego + „Prościej” + trzy karty (3/4, 4/4 = 1, 5/4); liczba mieszana (definicja z nazwami części: część całkowita, część ułamkowa), duże 2 3/4 z podpisami, czytanie; zamiana na liczbę mieszaną (11/4, przepis w 4 krokach, reszta 0: 8/4 = 2); zamiana na ułamek niewłaściwy (2 3/4, 3 kroki, krótki zapis (2 · 4 + 3)/4); ramka „Na co uważać”; „Sprawdź się”: 7/3 = 2 1/3 (pole liczby mieszanej) i 2 1/5 = 11/5.

**Ćwiczenia lekcji 2** (`ulamki-l2-1…3`, `src/generators/ulamki-lekcje/wlasciwe-niewlasciwe-mieszane.ts`). Zmiana 2026-12-11 po odbiorze (Paweł: „ćwiczenia są praktycznie takie same w każdym poziomie”): każdy poziom to inny rodzaj zadania.
- **Poziom 1**: tylko „Jaki to ułamek: n/d?”, przyciski „właściwy / niewłaściwy”, d 2–12, licznik mniejszy, równy albo większy (do 2d + 3), po równo.
- **Poziom 2**: zamiany, po równo: (a) „Zamień na liczbę mieszaną: n/d”, d 2–12, część całkowita 1–9, reszta zawsze różna od 0 i nieskracalna z mianownikiem (przy reszcie 0 same pola zdradzałyby, że wynik jest całkowity; Paweł 2026-12-11), pola „Wynik dzielenia”, „Reszta”, „Liczba mieszana”; (b) „Zamień na ułamek niewłaściwy: w r/d”, d 3–12, w 1–9, jedno pole „Ułamek” (Paweł 2026-12-12: bez pól pośrednich).
- **Poziom 3**: tylko zadania z treścią, kilka kroków, po równo: (a) „<Imię> ma w r/d pizzy. Każdą pizzę pokrojono na d kawałków. Na kolację zjadł/zjadła e kawałków. Ile kawałków zostało i jaki to ułamek pizzy?”, pola „Kawałków na początku”, „Zostało kawałków”, „Zostało pizzy” (ułamek); (b) „Babcia upiekła w ciasta. Każde pokroiła na d kawałków. Goście zjedli e kawałków. Ile ciasta zostało? Zapisz jako liczbę mieszaną.”, pola „Kawałków na początku”, „Zostało kawałków”, „Zostało ciasta” (liczba mieszana); (c) jak (a), potem „mama przyniosła jeszcze jedną całą pizzę / dwie całe pizze. Ile pizzy ma teraz?”, pola „Kawałków na początku”, „Po kolacji”, „Kawałków teraz”, „Pizzy teraz” (liczba mieszana). Pizza dzielona na 4, 6, 8, 10 albo 12 kawałków. Przykład Pawła „3,5 pizzy” zapisany jako liczba mieszana, bo ułamki dziesiętne są w lekcji 6.
- Liczby mieszane w treści zadań mają nieskracalną część ułamkową (np. bez „1 6/8”), bo skracanie jest w lekcji 4. Wyniki mogą być nieskrócone (np. zostało 24/12 pizzy), bo to liczba kawałków.
- Odmiana po liczbie przez `plural` (`src/lib/fraction-words.ts`): „4 kawałki”, „5 kawałków”. Przy okazji poprawione w lekcji 1: „na 4 równe kawałki” zamiast „na 4 równych kawałków”.

### Lekcje 3–10 i 12 (Etap 4f, 2026-12-12)
Paweł zlecił resztę działu naraz, bez makiet po kolei („Wiesz już, jaki schemat mamy”). Treść stron: `src/components/lessons/<Nazwa>.astro`, układ według „Schemat każdej lekcji” wyżej. Generatory: `src/generators/ulamki-lekcje/<slug>.ts`.

**Zasady wspólne ćwiczeń:**
- Pola: zwykle tylko wynik. Pola pośrednie tylko tam, gdzie polecenie o nie prosi (Paweł 2026-12-12 o lekcji 2: „daj samo miejsce na wpisanie ułamka”).
- „Wynik zapisz w najprostszej postaci” = ułamek nieskracalny, a większy od 1 jako liczba mieszana. Definicja jest w lekcji 7. Pole ma wtedy zawsze trzy okienka (puste pierwsze = 0), bo sam kształt pola zdradzałby, czy wynik jest większy od 1 (review 4f).
- Przy „zapisz jako ułamek o mianowniku 10, 100 albo 1000” uznany jest każdy z tych mianowników, który daje dobrą wartość.
- Skracanie w krokach zapisujesz działaniami („9 : 3 = 3 i 3 : 3 = 1”), nie słowem „zostaje”, bo kojarzy się z resztą. „Zamień na liczbę mieszaną” zamiast „wyłącz całości” (drugą nazwę podaje lekcja 7).
- W zadaniach z miarami (m, km, kg, l) w lekcji 7 mianowniki 2, 4, 5, 8, 10.
- Dobra wartość w innej postaci (6/8 zamiast 3/4) nie jest uznana, ale uczeń dostaje osobny komunikat: „Wartość jest dobra, ale zapis nie jest taki, jak w poleceniu.”
- Ułamek dziesiętny: przecinek albo kropka, zera na końcu bez znaczenia (0,5 = 0.5 = 0,50).
- Mianowniki w lekcjach 5, 7, 8, 9 do 36.
- Po liczbie nie stawiasz dwukropka, gdy dalej w zdaniu jest dzielenie („Dla 18 i 24 to 6: 18 : 6 = 3” wygląda jak dwa dzielenia). Piszesz „czyli”, „więc” albo nowe zdanie. Pilnuje tego test (Paweł 2026-12-12).
- NWD zapisujesz od razu wzorem: NWD(18, 24) = 6 (Paweł 2026-12-12).
- Podpowiedź przy rozszerzaniu i skracaniu pokazuje oba błędy: sam licznik i sam mianownik (Paweł 2026-12-12).

| Lekcja | Poziom 1 | Poziom 2 | Poziom 3 |
|---|---|---|---|
| 3 `rozszerzanie` | rozszerz przez podaną liczbę | rozszerz do podanego mianownika albo licznika | dwa ułamki do najmniejszego wspólnego mianownika; z treścią (czekolada, pizza, parking) |
| 4 `skracanie` | skróć przez podaną liczbę (2–10) | dwie formy po równo: podaj NWD licznika i mianownika, potem ułamek nieskracalny; podaj NWW mianowników dwóch ułamków, potem rozszerz oba | z treścią „jaka to część” (klasa, książka, jabłka): najpierw ułamek z liczb z zadania, potem nieskracalny; niewłaściwy: skróć i zamień na liczbę mieszaną |
| 5 `porownywanie` | same ułamki właściwe: ten sam mianownik, ten sam licznik, różne mianowniki 2–6 (też równe ułamki) | liczby mieszane i ułamki niewłaściwe: dwie mieszane, dwa niewłaściwe, mieszana i niewłaściwy (też równe) | ustaw trzy ułamki; z treścią „kto więcej” |
| 6 `ulamki-dziesietne` | zapis z kreską ↔ z przecinkiem przy mianowniku 10, 100, 1000 | zamiany w obie strony: raz ułamek mniejszy od 1, raz liczba mieszana | porównywanie: ustaw trzy liczby; z treścią zwykły kontra dziesiętny |
| 7 `dodawanie-odejmowanie` | ten sam mianownik | raz ułamki o różnych mianownikach, raz liczby mieszane (też rozmienianie całości) | same zadania z treścią: jedno działanie (dodać czy odjąć) albo dwa (ile ubyło razem, ile zostało) |
| 8 `mnozenie` | liczba razy ułamek, ułamek z liczby, ułamek razy ułamek bez skracania | raz skracanie na krzyż, raz liczby mieszane | same zadania z treścią: ułamek z liczby, ile zostało, część z części |
| 9 `dzielenie` | odwrotność | ułamek : ułamek, ułamek : liczba, liczba : ułamek, liczby mieszane | same zadania z treścią: ile porcji wyjdzie („ile razy się mieści”) albo jak duża jest jedna (podział po równo) |
| 10 `dzialania-dziesietne` | dodawanie i odejmowanie | mnożenie, dzielenie, razy i przez 10, 100, 1000 | z treścią: zakupy na wagę, reszta, „ile razy się mieści” |
| 12 `wszystko-naraz` | poziom 1 z lekcji 1–10 | poziom 2 z lekcji 1–10 | poziom 3 z lekcji 1–10 oraz zwykłe i dziesiętne w jednym zadaniu |

**Poziomy się nie powtarzają (Paweł 2026-12-27, lekcje 4–9):** łatwy to jedna umiejętność na małych liczbach, średni łączy dwa rodzaje na zmianę (tu są liczby mieszane), trudny to treść albo porównywanie, nie ten sam rachunek co w średnim.

**Do klikania w treści:** lekcja 6 „Jak czytać” (`ReadDecimal`), lekcja 9 „Odwrotność” (`PickExample`), lekcja 10 „Razy i przez 10, 100, 1000” (`ShiftComma`). Kroki w `src/lib/decimal-steps.ts` i `inverseExamples`.

Lekcja 12 nie losuje zadań z lekcji 11, bo tamte mają inny wygląd (ścieżka z wyborem działania).

## Temat: Ułamki (`ulamki`, klasy 4–6)

**Wszystkie poziomy:** ścieżka 6 stopni: 1 liczby mieszane → ułamki niewłaściwe, 2 potęgi, 3 dzielenie → mnożenie przez odwrotność, 4 mnożenie (najpierw na krzyż), 5 dodawanie i odejmowanie od lewej (wspólny mianownik), 6 wynik (skróć, wyłącz całości). Kroki idą po ścieżce, stopnie, których w zadaniu nie ma, pomijasz. Zdania i adnotacje każdego rodzaju kroku dosłownie według mockupu `ulamki-sciezka.html` (liczby z zadania):
- *zamiana mieszanej* [stage 1, box mieszana → ułamek]: „2 całe to 8 czwartych (2 · 4 = 8), plus 1 czwarta: 8 + 1 = 9. Czyli 9/4.” Dwie mieszane w zadaniu: jeden krok, dwa `box`, dwa rachunki.
- *potęga* [stage 2, box]: „Do potęgi podnosisz licznik i mianownik: 2² = 4, 3² = 9.”
- *odwrotność* [stage 3, box `a/b : c/d` → `a/b · d/c`]: „Pierwszy ułamek zostaje, dzielenie zmieniasz na mnożenie, drugi ułamek odwracasz: 4/15 → 15/4.” Przy pierwszym użyciu w zadaniu definicja: „Odwrotność to ten sam ułamek odwrócony do góry nogami.”
- *na krzyż* [stage 4, `cross`], **zawsze** przed mnożeniem: „2 i 4 dzielisz przez 2: zostaje 1 i 2. 3 i 3 dzielisz przez 3: zostaje 1 i 1.”; para bez wspólnego dzielnika: „9 i 5 nie mają wspólnego dzielnika, więc ta przekątna jest przerywana i nic nie skreślasz.”; gdy obie pary bez: „… Tu nic nie skrócisz.”
- *pomnóż* [stage 4, box]: „1 · 3 = 3, 1 · 2 = 2.” (licznik i mianownik na liczbach).
- *NWW* [stage 5, `list`, zapis BEZ zmian, czyli wyjściowe ułamki; błąd z Etapu 4: ten krok pokazywał już rozszerzone]: „NWW to najmniejsza liczba, która dzieli się przez oba mianowniki. Wypisz wielokrotności i znajdź pierwszą wspólną: 12.” Lista: gdy NWW > 10 · mianownik, pierwsze 4 wielokrotności, „…”, NWW.
- *rozszerz* [stage 5, `mul` przy ułamkach, które mnożysz; ułamka z mnożnikiem 1 nie oznaczasz i nie piszesz o nim]: „12 : 6 = 2, więc pierwszy ułamek mnożysz przez 2. 12 : 4 = 3, więc drugi przez 3.” Gdy jeden mianownik już równy NWW: „Drugi ułamek ma już mianownik 12, zostaje bez zmian.”
- *dodaj/odejmij liczniki* [stage 5, box]: „10 + 9 = 19. Mianownik 12 zostaje.”
- *skróć* [stage 6, `cutN`/`cutD`]: „12 i 10 dzielisz przez 2: 6/5.”
- *wyłącz całości* [stage 6, box ułamek → mieszana]: „W 19 mieści się 12 jeden raz, zostaje 7. Czyli 1 cała i 7/12.” (dwa razy, trzy razy…). Całkowity: „4/4 = 1”.
- ostatni krok [stage 99]: „Wynik: 1 7/12.”

**Limity (wszystkie poziomy, decyzja Pawła):** żaden mianownik w żadnej linii > 36 (więc NWW ≤ 36), żaden licznik > 200, wynik > 0 z mianownikiem ≤ 36.

### Poziom 1 (`ulamki-1`): ten sam mianownik + proste mnożenie
Formy: `p/d + q/d`, `p/d − q/d`, `p/d₁ · q/d₂`.
- Dodawanie/odejmowanie: d 2–12, p, q 1 do d−1, przy odejmowaniu wynik > 0. Mnożenie: ułamki właściwe nieskracalne, mianowniki 2–6, liczniki 1–5 (np. 2/3 · 3/4). **Bez dzielenia** (od poziomu 2) i bez liczb mieszanych.
- Awaryjny: `1/5 + 2/5 = 3/5`.
- `hint`: + i −: „Mianowników nie dodajesz: 3/7 + 2/7 = 5/7, a nie 5/14.” (− bez błędnego wyniku z zerem); mnożenie: „Przy mnożeniu nie szukasz wspólnego mianownika: mnożysz licznik przez licznik i mianownik przez mianownik.”
- Sposób 2 przy mnożeniu („najpierw pomnóż, potem skróć”) tylko gdy na krzyż coś się skraca.

### Poziom 2 (`ulamki-2`): różne mianowniki, dzielenie, liczby mieszane w jednym działaniu
Formy: `p/d₁ + q/d₂`, `p/d₁ − q/d₂` (prostsze formy, zostają), `p/d₁ : q/d₂`, `w p/d₁ · q/d₂`, `w p/d₁ · q/d₂ ± r/d₃` (np. `2 1/4 · 2/5 + 3/10`, mockup „Liczby mieszane”).
- Mianowniki 2–12, ułamki właściwe nieskracalne, całości 1–3, limity wspólne wyżej. Formy dodawania/odejmowania i dzielenia z prawdopodobieństwem łącznie ok. 1/2 (żeby poziom nie był za trudny).
- Awaryjny: `2 1/4 · 2/5 + 3/10 = 1 1/5`.
- Sposób 2 (iloczyn mianowników) tylko przy formach `p/d₁ ± q/d₂` i tylko gdy NWW ≠ d₁·d₂; jego kroki też z liczbami („6 · 4 = 24, więc wspólny mianownik 24. Pierwszy ułamek mnożysz przez 4, drugi przez 6.”).
- `hint`: na formie zadania (różne mianowniki: „5/6 + 3/4 to nie 8/10: najpierw wspólny mianownik.”; mieszana: „Liczbę mieszaną zamień na ułamek niewłaściwy, zanim pomnożysz: 2 1/4 to 9/4.”; dzielenie: „Dzielenie przez 4/15 to mnożenie przez 15/4.”).

### Poziom 3 (`ulamki-3`): potęgi ułamków i długie wyrażenia (4–5 liczb)
Formy (zmienione w 4c, czekają na akceptację Pawła, pytanie w `docs/pytania.md`): `(a/b)² · c/d + w e/f − g/h` (mockup „Długie działanie”), `(a/b)² : c/d + e/f − g/h`, `w p/d : q/e + (r/s)²`, `w p/d − (a/b)² · c/d + e/f`. Powód: goal 4c wymaga potęgi w każdej formie, a dawna forma 4 jej nie miała; kolejność składników tak, żeby wynik był dodatni.
- Podstawa potęgi: licznik 1–3, mianownik 2–4 (węższe niż wcześniej 1–4 i 2–5: przy większych liczby wychodzą poza limity w ponad połowie losowań), wykładnik 2. Inne ułamki: mianowniki 2–6.
- Kroki „skróć na krzyż” i „pomnóż” są na poziomie 3 jednym krokiem („Skróć na krzyż, potem pomnóż”), a „NWW” i „rozszerz” też jednym. Mniej kroków w długim działaniu. Pozostałe jak na poziomie 2, limity wspólne.
- Awaryjny: `(2/3)² · 9/8 + 1 1/4 − 1/6 = 1 7/12`.
- Bez sposobu 2. `hint`: na potędze „(2/3)² to 4/9: do potęgi podnosisz licznik i mianownik, nie tylko licznik.”

**Test niezależny:** w `tests/` własna arytmetyka (pary licznik, mianownik + własne NWD): wartość KAŻDEJ linii `visual.line` (adnotacje pominięte, `box` jako `body`, `cross` jako iloczyn ułamków przed skróceniem) równa `answer`; `box.result` równe wartości `box.body`; `mul` = NWW / mianownik liczone w teście; `cross.a/b` niepuste dokładnie wtedy, gdy NWD > 1, a `by`, `top`, `bottom` zgadzają się z NWD; `list.lcm` = NWW liczone w teście, `m1`, `m2` to kolejne wielokrotności do NWW; limity liczb; poziom 1 nie ma dzielenia ani mieszanych; poziom 3 ma potęgę i ≥ 4 liczby.

---

## Blok: Zerówka (8 działów, 43 lekcje, Etap 5c, 2026-12-13)
Lista lekcji: `src/data/zerowka.ts`, treść stron: `src/data/zerowka-tresc.ts` (układ `KidLesson.astro`), generatory: `src/generators/zerowka/<dział>.ts`, rysunki: `src/lib/kid-pictures.ts`. Typy zadań: `zerowka-<dział>-l<lekcja>-<poziom>`.

**Dla kogo:** dziecko 6 lat, które jeszcze nie czyta. Dorosły czyta na głos, dziecko pokazuje i klika. Dlatego nie ma pól do wpisywania ani „Sprawdź się”.

**Zadanie obrazkowe** (`PictureTask`): polecenie, obrazek, 2–6 dużych przycisków.
- Jedna dobra odpowiedź: klik od razu sprawdza. Źle: „Jeszcze nie. Spróbuj jeszcze raz.”, bez „Wszystko źle”.
- „Wskaż wszystkie…” (`many`): zaznaczanie i „Sprawdź”.
- „Pokaż, jak”: wyjaśnienie z obrazkiem, w każdej chwili.
- Odpowiedzi liczbowe rosnąco, pozostałe wymieszane.

**Strona lekcji:** 1–3 krótkie bloki z rysunkiem (czyta je dorosły dziecku), „Zabawa bez ekranu” i „Na co uważać” dla dorosłego, tylko gdy jest realny błąd dzieci.

**Zasady treści:**
- Bez reguł, które później przestają działać: kwadrat też jest prostokątem, a sześcian prostopadłościanem, więc nigdy nie stoją jako zła odpowiedź na pytanie o drugie.
- Polecenia bez odmiany zależnej od rodzaju: „na trzecim miejscu”, a nie „trzeci”.
- Postać z lewą i prawą ręką stoi tyłem, żeby jej lewa strona była tam, gdzie lewa strona dziecka.
- Cyfry lekcji 1, 2, 3 i 5: tylko cyfry już poznane. 0 i 8 nie mają wersji odwróconej.
- Miesiące, w których zmienia się pora roku (marzec, czerwiec, wrzesień, grudzień), nie są w pytaniach o porę roku.

| Dział | Lekcja | Poziom 1 | Poziom 2 | Poziom 3 |
|---|---|---|---|---|
| liczenie | 1 do 6 | w rzędzie | rozrzucone | wybierz obrazek z podaną liczbą |
| | 2 do 10 | w rzędach | rozrzucone | dwa rodzaje, licz jeden |
| | 3 składniki | ile brakuje do 5 | ile brakuje do 10 | która para to razem 5 albo 10 |
| | 4 ponad 5 | ile ponad 5 | ile razem | bez obrazka: „8 to 5 i ile?” |
| | 5 piątkami | pełne pęczki i rzędy | pęczki i pojedyncze | brakująca liczba w ciągu co 5 |
| | 6 do 20 | ramka 10 i reszta | rzędy | brakująca liczba w ciągu |
| polozenie | 1 lewa, prawa | co po lewej | strzałki, kierunek jazdy | w której ręce |
| | 2 kartka | góra, dół, boki, środek | rogi | dwa kroki po kratkach |
| | 3 obiekty | na, pod, obok stołu | w, na, obok, za, przed pudełkiem | co jest między |
| | 4 nad, pod, przed, za | półki | kolejka do domu | pod X i nad Y |
| porownywanie | 1 większy, więcej | największy, najmniejszy | najwięcej, najmniej | małych więcej niż dużych |
| | 2 tyle samo | równe rzędy | rząd rozsunięty | ile dołożyć |
| | 3 dwie cechy | jedna cecha | dwie cechy | brakujące pole tabelki |
| | 4 długość | najdłuższy, najkrótszy | ile klocków | różne początki |
| | 5 cięższy, lżejszy | co cięższe | co lżejsze albo tyle samo | trzy rzeczy na dwóch huśtawkach |
| | 6 ważenie | ile klocków waży | co cięższe według klocków | ile ważą razem |
| figury | 1 kwadraciki | ile | taka sama figura | brakująca część |
| | 2 figury płaskie | wskaż jedną | wszystkie, także obrócone | zagadki |
| | 3 układanki | ile figur na obrazku | z których figur | co powstanie po zsunięciu |
| | 4 przestrzenne | wskaż bryłę | przedmiot a bryła | co się toczy |
| | 5 wzory | co drugi | kawałek z trzech | luka w środku |
| | 6 symetria | skrzydła motyla | druga połowa | który da się złożyć |
| cyfry | 1, 2, 3, 5 cyfry | policz i wskaż cyfrę | talerz do cyfry | dobra strona cyfry, wszystkie cyfry |
| | 4, 7 porządkowe | co na którym miejscu | na którym miejscu jest | liczone od prawej |
| | 6 liczba 10 | ile kropek | brakująca liczba, też do tyłu | największa, o jeden więcej i mniej |
| | 8 wokół nas | numer autobusu | świeczki na torcie | numer domu |
| dzialania | 1 plus | na obrazku | same liczby | historyjka |
| | 2 pieniądze | która moneta, banknot | ile razem | czym zapłacić |
| | 3 minus | na obrazku | same liczby | historyjka |
| | 4 skreślanie | policz nieskreślone | obrazek do działania | działanie do obrazka |
| | 5 razem | + i − na obrazku | + i − na liczbach | brakujący znak |
| kalendarz | 1 pory dnia | kiedy to robimy | kolejność | co najpierw, co na końcu |
| | 2 wczoraj, jutro | z tygodniem przed oczami | bez obrazka | „jutro będzie piątek, co jest dziś” |
| | 3 dni | którego brakuje | po i przed | który z kolei, weekend |
| | 4 pory roku | z drzewa | typowe zjawiska | kolejność |
| | 5 miesiące | którego brakuje | po i przed | święta, pora roku miesiąca |
| gry | 1 planszówki | oczka, jedna albo dwie kostki | gdzie stanie pionek | ile do mety |
| | 2 domino | pasująca kostka | suma oczek | brakująca w środku |
| | 3 spostrzegawczość | inny obrazek | czego brakuje | taki sam układ |

**Test niezależny** (`tests/generators/zerowka.test.ts`): liczy rzeczy na gotowym rysunku (`data-item` i inne znaczniki) i porównuje z odpowiedzią, nie korzysta z liczb generatora. Sprawdza też, że dobra odpowiedź jest tylko jedna, a zła nie wygląda tak samo. Klikanie: `e2e/zerowka.e2e.ts`.

**Źródła błędów dzieci** („Na co uważać”): stałość liczby około 6 lat ([ORE, zeszyt 6](https://ore.edu.pl/wp-content/uploads/phocadownload/pracownie/zeszyt-6.-rozwj-i-ocena-umiejtnoci-matematycznych-dzieci-szecioletnich.pdf)), ostatnia liczba mówi, ile jest razem ([Stanford](https://prek-math-te.stanford.edu/node/37)), odwrócone cyfry ([understood.org](https://understood.org/en/articles/child-writes-numbers-backwards)), przerwy i początek przy mierzeniu ([Kwon i in. 2024](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11278360/)). Uwagi o lewej i prawej stronie, kolejce, pieniądzach, kalendarzu i pionku są bez źródła, do sprawdzenia przez nauczyciela.

---

## Dział: Kalendarz i czas (klasy 1–3, 12 lekcji, Etap 6, 2026-12-14)
Lista lekcji: `src/data/klasy13.ts`, treść: `src/data/klasy13-tresc.ts` (układ `KidLesson.astro`), zadania: `src/generators/klasy13/`, zegary i słowa do godzin: `src/lib/clock.ts`, daty i znaki rzymskie: `src/lib/dates.ts`. Typy zadań: `klasy13-czas-l<lekcja>-<poziom>`.

**Dla kogo:** uczeń klasy 1–3, który już czyta. Lekcje 1–8 i 12 mają wybór odpowiedzi, lekcje 9–11 pola do wpisania. Lekcje 8 i 9 ćwiczą to samo w dwie strony: 8 od godziny do zegara (wskaż zegar), 9 z zegara i z tekstu na cyfry (decyzja Pawła 2026-12-18).

| Lekcja | Poziom 1 | Poziom 2 | Poziom 3 |
|---|---|---|---|
| 1 pory dnia | kiedy to robimy | pora dnia z godziny | plan na losowy dzień (4–8 czynności), które miejsce z kolei |
| 2 dni tygodnia | którego brakuje, po i przed | przedwczoraj, wczoraj, jutro, pojutrze | za 3–14 dni i tyle dni temu |
| 3 miesiące | którego brakuje, po i przed | numer miesiąca | za kilka miesięcy, przez koniec roku |
| 4 ile dni | długość miesiąca | wskaż wszystkie z 30 albo 31 dniami | rok przestępny, dwa miesiące razem, dzień po końcu miesiąca |
| 5 daty | słowa na cyfry | cyfry na słowa | która wcześniejsza, data za kilka dni |
| 6 znaki rzymskie | odczytaj 1–12 | zapisz 1–20 | poprawny zapis, data z miesiącem rzymskim |
| 7 zegar elektroniczny | odczytaj słowami | godziny 13–23 | za kilka minut, przez pełną godzinę |
| 8 zegar wskazówkowy (tylko „wskaż zegar”) | pełne godziny, słowami albo cyframi | połowa słowami (wpół do, kwadranse), połowa cyframi co 5 minut | co do minuty, bez wielokrotności 5 |
| 9 godziny i minuty | wpisywanie: odczyt z zegara, pełne godziny (ok. 1/4) i co 5 minut, pora dnia w poleceniu | wpisywanie: tekst z porą dnia („Jest pięć po ósmej rano”) bez zegara | wpisywanie: odczyt z zegara co do minuty, pora dnia w poleceniu |
| 10 upływ czasu | pełne godziny | minuty w jednej godzinie | z treścią: koniec, czas trwania (poniżej godziny jedno pole „minuty”, inaczej „godziny” i „minuty”), początek |
| 11 jednostki | ile ma godzina, kwadrans, doba | na mniejsze jednostki | na godziny i minuty, porównywanie |
| 12 powtórzenie | poziom 1 z lekcji 1–11 | poziom 2 | poziom 3 |

**Zasady:**
- Krótka wskazówka pomarańczowa, długa fioletowa, minuty dookoła tarczy też fioletowe. Krótka zawsze stoi tam, gdzie w prawdziwym zegarze (o 7:30 w połowie między 7 a 8).
- Złe odpowiedzi to typowe pomyłki: wpół do ósmej jako 8:30, 15:00 jako piąta, 9:60 zamiast 10:00, zamieniony dzień z miesiącem, IIII zamiast IV.
- Upływ czasu zawsze skokami do pełnej godziny na osi czasu. Wynik nie stoi na rysunku.
- Pora dnia tylko dla godzin, o których nikt nie powie inaczej (rano 6–8, po południu 14–16, wieczorem 19–21, w nocy 1–3).

**Test niezależny:** `tests/generators/klasy13.test.ts`. Uwagi „Na co uważać” są bez źródła, do sprawdzenia przez nauczyciela.

---

### Poprawki Pawła 2026-12-15 (lekcja 1 „Pory dnia” i cały dział)
- Pory dnia z widełkami godzin. Urzędowej normy nie ma (sprawdzone 2026-12-15, brak w poradniach językowych), więc podział szkolny: ranek 6:00–10:00, przedpołudnie 10:00–12:00, południe 12:00, popołudnie 12:00–18:00, wieczór 18:00–22:00, noc 22:00–6:00. Zadania podają godzinę.
- Pytanie „Jaka to pora dnia?” ma odpowiedzi rzeczownikami: ranek, przedpołudnie, południe, popołudnie, wieczór, noc.
- Przykład porównania minut przy tej samej godzinie (13:20 i 13:45).
- Poziom 3: plan z kilkoma rzeczami, pytanie o miejsce z kolei, dwie rzeczy w tej samej godzinie (od 2026-12-18 losowy dzień i 4–8 czynności, patrz niżej).
- Ramki „Na co uważać” pisane do ucznia, nie do dorosłego (cały dział).
- Zamiast „Zabawy bez ekranu” w lekcji 1 zabawa na ekranie: „Wylosuj plan dnia”, uczeń klika zajęcia od najwcześniejszego (`PlanDay.tsx`; od 2026-12-18 5–8 zajęć). Uczeń uczy się sam, zabaw grupowych nie planujemy.
- Zdjęcia pór dnia: czekają (Canva dała miniatury 199×150 i skończyły się kredyty AI). Do tego czasu sceny narysowane w kodzie (od 2026-12-18 `src/lib/day-scenes.ts`, wcześniej proste rysunki nieba); zdjęcie wchodzi przez `HAS_PHOTO` w `src/lib/day-photos.ts`.

### Poprawki Pawła 2026-12-18 (Kalendarz i czas, etap 9)
- **Pory dnia, rysunki:** jeden krajobraz (niebo, wzgórza, dom, drzewo, chmury, ścieżka) o sześciu porach (`day-scenes.ts`, 4:3, bez obrysów). Zmienia się niebo, słońce albo księżyc, kierunek i długość cieni (ranek i przedpołudnie w prawo, popołudnie i wieczór w lewo, w południe krótki), okna (wieczorem dwa, w nocy jedno zapalone). Numery gradientów są unikalne na stronie. Stare `sky()` zostaje w Zerówce (tam kwadraty 1:1 i prosty rysunek dla młodszych dzieci).
- **Zabawa „Ułóż plan dnia”:** 5–8 zajęć (każda liczba możliwa), godziny różne, kolejność sensowna (`plan-day.ts`): śniadanie przed wyjściem do szkoły, WF po wyjściu, obiad przed podwieczorkiem, kolacja przed kąpielą, kąpiel przed czytaniem; szkoła nie miesza się z wizytą u babci i zakupami.
- **Pory dnia, poziom 3:** losowy dzień tygodnia (wszystkie 7, „na środę”), 4–8 czynności, pytanie o dowolne miejsce. W dni szkolne jest szkoła, w sobotę i niedzielę jej nie ma (osobne listy czynności). Układ `compact`: odpowiedzi min. 48 px wysokości (reguła testu telefonu), tekst 18 px, 8 czynności mieści się na ekranie 390×844 razem z poleceniem (ok. 510 px od „Inne zadanie” do końca odpowiedzi).
- **Dni tygodnia, kolory:** środa fioletowa, poniedziałek zielony, piątek niebieski (pasek i tekst); we wtorek fioletowy, piątek zielony (blok „Za 10 dni”). Niebieski to `--color-mark-3` (#1D4ED8, kontrast do tła #DBEAFE ok. 5,5:1). W tekście lekcji znacznik `[wtorek|fiolet]` (kolory: fiolet, zielony, niebieski), `src/lib/colored-text.ts`, renderowany jako `<span>`; surowy znacznik się nie pokazuje (test).
- **Dni tygodnia, zabawa „Jaki to będzie dzień?”** zamiast „Zabawy bez ekranu” (`DayGame.tsx`, logika `day-game.ts`): pytanie A „Jaki dzień będzie za N dni?” (N 1–20, po równo z przedziałów 1–6, 7–13, 14–20, uczeń klika dzień na pasku) i B „Za ile dni będzie najbliższy …?” (odpowiedź 1–6, uczeń wpisuje liczbę). Zły wybór: od razu tłumaczenie, dobry dzień zielony, dzisiejszy fioletowy. Gdy dobry dzień to dzisiejszy (N = 7 albo 14), pole jest zielone z podpisem „dzisiaj”. Puste pole to prośba o liczbę, nie błąd. B: dobra odpowiedź + 7 albo + 14 dostaje zdanie „też będzie, ale najbliższa jest wcześniej”.
- **Zegar wskazówkowy, „Ustaw zegar” (we wszystkich lekcjach z ruchomym zegarem):** po 1. błędnej próbie zapowiedź „Jeśli się nie uda, pokażę Ci, jak to ustawić”, po 2. rysunek z poprawną godziną i wytłumaczenie (`howToSet` w `clock.ts`) plus „Następna godzina”. Próba liczy się tylko, gdy wskazówki ruszyły od poprzedniego „Sprawdź” (bez ruchu: „Najpierw przesuń wskazówki”). Licznik zeruje się przy nowej godzinie.
- **Zegar wskazówkowy:** usunięta „Zabawa bez ekranu” (zegar z pokrętłem).
- **Godziny i minuty:** „i tak dalej” przy piątkach, „stoi o 3 kreski dalej od 4”.

### Poprawki Pawła 2026-12-18, druga partia (etap 10)
- **Pory dnia:** sześć scen w równych rzędach (3 + 3 na komputerze, 2 × 3 na telefonie, `layout: 'grid'` w bloku), podpis w dwóch liniach („ranek” i godziny). Plan dnia: kafelki 48 px, tekst 18 px, 8 zajęć z przyciskiem „Sprawdź” mieści się na 390×844 i 1280×720.
- **Dni tygodnia:** `week()` rysuje dwa układy (4 + 3 na szerokim ekranie, 3 + 3 + 1 na telefonie, napisy min. 14 px, przełączane w `kids.css`), kafelki zabawy 4 + 3 (na telefonie 3 kolumny). Blok „Skróty dni” przed „Przedwczoraj i pojutrze” (skrót z pełną nazwą). Paski w „Przedwczoraj i pojutrze” i „Za 10 dni” to wszystkie 7 skrótów w jednej linii (kolory bez zmian).
- **Ruchomy zegar, po 2. błędzie:** na jednym zegarze poprawne wskazówki w kolorach i pod nimi szare wskazówki ucznia (`ghost` w `faceBody`, atrybut `data-ghost`, szary `#8C93A3`, węższe od poprawnych), legenda „Kolorowe wskazówki to poprawna odpowiedź.” i „Szare wskazówki to Twoje ustawienie.” i wytłumaczenie pod zegarem. Wskazówek wtedy nie da się ruszyć. Równo 12:00 to „południe”, 0:00 „północ”.
- **Lekcja 8, poziomy:** zmienione w etapie 11, patrz tabela. Błędne zegary to typowe pomyłki (zamienione wskazówki, godzina obok, minuty odczytane jako liczba z tarczy, 5 minut różnicy), zawsze co najmniej 5 minut od dobrego i od siebie. Przy „wpół do” wyjaśnienie zawsze „za 30 minut będzie ósma”.
- **Lekcja 9, poziomy:** łatwy odczyt co 5 minut z porą dnia w poleceniu (przed południem 6:00–11:55, po południu 13:00–17:55, wieczór 18:00–21:55), średni sam tekst z porą (rano 5–9, przed południem 10–11, po południu 13–17, wieczorem 18–21), trudny odczyt co do minuty. Po południu i wieczorem godzinę zapisuje się 13–21; wpisanie 3:20 daje komunikat „Minuty dobrze. Jest po południu, więc do godziny dodaj 12: 3 + 12 = 15.” (pole `almost` w `InputField`). Pola „godzina : minuty” bez dopisków, blisko siebie, etykieta nad polem.
- **Godziny i minuty:** nowe „Na co uważać”, usunięta „Zabawa bez ekranu”, zegary w wyjaśnieniach można powiększyć (`<dialog>`, `KidLesson.astro`), liczby z tarczy (`[4|tarcza]` w `colored-text.ts`) wyglądają w tekście tak samo jak na zegarze.
- **Upływ czasu:** zdania „Zostaje 25 minut, bo 45 − 20 = 25 minut.” i „Zostaje 20 minut, bo 35 − 15 = 20 minut. Cofnij się jeszcze o 20 minut.”, usunięta „Zabawa bez ekranu”, ruchomy zegar zastąpiony zabawą „Która godzina będzie?” (`clock-game.ts`: za kwadrans, pół godziny, trzy kwadranse, godzinę, 2 godziny, 1–59 minut, godzinę i N minut; przejście przez pełną godzinę w ok. 60%). Zadanie „ile trwa”: poniżej godziny jedno pole „minuty”, inaczej „godziny” i „minuty”.
- **Ruchomy zegar, inne zadania w każdej lekcji (`kind` w `ClockPlay`):** „Zegar wskazówkowy” słowami (pełne godziny, wpół do, kwadranse), „Godziny i minuty” cyframi co do minuty (połowa po 12:59, ok. 70% minut spoza piątek, wytłumaczenie `howToSetDigits` z odjęciem 12), „Upływ czasu” zabawa „Która godzina będzie?”, „Powtórzenie” losowo wszystkie trzy. Zdanie nad zegarem dopasowane do lekcji.
- **Pola do wpisania:** ramka `--color-input-border` (#6B7280, kontrast ponad 4,5:1 do białego i do papieru) w ćwiczeniach i zabawie z dniami.

## Dział: Potęgi i pierwiastki (10 lekcji, Etap 5b, 2026-12-13)
Lekcje według spisu na stronie (`docs/spis-klas.md`), układ według „Schemat każdej lekcji” z działu Ułamki. Treść stron: `src/components/lessons/<Nazwa>.astro`, generatory: `src/generators/potegi-lekcje/<nazwa>.ts`, typy zadań `potegi-l<lekcja>-<poziom>`. Dawny osobny temat „Pierwiastki” to teraz lekcje 7, 8 i 9.

**Zapis w tekstach** (`richText`, `lessonText`): `3^4`, `(−2)^3`, `10^−4`, `a^{m + n}`, `√72`, `∛[−27]`, `√[36 · 2]`, `√[{{9/16}}]`, `3^□`. Liczby od 5 cyfr ze spacją co trzy cyfry.

**Pola:**
- `power` (podstawa i wykładnik): uznana każda potęga o dobrej wartości z wykładnikiem większym od 1 (4^3 zamiast 2^6). Gdy polecenie podaje podstawę, tylko ta podstawa (`baseFixed`).
- `root` (liczba przed pierwiastkiem i pod nim): pierwsze okienko puste = 1. Dopisek pod polem stoi przy każdym takim zadaniu, żeby nie zdradzał wyniku.
- `sci` (liczba · 10 do potęgi): dobra wartość z pierwszą liczbą spoza zakresu dostaje komunikat o zapisie, nie „źle”.
- `int`: liczba całkowita, także ujemna. Minus z klawiatury i długi minus są równoważne.

**Zasady:**
- Minus i nawias tłumaczysz przez to, przy czym stoi wykładnik (Paweł 2026-12-11).
- „Oblicz” = liczba, „Zapisz w postaci jednej potęgi” = potęga. Bez dwukropka po podstawie („Zapisz 3^9 : 27 jako potęgę liczby 3”), bo wygląda jak drugie dzielenie.
- „Czynniki”, nie „trzy razy przez siebie”. Wykładnik mówi, ile jest czynników, a nie ile jest mnożeń.
- ∛ przez rozkład na czynniki pierwsze i trzy jednakowe grupy.
- Wykładnik ujemny tylko w lekcji 6 (i w powtórzeniu jako notacja wykładnicza).

| Lekcja | Poziom 1 | Poziom 2 | Poziom 3 |
|---|---|---|---|
| 1 `wykladnik-naturalny` | wartość potęgi, mnożenie jako potęga, wykładnik 0 i 1 | minus i nawias | ułamek zwykły, dziesiętny i liczba mieszana do potęgi |
| 2 `iloczyn-i-iloraz` | iloczyn dwóch potęg | iloraz; liczba bez wykładnika | trzy potęgi; liczba do zamiany na potęgę; brakujący wykładnik |
| 3 `potegowanie-potegi` | potęga potęgi | razem z mnożeniem i dzieleniem | zamiana podstawy (8^5 jako potęga liczby 2) |
| 4 `potegowanie-iloczynu` | jedna potęga z dwóch o tym samym wykładniku | oblicz sprytnie | różne wykładniki (2^6 · 5^4); potęgi w nawiasie |
| 5 `dzialania-na-potegach` | oblicz wartość | kilka reguł naraz | suma i różnica potęg; różne podstawy; długie działanie |
| 6 `notacja-wykladnicza` | duże liczby | małe liczby | poprawianie zapisu; mnożenie i dzielenie; z treścią |
| 7 `pierwiastki` | √ i ∛ z liczby naturalnej | z ułamka, z liczby dziesiętnej, ∛ z liczby ujemnej | szacowanie i porównywanie |
| 8 `dzialania-na-pierwiastkach` | iloczyn i iloraz z wynikiem całkowitym | wyłączanie czynnika | dodawanie i odejmowanie; iloczyn z wyłączaniem |
| 9 `potegi-i-pierwiastki` | potęga i pierwiastek się znoszą | kwadrat liczby z pierwiastkiem; suma pod pierwiastkiem | długie działania; pole i objętość |
| 10 `powtorzenie` | poziom 1 z lekcji 1–9 | poziom 2 z lekcji 1–9 | poziom 3 z lekcji 1–9 |

**Test niezależny** (`tests/generators/lekcje-potegi.test.ts`): własny kalkulator czyta tekst i sprawdza każdą równość i nierówność w krokach, podpowiedziach i treści stron, a wynik liczy osobno z polecenia.

Lekcja 5 ma na dole dodatkową sekcję „Ćwiczenia krok po kroku” z dawnymi poziomami `potegi-1` do `potegi-3`:

### Poziom 1 (`potegi-1`): wartość potęgi
Formy: `a²` (a: 2–15), `a³` (a: 2–5), `2ⁿ` (n: 2–10), `(−a)ⁿ` (a: 2–5, n: 2–3), `−aⁿ` (a: 2–5, n: 2–3), `(p/q)²` (p: 1–5, q: 2–6, nieskracalny).
- Przykład awaryjny: `5² = 25`.
- Kroki: zapisz potęgę jako mnożenie (3³ = 3·3·3), policz.
- `hint`: formy z minusem: „−3² = −(3·3) = −9, a (−3)² = 9. Nawias decyduje, czy minus jest potęgowany.”;
  `(p/q)²`: „Do potęgi podnosimy i licznik, i mianownik.”

### Poziom 2 (`potegi-2`): iloczyn i iloraz potęg o tej samej podstawie
Formy: `aᵐ · aⁿ`, `aᵐ : aⁿ` (m > n).
- a: 2–10; m, n: 2–9. Wynik jako potęga `a^k` (Answer `power`).
- Przykład awaryjny: `3⁴ · 3² = 3⁶`.
- Kroki: 1) wyjaśnienie reguły na rozpisaniu (a²·a³ = (a·a)·(a·a·a) = a⁵, przy ilorazie skracanie); 2) wykładniki dodajemy (odejmujemy); 3) wynik.
- `hint`: „Wykładników nie mnożymy: 3⁴ · 3² = 3⁶, a nie 3⁸. Przy dzieleniu odejmujemy: 2⁷ : 2³ = 2⁴.”

### Poziom 3 (`potegi-3`): potęga potęgi i wyrażenia mieszane
Formy: `(aᵐ)ⁿ`, `(aᵐ)ⁿ · aᵏ`, `aᵐ · aⁿ : aᵏ`.
- a: 2–7; m, n, k: 1–6; wykładnik końcowy ≥ 1. Wynik `a^k`.
- Przykład awaryjny: `(2³)² = 2⁶`.
- Kroki: każda reguła osobno, z nazwą (potęga potęgi: mnożymy; iloczyn: dodajemy; iloraz: odejmujemy).
- `hint`: „(2³)² = 2³·2³ = 2⁶, więc w potędze potęgi wykładniki mnożymy. Dodajemy je tylko przy mnożeniu potęg.”

**Test niezależny:** dla małych wartości policz liczbowo obie strony (BigInt) i porównaj; zakresy wykładników.

---

## Dział: Procenty (klasy 7–8, 7 lekcji, 2026-12-15)
Spis jak w `curriculum.ts` (klasy 7–8) bez diagramów procentowych, lokat i VAT (później). Treść: `src/data/procenty-tresc.ts`, zadania: `src/generators/procenty/procenty.ts`, test niezależny: `tests/generators/procenty.test.ts`. Ramka „Na co uważać” = typowy błąd, „Zwróć uwagę” = spostrzeżenie.

| Lekcja | Poziom 1 | Poziom 2 | Poziom 3 |
|---|---|---|---|
| 1 `procenty-i-ulamki` | procent ↔ ułamek dziesiętny | procent ↔ ułamek zwykły nieskracalny (mianowniki dzielniki 100) | {{1/8}} itp. z przecinkiem w procencie, ponad 100% i ułamek procentu jako liczba |
| 2 `jaki-to-procent` | jakim procentem liczby a jest b | to samo w zadaniu z treścią | wynik z przecinkiem albo ponad 100% |
| 3 `procent-liczby` | 1%, 10%, 20%, 25%, 50% w pamięci | dowolne p% (wielokrotność 5) przez 1% | z treścią: rabat, kieszonkowe, uczniowie |
| 4 `podwyzki-i-obnizki` | o 10–50%, dwa kroki | jednym mnożeniem przez (100 ± p)%, grosze | dwie zmiany po kolei |
| 5 `liczba-z-procentu` | z „okrągłego” procentu | przez 1% | cena przed obniżką |
| 6 `punkty-procentowe` | o ile procent podrożał / potaniał | „więcej niż” i „mniej niż” | punkty procentowe i procent zmiany |
| 7 `powtorzenie` | poziom 1 z lekcji 1–6 | poziom 2 | poziom 3 |

## Dział: Wyrażenia algebraiczne (klasy 7–8, 4 lekcje, 2026-12-18)
Pierwsze 4 tematy działu IV z podręcznika klasy 7. Treść: `src/data/wyrazenia-tresc.ts`, zadania: `src/generators/wyrazenia/`, rysunki wzorków: `src/lib/patterns.ts`, test niezależny: `tests/generators/wyrazenia.test.ts`. Uczeń wpisuje całe wyrażenie (pole `expr`, `src/lib/algebra.ts`): wyrazy w dowolnej kolejności, spacje bez znaczenia. Dobra wartość bez redukcji albo z nawiasem daje komunikat o zapisie, typowa pomyłka (`almost`) ma własny komunikat. Nie mówimy „jabłka i gruszki”: litera to liczba, nie rzecz.

| Lekcja | Poziom 1 | Poziom 2 | Poziom 3 |
|---|---|---|---|
| 1 `od-wzorkow-do-wzorow` | wartość wyrażenia (też dla liczby ujemnej) | opis słowny → wyrażenie | wzór dla figury n z rysunku i liczba dla podanego numeru |
| 2 `suma-algebraiczna` | wypisz wyrazy ze znakami (kolejność dowolna) | współczynniki (zawsze jeden 1 albo −1) i wyraz wolny | znajdź wyrazy podobne |
| 3 `opuszczanie-nawiasow` | jeden nawias, 2 wyrazy, sprawdzenie na liczbie | minus przed nawiasem z 3 wyrazami, też na początku | dwa nawiasy |
| 4 `porzadkowanie-wyrazow` | jedna litera i liczby | jeden nawias, 3–4 wyrazy, potem redukcja | dwa nawiasy, potem redukcja |

Zasady po przeglądzie Pawła (2026-12-19):
- Wszędzie, gdzie zapis się zmienia, kroki przeklikuje się po kolei („Dalej”, „Wstecz”, „Pokaż wszystko”), a wcześniejsze zostają na ekranie. Definicje i porównania zostają zwykłe.
- Uwaga pod krokami („Na co uważać”, „Zwróć uwagę”) pokazuje się dopiero, gdy uczeń odkryje wszystkie kroki.
- Każdy wyraz ma ramkę w swoim kolorze razem ze znakiem. Przy redukcji jeden kolor to wyrazy podobne. W poleceniu ramki widać dopiero z rozwiązaniem.
- Lekcja 1, poziomy 2 i 3: po 20 historii i wzorków bez powtórek, druga runda to podobne, ale rosnące inaczej.
- Redukcja z nawiasem ma dwa pola: zapis po opuszczeniu nawiasu i wynik.
- Najpierw wynik, potem działanie: „kosztuje 5 zł, bo 7 − 2 = 5”. W jednym przykładzie ta sama litera nie znaczy dwóch różnych rzeczy.
- Przypadkowe znaki dostają podpowiedź, jak pisać. Przy jednym polu komunikat to „Źle”, a nie „Wszystko źle”.

## Klasy 1–3: działy 1–8 (2026-12-15 wieczór)
Kod: `src/data/k13/<dział>.ts`, typy zadań `k13-<dział>-l<lekcja>-<poziom>`. Zasady wspólne:
- Teksty pisane do ucznia, który uczy się sam (bez „zabawy w grupie”). Każda lekcja: wyjaśnienie z przykładem, ramka „Na co uważać” z typowym błędem, 3 poziomy.
- Lekcja ma albo same zadania z polami (liczby), albo same zadania obrazkowe (wybór). Powtórzenie losuje zadania z lekcji z polami.
- Odmiana liczebników przez `count()` (1 jabłko, 2 jabłka, 5 jabłek), liczby słowami przez `words()` do 9999.
- Kilka lekcji z programu połączyłem w jedną, gdy uczą tej samej metody: w „Dodawaniu do 100” lekcje 30 + 40, 24 + 3 i 36 + 10 to jedna lekcja, a dodawanie i odejmowanie dwucyfrowych to druga. Lista lekcji w `curriculum.ts` dla tych działów jest stara, strona bierze lekcje z działu.
- Figury: boki trójkąta i czworokąta zawsze tworzą prawdziwą figurę (najdłuższy bok krótszy od sumy reszty). Strony świata podpisane po polsku (północ, południe…), bez N/S/E/W.

## Wzory (dane do `src/data/formulas.ts`, etap 6)

> Zasada: **najpierw zrozum, potem wzór.** Uczeń najpierw sam liczy 2–3 przykłady
> („Odkryj sam”), zauważa regułę, dopiero potem widzi wzór ogólny, uzasadnienie i
> użycie. Oparte na: zrozumienie przed zapamiętaniem (dłuższa pamięć, łatwiejsze
> odtworzenie), odkrywanie z naprowadzaniem zamiast „odkryj sam bez pomocy”
> (metaanaliza Alfieri i in. 2011), rozwiązane przykłady, przypominanie z pamięci (etap 7b).
> Treści poniżej to szkic sprawdzony matematycznie przez Claude; `reviewed: false`
> do czasu review Pawła. Styl: jak w „Stylu tłumaczenia”.
> Format: **id**: wzór | słowami | warunek | Odkryj sam (pytanie → odpowiedź) | Co zauważasz | Skąd to się bierze | Przykład.

### Kolejność działań
Brak wzorów: reguły kolejności są w wyjaśnieniu.

### Ułamki
- **ul-wspolny-mianownik**: a/m + b/m = (a + b)/m, a/m − b/m = (a − b)/m | ułamki o tym samym mianowniku dodajesz (odejmujesz), dodając (odejmując) liczniki; mianownik zostaje | m ≠ 0
  - Odkryj: 1/5 + 2/5 → 3/5; 4/9 − 1/9 → 3/9 = 1/3
  - Zauważ: zmieniają się tylko liczniki.
  - Skąd: piąte części są tej samej wielkości. 1 piąta i 2 piąte to razem 3 piąte, tak jak 1 jabłko i 2 jabłka to 3 jabłka. Nazwa części („piąte”) się nie zmienia.
  - Przykład: 2/7 + 3/7 = 5/7.
- **ul-rozszerzanie**: a/b = (a·k)/(b·k) | licznik i mianownik możesz pomnożyć (albo podzielić) przez tę samą liczbę, a wartość ułamka się nie zmieni | b ≠ 0, k ≠ 0
  - Odkryj: 1/2 i 2/4 (pasek podzielony na 2 i na 4 części) → to ta sama ilość; 1/3 i 2/6 → ta sama ilość
  - Zauważ: licznik i mianownik pomnożone przez tę samą liczbę.
  - Skąd: każdą część tniesz na k mniejszych. Części jest k razy więcej, ale każda jest k razy mniejsza, więc razem to tyle samo. Skracanie to to samo w drugą stronę.
  - Przykład: 1/3 = 2/6 = 4/12; 6/8 = 3/4.
- **ul-mnozenie**: (a/b)·(c/d) = (a·c)/(b·d) | ułamki mnożysz, mnożąc licznik przez licznik i mianownik przez mianownik | b ≠ 0, d ≠ 0
  - Odkryj: połowa z 1/3 pizzy → 1/6; 1/2 · 1/2 → 1/4
  - Zauważ: liczniki pomnożone przez siebie, mianowniki przez siebie.
  - Skąd: 1/2 · 1/3 to połowa z trzeciej części. Gdy każdą trzecią część przetniesz na pół, w całej pizzy jest 2·3 = 6 takich kawałków, a bierzesz jeden: 1/6.
  - Przykład: 2/3 · 4/5 = 8/15.
- **ul-dzielenie**: (a/b) : (c/d) = (a/b)·(d/c) | dzielenie przez ułamek to mnożenie przez jego odwrotność | b ≠ 0, c ≠ 0, d ≠ 0
  - Odkryj: 2 : 1/2 („ile połówek mieści się w 2?”) → 4; 3 : 1/4 → 12
  - Zauważ: wynik jest taki sam jak 2 · 2 i 3 · 4, czyli mnożenie przez odwrotność.
  - Skąd: dzielenie pyta, ile razy coś się mieści. W 1 całości mieszczą się 2 połówki, więc w 2 całościach mieszczą się 2 · 2 = 4 połówki.
  - Przykład: 3/4 : 1/2 = 3/4 · 2/1 = 6/4 = 1½.

### Potęgi
- **pot-iloczyn**: aᵐ · aⁿ = aᵐ⁺ⁿ | potęgi o tej samej podstawie mnożysz, dodając wykładniki | m, n naturalne
  - Odkryj: 2² · 2³ = 4 · 8 = ? → 32 = 2⁵; 3¹ · 3² = 3 · 9 = ? → 27 = 3³
  - Zauważ: 2 + 3 = 5 i 1 + 2 = 3, wykładniki się dodały.
  - Skąd: 2² · 2³ = (2·2) · (2·2·2). Policz dwójki: jest ich 5, czyli 2⁵.
  - Przykład: 5⁴ · 5³ = 5⁷.
- **pot-iloraz**: aᵐ : aⁿ = aᵐ⁻ⁿ | potęgi o tej samej podstawie dzielisz, odejmując wykładniki | a ≠ 0, m > n (w 7. klasie)
  - Odkryj: 2⁵ : 2² = 32 : 4 = ? → 8 = 2³; 3⁴ : 3¹ = 81 : 3 = ? → 27 = 3³
  - Zauważ: 5 − 2 = 3 i 4 − 1 = 3, wykładniki się odjęły.
  - Skąd: 2⁵ : 2² = (2·2·2·2·2) : (2·2). Dzielenie przez 2·2 zabiera dwie dwójki, zostają trzy: 2³.
  - Przykład: 7⁸ : 7⁵ = 7³.
- **pot-potega**: (aᵐ)ⁿ = aᵐ·ⁿ | potęgę podnosisz do potęgi, mnożąc wykładniki | m, n naturalne
  - Odkryj: (2²)³ = 4³ = ? → 64 = 2⁶; (3²)² = 9² = ? → 81 = 3⁴
  - Zauważ: 2 · 3 = 6 i 2 · 2 = 4, wykładniki się pomnożyły.
  - Skąd: (2²)³ = 2² · 2² · 2². Z poprzedniego wzoru wykładniki się dodają: 2 + 2 + 2 = 6, czyli 3 razy po 2.
  - Przykład: (3⁴)² = 3⁸.
- **pot-ulamek**: (a/b)ⁿ = aⁿ/bⁿ | ułamek podnosisz do potęgi, podnosząc licznik i mianownik | b ≠ 0
  - Odkryj: (2/3)² = 2/3 · 2/3 = ? → 4/9; (1/2)³ → 1/8
  - Zauważ: do potęgi poszedł i licznik, i mianownik.
  - Skąd: potęga to mnożenie, a ułamki mnożysz licznik przez licznik i mianownik przez mianownik (wzór ul-mnozenie).
  - Przykład: (3/5)² = 9/25.

### Pierwiastki
- **pierw-kwadrat**: √(a²) = a | pierwiastek z kwadratu liczby nieujemnej to ta sama liczba | a ≥ 0
  - Odkryj: √(3²) = √9 = ? → 3; √(5²) = √25 = ? → 5; √(10²) → 10
  - Zauważ: wychodzi liczba, którą podnosiliśmy do kwadratu.
  - Skąd: √(3²) pyta, jaka liczba nieujemna razy sama siebie daje 3 · 3. Odpowiedź widać od razu: 3. Warunek a ≥ 0 jest potrzebny, bo (−3)² = 9, a √9 = 3, nie −3.
  - Przykład: √(2 · 2) = √(2²) = 2.
- **pierw-szescian**: ∛(a³) = a | pierwiastek sześcienny z sześcianu liczby to ta sama liczba | każda liczba a
  - Odkryj: ∛(2³) = ∛8 = ? → 2; ∛((−2)³) = ∛(−8) = ? → −2
  - Zauważ: działa też dla liczb ujemnych.
  - Skąd: ∛ pyta, jaka liczba razy sama siebie trzy razy daje a · a · a. To a. Iloczyn trzech liczb ujemnych jest ujemny, dlatego tu nie trzeba warunku.
  - Przykład: ∛(−27) = −3.
- **pierw-iloczyn**: √(a · b) = √a · √b | pierwiastek z iloczynu możesz policzyć osobno dla każdej liczby | a ≥ 0, b ≥ 0; NIE działa dla dodawania
  - Odkryj: √(4 · 9) = √36 = ? → 6, a √4 · √9 = 2 · 3 = ? → 6; √(4 · 25) i √4 · √25 → 10 i 10
  - Zauważ: oba sposoby dają ten sam wynik.
  - Skąd: (2 · 3) · (2 · 3) = (2 · 2) · (3 · 3) = 4 · 9 = 36. Czyli 2 · 3 to liczba, która razy sama siebie daje 4 · 9, a to jest właśnie √(4 · 9).
  - Przykład: √72 = √(36 · 2) = √36 · √2 = 6√2.
- **pierw-iloraz**: √(a/b) = √a / √b | pierwiastek z ułamka to pierwiastek z licznika przez pierwiastek z mianownika | a ≥ 0, b > 0
  - Odkryj: √(9/16) → 3/4, a √9 / √16 = 3/4; √(25/49) → 5/7
  - Zauważ: liczysz osobno górę i dół.
  - Skąd: 3/4 · 3/4 = (3 · 3)/(4 · 4) = 9/16, więc √(9/16) = 3/4.
  - Przykład: √(1/4) = 1/2.
- **pierw-do-kwadratu**: (√a)² = a | pierwiastek podniesiony do kwadratu daje liczbę spod pierwiastka | a ≥ 0
  - Odkryj: (√9)² = 3² = ? → 9; (√16)² → 16; (√2)² = ? → 2
  - Zauważ: kwadrat „odwraca” pierwiastek.
  - Skąd: √2 to z definicji liczba nieujemna, która razy sama siebie daje 2. Czyli √2 · √2 = 2.
  - Przykład: √7 · √7 = 7.

### Gdzie wzory pojawiają się w krokach (`formulaId`, kolory znaczące)
- `pierwiastki-3`, forma 1 i sposób 1 formy 3: krok rozdzielania pierwiastka → `pierw-iloczyn`.
- `pierwiastki-3`, forma 2: → `pierw-iloraz` (w postaci √a : √b = √(a : b)).
- `pierwiastki-3`, forma 3, sposób 2, krok „pary”: → `pierw-kwadrat`; pary w kolorach:
  pierwsza para `mark-1`, druga `mark-2`, w tekście i w zapisie (np. `\htmlClass{mark-1}{(2 \cdot 2)}`).
- `pierwiastki-1`, forma ułamkowa: → `pierw-iloraz`; forma ∛: → `pierw-szescian`.
- `potegi-2`: → `pot-iloczyn` / `pot-iloraz`; `potegi-3`: → `pot-potega` (+ iloczyn/iloraz); `potegi-1` forma `(p/q)²`: → `pot-ulamek`.
- `ulamki-1`: → `ul-wspolny-mianownik`; `ulamki-2`: krok rozszerzania → `ul-rozszerzanie`, krok dodawania → `ul-wspolny-mianownik`;
  `ulamki-3`: → `ul-mnozenie` / `ul-dzielenie`.

## Wyjaśnienia (MDX, etap 6)
Plik `src/content/topics/<slug>.mdx`, frontmatter: `title`, `reviewed: false`.
Sekcje w tej kolejności, razem do ok. 600 słów:
1. **Po co to jest:** 1–2 zdania z życia ucznia.
2. **Co to znaczy:** definicja prostymi słowami + jedna analogia.
3. **Jak to zrobić krok po kroku:** numerowana lista reguł z „Kroków” powyżej.
4. **Przykłady:** po jednym rozwiązanym przykładzie z każdego poziomu (liczby z przykładów awaryjnych).
5. **Uważaj na:** wszystkie `hint` z danego tematu.
6. **Sprawdź się:** jedno pytanie, odpowiedź ukryta w `<details>`, potem zachęta do ćwiczeń poniżej.
Do każdej z sekcji 2 i 3 dołącz blok „Wytłumacz na obrazku” (komponent `<OnPicture>`),
opisany w „Dwóch warstwach”. Obrazki z punktów niżej robisz w HTML/CSS albo SVG
w kodzie (siatka kafelków, pasek podzielony na części), bez plików graficznych z AI.
Pod spisem sekcji wyjaśnienia pokaż „Słowniczek” tematu (zwijany, pojęcia z definicjami).

Punkty, które muszą paść (oprócz kroków i pułapek wyżej):
- Kolejność działań: dlaczego jest umowa (żeby każdy dostał ten sam wynik); mnożenie i dzielenie liczymy od lewej; na obrazku zakupy: długopis za 5 zł i 2 zeszyty po 3 zł to 5 + 2·3 = 11 zł; liczone po kolei od lewej wyszłoby (5 + 2)·3 = 21 zł, czyli za dużo.
- Ułamki: mianownik = na ile części dzielimy całość, licznik = ile części bierzemy; na obrazku pizza albo pasek czekolady; skracanie nie zmienia wartości.
- Potęgi: potęga = skrócony zapis mnożenia tej samej liczby; skąd się biorą reguły (rozpisanie); na obrazku 3² jako kwadrat 3×3 kafelków, 2³ jako sześcian z kostek.
- Pierwiastki: pierwiastek kwadratowy pyta „jaki bok ma kwadrat o tym polu?” (na obrazku podłoga 7×7 = 49 kafelków → bok 7 → √49 = 7);
  w 7. klasie pierwiastek kwadratowy z liczby ujemnej nie istnieje, sześcienny istnieje.
