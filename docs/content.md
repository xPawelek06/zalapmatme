# Treści: generatory zadań i wyjaśnienia

> To jedyne źródło treści matematycznych. Agent nie dodaje typów zadań, zakresów
> ani pułapek spoza tego pliku. Brakuje czegoś: `docs/pytania.md`.

## Styl tłumaczenia (najważniejsza sekcja treści)
Strona ma być nauczycielem „z darem”: takim, po którego wyjaśnieniu każdy od razu
łapie, o co chodzi. Dotyczy wyjaśnień (MDX), kroków rozwiązań, `hint` i tekstów UI.
Kroki opisane niżej przy tematach to **logika** (co robimy po kolei). Słowa dobierasz
według tych zasad:

1. **Najpierw obraz, potem nazwa.** Zaczynasz od sytuacji albo małego przykładu,
   fachowe słowo pada dopiero potem, raz: „(to się nazywa iloczyn)”. Uczeń musi je
   znać ze szkoły, ale nie musi przez nie przebrnąć, żeby zrozumieć.
2. **Najpierw przykład, potem reguła.** Pokaż na małych liczbach, potem powiedz
   ogólnie: „Widzisz? Wykładniki się dodały. Tak jest zawsze, kiedy…”.
3. **Jedno zdanie, jedna myśl.** Zdania do ok. 15 słów.
4. **Słowa z codzienności:** „wynik mnożenia” zamiast „iloczyn”, „dół ułamka”
   obok „mianownik”, „ładny wynik” zamiast „liczba wymierna”.
5. **Mów jak do kolegi:** „ty”, „zobacz”, „sprawdź”, „spróbuj”. Zakazane: „zauważmy,
   że”, „należy”, „wobec tego”, „zatem”, „co należało wykazać”, strona bierna.
6. **Krok = pytanie, które uczeń sam sobie zadaje,** a potem odpowiedź. Nie opis
   operacji: „Jaka liczba pomnożona przez siebie daje 36? 6, bo 6·6 = 36.”
7. **Dlaczego, nie tylko jak:** każda reguła ma krótkie „bo…” na liczbach
   (rozpisanie, odwrócenie), nie wyprowadzenie z literami.
8. **Analogie z życia ucznia** (pizza, kieszonkowe, kafelki, jabłka, gra), ale
   **zawsze prawdziwe matematycznie.** Lepiej bez analogii niż z myląca.
9. **Prosto, ale prawdziwie.** Nie upraszczaj do fałszu („pierwiastek to połowa”,
   „minus razy minus, bo tak”) i nie pomijaj wyjątków ważnych w tej klasie.
10. **Sprawdzenie na końcu,** gdzie się da: „Sprawdź: 6√2 to √36 · √2 = √72. Zgadza się.”
11. **Test na głos:** czy 12-latek, któremu przeczytasz ten tekst, zrozumie go bez
    pytania o żadne słowo? Jeśli nie, przepisz.

### Przykłady: przed i po
| Za „poprawnie” (tak NIE) | Prosto (tak) |
|---|---|
| Pierwiastek z iloczynu to iloczyn pierwiastków. | 72 to 36 razy 2. Pierwiastek możesz wziąć z każdej części osobno. Z 36 wychodzi ładne 6, z 2 nie, więc √2 zostaje. |
| Szukamy największego kwadratu, który dzieli 72. | Szukamy w 72 liczby, z której pierwiastek wychodzi ładnie: 4, 9, 16, 25, 36… Największa, która mieści się w 72 bez reszty, to 36. |
| Sprowadź ułamki do wspólnego mianownika. | Nie dodasz połówek pizzy do trzecich części, dopóki nie pokroisz obu na takie same kawałki. Kroimy obie na szóste: 1/2 = 3/6, 1/3 = 2/6. |
| Przy mnożeniu potęg o tych samych podstawach wykładniki dodajemy. | 3² · 3³ to (3·3) · (3·3·3). Policz trójki: jest ich 5. Czyli 3⁵. Wykładniki po prostu się dodały. |
| Mnożenie i dzielenie są działaniami równorzędnymi. | Mnożenie i dzielenie mają tę samą „rangę”. Kiedy stoją obok siebie, liczysz po kolei od lewej, jak czytasz książkę. |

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
- Drugi sposób (`methods[1]`) tylko tam, gdzie jest opisany niżej, i tylko gdy
  daje inne kroki niż sposób 1.
- Kolejność działań (używana w wielu tematach): nawiasy → potęgi i pierwiastki →
  mnożenie i dzielenie od lewej → dodawanie i odejmowanie od lewej.

---

## Temat: Kolejność działań (`kolejnosc-dzialan`, klasa 7, dział „Liczby i działania”)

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
- Kroki: 1) mianownik ten sam, więc dodajemy (odejmujemy) tylko liczniki; 2) skracamy, jeśli się da; 3) ułamek niewłaściwy zamieniamy na liczbę mieszaną.
- `hint`: „Mianowników nie dodajemy: 1/5 + 2/5 = 3/5, a nie 3/10. Mianownik mówi, na ile części dzielimy całość, a to się nie zmienia.”

### Poziom 2 (`ulamki-2`): dodawanie i odejmowanie, różne mianowniki
Formy: `p/d₁ + q/d₂`, `p/d₁ − q/d₂`.
- d₁ ≠ d₂: 2–12; ułamki właściwe i nieskracalne; przy odejmowaniu wynik > 0.
- Przykład awaryjny: `1/4 + 1/6 = 5/12`.
- **Sposób 1 (NWW):** wspólny mianownik = NWW(d₁, d₂); rozszerz oba ułamki; dodaj liczniki; skróć; zamień na mieszaną.
- **Sposób 2 (iloczyn mianowników):** tylko gdy NWW(d₁, d₂) ≠ d₁·d₂. Wspólny mianownik = d₁·d₂, rozszerz, dodaj, na końcu skróć (więcej liczenia, ale zawsze działa).
- `hint`: „Najpierw sprowadź do wspólnego mianownika. 1/2 + 1/3 to nie 2/5: to 3/6 + 2/6 = 5/6.”

### Poziom 3 (`ulamki-3`): mnożenie i dzielenie, liczby mieszane
Formy: `p/d₁ · q/d₂`, `p/d₁ : q/d₂`, `w₁ p/d₁ · q/d₂` (mieszana razy ułamek), `w₁ p/d₁ : w₂ q/d₂`.
- Mianowniki 2–10, ułamki właściwe nieskracalne, całości w: 1–3.
- Przykład awaryjny: `2/3 · 9/10 = 3/5`.
- Mnożenie, **sposób 1:** pomnóż liczniki przez siebie i mianowniki przez siebie, potem skróć.
  **Sposób 2 (skracanie na krzyż):** tylko gdy NWD(licznik jednego, mianownik drugiego) > 1;
  skróć przed mnożeniem, potem pomnóż.
- Dzielenie: zamień na mnożenie przez odwrotność drugiego ułamka, dalej jak mnożenie
  (sposób 2 na krzyż według tej samej reguły).
- Liczby mieszane: zawsze pierwszy krok to zamiana na ułamek niewłaściwy (w·d + p)/d.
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

## Wyjaśnienia (MDX, etap 6)
Plik `src/content/topics/<slug>.mdx`, frontmatter: `title`, `reviewed: false`.
Sekcje w tej kolejności, razem do ok. 600 słów:
1. **Po co to jest:** 1–2 zdania z życia ucznia.
2. **Co to znaczy:** definicja prostymi słowami + jedna analogia.
3. **Jak to zrobić krok po kroku:** numerowana lista reguł z „Kroków” powyżej.
4. **Przykłady:** po jednym rozwiązanym przykładzie z każdego poziomu (liczby z przykładów awaryjnych).
5. **Uważaj na:** wszystkie `hint` z danego tematu.
6. **Sprawdź się:** jedno pytanie, odpowiedź ukryta w `<details>`, potem zachęta do ćwiczeń poniżej.

Punkty, które muszą paść (oprócz kroków i pułapek wyżej):
- Kolejność działań: dlaczego jest umowa (żeby każdy dostał ten sam wynik); mnożenie i dzielenie równorzędne.
- Ułamki: mianownik = na ile części dzielimy całość, licznik = ile części bierzemy; analogia pizzy.
- Potęgi: potęga = skrócony zapis mnożenia tej samej liczby; skąd się biorą reguły (rozpisanie).
- Pierwiastki: pierwiastek to „odwrotność” kwadratu (pole kwadratu → długość boku);
  w 7. klasie pierwiastek kwadratowy z liczby ujemnej nie istnieje, sześcienny istnieje.
