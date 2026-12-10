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
  `kroki-ulamki.html` (rozwiązanie krok po kroku z obrazkiem na zapisie),
  `kolejnosc-graf.html` (graf „schody” + przykład krok po kroku),
  `logo/lapka.svg`, `logo/lapka-ciemne-tlo.svg`, `logo/favicon.svg` (logo, gotowe pliki),
  `logo/lapka-kolory.html?k=sliwkowy` (jak logo wygląda w nagłówku, na ciemnym tle, przy „Uważaj”).
- Odtwórz ich układ, proporcje, teksty i zachowanie (odsłanianie, zakładki) w Astro/React.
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
| `--color-mark-cut` | `#B91C1C` | tylko skracanie: przekreślenie, nowa liczba, linia na krzyż, która skraca |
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

## Kroki z obrazkiem (rozwiązanie, od Etapu 4)
Wzór: `docs/mockups/kroki-ulamki.html` (ułamki) i przykład w `kolejnosc-graf.html` (kolejność działań).
- **Przeglądarka kroków:** po „Pokaż rozwiązanie” widać krok 1 (nie wszystkie naraz). Pod nim zdania kroku w ramce z lewą linią akcentu, niżej „Wstecz” (drugorzędny) i „Dalej” (główny), po prawej „Krok N z M”. Na ostatnim kroku główną akcją staje się „Następne zadanie”. Mały link „Pokaż wszystkie kroki naraz” rozwija pełną listę (jak w Etapie 3).
- **Historia:** zapisy z poprzednich kroków stoją nad bieżącym, mniejsze i szare, każdy w nowej linii zaczynającej się od „=”. Bieżący zapis duży.
- **Obrazek = adnotacje na samym zapisie**, nie osobny rysunek. Każdy krok dokłada tylko to, co w nim robimy:
  - *mnożnik*: plakietka „·k” przy liczniku i mianowniku ułamka, w kolorze tego ułamka (rozszerzanie);
  - *podświetlenie*: tło `--color-accent-soft` pod częścią, którą liczymy (np. „21 + 4” w liczniku), z dopiskiem obok („← 28 zostaje”);
  - *przekreślenie*: liczba przekreślona kreską `--color-mark-cut`, nad nią (licznik) albo pod nią (mianownik) nowa, mniejsza liczba w tym kolorze, obok „obie liczby : g” (skracanie);
  - *na krzyż*: linie między licznikiem jednego ułamka a mianownikiem drugiego; ciągła `--color-mark-cut`, gdy skraca, przerywana szara, gdy nie;
  - *lista*: wielokrotności obu mianowników w małych ramkach, NWW wyróżnione akcentem (szukanie NWW);
  - *rachunek*: mały szary rachunek pod liczbą, np. „2·9 + 1 = 19” (zamiana liczby mieszanej);
  - *wynik pod spodem*: część w ramce akcentu, pod nią „↓” i wynik (kolejność działań, jak w `kolejnosc-graf.html`).
- Kolory: pierwszy ułamek `--color-mark-1`, drugi `--color-mark-2`, skracanie `--color-mark-cut`. W zdaniach kroku te same elementy w tych samych kolorach.
- Zapis w krokach z obrazkiem renderuje własny komponent (ułamek piętrowy HTML/CSS jak w mockupie, bo na KaTeX nie da się nanieść adnotacji). KaTeX zostaje w treści zadania i w liście „Pokaż wszystkie kroki naraz”.
- Generatory zwracają **dane** obrazka (typ adnotacji + liczby), nigdy gotowy HTML. Jeden komponent na typ adnotacji, działa dla dowolnych liczb.
- Dostępność: każda adnotacja ma tekstowy odpowiednik w zdaniach kroku (obrazek nigdy nie jest jedynym nośnikiem informacji). „Wstecz”/„Dalej” działają z klawiatury.

## Graf kolejności działań (strona „Kolejność działań”, od Etapu 4)
Wzór: `docs/mockups/kolejnosc-graf.html`. Stoi w sekcji „Wyjaśnienie” tego tematu zamiast „Wyjaśnienie tego tematu jest w przygotowaniu”.
- „Schody”: 4 stopnie od góry (najpierw) do dołu (na końcu), każdy niżej i bardziej w prawo: 1 nawiasy, 2 potęgi i pierwiastki, 3 mnożenie i dzielenie (plakietka „od lewej do prawej”), 4 dodawanie i odejmowanie (ta sama plakietka). Oś po lewej „najpierw → na końcu”.
- Pod schodami przykład `2 + 3 · (5 − 1)² : 8` w przeglądarce kroków; każdy krok podświetla stopień, na którym jesteśmy (aktywny: ramka i tło akcentu, wcześniejsze przygaszone). Teksty kroków i „Po co ta kolejność?” dosłownie z mockupu.

## Galeria podglądu `/podglad/` (od Etapu 4)
Strona do przeglądu jakości zadań przez Pawła (zastępuje ręczną bazę zadań). Nie ma jej w nawigacji ani w spisie, ma `<meta name="robots" content="noindex">`.
- Dla każdego typu zadania 30 kolejnych ziaren (1–30): zadanie, wynik, wszystkie kroki naraz (lista, nie przeglądarka) z obrazkami i `hint`, link do zadania. Spis typów u góry z kotwicami.

## Widoki

### Strona główna `/`
- U góry: logo (łapka `logo/lapka.svg` + „Załap Matmę”, jak w nagłówku) i jedno zdanie: „Wyjaśnienia
  i zadania z matematyki, z rozwiązaniem krok po kroku.”
- Niżej **spis treści jak w zeszycie**: grupy wg klasy, w środku dział, w nim tematy
  jako zwykła lista linków (tytuł + jedna linijka, czego dotyczy, np. „√, szacowanie,
  wyłączanie przed pierwiastek”). Bez kart z ikonami.
- Jedna główna akcja: wybór tematu.

### Strona tematu `/tematy/<slug>/`
- Okruszki: „Tematy / Klasa 7 / Pierwiastki”.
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
