# Pytania agenta

Agent dopisuje tu pytania, gdy dokumentacja czegoś nie rozstrzyga. Format:
`- [etap N] pytanie | co zrobiłem w międzyczasie | odpowiedź (wpisuje Paweł/Claude)`

- [etap 1] Jaki adres właściciela GitHub Pages ustawić jako `SITE_URL`? | `site` w `astro.config.mjs` odczytuje tę zmienną, a `base` ma wartość `/matma`. | `site` = `https://xpawelek06.github.io` (wartość domyślna w `astro.config.mjs`, zmienna `SITE_URL` może ją nadpisać), `base` = `/zalapmatme` (repo github.com/xPawelek06/zalapmatme). Paweł, 2026-12-09
- [etap 1] Czy link „O stronie” ma prowadzić do osobnej strony i jaką treść ma zawierać? | Link prowadzi do informacji w stopce z makiety. | W MVP usuń link „O stronie” z nawigacji, stopka zostaje bez zmian. Paweł, 2026-12-09
- [etap 4c] Czy zatwierdzasz nowe formy ułamków poziom 3 (każda z potęgą): `(a/b)² · c/d + w e/f − g/h`, `(a/b)² : c/d + e/f − g/h`, `w p/d : q/e + (r/s)²`, `w p/d − (a/b)² · c/d + e/f`? | Wpisane do `docs/content.md` jako zmiana do akceptacji. | Zostaje: potęga w każdym zadaniu poziomu 3. Paweł, 2026-12-11
- [etap 5] Ścieżka potęg (potęga potęgi → mnożenie i dzielenie potęg → wartość → dodawanie i odejmowanie) i 7 przykładów na `/tematy/potegi/`: zostają tak? | Zrobione, recenzent uznał za sensowne. | Odłożone: potęgi przerabiamy po dziale Ułamki (Etap 5 w `docs/plan.md`). Paweł, 2026-12-11
- [etap 5] Czy pokazać a¹ = a (np. jedna forma na poziomie 3 z wynikiem 5¹ i zdaniem „5¹ to po prostu 5”)? Teraz wykładniki 1 nie ma ani w zadaniu, ani w wyniku. | Bez a¹. | Odłożone do przeróbki potęg. 2026-12-11
- [etap 5] Dzielenie potęg (poziom 2): pokazać skracanie przekreśleniem czynników, jak w ułamkach, zamiast samej ramki? | Sama ramka i zdanie „zabiera 3 czynniki 8 z 5”. | Odłożone do przeróbki potęg. 2026-12-11
- [etap 4c] Ścieżka z 6 kartami (ułamki) na telefonie: 2 kolumny (jak teraz) czy 1? | 2 kolumny, recenzent: czytelne. | Paweł zdecyduje przy lekcji 11 (Działania łączne). 2026-12-11

