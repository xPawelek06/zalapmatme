# Raport Etapu 1

Data: 2026-12-09

## Zrobione

- Skonfigurowano Astro, TypeScript strict, React, MDX, Tailwind CSS, KaTeX oraz Vitest.
- Dodano skrypt `npm run check`, który uruchamia `astro check`, ESLint, testy Vitest i build.
- Przygotowano katalogi zgodne z `docs/architecture.md` oraz kolekcję treści MDX.
- Dodano tokeny wyglądu i lokalne fonty Atkinson Hyperlegible oraz Bricolage Grotesque. Pakiety zawierają warianty `latin-ext` z polskimi znakami.
- Dodano wspólny układ z nagłówkiem, stopką i linkiem „Przejdź do treści”. Strona główna wyświetla cztery tematy z `src/data/topics.ts`.
- Dodano statyczne strony `/tematy/[slug]/` oraz stronę 404.
- Ustawiono `base: /matma` w `astro.config.mjs`. `site` odczytuje `SITE_URL`, którego wartość wymaga potwierdzenia.

## Pliki

Konfiguracja projektu: `package.json`, `package-lock.json`, `astro.config.mjs`, `eslint.config.js`, `tsconfig.json`.

Strony i dane: `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/tematy/[slug].astro`, `src/pages/404.astro`, `src/data/topics.ts`, `src/content.config.ts`.

Wygląd i testy: `src/styles/tokens.css`, `tests/data/topics.test.ts`.

Dokumentacja: `README.md`, `docs/development.md`, `docs/pytania.md`, `docs/plan.md`.

## Kontrole

- `npm run check` przechodzi: zero błędów, ostrzeżeń i podpowiedzi TypeScript, ESLint bez błędów, 2 testy zaliczone, build statyczny zakończony powodzeniem.
- Build wygenerował stronę główną, cztery strony tematów i `404.html`.
- Sprawdzono wygenerowane odnośniki. Linki do tematów i zasobów używają prefiksu `/matma/`.
- Sprawdzono pliki wariantów fontów `latin-ext` w zainstalowanych pakietach.

## Nie sprawdzono

- Nie wykonano ręcznego przeglądu w przeglądarce. W środowisku nie ma dostępnej przeglądarki do oceny wyglądu i zachowania interfejsu.
- Nie sprawdzono wdrożenia pod docelowym adresem GitHub Pages. Właściciel nie podał jeszcze wartości `SITE_URL`.

## Decyzje i pytania

- Układ strony głównej, nagłówka i stopki odtworzono według `docs/mockups/glowna.html`. Link „O stronie” prowadzi do informacji w stopce z makiety.
- Wartość `base` ustawiono na `/matma`, zgodnie z nazwą projektu. `site` pobiera `SITE_URL`, więc nie wpisano nieznanego właściciela GitHub.
- Otwarte pytania o `SITE_URL` i docelową stronę „O stronie” są w `docs/pytania.md`.
- Zgodnie z zakresem Etapu 1 nie dodawano generatorów ani interakcji ćwiczeń.

## Commity

- `f0c0afe` Skonfiguruj projekt Astro i kontrole
- `b14e55d` Dodaj szkielet stron tematów
- `931ad29` Przygotuj katalogi projektu
- `73ff0a8` Ustaw bazę dla GitHub Pages
