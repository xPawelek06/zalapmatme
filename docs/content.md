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
- **Od lewej do prawej**: gdy obok siebie stoją działania z tej samej grupy (mnożenie i dzielenie albo dodawanie i odejmowanie), liczymy je w kolejności, w jakiej czytamy. Np. 12 : 3 · 2 = 4 · 2 = 8. Nie: 12 : 6 = 2.

### Ułamki
- **Licznik i mianownik**: w ułamku 3/4 mianownik (4, na dole) mówi, na ile równych części dzielimy całość; licznik (3, na górze) mówi, ile takich części bierzemy.
- **Ułamek właściwy**: licznik mniejszy od mianownika, np. 3/4 (mniej niż całość). Nie: 5/4.
- **Ułamek niewłaściwy**: licznik większy od mianownika albo równy, np. 5/4 (więcej niż całość albo dokładnie całość).
- **Liczba mieszana**: całości i ułamek właściwy razem, np. 1¼ = 1 + 1/4.
- **Skracanie ułamka**: dzielenie licznika i mianownika przez tę samą liczbę. **Wartość się nie zmienia**, zmienia się tylko zapis: 2/4 = 1/2 (połowa pizzy to wciąż połowa).
- **Rozszerzanie ułamka**: mnożenie licznika i mianownika przez tę samą liczbę; wartość też się nie zmienia: 1/2 = 3/6.
- **Wspólny mianownik**: taki sam mianownik dwóch ułamków, otrzymany przez rozszerzanie. Np. 1/2 i 1/3 → 3/6 i 2/6.
- **NWW (najmniejsza wspólna wielokrotność)**: najmniejsza liczba, która dzieli się bez reszty przez obie liczby. NWW(4, 6) = 12. Nie 24: ona też się dzieli, ale nie jest najmniejsza.
- **Odwrotność**: ułamek z zamienionym licznikiem i mianownikiem; liczba razy jej odwrotność daje 1. Odwrotność 2/3 to 3/2, bo 2/3 · 3/2 = 1.

### Potęgi
- **Potęga**: krótszy zapis mnożenia tej samej liczby przez siebie. 3⁴ = 3·3·3·3 = 81. Nie: 3⁴ to nie 3·4.
- **Podstawa**: liczba, którą mnożymy (w 3⁴ to 3). **Wykładnik**: ile razy ją mnożymy (w 3⁴ to 4).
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
- Każdy poziom ma kilka **form**. Forma wybierana jednostajnie losowo (z ziarna).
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
- **Obrazek kroku:** każdy krok ma dane adnotacji według `docs/ui-design.md` („Kroki z obrazkiem”); typy adnotacji przy krokach tematów niżej.
- **Wynik całkowity:** gdy ułamek po skróceniu ma mianownik 1, ostatni krok to „4/4 = 1” (nie zostawiaj 1/1).
- Drugi sposób (`methods[1]`) tylko tam, gdzie jest opisany niżej, i tylko gdy
  daje inne kroki niż sposób 1.
- Kolejność działań (używana w wielu tematach): nawiasy → potęgi i pierwiastki →
  mnożenie i dzielenie od lewej → dodawanie i odejmowanie od lewej.

---

## Temat: Kolejność działań (`kolejnosc-dzialan`, klasa 7, dział „Liczby i działania”)

**Wszystkie poziomy (od 2026-12-10):** obrazek każdego kroku = *wynik pod spodem* (liczona część w ramce akcentu, pod nią „↓” i wynik), jak w przykładzie z `docs/mockups/kolejnosc-graf.html`. `hint` na liczbach z zadania, np. „Nie licz po kolei od lewej: 6 + 2 · 5 to 6 + 10 = 16, a nie 8 · 5 = 40.”

### Poziom 1 (`kolejnosc-1`): dwa działania, bez nawiasów
Formy: `a + b·c`, `a − b·c`, `a + b:c`, `a − b:c`, `b·c + a`, `b:c − a`.
- a: 1–30; b, c: 2–10. Przy dzieleniu b = c·k, k: 2–10 (zawsze bez reszty).
- Wynik ≥ 0. Przykład awaryjny: `5 + 3·4 = 17`.
- Kroki: 1) najpierw mnożenie albo dzielenie (bo ma pierwszeństwo przed + i −); 2) potem dodawanie albo odejmowanie.
- `hint`: „Nie licz po kolei od lewej. Najpierw mnożenie i dzielenie: 5 + 3·4 = 5 + 12 = 17, a nie 8·4.”

### Poziom 2 (`kolejnosc-2`): trzy działania, mnożenie i dzielenie od lewej, nawiasy
Formy: `a : b · c`, `a · b : c`, `(a + b) : c · d`, `(a − b) : c · d`, `a − b · c : d`.
- Liczby 2–20 (a do 100 przy formach z dzieleniem na początku). Każde dzielenie bez
  reszty, każdy wynik pośredni ≥ 0, wynik końcowy 0–200.
- Przykład awaryjny: `(18 − 6) : 3 · 2 = 8`.
- Kroki: każde działanie osobno, w poprawnej kolejności, z zapisem całego wyrażenia po kroku.
- `hint` (formy z `:` i `·` obok siebie): „Mnożenie i dzielenie są równorzędne, licz je od
  lewej do prawej: 12 : 3 · 2 = 4 · 2 = 8, a nie 12 : 6 = 2.”

### Poziom 3 (`kolejnosc-3`): potęgi i liczby ujemne
Formy: `a − b²·c`, `(a − b)² : c`, `−a² + b`, `(−a)² − b·c`.
- a, b: 1–10; c: 2–6. Dzielenie bez reszty. Wyniki mogą być ujemne (od −100 do 200).
- Przykład awaryjny: `20 − 3²·2 = 2`.
- Kroki: nawias, potęga, mnożenie/dzielenie, dodawanie/odejmowanie.
- `hint` (formy z `−a²` i `(−a)²`): „−3² to −(3·3) = −9, a (−3)² = (−3)·(−3) = 9.
  Potęga dotyczy tylko tego, co stoi tuż pod nią.”

**Test niezależny:** osobny ewaluator wyrażeń w `tests/` (tokenizer + kolejność działań), porównanie z `answer`.

---

## Temat: Ułamki (`ulamki`, klasa 7, dział „Liczby i działania”)

### Poziom 1 (`ulamki-1`): dodawanie i odejmowanie, ten sam mianownik
Formy: `p/d + q/d`, `p/d − q/d`.
- d: 2–12; p, q: 1 do d−1. Przy odejmowaniu wynik > 0.
- Przykład awaryjny: `1/5 + 2/5 = 3/5`.
- Kroki: 1) mianownik ten sam, więc dodajemy (odejmujemy) tylko liczniki [podświetlenie liczników, „← d zostaje”]; 2) skracamy, jeśli się da [przekreślenie]; 3) ułamek niewłaściwy zamieniamy na liczbę mieszaną albo całkowitą.
- `hint`: „Mianowników nie dodajemy: 1/5 + 2/5 = 3/5, a nie 3/10. Mianownik mówi, na ile części dzielimy całość, a to się nie zmienia.” (przy odejmowaniu: „Mianowników nie odejmujemy: …”, bez błędnego wyniku z zerem w mianowniku).

### Poziom 2 (`ulamki-2`): dodawanie i odejmowanie, różne mianowniki
Formy: `p/d₁ + q/d₂`, `p/d₁ − q/d₂`.
- d₁ ≠ d₂: 2–12; ułamki właściwe i nieskracalne; przy odejmowaniu wynik > 0.
- Przykład awaryjny: `1/4 + 1/6 = 5/12`.
- **Sposób 1 (NWW):** kroki jak w `docs/mockups/kroki-ulamki.html`:
  1) „Znajdź wspólny mianownik”: zdanie z definicją NWW, wielokrotności d₁ i d₂ aż do NWW, „NWW(d₁, d₂) = L” [lista];
  2) „Rozszerz oba ułamki”: „L : d₁ = k₁, więc pierwszy ułamek mnożysz przez k₁ (licznik i mianownik). L : d₂ = k₂, więc drugi przez k₂.” [mnożnik przy każdym ułamku, w jego kolorze];
  3) dodaj (odejmij) liczniki, mianownik L zostaje [podświetlenie];
  4) skróć, jeśli się da, z podaniem liczby [przekreślenie]; 5) zamień na mieszaną albo całkowitą.
  Lista wielokrotności: gdy NWW jest większe niż 10·d, pokaż tylko pierwsze 4 wielokrotności, „…” i NWW.
- **Sposób 2 (iloczyn mianowników):** tylko gdy NWW(d₁, d₂) ≠ d₁·d₂. Wspólny mianownik = d₁·d₂, rozszerz, dodaj, na końcu skróć (więcej liczenia, ale zawsze działa).
- `hint`: „Najpierw sprowadź do wspólnego mianownika. 1/2 + 1/3 to nie 2/5: to 3/6 + 2/6 = 5/6.”

### Poziom 3 (`ulamki-3`): mnożenie i dzielenie, liczby mieszane
Formy: `p/d₁ · q/d₂`, `p/d₁ : q/d₂`, `w₁ p/d₁ · q/d₂` (mieszana razy ułamek), `w₁ p/d₁ : w₂ q/d₂`.
- Mianowniki 2–10, ułamki właściwe nieskracalne, całości w: 1–3.
- Przykład awaryjny: `2/3 · 9/10 = 3/5`.
- Mnożenie, **sposób 1 (zmiana 2026-12-10, decyzja Pawła): najpierw sprawdź na krzyż, potem pomnóż.**
  Krok „Sprawdź, czy da się skrócić na krzyż” jest **zawsze** [linie na krzyż]: gdy NWD(licznik jednego, mianownik drugiego) > 1, skróć z podaniem liczby [przekreślenie]; gdy obie pary mają NWD = 1, zdanie „19 i 9 nie mają wspólnego dzielnika, 2 i 9 też nie. Tu nic nie skrócisz.” Potem pomnóż liczniki i mianowniki [podświetlenie „n₁ · n₂” nad „d₁ · d₂”], zamień na mieszaną.
  **Sposób 2 (najpierw pomnóż, potem skróć):** tylko gdy na krzyż dało się coś skrócić (inaczej kroki byłyby takie same).
- Dzielenie: zamień na mnożenie przez odwrotność drugiego ułamka, dalej jak mnożenie
  (sposób 2 na krzyż według tej samej reguły).
- Liczby mieszane: zawsze pierwszy krok to zamiana na ułamek niewłaściwy (w·d + p)/d, z rachunkiem na liczbach („2 całe to 2·9 = 18 dziewiątych, plus 1, razem 19/9”) [rachunek pod ułamkiem]. Dwie liczby mieszane: jeden krok „Zamień liczby mieszane na ułamki niewłaściwe” z dwoma rachunkami.
- Dzielenie: krok „Zamień dzielenie na mnożenie przez odwrotność”: definicja odwrotności przy pierwszym użyciu, zapis drugiego ułamka z zamienionymi licznikiem i mianownikiem [podświetlenie drugiego ułamka].
- `hint`: przy mieszanych „Liczbę mieszaną zamień na ułamek niewłaściwy, zanim pomnożysz:
  1½ · 2 to 3/2 · 2 = 3, a nie 1·2 i ½·2.”; przy dzieleniu „Dzielenie przez ułamek
  to mnożenie przez jego odwrotność: : 2/3 to · 3/2.”

**Test niezależny:** obliczenie w `tests/` na parach (licznik, mianownik) z własnym NWD, porównanie z `answer` po sprowadzeniu do jednej postaci.

---

## Temat: Potęgi (`potegi`, klasa 7, dział „Potęgi”)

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

## Temat: Pierwiastki (`pierwiastki`, klasa 7, dział „Pierwiastki”)

### Poziom 1 (`pierwiastki-1`): pierwiastek z kwadratu i sześcianu
Formy: `√(n²)` podane jako liczba (n: 1–20, np. √144), `√(a²/b²)` jako ułamek (a: 1–12, b: 2–12, a/b nieskracalny),
`√` z dziesiętnej k²/100 (k: 1–20, k niepodzielne przez 10, np. √1,44 = 1,2), `∛(n³)` (n: −10..10, n ≠ 0, np. ∛(−27)).
- Przykład awaryjny: `√144 = 12`.
- Kroki: „Szukamy liczby nieujemnej, która pomnożona przez siebie daje 144: 12·12 = 144, więc √144 = 12.” (sześcienny: trzy razy przez siebie).
- `hint`: „√100 = 10, a nie 50: pierwiastek to nie połowa.”; ∛ ujemnej: „∛(−27) = −3, bo (−3)·(−3)·(−3) = −27. Pierwiastek sześcienny z liczby ujemnej istnieje.”

### Poziom 2 (`pierwiastki-2`): szacowanie
Forma: „Między jakimi kolejnymi liczbami całkowitymi leży √n?” n: 2–200, n nie jest kwadratem.
- Answer `between` (k, k+1). Przykład awaryjny: `√50` między 7 a 8.
- Kroki: znajdź kwadraty sąsiednie: k² < n < (k+1)² (49 < 50 < 64), więc k < √n < k+1.
- `hint`: „Szukaj najbliższych kwadratów: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196.”

### Poziom 3 (`pierwiastki-3`): własności i działania
Formy:
1. `√a · √b`, a ≠ b, a, b ≤ 50, ani a, ani b nie jest kwadratem, a·b jest kwadratem (np. √2·√8 = 4). Wynik całkowity.
2. `√a : √b`, a ≤ 200, b nie jest kwadratem, a/b jest kwadratem liczby całkowitej większej od 1 (np. √50 : √2 = 5). Wynik całkowity.
3. Wyłącz czynnik przed pierwiastek: `√(k²·m)`, k: 2–6, m ∈ {2, 3, 5, 6, 7} (np. √72 = 6√2). Answer `root`.
   **Sposób 1:** szukamy największego kwadratu w rozkładzie (72 = 36·2), √36·√2 = 6√2.
   **Sposób 2:** rozkład na czynniki pierwsze (72 = 2·2·2·3·3), z każdej pary jedna liczba przed pierwiastek.
4. `a√m + b√m` albo `a√m − b√m`, a, b: 1–9, m ∈ {2, 3, 5, 7}, współczynnik wyniku ≠ 0 (może być ujemny; 1√m zapisuj jako √m).
- Przykład awaryjny: `√2 · √8 = 4`.
- `hint`: formy 1, 2: „√a · √b = √(a·b), ale przy dodawaniu tak nie wolno: √9 + √16 = 7, a √25 = 5.”;
  forma 4: „Dodajemy tylko pierwiastki z tej samej liczby, jak jabłka: 3√2 + 5√2 = 8√2. √2 + √3 nie da się połączyć.”

**Test niezależny:** sprawdzenie odwrotne (wynik² = liczba spod pierwiastka, wynik³ dla ∛,
k²·m = liczba w formie 3, k² < n < (k+1)² w poziomie 2).

---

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
