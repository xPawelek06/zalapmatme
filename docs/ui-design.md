# Wygląd i obsługa

## Kierunek
**Spokojny zeszyt w kratkę, nie szkolna kolorowanka i nie startup.** Odbiorca: uczeń
od ok. 10 lat (i jego rodzic), często na telefonie. Strona ma być czytelna od
pierwszego spojrzenia: co to za temat, gdzie wyjaśnienie, gdzie przycisk do zadania.

Charakter dają: ciepłe tło „kartki”, wyraźne wzory (KaTeX), jeden kolor akcentu
jak zakreślacz. Nic więcej. (Kratka za zadaniem usunięta 2026-12-09: stały wzór tuż
za najważniejszą treścią rozprasza, patrz „Skupienie”.)

## Zakazy (anty „AI slop”)
- Bez gradientów, cieni „glow”, glassmorphismu, animowanych dekoracji, emoji jako ikon.
- Bez sekcji „hero” z dwoma przyciskami i trzech identycznych kart z ikonami.
- Bez stockowych zdjęć i ilustracji generowanych przez AI.
- Bez fontu Inter i bez `system-ui` jako jedynego fontu.
- Bez nowych kolorów poza tokenami. Akcent tylko na główną akcję i aktywny element.

## Wzory wyglądu (`docs/mockups/`, zatwierdzone przez Pawła 2026-12-09)
- `glowna.html`: strona główna. `temat.html`: strona tematu (wyjaśnienie, słowniczek,
  „Wytłumacz na obrazku”, wzory, ćwiczenia z rozwiązaniem, kolory znaczące).
- Zatwierdzone 2026-12-10 (wygrywają z `temat.html` tam, gdzie się różnią):
  `kroki-ulamki.html` (rozwiązanie krok po kroku z obrazkiem na zapisie; skracanie na krzyż
  NIE według niego, tylko według `ulamki-sciezka.html`),
  `kolejnosc-graf.html` (wersja 2 z 2026-12-10: ścieżka 4 stopni + przykłady „Prosty”, „Trudny”, „Trudny, szybciej”),
  `ulamki-sciezka.html` (2026-12-10: ścieżka 6 stopni + 6 przykładów, skracanie na krzyż z kolorowymi parami),
  `logo/lapka.svg`, `logo/lapka-ciemne-tlo.svg`, `logo/favicon.svg` (logo, gotowe pliki),
  `logo/lapka-kolory.html?k=sliwkowy` (jak logo wygląda w nagłówku, na ciemnym tle, przy „Uważaj”).
- Odtwórz ich układ, proporcje, teksty i zachowanie (odsłanianie, zakładki) w Astro/React.
  Oba mockupy ścieżek mają w kodzie `const examples`: to dosłowne treści przykładów (zapisy i zdania).
  Konkretny krok otwierasz adresem `#t=<nr zakładki od 0>&s=<nr kroku>`.
  To statyczne podglądy: fonty i KaTeX są w nich z CDN tylko na potrzeby podglądu,
  w projekcie wszystko lokalnie (`AGENTS.md`). Nie kopiuj ich kodu 1:1, tylko wygląd.
- Gdy podgląd kłóci się z tym dokumentem albo z `docs/content.md`, wygrywa dokument
  (zapisz rozbieżność w raporcie etapu).

## Skupienie (zasady z badań, 2026-12-09)
- **Zero ozdobników** niezwiązanych z nauką: maskotek, ozdobnych obrazków, animacji,
  wzorów w tle. Jedyny wyjątek (decyzja Pawła 2026-12-10): łapka z logo jako mały znak
  (40px) przy bloku „Uważaj:”, nigdzie więcej. Metaanalizy „seductive details” (Sundararajan, Adesope 2020; 2026):
  pogarszają naukę, najbardziej gdy stoją stale obok ważnej treści.
- **Kolor tylko z znaczeniem** (signaling, metaanaliza Schneider i in. 2018): akcent
  dla głównej akcji i etykiet kroków; `--color-mark-1/2` do łączenia tego samego
  elementu w tekście i we wzorze (np. para 2·2 w zdaniu i w zapisie). Najwyżej 2
  kolory znaczące na krok, zawsze razem z tekstem (pogrubienie), nigdy jako jedyny nośnik.
- **Akcent tylko na małych powierzchniach** (przycisk, numer kroku, cienka linia).
  Nigdy jako tło dużych bloków: duże płaszczyzny nasyconego koloru przestymulowują (tło bloków tylko `--color-accent-soft`).
- **Jasne tło, ciemny tekst** (lepsze przy czytaniu, NN/g). Tryb ciemny nie w MVP.
- **Odsłanianie stopniowe:** słowniczek, obrazek, wzór w karcie, wynik i rozwiązanie
  domyślnie zwinięte; uczeń widzi tylko to, czego teraz potrzebuje.
- Jedna kolumna, tekst do 68 znaków, jedna główna akcja na ekran.

## Tokeny (`src/styles/tokens.css`, jedyne źródło)
| Token | Wartość | Rola |
|---|---|---|
| `--color-paper` | `#FAF7F0` | tło strony |
| `--color-surface` | `#FFFFFF` | karta zadania, blok rozwiązania |
| `--color-grid` | `#E6E0D2` | obramowania, linie między krokami |
| `--color-ink` | `#1F2430` | tekst główny, wzory |
| `--color-ink-muted` | `#5B6170` | tekst pomocniczy, numery kroków |
| `--color-accent` | `#6D28D9` | śliwkowy (decyzja Pawła 2026-12-10, ten sam co logo): główny przycisk, aktywna zakładka, fokus |
| `--color-accent-ink` | `#FFFFFF` | tekst na akcencie |
| `--color-accent-soft` | `#EDE9FE` | tło „Uważaj:”, podświetlenie w krokach z obrazkiem |
| `--color-draft` | `#FFF3BF` | pasek „SZKIC” (tylko dev) |
| `--color-mark-1` | `#6D28D9` | kolor znaczący nr 1: pierwszy ułamek / pierwszy element w tekście kroku i we wzorze |
| `--color-mark-2` | `#15803D` | kolor znaczący nr 2: drugi ułamek / drugi element w tym samym kroku |
| `--color-mark-pairB` | `#C2410C` | para B przy skracaniu na krzyż |
| `--color-mark-cut` | `#B91C1C` | zwykłe skracanie ułamka: kreska przez liczbę (nowa liczba w `--color-mark-2`) |
| `--color-mark-pairB` | `#C2410C` | druga para przy skracaniu na krzyż (pierwsza para: `--color-mark-1`); od 2026-12-10 |
| `--color-logo-dark` | `#A58BF5` | łapka na ciemnym tle (tylko logo) |

- Odstępy: skala 4, 8, 12, 16, 24, 32, 48, 64 px (`--space-1` … `--space-8`).
- Promienie: `--radius-s: 6px` (przyciski, pola), `--radius-m: 12px` (karty). Nie wszystko zaokrąglone tak samo: listy i tekst bez ramek.
- Typografia:
  - Nagłówki: **Bricolage Grotesque** (lokalnie, `@fontsource`), 600–700.
  - Tekst: **Atkinson Hyperlegible** (lokalnie, `@fontsource`), font zaprojektowany pod czytelność (pomaga dzieciom i słabowidzącym).
  - Sprawdź, czy oba fonty mają polskie znaki (ąćęłńóśźż Ą…Ż); jeśli nie, zgłoś w `docs/pytania.md`.
  - Rozmiary: tekst 18px (telefon i komputer), małe 15px, h1 40px telefon / 56px komputer, h2 28px, wzór w zadaniu 28–32px.
  - Interlinia tekstu 1,6; szerokość tekstu max 68 znaków.
- Ruch: przejścia max 140 ms, tylko opacity/kolor; `prefers-reduced-motion` wyłącza wszystkie.

## Logo i nagłówek (decyzja Pawła 2026-12-10)
- Logo: łapka (cztery palce to znaki + − × ÷) w kolorze `--color-accent` + napis „Załap Matmę” (Bricolage 700). Pliki gotowe w `docs/mockups/logo/`: `lapka.svg` (jasne tło), `lapka-ciemne-tlo.svg`, `favicon.svg`. Skopiuj do `public/`, favicon podepnij w `<head>`.
- Nagłówek każdej strony: łapka (wysokość ok. 1,35 × wysokość napisu) + „Załap Matmę” jako link do `/`, po prawej „Tematy”. Zastępuje tekst „matma.”.

## Kroki z obrazkiem (rozwiązanie; przebudowa w Etapie 4b, 2026-12-10)
Wzory: `docs/mockups/ulamki-sciezka.html` i `docs/mockups/kolejnosc-graf.html` (adnotacje, historia, ramki), `kroki-ulamki.html` (lista wielokrotności, mnożniki). **W Etapie 4 zrobiono to źle:** obrazek był kopią wzoru KaTeX bez żadnej adnotacji. Typ `StepIllustration` usuń razem z testami, które go sprawdzają.

### Dane obrazka (jedyny format, `src/generators/visual.ts`)
Generatory zwracają dane według tych typów (nazwy pól dokładnie takie). Renderuje je jeden komponent React `StepVisual` (ułamek piętrowy HTML/CSS jak w mockupach, bez KaTeX).
```ts
export type Op = '+' | '−' | '·' | ':';
export type Mark = 'cut' | 'pairA' | 'pairB';              // kolory: --color-mark-cut, --color-mark-1, --color-mark-pairB
export interface Cut { to: number; mark: Mark }            // liczba skreślona kreską w kolorze mark, obok nowa liczba `to`
export interface CrossPair { by: number; top: number; bottom: number } // dzielisz obie przez `by`, zostaje top (licznik) i bottom (mianownik)
export type VNode =
  | { k: 'int'; v: number }                                 // liczba całkowita, ujemna z „−”
  | { k: 'frac'; n: number; d: number; mul?: number; cutN?: Cut; cutD?: Cut } // mul = plakietka „·mul” przy liczniku i mianowniku
  | { k: 'mixed'; w: number; n: number; d: number }
  | { k: 'op'; v: Op }
  | { k: 'paren'; v: '(' | ')' }
  | { k: 'pow'; base: VNode[]; exp: number }                // 11², (2/3)² (nawias rysuje komponent, gdy base to ułamek)
  | { k: 'neg'; body: VNode[] }                             // minus przed potęgą: −5² = neg([pow([int 5], 2)])
  | { k: 'box'; body: VNode[]; result: VNode[] }            // ramka akcentu, pod nią „↓” i wynik
  | { k: 'cross'; left: { n: number; d: number }; right: { n: number; d: number }; a: CrossPair | null; b: CrossPair | null };
    // a = licznik lewego z mianownikiem prawego, b = licznik prawego z mianownikiem lewego; null = NWD 1 (szara przerywana linia, nic nie skreślasz)
export interface MultiplesList { d1: number; m1: number[]; d2: number; m2: number[]; lcm: number } // wielokrotności, lcm podkreślone akcentem
export interface StepVisual {
  line: VNode[];         // zapis w tym kroku, z adnotacjami
  list?: MultiplesList;  // tylko krok szukania NWW (ramka nad zapisem, jak w mockupie)
  stage: number;         // stopień ścieżki tematu, który ten krok podświetla (kolejność 1–4, ułamki 1–6), 0 = start, 99 = wynik
}
// Step: { label, text, formulaId?, latex?, visual: StepVisual }   (latex zostaje dla „Pokaż wszystkie kroki naraz”)
```
Przykład jednego kroku (mockup ułamków, zakładka „Mnożenie”, krok 1):
```ts
{ label: 'Skróć na krzyż, zanim pomnożysz.', stage: 4,
  text: '2 i 4 dzielisz przez 2: zostaje 1 i 2. 3 i 3 dzielisz przez 3: zostaje 1 i 1.',
  visual: { stage: 4, line: [{ k: 'cross', left: { n: 2, d: 3 }, right: { n: 3, d: 4 },
    a: { by: 2, top: 1, bottom: 2 }, b: { by: 3, top: 1, bottom: 1 } }] } }
```

### Wygląd adnotacji (dokładnie jak w mockupach)
- `box`: tło `--color-accent-soft`, ramka 2px akcent, pod spodem „↓” i `result` w kolorze akcentu. **Kilka `box` w jednej linii** = kilka części liczonych naraz.
- `frac.mul`: „·k” w kolorze akcentu po prawej stronie licznika i mianownika.
- `cross`: dwa ułamki z kropką mnożenia między nimi, linie po przekątnych w przerwie między ułamkami (nie przez cyfry). Para `a` w kolorze `--color-mark-1` (#6D28D9), para `b` w nowym tokenie `--color-mark-pairB` (#C2410C, dopisz do tabeli tokenów). Skreślona liczba zostaje czarna i czytelna, przez nią ukośna kreska 3px w kolorze pary, nowa liczba pogrubiona w kolorze pary: przy liczniku nad nią po prawej, przy mianowniku pod nią po prawej. Para `null`: szara przerywana linia, bez skreśleń. Kropka mnożenia na białym kółku nad liniami.
- `frac.cutN/cutD` (zwykłe skracanie): kreska `--color-mark-cut`, nowa liczba `--color-mark-2` (zielona).
- `list`: ramka przerywana nad zapisem, „Wielokrotności 4: 4, 8, **12**”, NWW podkreślone akcentem, „NWW(4, 6) = 12”.
- W zdaniach kroku liczby z par krzyża w kolorze swojej pary (`<span>` z klasą), tak jak w mockupie.

### Przeglądarka kroków
- Po „Pokaż rozwiązanie” widać krok 1. Pod zapisem zdania kroku w ramce z lewą linią akcentu, niżej „Wstecz” (drugorzędny) i „Dalej” (główny), po prawej „Krok N z M”. Na ostatnim kroku główną akcją jest „Następne zadanie”. Mały link „Pokaż wszystkie kroki naraz” rozwija listę wszystkich kroków (ten sam `StepVisual`, mniejszy, bez przeglądarki).
- **Historia (poprawka 2026-12-10):** nad bieżącym zapisem stoją poprzednie stany, mniejsze i szare, od drugiej linii z „=”. Linia historii to stan **po** danym kroku: każdy `box` zastąpiony swoim `result`, `cross` jako zwykłe ułamki bez skreśleń, bez `mul`. Dwie kolejne identyczne linie (po usunięciu adnotacji) pokazujesz raz; ostatnią linię historii pomijasz, gdy jest taka sama jak bieżący zapis bez adnotacji. Dokładnie jak funkcja `render` w mockupach.
- Nad zdaniami kroku mała plakietka „Stopień N: <nazwa stopnia>” (z `visual.stage`, nazwy ze ścieżki tematu). Brak przy stage 0 i 99.
- Dostępność: każda adnotacja ma odpowiednik w zdaniach kroku. „Wstecz”/„Dalej” z klawiatury.

## Ścieżka tematu (kolejność działań i ułamki; zastępuje „schody”, decyzja Pawła 2026-12-10)
Wzory: `docs/mockups/kolejnosc-graf.html`, `docs/mockups/ulamki-sciezka.html`. Stoi w sekcji „Wyjaśnienie” tematu. To **schemat dla każdego kolejnego tematu**: ścieżka = algorytm tematu, pod nią przykłady przechodzące przez nią krok po kroku.
- Komponent `TopicPath` (jeden dla wszystkich tematów, dane stopni w `src/data/paths.ts`): karty stopni w rzędzie (numer w kółku, symbol albo nazwa, krótki opis, plakietka „od lewej” gdzie trzeba), strzałki między nimi w kolejności działań; na telefonie (< 640px) w kolumnie albo 2 kolumnach jak w mockupach.
- Pod ścieżką „Przykład krok po kroku”: zakładki z **samymi tytułami** (bez „Poziom N”), w nich przeglądarka kroków z tym samym `StepVisual`. Krok podświetla stopień `stage` (ramka i tło akcentu, numer na akcencie), wcześniejsze użyte stopnie przygaszone (opacity .45), wcześniejsze nieużyte w tym przykładzie prawie niewidoczne (.25).
- Treść przykładów dosłownie z `const examples` mockupów (zdania i zapisy), jako dane w `src/data/examples/kolejnosc-dzialan.ts` i `src/data/examples/ulamki.ts` w formacie `StepVisual`.
  - Kolejność: „Prosty”, „Trudny”, „Trudny, szybciej” + akapit „Po co ta kolejność?”.
  - Ułamki: „Ten sam mianownik”, „Różne mianowniki”, „Mnożenie”, „Dzielenie”, „Liczby mieszane”, „Długie działanie”.

## Stopka (decyzja Pawła 2026-12-10)
Łapka (24px) + „Załap Matmę” (Bricolage 700) + „© <rok z daty builda> Załap Matmę. Wszelkie prawa zastrzeżone.” Usuń tekst „matma · wyjaśnienia i zadania z matematyki”. Nigdzie na stronie nie zostaje słowo „matma” jako nazwa (test: zbudowany HTML nie zawiera „matma ·” ani „matma.”).

## Galeria podglądu `/podglad/` (od Etapu 4)
Strona do przeglądu jakości zadań przez Pawła (zastępuje ręczną bazę zadań). Nie ma jej w nawigacji ani w spisie, ma `<meta name="robots" content="noindex">`.
- Dla każdego typu zadania 30 kolejnych ziaren (1–30): zadanie, wynik, wszystkie kroki naraz **każdego sposobu** (lista, nie przeglądarka) z `StepVisual` i `hint`, link do zadania. Spis typów u góry z kotwicami. W kroku widać też plakietkę stopnia.

## Widoki

### Strona główna `/`
- U góry: logo (łapka `logo/lapka.svg` + „Załap Matmę”, jak w nagłówku) i jedno zdanie: „Wyjaśnienia
  i zadania z matematyki, z rozwiązaniem krok po kroku.”
- Niżej **spis treści jak w zeszycie**: grupy wg bloku klas, w środku dział, w nim tematy
  jako zwykła lista linków (tytuł + jedna linijka, czego dotyczy, np. „√, szacowanie,
  wyłączanie przed pierwiastek”). Bez kart z ikonami.
- Jedna główna akcja: wybór tematu.
- **Spis działów (2026-12-13, dane i źródła: `docs/spis-klas.md`):** Zerówka, Klasy 1–3, 4–6, 7–8. Blok to rozwijany wiersz, otwarty tylko wtedy, gdy ma gotowe ćwiczenia. Każdy dział stoi w bloku raz (decyzja Pawła), bez osobnej listy „Gotowe do ćwiczenia”. Dział z ćwiczeniami ma jedną linijkę opisu, a po rozwinięciu link albo gotowe lekcje i pod nimi „Lekcje w przygotowaniu”. Dział bez ćwiczeń ma dopisek „wkrótce”, a lekcje w nim to zwykły tekst bez linków.

- **Dział z lekcjami (od Etapu 4d, decyzja Pawła 2026-12-11; na razie tylko Ułamki):** wiersz działu na liście to `<details>`/`<summary>` (działa bez JS, klawiatura), a nie link. Kliknięcie rozwija pod nim listę lekcji: numer, tytuł, jedna linijka opisu (dane z `docs/content.md`, „Dział: Ułamki”). Lekcje zrobione to linki, niezrobione wyszarzone z dopiskiem „wkrótce”, bez linku. Domyślnie zwinięte. Znacznik rozwinięcia (strzałka) obraca się przy otwarciu. Wygląd listy lekcji jak obecna lista tematów, wcięta pod tytułem działu.

### Zadanie z polami (od Etapu 4d, wzór `docs/mockups/ulamki-lekcja-1.html`, decyzje Pawła 2026-12-11)
Komponent `CheckTask` (ćwiczenia lekcji i „Sprawdź się”). Uczeń wpisuje wynik i obliczenia pośrednie, każde w swoim polu (ułamek: dwa pola, licznik nad kreską, mianownik pod). Obliczeń pisanych dowolnie w jednym polu nie sprawdzamy (to dopiero z AI, plan „Po MVP”).
- Przyciski **zawsze widoczne**: „Sprawdź” (główny) i „Sprawdź rozwiązanie” (drugorzędny, pokazuje pełne kroki i „Uważaj”). Po komplecie dobrych odpowiedzi w ćwiczeniach dochodzi „Następne zadanie”. Enter w polu = „Sprawdź”. „Inne zadanie” mały link w rogu.
- Po „Sprawdź”: przy każdym polu ✓ na zielonym tle albo ✗ na czerwonym, pole z zieloną albo czerwoną ramką. Ocena całości: wszystko dobrze „✓ Dobrze!”; wszystko źle „✗ Wszystko źle. Popraw i kliknij „Sprawdź” albo zobacz rozwiązanie.” (bez kroków); część dobrze „✗ N z M dobrze. Zobacz, gdzie jest błąd:” i od razu rozpisane kroki, krok z błędnym polem na czerwonym tle z dopiskiem „Tu jest błąd.”. Puste pola: „Najpierw wpisz odpowiedź w pola.” (nie „wszystko źle”).
- Słowa: bez rozróżniania wielkości liter, spacji i polskich znaków; bez ogonków uznane z przypomnieniem „Pamiętaj o polskich literach: …”.
- Rodzaje pól (od lekcji 2): liczba (jedno okienko), ułamek (licznik nad kreską, mianownik pod), **liczba mieszana** (okienko na część całkowitą, obok ułamek), **wybór** (przyciski, np. „właściwy / niewłaściwy”; wybrany fioletowy, po sprawdzeniu zielony albo czerwony), słowa.

**Dodane w Etapie 4f:** pole `dec` (ułamek dziesiętny, klawiatura z przecinkiem na telefonie). Gdy wszystkie złe pola mają dobrą wartość w innej postaci, zamiast „Wszystko źle” jest „Wartość jest dobra, ale zapis nie jest taki, jak w poleceniu. Popraw go i kliknij „Sprawdź”.” Gdy dobrą wartość ma tylko część pól, stoi przy nich „Dobra wartość, popraw zapis.” Gdy w ułamku dobre jest tylko jedno okienko, stoi przy nim „Licznik dobrze, mianownik źle.” (przy liczbie mieszanej także całości), a ocena całości to „Jeszcze nie, ale część jest dobra.”, nie „Wszystko źle” (uwaga Pawła 2026-12-12). Przy „najprostszej postaci” pole ma zawsze trzy okienka, a pod polami jest „Gdy wynik nie ma całości, zostaw pierwsze okienko puste.” Działania w tekście nie łamią się w połowie: nowy wiersz może zacząć się dopiero od `=`, `<` albo `>` (`richText`, klasa `.nw`).

### Ramka „Na co uważać” (decyzja Pawła 2026-12-11, wzór `docs/mockups/ulamki-lekcja-2.html`)
Zamiast „Uważaj:” (za ostre). Jeden rząd: łapka (logo) po lewej, obok napis „Na co” nad „uważać” oddzielony cienką fioletową kreską, dalej tekst. Wszystko wyśrodkowane w pionie. Na telefonie (≤ 640 px) łapka i napis w pierwszym rzędzie, tekst pod spodem. Ten sam wygląd wszędzie: w treści lekcji (`Uwaga.astro`), pod rozwiązaniem zadań z polami (`exercise/Uwaga.tsx`) i w ćwiczeniach tematów (`Exercise.tsx`).

### Strona lekcji `/tematy/<dział>/<lekcja>/` (od Etapu 4d)
Wspólny szablon dla każdej lekcji każdego działu.
- Okruszki: „Tematy / Klasy 4–6 / Ułamki / Czym jest ułamek”. H1 = tytuł lekcji, pod nim spis sekcji (kotwice).
- **Definicja:** ramka (`--color-accent-soft`, cienka lewa krawędź akcentu), nagłówek „Definicja”, tekst formalny. Pod nią, poza ramką, nagłówek „Prościej” i to samo prostym językiem.
- **Rysunek z podpisami** (SVG, inline): zapis matematyczny duży, strzałki do części z podpisami, obok konkret (koło, pasek). Na telefonie podpisy pod zapisem, nie obok.
- Sekcje wyjaśnienia z treścią z `docs/content.md`; tabele zwykłe HTML.
- Gdy lekcja jest algorytmem: ścieżka i przykład krok po kroku (sekcja „Ścieżka tematu”).
- „Sprawdź się”: pytanie + przycisk drugorzędny „Pokaż odpowiedź”.
- Ćwiczenia: ta sama wyspa `Exercise` co na stronie tematu.
- Na dole: „← Lekcja N: tytuł” i „Lekcja N: tytuł →” (niezrobiona: wyszarzona, bez linku, „(wkrótce)”).
- Strona działu `/tematy/ulamki/`: okruszki, H1, jedno zdanie, lista lekcji jak na stronie głównej. Strona główna z `#ulamki` w adresie otwiera listę od razu.

### Strona tematu `/tematy/<slug>/`
- Okruszki: „Tematy / Klasy 7–8 / Pierwiastki”.
- H1 tematu, pod nim spis sekcji (kotwice): „Wyjaśnienie”, „Ćwiczenia”.
- Wyjaśnienie (MDX). Wzory KaTeX w tekście i blokowe.
  - „Słowniczek” tematu: zwijany blok pod spisem sekcji (`<details>`), pojęcie pogrubione + definicja.
  - Definicja wewnątrz tekstu: pojęcie pogrubione przy pierwszym użyciu, definicja w tym samym zdaniu albo zaraz za nim.
  - „Wytłumacz na obrazku”: przycisk drugorzędny pod sekcją; rozwija blok z obrazkiem (HTML/CSS/SVG) i krótkim tekstem kończącym się zapisem matematycznym.
- **Wzory** (sekcja między wyjaśnieniem a ćwiczeniami, komponent `FormulaCard`, dane z
  `src/data/formulas.ts`). Karta w kolejności „najpierw zrozum, potem wzór”:
  1. „Odkryj sam”: 2–3 krótkie pytania na liczbach, każde z przyciskiem „Pokaż”.
  2. „Co zauważasz?” + przycisk „Pokaż wzór” (wzór domyślnie zwinięty, uczeń ma najpierw spróbować).
  3. Wzór: zapis ogólny (duży), to samo słowami, warunek (np. „dla a ≥ 0”) wyraźnie.
  4. „Skąd to się bierze?” (zwinięte): uzasadnienie na liczbach, krokami.
  5. „Przykład”: jedno użycie wzoru. Każda karta ma kotwicę `#wzor-<id>`.
- **Wzór przy kroku:** krok z `formulaId` ma pod zapisem mały odnośnik „Wzór: <zapis>”
  prowadzący do karty (`#wzor-<id>`).
- **Ćwiczenia** (wyspa React `Exercise`):
  1. Wybór poziomu: trzy przyciski segmentowe „Poziom 1 / 2 / 3” (podpis: „łatwy / średni / trudny”).
  2. Zawsze jedna główna akcja w kolorze akcentu, zgodna z następnym krokiem ucznia. Bez zadania: „Losuj zadanie”. Z zadaniem: „Pokaż wynik” pod kartą. Po wyniku: „Pokaż rozwiązanie”. Po odsłonięciu rozwiązania: „Następne zadanie”. Główna akcja ma min. 48px wysokości i pełną szerokość na telefonie.
  3. Karta zadania (białe tło, cienka ramka, bez wzoru w tle): polecenie + zapis dużą czcionką. W prawym górnym rogu mały tekstowy link „Inne zadanie”.
  4. Pod kartą: „Pokaż wynik”. Po kliknięciu pokaż wynik, główną akcję „Pokaż rozwiązanie” i drugorzędną „Następne zadanie”.
  5. Rozwiązanie: **krok po kroku z obrazkiem** (sekcja „Kroki z obrazkiem” niżej, wzór `kroki-ulamki.html`). Przy kilku sposobach zakładki „Sposób 1”, „Sposób 2” z nazwą metody. Pod krokami blok „Uważaj:” (`--color-accent-soft`, łapka 40px po lewej), jeśli jest `hint`.
  - Wzory w krokach i w zadaniu bez pasków przewijania, gdy się mieszczą (błąd z Etapu 3: pionowy pasek przy każdym wzorze). Poziome przewijanie tylko, gdy wzór jest szerszy niż ekran.
  6. Po odsłonięciu wyniku główną akcją staje się „Następne zadanie” (ten sam poziom).
  7. Link „Skopiuj link do tego zadania” (mały, tekstowy) z potwierdzeniem „Skopiowano”.
  - Stan pusty (przed pierwszym losowaniem): „Wybierz poziom i wylosuj zadanie. Rozwiąż je na kartce, potem sprawdź wynik.”
- Na telefonie wszystko w jednej kolumnie; na komputerze wyjaśnienie i ćwiczenia jedno pod drugim (nie obok).

### 404
„Nie ma takiej strony.” + link do spisu tematów.

## Dostępność (lista kontrolna etapu 7)
- `lang="pl"`, jeden H1 na stronę, logiczna kolejność nagłówków.
- Link „Przejdź do treści” jako pierwszy element fokusu.
- Widoczny fokus (2px `--color-accent`, odstęp 2px) na każdym elemencie interaktywnym.
- Cele dotyku min. 44×44 px. Działa sama klawiatura (Tab, Enter, Spacja, strzałki w zakładkach).
- Odsłonięty wynik i rozwiązanie ogłaszane przez `aria-live="polite"`.
- Wzory KaTeX z wyjściem MathML (czytniki ekranu).
- Kontrast tekstu min. 4,5:1 (sprawdź pary z tabeli tokenów).
- Szerokości: od 360px; progi 640px i 1024px; maks. szerokość treści 760px.
