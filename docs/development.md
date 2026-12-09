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
| `npm run check` | `astro check` + lint + testy + build; musi przejść przed każdym commitem |

## Wersje
(Agent wpisuje tu wersje Astro, React, Tailwind, KaTeX, Vitest po instalacji.)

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
