# Spis materiału w blokach klas

Dane: `src/data/curriculum.ts`, widok: strona główna. Tytuły lekcji bez stron, poza działami z polem `topic` (gotowe ćwiczenia z `topics.ts`).

## Zasady
- Bloki jak w podstawie programowej: Klasy 1–3, 4–6, 7–8, osobno Zerówka (podstawa przedszkolna). Decyzja Pawła z 2026-12-13: podział na pojedyncze klasy robi zamieszanie, bo w ramach bloku każdy podręcznik układa materiał inaczej.
- Każdy dział stoi w bloku raz. Tematy, które w podręcznikach wracają co rok (np. ułamki w 4, 5 i 6), są połączone w jeden dział, z jednym „Powtórzeniem”.
- Temat z ćwiczeniami nie jest osobną pozycją, tylko należy do działu. Pilnuje tego test w `tests/data/curriculum.test.ts`.
- Układ i nazwy połączonych działów są nasze. Tytuły lekcji pochodzą z rozkładów GWO, część jest skrócona albo połączona.

## Źródła (pobrane 2026-12-13)
To rozkłady wydawnictwa GWO („Matematyka z plusem”, „Lokomotywa”), nie dokumenty ministerstwa. Urzędowa jest podstawa programowa.
Strony: https://gwo.pl/przedmioty/matematyka/podstawy-programy-rozklady/ i https://gwo.pl/przedmioty/edukacja-wczesnoszkolna/rozklady-plany-przewodniki/

| Klasa | Dokument | Podstawa programowa |
|---|---|---|
| 0 | program „Z Lokomotywą. Dla 6-latków”, tylko treści matematyczne | 2017, **nieaktualna od 1.09.2026** |
| 1 | „Ogólny plan zajęć z edukacji matematycznej” | 2026 |
| 2 i 3 | „Lokomotywa” 2026/27, tylko wiersze „mat.” | 2017 |
| 4 | rozkład od 2026/2027 | 2026 |
| 5, 6, 8 | rozkłady obowiązujące w 2026/2027 | 2017 |
| 7 | rozkład od 2026/2027 (plik od Pawła) | 2017 |

Klasy 4–8 porównane z programami innych wydawnictw (podstawa 2017):
- Nowa Era „Matematyka z kluczem”: https://sp16.com.pl/uploads/dokumenty-szkola/programy%20nauczania/program_matematyka_4-8_matematyka-z-kluczem.pdf
- WSiP „Matematyka”: https://cms-v1-files.superszkolna.pl/sites/930/cms/szablony/108549/pliki/matematyka_4__8_wsip.pdf
- WSiP „Matematyka w punkt”: https://samorzad.gov.pl/attachment/d3507679-04c9-4483-8d27-1af88db060bd

## Tematy na granicy bloków
- „Jaki to procent?”, liczba z procentu, podwyżki i obniżki: 7–8 (podstawa i trzy z czterech serii), choć GWO zaczyna w klasie 6.
- Pole powierzchni i objętość graniastosłupa: 7–8 (podstawa), choć część podręczników zaczyna w klasie 6. W 4–6 jest tylko prostopadłościan.
- Układ współrzędnych i średnia: na razie 7–8. Nowa podstawa (2026) daje zaznaczanie punktów i średnią do bloku 4–6. Przenieść, gdy wejdzie do klas 5 i 6.

## Zerówka
Program GWO jest do podstawy z 2017. Według podstawy z 2026 (obszar matematyczny) dopisane 2026-12-13, tytuły nasze: dział „Kalendarz i czas”, ważenie, sortowanie według dwóch cech, koło, powtarzalne wzory, symetria, liczby wokół nas.
