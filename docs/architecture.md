# Architektura

## Foldery (folder → odpowiedzialność)
| Folder / plik | Odpowiedzialność |
|---|---|
| `src/pages/index.astro` | strona główna: lista tematów |
| `src/pages/tematy/[slug].astro` | strona tematu: wyjaśnienie + wyspa ćwiczeń |
| `src/pages/404.astro` | strona błędu po polsku |
| `src/layouts/BaseLayout.astro` | `<html lang="pl">`, nagłówek, stopka, link „Przejdź do treści” |
| `src/components/` | komponenty Astro (statyczne), w tym `OnPicture` (blok „Wytłumacz na obrazku”) i `Glossary` (słowniczek) |
| `src/components/exercise/` | wyspa React `Exercise` i jej części (jedyny kod React) |
| `src/content/topics/<slug>.mdx` | wyjaśnienia tematów (kolekcja treści Astro) |
| `src/content.config.ts` | schemat kolekcji (frontmatter, w tym `reviewed`) |
| `src/data/topics.ts` | lista tematów: slug, tytuł, klasa, dział, kolejność, generatory |
| `src/data/formulas.ts` | wzory (jedno źródło dla kart, kroków i przyszłej ściągi) |
| `src/generators/<slug>/` | generatory zadań jednego tematu (`level1.ts`, `level2.ts`, `level3.ts`) |
| `src/generators/index.ts` | rejestr: `typ zadania → generator` |
| `src/lib/random.ts` | RNG z ziarnem |
| `src/lib/fraction.ts` | ułamki na liczbach całkowitych |
| `src/lib/answers.ts` | typy odpowiedzi, zamiana na LaTeX, formatowanie liczb po polsku |
| `src/lib/latex.ts` | pomocnicze budowanie zapisu LaTeX (np. `frac`, `sqrt`) |
| `src/styles/tokens.css` | jedyne źródło kolorów, odstępów, promieni, typografii |
| `tests/` | testy Vitest (lustrzana struktura `src/`) |
| `docs/` | dokumentacja; `docs/raporty/` raporty etapów; `docs/pytania.md` pytania agenta |

## Model danych

```ts
// src/data/topics.ts
export interface Topic {
  slug: string;            // np. "pierwiastki", używany w URL
  title: string;           // "Pierwiastki"
  grades: '4–6' | '7–8';   // blok klas, jak w curriculum.ts
  section: string;         // dział, np. "Liczby i działania"
  order: number;           // kolejność na liście
  levels: [string, string, string]; // typy zadań poziomów 1–3, np. "pierwiastki-1"
}
```

```ts
// src/lib/answers.ts: odpowiedź zawsze strukturalna, nigdy sam string
export type Answer =
  | { kind: "integer"; value: number }
  | { kind: "fraction"; num: number; den: number }            // nieskracalny, den > 0
  | { kind: "mixed"; whole: number; num: number; den: number } // liczba mieszana
  | { kind: "decimal"; value: string }                        // zapis dziesiętny jako tekst, np. "1,2"
  | { kind: "power"; base: Answer; exponent: number }          // np. 3^6
  | { kind: "root"; coef: number; radicand: number; index: 2 | 3 } // coef·√radicand
  | { kind: "between"; low: number; high: number };           // „między 7 a 8”
export function answerToLatex(a: Answer): string;
```

```ts
// src/generators/index.ts
export interface Step {
  label: string;   // etykieta kroku: PO CO go robimy, np. "Znajdź liczbę kwadratową schowaną w 72"
  text: string;    // 1–3 zdania szczegółów wg „Stylu tłumaczenia” (docs/content.md)
  formulaId?: string; // wzór użyty w kroku (id z src/data/formulas.ts) → odnośnik do karty
  latex?: string;  // zapis po tym kroku, np. "(18-6):3\\cdot 2 = 12:3\\cdot 2"
}
export interface Method {
  name: string;    // "Sposób 1: wspólny mianownik z NWW"
  steps: Step[];
}
export interface Task {
  type: string;        // np. "ulamki-2"
  seed: number;
  promptText: string;  // polecenie, np. "Oblicz."
  promptLatex: string; // treść matematyczna
  answer: Answer;
  methods: Method[];   // min. 1; drugi i kolejne tylko gdy opisane w content.md
  hint?: string;       // pułapka do pokazania przy rozwiązaniu („Uważaj: ...”)
}
export type Generator = (seed: number) => Task;
```

```ts
// src/data/formulas.ts
export interface Formula {
  id: string;              // np. "pierw-iloczyn" → kotwica #wzor-pierw-iloczyn
  topic: string;           // slug tematu
  latex: string;           // zapis ogólny, np. "\\sqrt{a\\cdot b} = \\sqrt{a}\\cdot\\sqrt{b}"
  words: string;           // to samo słowami
  condition?: string;      // np. "dla a ≥ 0 i b ≥ 0"
  discover: { questionLatex: string; answerLatex: string }[]; // 2–3 pytania „Odkryj sam”
  notice: string;          // co uczeń ma zauważyć (pokazywane po „Pokaż wzór”)
  why: Step[];             // „Skąd to się bierze?”
  example: { latex: string; text?: string };
  reviewed: boolean;       // false = nie pokazuj w buildzie produkcyjnym
}
```

## Kolory znaczące w krokach
- W `Step.text` fragment w kolorze: `<m1>2 · 2</m1>`, `<m2>3 · 3</m2>` (komponent zamienia
  na `<span class="mark-1">`; żadnego innego HTML w tekście).
- W LaTeX: `\htmlClass{mark-1}{2 \cdot 2}`; KaTeX z opcją `trust` dopuszczającą
  wyłącznie `\htmlClass` z klasami `mark-1` i `mark-2`.

## Zasady
- Generator jest **czystą funkcją ziarna**: brak `Math.random`, brak dat, brak stanu.
- Każdy generator ma w testach **niezależne sprawdzenie** wyniku (inny sposób
  liczenia niż ten w generatorze, np. ewaluator wyrażeń, sprawdzenie odwrotne).
  Nigdy `eval`.
- Obliczenia na liczbach całkowitych (ułamki jako licznik/mianownik). Floatów używaj
  tylko do wyświetlania dziesiętnych, które powstały z całkowitych (np. 125/100 → "1,25").
- URL zadania: `/tematy/<slug>/?z=<typ>.<ziarno>` (np. `?z=pierwiastki-2.48213`).
  Wejście z takim adresem od razu pokazuje to zadanie. Ziarno: liczba całkowita 1–999999.
- Treść w MDX, logika w TS. Komponent `Exercise` nie zna matematyki, tylko wyświetla `Task`.
