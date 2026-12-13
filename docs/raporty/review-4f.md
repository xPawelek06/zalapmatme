# Review Etapu 4f (lekcje 3–10 i 12, poprawka w lekcji 2)

Data: 2026-12-12. Zakres: 5 commitów `a19e677~1..etap-4f`. Kod nie był zmieniany.

**Wynik: 6 poważnych, 15 drobnych.**

Jak sprawdzane: przeliczone ręcznie wszystkie przykłady w 9 lekcjach, przeczytane wszystkie generatory, po 5000 zadań z każdego poziomu przeanalizowanych skryptem, odpowiedzi podstawiane do `checkField`, 15 celowych błędów wprowadzonych do kopii projektu poza repo. Ziarna podane niżej odtwarzają zadanie przez `generateInputTask(typ, ziarno)`.

W rachunkach przykładów w lekcjach i w odpowiedziach generatorów nie znalazłem błędnego wyniku. W poprawce lekcji 2 nie znalazłem błędu: zostało samo pole na ułamek.

Ścieżki skrócone: `lessons/` to `src/components/lessons/`, `generators/` to `src/generators/ulamki-lekcje/`.

---

## Poważne

### P1. Lekcja 6, poziom 1: dobra odpowiedź jest odrzucana
- **Gdzie:** `generators/ulamki-dziesietne.ts:66-67`
- **Cytat:** „Zapisz jako ułamek o mianowniku 10, 100 albo 1000: 0,9”
- **Dlaczego źle:** 9/10, 90/100 i 900/1000 spełniają to polecenie. Uznane jest tylko 9/10. Po wpisaniu 90/100 (ziarno 1) uczeń widzi „Wartość jest dobra, ale zapis nie jest taki, jak w poleceniu”, a to nieprawda. Druga dobra odpowiedź istnieje w 1697 z 2503 takich zadań (68%), czyli zawsze, gdy oczekiwany mianownik to 10 albo 100.
- **Poprawka:** „Zapisz jako ułamek o mianowniku 10: 0,9” (mianownik z zadania) zdradza połowę odpowiedzi. Lepiej: „Zapisz z kreską ułamkową, z najmniejszym możliwym mianownikiem 10, 100 albo 1000: 0,9”. Druga możliwość: uznawać każdy z trzech mianowników przy dobrej wartości.

### P2. Lekcja 6: definicja mówi coś przeciwnego niż ostrzeżenie
- **Gdzie:** `lessons/UlamkiDziesietne.astro:24` i `:67`, to samo ostrzeżenie w `generators/ulamki-dziesietne.ts:91`
- **Cytat:** definicja: „zapisany z przecinkiem zamiast kreski ułamkowej”. Ostrzeżenie: „Przecinek nie zastępuje kreski ułamkowej: 3/4 to nie 3,4”.
- **Dlaczego źle:** te same słowa raz są regułą, a raz błędem. Definicja podsuwa dokładnie pomyłkę, przed którą lekcja ostrzega.
- **Poprawka:** definicja: „**Ułamek dziesiętny** to ułamek o mianowniku 10, 100, 1000 i tak dalej. Możesz go zapisać bez kreski i mianownika, z przecinkiem: 37/100 = 0,37.” Ostrzeżenie: „Nie wstawiaj przecinka między licznik a mianownik: 3/4 to nie 3,4.”

### P3. Lekcja 10, poziom 2: podpowiedź przeczy lekcji i rozwiązaniu
- **Gdzie:** `generators/dzialania-dziesietne.ts:63`, lekcja: `lessons/DzialaniaDziesietne.astro:39`
- **Cytat:** podpowiedź: „Przy mnożeniu nie dopisujesz zer”. Lekcja: „Brakuje cyfr, więc z przodu dopisujesz zera: 0,036”.
- **Dlaczego źle:** w zadaniu „2,1 · 0,04” (ziarno 7) wychodzi 84, a po przecinku mają być 3 cyfry, więc zero trzeba dopisać: 0,084. Cyfr brakuje w 451 z 1680 zadań na mnożenie (27%). Autor miał na myśli zera wyrównujące jak przy dodawaniu, ale tego nie napisał. Krok „Postaw przecinek” też nie mówi, skąd wzięło się zero.
- **Poprawka:** „Przed mnożeniem nie wyrównujesz liczby cyfr po przecinku. To robisz tylko przy dodawaniu i odejmowaniu.” W kroku, gdy brakuje cyfr: „84 ma za mało cyfr, więc z przodu dopisujesz zera: 0,084.”

### P4. Kształt pola zdradza, czy wynik jest większy od 1
- **Gdzie:** `generators/shared.ts:70-74` (`resultField`), użyte w lekcjach 7, 8, 9 i 12
- **Cytat:** „Wynik zapisz w najprostszej postaci.” i pole albo na ułamek, albo na liczbę mieszaną
- **Dlaczego źle:** okienko na część całkowitą pojawia się tylko wtedy, gdy wynik jest większy od 1. Uczeń nie musi sam zauważyć, że trzeba wyłączyć całości, a to połowa umiejętności „najprostsza postać”. Przykłady: lekcja 7 poziom 2 ma pole mieszane w 1266 z 5000 zadań, lekcja 9 poziom 2 w 2494 z 5000. Taki sam problem (pola zdradzają wynik) był już powodem zmiany w lekcji 2, patrz `docs/content.md`, „Ćwiczenia lekcji 2”.
- **Poprawka:** we wszystkich zadaniach z tym poleceniem jedno pole z trzema okienkami i zdaniem „Gdy nie ma całości, zostaw pierwsze okienko puste”. Wymaga to też uznawania pustego okienka za 0 (patrz D1).

### P5. Lekcja 4: definicja skracania jest niepełna
- **Gdzie:** `lessons/Skracanie.astro:27`
- **Cytat:** „**Skracanie ułamka** to podzielenie licznika i mianownika przez tę samą liczbę naturalną większą od 1.”
- **Dlaczego źle:** brakuje warunku, że obie liczby mają się dzielić bez reszty. Według tej definicji 3/4 można skrócić przez 2 i dostać 1,5/2, a wtedy nie istnieje żaden ułamek nieskracalny, który jest zdefiniowany zaraz niżej.
- **Poprawka:** „…przez tę samą liczbę naturalną większą od 1, przez którą obie dzielą się bez reszty.” Dopisać to samo w `docs/content.md`, w słowniczku.

### P6. Testy nie wykrywają błędów w zdaniach, polach i komunikatach
- **Gdzie:** `tests/generators/lekcje3-12.test.ts`, głównie `:103` (sprawdzane są tylko równości i nierówności), `:108` (numer kroku ma być tylko mniejszy od liczby kroków), `:230` (przy zamianach tylko wartość)
- **Stan:** `npm run check` przechodzi, 162 testy. Zły wynik działania testy wykrywają. Z 15 celowych błędów wykryły jednak tylko 2. Niewykryte:

| Wprowadzony błąd | Plik |
|---|---|
| „10 i 12 dzielisz przez 3” zamiast „przez 2” w kroku „Skróć ułamek” | `shared.ts` |
| złe liczby po „zostaje” przy skracaniu na krzyż | `shared.ts` |
| dwa razy za duży „najmniejszy” wspólny mianownik w zdaniu | `shared.ts` |
| „Tu jest błąd” przy złym kroku (lekcja 7) | `dodawanie-odejmowanie.ts` |
| „obie liczby mnożysz przez 1000” zamiast przez 100 | `dzialania-dziesietne.ts` |
| przecinek przesuwany w złą stronę | `dzialania-dziesietne.ts` |
| „1000 ma 4 zera” | `ulamki-dziesietne.ts` |
| oczekiwana odpowiedź 90/100 zamiast 9/10 | `ulamki-dziesietne.ts` |
| usunięty komunikat „Wartość jest dobra” | `CheckTask.tsx` |
| komunikat „Wartość jest dobra” przy każdym błędzie | `CheckTask.tsx` |
| lekcja 7: najmniejszy wspólny mianownik 4 i 6 to 24 | `DodawanieOdejmowanie.astro` |
| lekcja 8: „Dzielisz przez 4: zostaje 1 i 3” | `Mnozenie.astro` |
| lekcja 10: słupek 3,50 + 1,27 = 4,87 | `DzialaniaDziesietne.astro` |

- **Poprawka:** dodać sprawdzanie zdań o stałym wzorze („A i B dzielisz przez G: zostaje X i Y”, „Najmniejsza liczba, która dzieli się przez…, to N”, „N ma K zer”, „w prawo/lewo”), dokładny mianownik w lekcji 6, zgodność wyniku pola z tekstem wskazanego kroku, słupki z lekcji 10 oraz test `CheckTask` z wpisaniem 6/8 zamiast 3/4 i z wpisaniem złej wartości.

---

## Drobne

### D1. Puste okienko całości daje „Wszystko źle” mimo dobrej wartości
- **Gdzie:** `src/generators/input-task.ts:49` (`hasSameValue`)
- **Przykład:** odpowiedź 1 3/4, uczeń wpisuje 7/4 i zostawia całości puste. Dostaje „Wszystko źle”. Gdy wpisze tam 0, dostaje „Wartość jest dobra”.
- **Poprawka:** puste pierwsze okienko liczby mieszanej traktować jak 0.

### D2. „Wszystko źle”, gdy jedno pole ma dobrą wartość, a drugie złą
- **Gdzie:** `src/components/exercise/CheckTask.tsx:52` i `:109`
- **Przykład:** „Sprawdź się” w lekcji 7: suma 2/5 (źle) i różnica 3/6 (dobra wartość 1/2). Komunikat: „Wszystko źle”.
- **Poprawka:** oznaczać takie pole osobno, np. „dobra wartość, popraw zapis”, niezależnie od innych pól.

### D3. Liczba ze spacją jest odrzucana
- **Gdzie:** `src/lib/decimal.ts:25`, `src/generators/input-task.ts:41`
- **Przykład:** 19,5 · 1000 = 19500. Wpisanie „19 500”, czyli poprawnego polskiego zapisu, jest błędem. Wyniki od 10 000 w górę ma 3% zadań w lekcji 10, poziom 2.
- **Poprawka:** usuwać spacje przed sprawdzeniem.

### D4. Pola pośrednie, o które polecenie nie prosi
- **Gdzie:** `rozszerzanie.ts:75` („Ułamek o mianowniku 40”), `skracanie.ts:89` („Przed skróceniem”), `ulamki-dziesietne.ts:177` („Ola, zapis z przecinkiem”), `dzialania-dziesietne.ts:129` („Cena zakupów (zł)”), `wszystko-naraz.ts:105` („Zostało po książce (zł)”)
- **Dlaczego źle:** `docs/content.md`: „Pola pośrednie tylko tam, gdzie polecenie o nie prosi”. Polecenie brzmi „Ile reszty dostanie?”, a uczeń, który poda samą dobrą resztę, zobaczy „1 z 2 dobrze” i „Tu jest błąd”. Te pola podpowiadają też sposób rozwiązania. Lekcja 2 na poziomie 3 ma podobne pola w zadaniach z treścią, więc to decyzja Pawła.
- **Poprawka:** zostawić samo pole na wynik albo dopisać do polecenia, np. „Policz najpierw cenę zakupów, potem resztę.”

### D5. „Najprostsza postać” nie obejmuje liczb całkowitych
- **Gdzie:** `lessons/DodawanieOdejmowanie.astro:43`
- **Cytat:** „Gdy jest większy od 1, zapisujesz go jako liczbę mieszaną.”
- **Dlaczego źle:** 6/3 = 2 i 4/4 = 1 nie są liczbami mieszanymi. W ćwiczeniach takich wyników nie ma, ale uczeń spotka je w szkole.
- **Poprawka:** dopisać „Gdy licznik dzieli się przez mianownik bez reszty, wynikiem jest liczba całkowita: 6/3 = 2.”

### D6. Definicje z literami bez warunku na mianownik
- **Gdzie:** `lessons/DodawanieOdejmowanie.astro:20`, `lessons/Mnozenie.astro:19`
- **Dlaczego źle:** brakuje „c jest różne od zera” oraz „b i d są różne od zera”. Lekcje 1 i 9 ten warunek podają.
- **Poprawka:** dopisać jedno zdanie, jak w lekcji 9.

### D7. Słowa użyte bez wyjaśnienia
- **„Sprowadź do najmniejszego wspólnego mianownika”** (`rozszerzanie.ts:92`): lekcja 3 ani razu nie używa słowa „sprowadzić”. Pojawia się dopiero w lekcji 5 (`Porownywanie.astro:45`), też bez wyjaśnienia.
- **„Wyłącz całości”** (`shared.ts:84`, `dzielenie.ts:30`): nie jest wyjaśnione w żadnej lekcji, a pojawia się w krokach już w lekcji 4.
- **„Znajdź mnożnik”** (`rozszerzanie.ts:40`, `:44`, `:79`): słowa „mnożnik” nie ma w żadnej lekcji.
- **„wspólnym dzielnikiem”** (`Skracanie.astro:46`): użyte przed wyjaśnieniem NWD w `:50`, a sam „wspólny dzielnik” nie jest zdefiniowany.
- **Poprawka:** w lekcji 3 dopisać „Sprowadzić ułamki do wspólnego mianownika to rozszerzyć je tak, żeby miały taki sam mianownik.” Zamiast „Wyłącz całości” pisać „Zamień na liczbę mieszaną”, zamiast „Znajdź mnożnik” pisać „Sprawdź, przez ile mnożysz”, w `:46` pisać „gdy licznik i mianownik dzielą się razem już tylko przez 1”.

### D8. Lekcja 10: mnożenie przez 100 użyte, zanim zostało wyjaśnione
- **Gdzie:** `lessons/DzialaniaDziesietne.astro:48` (użycie), `:54-58` (wyjaśnienie na końcu lekcji)
- **Dlaczego źle:** dzielenie 4,2 : 0,03 = 420 : 3 wymaga 4,2 · 100 = 420. Reguła jest dwie sekcje niżej i nie mówi, co zrobić, gdy brakuje cyfr, a tu właśnie brakuje.
- **Poprawka:** przenieść sekcję „Razy i przez 10, 100, 1000” przed mnożenie i dzielenie. Dopisać „Gdy brakuje cyfr, dopisujesz zera: 4,2 · 100 = 420.”

### D9. Lekcja 10: dzielenie przez liczbę całkowitą w jednym zdaniu
- **Gdzie:** `lessons/DzialaniaDziesietne.astro:45`
- **Cytat:** „dzielisz jak zwykle. Przecinek w wyniku stawiasz wtedy, gdy mijasz go w dzielonej liczbie: 7,5 : 3 = 2,5.”
- **Dlaczego źle:** nie widać, gdzie się ten przecinek „mija”, bo nie ma kroków ani słupka. Każde zadanie na dzielenie kończy się tym krokiem, np. „10,8 : 2 = 5,4” bez wyjaśnienia.
- **Poprawka:** rozpisać w krokach: „7 : 3 = 2, zostaje 1. Teraz przecinek. 1 i 5 daje 15 części dziesiątych, 15 : 3 = 5. Wynik: 2,5.”

### D10. Lekcja 8, poziom 2: podpowiedź każe skracać liczby, których nie da się skrócić
- **Gdzie:** `generators/mnozenie.ts:52`
- **Przykład:** ziarno 1, 1/5 · 5/8: „Na krzyż skracasz (…): 1 z 8 oraz 5 z 5”. Krok wyżej mówi, że 1 i 8 nie mają wspólnego dzielnika. Jedna z par się nie skraca w 4086 z 5000 zadań (82%).
- **Poprawka:** „Na krzyż sprawdzasz pary: 1 i 8 oraz 5 i 5. Skracasz tę, która ma wspólny dzielnik większy od 1.”

### D11. „Zostaje 1 i 2” może znaczyć resztę
- **Gdzie:** `lessons/Mnozenie.astro:37` i `:48`, `lessons/Dzielenie.astro`, `generators/shared.ts:108`
- **Cytat:** „9 i 3 dzielisz przez 3: zostaje 3 i 1.”
- **Dlaczego źle:** przy dzieleniu „zostaje” kojarzy się z resztą, a o reszcie mówi krok „Wyłącz całości” w tym samym rozwiązaniu.
- **Poprawka:** „9 : 3 = 3 i 3 : 3 = 1.” Takie równości sprawdzi też obecny test.

### D12. Reguła, która przestanie być prawdziwa
- **Gdzie:** `lessons/DodawanieOdejmowanie.astro:55`
- **Cytat:** „Od 1/4 nie odejmiesz 3/4”
- **Dlaczego źle:** to nieprawda od chwili poznania liczb ujemnych, a zasada 8 w „Stylu tłumaczenia” zakazuje takich reguł.
- **Poprawka:** „1/4 to mniej niż 3/4, więc rozmieniasz jedną całość…”

### D13. Nierealne liczby w zadaniach z treścią
- **Gdzie:** `generators/dodawanie-odejmowanie.ts:100` i `:117-124`
- **Przykład:** ziarno 43: „Deska ma 2 2/11 m długości. Odcięto z niej 1 10/11 m.” Siódme, dziewiąte albo jedenaste części metra, litra i kilograma są w 619 z 2494 zadań z treścią (25%).
- **Poprawka:** w zadaniach z treścią mianowniki 2, 4, 5, 8, 10.

### D14. Sztuczne zdania
- `dodawanie-odejmowanie.ts:118-120`: „Ile kilometrów to razem?” → „Ile to razem kilometrów?”, tak samo kilogramy i litry.
- `porownywanie.ts:98`, `ulamki-dziesietne.ts:180`: „więc więcej: Zosia.” → „więc więcej ma Zosia.” albo czasownik z zadania.
- `skracanie.ts:93`: „Pytanie jest o 9, to licznik” → „Pytanie dotyczy 9 z nich, więc 9 to licznik.”

### D15. Podpowiedź bez liczb z zadania
- **Gdzie:** `generators/dzialania-dziesietne.ts:44`
- **Cytat:** „Przecinek w wyniku stoi dokładnie pod przecinkami obu liczb.”
- **Dlaczego źle:** `docs/content.md` wymaga, żeby `hint` był zawsze na liczbach z zadania. Tu nie ma ich w 1214 z 5000 zadań.
- **Poprawka:** „Przecinek w 4,21 stoi dokładnie pod przecinkami w 7,95 i 3,74.”

---

## Czego nie sprawdziłem
- **Do sprawdzenia:** wygląd stron i zachowanie w przeglądarce (telefon, klawiatura, czytnik ekranu). Wszystkie 9 adresów odpowiada kodem 200, ale nie oglądałem ich. Wnioski o komunikatach wynikają z `checkField` i z kodu `CheckTask.tsx`, nie z klikania.
- **Do sprawdzenia:** czy klawiatura dziesiętna na telefonie ma przecinek. Kropka też jest uznawana.

## Po poprawkach (2026-12-12)
Poprawione wszystkie uwagi P1–P6 i D1–D15. Wybory tam, gdzie były dwie drogi:
- **P1:** uznany każdy z mianowników 10, 100, 1000 przy dobrej wartości, polecenie bez zmian.
- **P4:** przy „najprostszej postaci” pole ma zawsze trzy okienka, puste pierwsze znaczy 0.
- **P6:** 13 błędów z tabeli i dodatkowo zły kształt pola wprowadzone ponownie do kodu: testy wykrywają wszystkie 14.
- **D4:** pola pośrednie usunięte. W lekcji 6 pole „z przecinkiem” zostaje, bo polecenie teraz o nie prosi. Lekcja 2, poziom 3 bez zmian (decyzja Pawła).
