# Pytania agenta

Agent dopisuje tu pytania, gdy dokumentacja czegoś nie rozstrzyga. Format:
`- [etap N] pytanie | co zrobiłem w międzyczasie | odpowiedź (wpisuje Paweł/Claude)`

- [etap 1] Jaki adres właściciela GitHub Pages ustawić jako `SITE_URL`? | `site` w `astro.config.mjs` odczytuje tę zmienną, a `base` ma wartość `/matma`. | `site` = `https://xpawelek06.github.io` (wartość domyślna w `astro.config.mjs`, zmienna `SITE_URL` może ją nadpisać), `base` = `/zalapmatme` (repo github.com/xPawelek06/zalapmatme). Paweł, 2026-12-09
- [etap 1] Czy link „O stronie” ma prowadzić do osobnej strony i jaką treść ma zawierać? | Link prowadzi do informacji w stopce z makiety. | W MVP usuń link „O stronie” z nawigacji, stopka zostaje bez zmian. Paweł, 2026-12-09

