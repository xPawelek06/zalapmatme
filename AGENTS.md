# AGENTS.md: zasady dla agenta (Codex)

Czytasz ten plik na starcie każdej sesji. Reguły są twarde: jeśli coś tu jest
zapisane, nie podejmujesz innej decyzji sam. Jeśli czegoś tu albo w `docs/` brakuje,
**nie zgadujesz**: zapisujesz pytanie w `docs/pytania.md` i robisz dalej to, czego
pytanie nie blokuje.

## Czym jest projekt
Strona z matematyką dla uczniów korepetytora (Paweł). Każdy temat ma wyjaśnienie
z przykładami i ćwiczenia: uczeń losuje zadanie, rozwiązuje na kartce, odsłania
wynik, potem rozwiązanie krok po kroku. Pierwszy użytkownik: uczeń 7. klasy SP.
Pełny plan i etapy: `docs/plan.md`. Bieżący etap zawsze jest w `docs/plan.md`,
sekcja „Etapy”.

## Kolejność czytania dokumentacji
Przy nowym etapie (duże zlecenie) po kolei:
1. `docs/plan.md`: etapy, kryteria „gotowe”, czego nie robimy.
2. `docs/architecture.md`: stos, foldery, model danych, interfejs generatora.
3. `docs/content.md`: treści matematyczne, generatory zadań każdego tematu.
4. `docs/ui-design.md`: wygląd, tokeny, widoki, dostępność.
5. `docs/development.md`: komendy, kontrole, commity.
Przy drobnym zleceniu obowiązuje „Mapa kodu i tryb małej poprawki” niżej: tych plików `docs/` w całości nie czytasz.

## Mapa kodu i tryb małej poprawki
- Przy drobnym zleceniu czytasz `AGENTS.md`, `docs/mapa-kodu.md` i tylko wskazane przez mapę fragmenty plików (grep + offset zamiast całych plików). `docs/content.md`, `docs/ui-design.md` i `docs/plan.md` czytasz tylko grepem po potrzebnym punkcie (np. nazwa działu albo „Styl tłumaczenia”).
- Zmiana, która dodaje, usuwa albo przenosi plik lub ważny eksport, aktualizuje `docs/mapa-kodu.md` w tym samym commicie. Nieaktualna mapa jest gorsza niż żadna.

## Stos (nie zmieniaj, nie dodawaj alternatyw)
- Astro (aktualna stabilna wersja) + TypeScript w trybie `strict`.
- React **tylko** jako wyspa do ćwiczeń (`client:visible`), reszta strony to statyczny Astro.
- MDX do wyjaśnień, `remark-math` + `rehype-katex` do wzorów w MDX, `katex` w React.
- Tailwind CSS (integracja zgodna z aktualną dokumentacją Astro), wartości wyłącznie z `src/styles/tokens.css`.
- Vitest do testów. Hosting: GitHub Pages (statyczny build), bez backendu.
- Wersje instaluj według aktualnej dokumentacji danego narzędzia, nie z pamięci.
  Zapisz wersje w `docs/development.md`.

## Czego NIE robisz
- Bez backendu, bazy danych, kont, logowania, ciasteczek, analityki, zewnętrznych skryptów.
- Bez zewnętrznych fontów z CDN: fonty tylko lokalnie (pakiety `@fontsource*`).
- Bez Next.js, bez innych frameworków UI, bez bibliotek komponentów (shadcn, MUI itp.).
- Nie dodajesz bibliotek spoza listy wyżej bez wpisu w `docs/pytania.md`
  (wyjątek: drobne narzędzia deweloperskie potrzebne do kontroli, z uzasadnieniem w raporcie).
- **Nie wymyślasz treści matematycznych poza specyfikacją** z `docs/content.md`.
  Typy zadań, zakresy liczb, kroki rozwiązań i pułapki są tam opisane. Wyjaśnienia
  piszesz jako szkic (`reviewed: false`) według punktów z `docs/content.md`.
- Nie udajesz funkcji, których nie ma (żadnych przycisków „Zapytaj AI”, „Twój postęp”,
  logowania itp. przed etapem, który je wprowadza).
- Żadnych danych uczniów (imion, wyników) w repo: repo jest publiczne.
- Zero sekretów i kluczy w repo, logach i kodzie frontendu.
- Nie pushujesz i nie tworzysz zdalnych repozytoriów. Nie zmieniasz `docs/plan.md`
  poza odhaczaniem kryteriów i polem „Stan”.

## Zasady pracy
- Jeden etap naraz (ten z `docs/plan.md`). Nie zaczynasz następnego etapu.
- Po każdej zmianie: `npm run check` (typy + lint + testy + build). Etap jest gotowy
  dopiero, gdy wszystko przechodzi i każde kryterium etapu jest spełnione.
- **Commit = jedna funkcja**, lokalnie, krótki opis po polsku w trybie rozkazującym
  (np. „Dodaj generator ułamków, poziom 1”). Bez długich list zmian w opisie.
- Po etapie dopisz raport do `docs/raporty/etap-N.md`: co zrobione, jakie pliki,
  jakie kontrole przeszły, **czego nie dało się sprawdzić i dlaczego**, decyzje
  podjęte w ramach dokumentacji, pytania z `docs/pytania.md`.
- Aktualizuj `README.md`, gdy zmienia się sposób uruchamiania.
- Kod czytelny dla juniora: krótkie funkcje, nazwy opisowe po angielsku,
  komentarz tylko tam, gdzie „dlaczego” nie jest oczywiste.

## Praca bez nadzoru (Full Access)
Gdy pracujesz z pełnym dostępem, właściciela nie ma przy komputerze. Nie pytasz go o nic.
- **Nie czekasz na odpowiedź.** Decyzję, której dokumentacja nie rozstrzyga, podejmujesz
  najprostszą zgodną z `docs/`, zapisujesz ją w `docs/pytania.md` (co i dlaczego) i robisz dalej.
- **Gałąź etapu:** pracujesz na gałęzi `etap-N` (utwórz ją z `main` na starcie etapu).
  Nie łączysz z `main`, nie usuwasz gałęzi, nie przepisujesz historii
  (`reset --hard`, `rebase`, `push --force`, `commit --amend` na cudzych commitach).
- **Tylko folder projektu:** nie czytasz, nie zmieniasz i nie usuwasz niczego poza
  `E:\HomeProjects\matma`. Bez instalacji globalnych (`npm -g`, winget, choco, pip)
  i bez zmian w ustawieniach systemu, gita albo edytora.
- **Sieć:** tylko `npm install` pakietów ze stosu wyżej i czytanie dokumentacji narzędzi.
  Nie pushujesz, nie wysyłasz niczego do zewnętrznych usług.
- **Dziennik na bieżąco:** po każdym commicie dopisujesz do `docs/raporty/etap-N.md`
  jedną linię: hash, co zrobione, wynik `npm run check`. Gdy praca się urwie (limit,
  błąd), z dziennika ma być widać, gdzie stanąłeś i co dalej.
- **Utknąłeś** (ten sam błąd 3 razy z rzędu): zapisz w dzienniku, co próbowałeś,
  oznacz kryterium jako niespełnione i przejdź do następnego kryterium etapu.

## Język
- Cały interfejs i treści po polsku, zwracamy się na „ty”.
- **Każdy tekst dla ucznia piszesz według sekcji „Styl tłumaczenia” w `docs/content.md`.**
  Strona ma tłumaczyć jak najlepszy nauczyciel: prosto, obrazowo, ale prawdziwie.
  Poprawny, ale „podręcznikowy” tekst to błąd do poprawy, tak samo jak błąd w kodzie.
- Liczby dziesiętne z przecinkiem (0,25), mnożenie jako `·`, dzielenie jako `:`.
- W tekstach (UI, treści, dokumentacja) nie używaj myślnika (`-`, `–`, `—`) jako
  łącznika zdania ani wtrącenia: zamiast niego kropka albo przecinek. Minus w
  matematyce to oczywiście dozwolony znak `−`.
