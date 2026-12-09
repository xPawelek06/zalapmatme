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
- Odtwórz ich układ, proporcje, teksty i zachowanie (odsłanianie, zakładki) w Astro/React.
  To statyczne podglądy: fonty i KaTeX są w nich z CDN tylko na potrzeby podglądu,
  w projekcie wszystko lokalnie (`AGENTS.md`). Nie kopiuj ich kodu 1:1, tylko wygląd.
- Gdy podgląd kłóci się z tym dokumentem albo z `docs/content.md`, wygrywa dokument
  (zapisz rozbieżność w raporcie etapu).

## Skupienie (zasady z badań, 2026-12-09)
- **Zero ozdobników** niezwiązanych z nauką: maskotek, ozdobnych obrazków, animacji,
  wzorów w tle. Metaanalizy „seductive details” (Sundararajan, Adesope 2020; 2026):
  pogarszają naukę, najbardziej gdy stoją stale obok ważnej treści.
- **Kolor tylko z znaczeniem** (signaling, metaanaliza Schneider i in. 2018): akcent
  dla głównej akcji i etykiet kroków; `--color-mark-1/2` do łączenia tego samego
  elementu w tekście i we wzorze (np. para 2·2 w zdaniu i w zapisie). Najwyżej 2
  kolory znaczące na krok, zawsze razem z tekstem (pogrubienie), nigdy jako jedyny nośnik.
- **Akcent tylko na małych powierzchniach** (przycisk, numer kroku, cienka linia).
  Nigdy jako tło dużych bloków: duże płaszczyzny nasyconego pomarańczu/czerwieni przestymulowują.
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
| `--color-accent` | `#1D4ED8` | główny przycisk, aktywna zakładka, fokus. test 2026-12-09, do decyzji Pawła |
| `--color-accent-ink` | `#FFFFFF` | tekst na akcencie |
| `--color-accent-soft` | `#DBEAFE` | tło „Uważaj:”, podświetlenie bieżącego kroku. test 2026-12-09, do decyzji Pawła |
| `--color-draft` | `#FFF3BF` | pasek „SZKIC” (tylko dev) |
| `--color-mark-1` | `#1D4ED8` | kolor znaczący nr 1: ten sam element w tekście kroku i we wzorze |
| `--color-mark-2` | `#15803D` | kolor znaczący nr 2 (drugi element w tym samym kroku) |

- Odstępy: skala 4, 8, 12, 16, 24, 32, 48, 64 px (`--space-1` … `--space-8`).
- Promienie: `--radius-s: 6px` (przyciski, pola), `--radius-m: 12px` (karty). Nie wszystko zaokrąglone tak samo: listy i tekst bez ramek.
- Typografia:
  - Nagłówki: **Bricolage Grotesque** (lokalnie, `@fontsource`), 600–700.
  - Tekst: **Atkinson Hyperlegible** (lokalnie, `@fontsource`), font zaprojektowany pod czytelność (pomaga dzieciom i słabowidzącym).
  - Sprawdź, czy oba fonty mają polskie znaki (ąćęłńóśźż Ą…Ż); jeśli nie, zgłoś w `docs/pytania.md`.
  - Rozmiary: tekst 18px (telefon i komputer), małe 15px, h1 40px telefon / 56px komputer, h2 28px, wzór w zadaniu 28–32px.
  - Interlinia tekstu 1,6; szerokość tekstu max 68 znaków.
- Ruch: przejścia max 140 ms, tylko opacity/kolor; `prefers-reduced-motion` wyłącza wszystkie.

## Widoki

### Strona główna `/`
- U góry: nazwa strony (tekst, bez logo graficznego) i jedno zdanie: „Wyjaśnienia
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
  5. Rozwiązanie: numerowane kroki: etykieta (pogrubiona, „Krok 1. …”), pod nią zdania i wzór. Przy kilku sposobach zakładki „Sposób 1”, „Sposób 2” z nazwą metody. Pod krokami blok „Uważaj:” (`--color-accent-soft`), jeśli jest `hint`.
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
