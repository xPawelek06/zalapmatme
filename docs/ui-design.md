# Wygląd i obsługa

## Kierunek
**Spokojny zeszyt w kratkę, nie szkolna kolorowanka i nie startup.** Odbiorca: uczeń
od ok. 10 lat (i jego rodzic), często na telefonie. Strona ma być czytelna od
pierwszego spojrzenia: co to za temat, gdzie wyjaśnienie, gdzie przycisk do zadania.

Charakter dają: ciepłe tło „kartki”, kratka tylko pod zadaniem, wyraźne wzory
(KaTeX), jeden kolor akcentu jak zakreślacz. Nic więcej.

## Zakazy (anty „AI slop”)
- Bez gradientów, cieni „glow”, glassmorphismu, animowanych dekoracji, emoji jako ikon.
- Bez sekcji „hero” z dwoma przyciskami i trzech identycznych kart z ikonami.
- Bez stockowych zdjęć i ilustracji generowanych przez AI.
- Bez fontu Inter i bez `system-ui` jako jedynego fontu.
- Bez nowych kolorów poza tokenami. Akcent tylko na główną akcję i aktywny element.

## Tokeny (`src/styles/tokens.css`, jedyne źródło)
| Token | Wartość | Rola |
|---|---|---|
| `--color-paper` | `#FAF7F0` | tło strony |
| `--color-surface` | `#FFFFFF` | karta zadania, blok rozwiązania |
| `--color-grid` | `#E6E0D2` | linie kratki (tło karty zadania), obramowania |
| `--color-ink` | `#1F2430` | tekst główny, wzory |
| `--color-ink-muted` | `#5B6170` | tekst pomocniczy, numery kroków |
| `--color-accent` | `#C2410C` | główny przycisk, aktywna zakładka, fokus |
| `--color-accent-ink` | `#FFFFFF` | tekst na akcencie |
| `--color-accent-soft` | `#FDEBDD` | tło „Uważaj:”, podświetlenie bieżącego kroku |
| `--color-draft` | `#FFF3BF` | pasek „SZKIC” (tylko dev) |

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
- **Ćwiczenia** (wyspa React `Exercise`):
  1. Wybór poziomu: trzy przyciski segmentowe „Poziom 1 / 2 / 3” (podpis: „łatwy / średni / trudny”).
  2. Główna akcja: „Losuj zadanie” (akcent, pełna szerokość na telefonie, min. 48px wysokości).
  3. Karta zadania (tło w kratkę): polecenie + wzór dużą czcionką.
  4. Pod kartą: „Pokaż wynik” (przycisk drugorzędny). Po kliknięciu wynik i przycisk „Pokaż rozwiązanie”.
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
