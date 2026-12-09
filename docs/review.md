# Review etapu (Paweł + Claude)

Po każdym etapie, zanim ruszy następny `/goal`. Cel: Paweł rozumie, co powstało,
a do uczniów nie trafia nic błędnego. Ok. 30–45 min.

## Paweł
1. Przeczytaj `docs/raporty/etap-N.md`, szczególnie „czego nie dało się sprawdzić”.
2. `git log --oneline`: przejrzyj commity etapu. Dla 2–3 najważniejszych `git show <hash>`.
3. Uruchom `npm run dev`, przeklikaj to, co powstało (telefon: ten sam adres w sieci lokalnej).
4. Wytłumacz Claude własnymi słowami:
   - co robi każdy nowy plik i dlaczego jest w tym folderze,
   - jedną decyzję agenta, którą rozumiesz, i jedną, której nie rozumiesz,
   - (etapy 2–5) jak działa generator jednego poziomu, od ziarna do kroków.
5. Rozwiąż 5 wylosowanych zadań na kartce i porównaj z wynikiem i krokami.

## Claude
- Review kodu względem `AGENTS.md` i `docs/` (zgodność ze specyfikacją, testy niezależne, zakazy).
- Sprawdzenie matematyki: próbka zadań z każdego poziomu liczona niezależnie.
- Pytania sprawdzające do wyjaśnień Pawła (metoda Pankracego).
- Lista poprawek → osobny, wąski `/goal` albo zwykłe polecenie dla Codexa.

## Wyjaśnienia (etap 6)
Claude sprawdza matematykę i zgodność ze „Stylem tłumaczenia” (`docs/content.md`), Paweł czytelność dla ucznia.
Najlepszy test: przeczytać wyjaśnienie na głos uczniowi (np. na korkach) i zanotować każde słowo albo krok, przy którym się zawiesił.
To samo dotyczy kroków rozwiązań w etapach 2–5: przy review czytaj je jak 12-latek.

Dopiero po obu: `reviewed: true` (zmienia Paweł).
