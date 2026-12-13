# Rozwój: uruchamianie, kontrole, commity

## Wymagania
- Node.js 24 (jest na komputerze Pawła), npm.
- Windows (PowerShell). Skrypty npm mają działać na Windows i w GitHub Actions (Linux).

## Komendy (do uzupełnienia przez agenta w etapie 1, z prawdziwymi nazwami)
| Komenda | Co robi |
|---|---|
| `npm install` | instalacja zależności |
| `npm run dev` | serwer deweloperski (szkice wyjaśnień widoczne) |
| `npm run build` | build produkcyjny do `dist/` |
| `npm run preview` | podgląd buildu |
| `npm test` | testy Vitest |
| `npm run e2e` | testy klikające w prawdziwej przeglądarce (Playwright, folder `e2e/`): budują stronę i przechodzą ćwiczenia jak uczeń. Osobno od `check`. Pierwszy raz na nowym komputerze: `npx playwright install chromium --no-shell` |
| `npm run check` | `astro check` + lint + testy + build; musi przejść przed każdym commitem |

## Wersje

Wersje zainstalowane dla Etapu 1:

| Narzędzie | Wersja |
|---|---|
| Astro | 7.4.14 |
| React | 19.3.1 |
| Tailwind CSS | 4.3.5 |
| KaTeX | 0.16.11 |
| Vitest | 5.1.2 |
| TypeScript | 6.0.3 |
| MDX | 8.1.6 |
| Playwright | 1.66.0 |
| @astrojs/react | 7.1.9 |
| @fontsource/atkinson-hyperlegible | 5.3.1 |
| @fontsource/bricolage-grotesque | 5.3.1 |

Po ustaleniu adresu GitHub Pages ustaw `SITE_URL` podczas builda. Prefiks repozytorium
`/matma` jest ustawiony w `astro.config.mjs`.

## Kontrole przed zakończeniem etapu
1. `npm run check` bez błędów i ostrzeżeń TypeScript.
2. Testy generatorów: 1000 ziaren na poziom, niezależne sprawdzenie wyniku, zakresy.
3. Ręcznie (jeśli agent nie ma przeglądarki, wpisać do raportu jako „nie sprawdzone”):
   strona główna, strona tematu, losowanie, odsłanianie, link z ziarnem, 404.
4. Raport `docs/raporty/etap-N.md`.

## Commity
- Lokalnie, bez pushu. Jedna funkcja = jeden commit.
- Opis po polsku, tryb rozkazujący, jedna linijka (max ok. 70 znaków).
- Nie commituj: `node_modules/`, `dist/`, `.astro/`, plików `.env`.
