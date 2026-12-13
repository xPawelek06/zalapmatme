export interface Topic {
  slug: string;
  title: string;
  /** blok klas, jak w curriculum.ts */
  grades: '4–6' | '7–8';
  section: string;
  order: number;
  levels: [string, string, string];
  description: string;
  /** dział z lekcjami (od Etapu 4d): na liście tematów rozwija się, zamiast przenosić */
  lessons?: Lesson[];
}

export interface Lesson {
  number: number;
  slug: string;
  title: string;
  description: string;
  /** false: na liście wyszarzona z dopiskiem „wkrótce”, bez strony */
  ready: boolean;
  /** typy ćwiczeń z polami do wpisania (generators/index.ts, inputGenerators) */
  inputLevels?: [string, string, string];
}

/** Lekcje działu Ułamki, tabela w docs/content.md („Dział: Ułamki”). */
export const fractionLessons: Lesson[] = [
  { number: 1, slug: 'czym-jest-ulamek', title: 'Czym jest ułamek', description: 'licznik, mianownik, kreska ułamkowa, jak czytać', ready: true, inputLevels: ['ulamki-l1-1', 'ulamki-l1-2', 'ulamki-l1-3'] },
  { number: 2, slug: 'wlasciwe-niewlasciwe-mieszane', title: 'Ułamki właściwe, niewłaściwe i liczby mieszane', description: 'zamiana w obie strony', ready: true, inputLevels: ['ulamki-l2-1', 'ulamki-l2-2', 'ulamki-l2-3'] },
  { number: 3, slug: 'rozszerzanie', title: 'Rozszerzanie ułamków', description: 'ten sam ułamek, inny zapis', ready: true, inputLevels: ['ulamki-l3-1', 'ulamki-l3-2', 'ulamki-l3-3'] },
  { number: 4, slug: 'skracanie', title: 'Skracanie ułamków', description: 'najprostszy zapis ułamka', ready: true, inputLevels: ['ulamki-l4-1', 'ulamki-l4-2', 'ulamki-l4-3'] },
  { number: 5, slug: 'porownywanie', title: 'Porównywanie ułamków', description: 'który większy i dlaczego', ready: true, inputLevels: ['ulamki-l5-1', 'ulamki-l5-2', 'ulamki-l5-3'] },
  { number: 6, slug: 'ulamki-dziesietne', title: 'Ułamki dziesiętne', description: 'zapis, czytanie, zamiana na zwykłe i odwrotnie', ready: true, inputLevels: ['ulamki-l6-1', 'ulamki-l6-2', 'ulamki-l6-3'] },
  { number: 7, slug: 'dodawanie-odejmowanie', title: 'Dodawanie i odejmowanie', description: 'ten sam i różne mianowniki', ready: true, inputLevels: ['ulamki-l7-1', 'ulamki-l7-2', 'ulamki-l7-3'] },
  { number: 8, slug: 'mnozenie', title: 'Mnożenie', description: 'skracanie na krzyż, ułamek z liczby', ready: true, inputLevels: ['ulamki-l8-1', 'ulamki-l8-2', 'ulamki-l8-3'] },
  { number: 9, slug: 'dzielenie', title: 'Dzielenie', description: 'mnożenie przez odwrotność', ready: true, inputLevels: ['ulamki-l9-1', 'ulamki-l9-2', 'ulamki-l9-3'] },
  { number: 10, slug: 'dzialania-dziesietne', title: 'Działania na ułamkach dziesiętnych', description: 'dodawanie, odejmowanie, mnożenie, dzielenie', ready: true, inputLevels: ['ulamki-l10-1', 'ulamki-l10-2', 'ulamki-l10-3'] },
  { number: 11, slug: 'dzialania-laczne', title: 'Działania łączne', description: 'długie działania krok po kroku', ready: true },
  { number: 12, slug: 'wszystko-naraz', title: 'Wszystko naraz', description: 'zadania mieszane ze wszystkich lekcji', ready: true, inputLevels: ['ulamki-l12-1', 'ulamki-l12-2', 'ulamki-l12-3'] },
];

export const topics: Topic[] = [
  {
    slug: 'kolejnosc-dzialan',
    title: 'Kolejność działań',
    grades: '4–6',
    section: 'Kolejność działań',
    order: 1,
    levels: ['kolejnosc-1', 'kolejnosc-2', 'kolejnosc-3'],
    description: 'nawiasy, potęgi, mnożenie i dzielenie od lewej',
  },
  {
    slug: 'ulamki',
    title: 'Ułamki',
    grades: '4–6',
    section: 'Ułamki',
    order: 2,
    levels: ['ulamki-1', 'ulamki-2', 'ulamki-3'],
    description: '12 lekcji: od tego, czym jest ułamek, do działań na wszystkim naraz',
    lessons: fractionLessons,
  },
  {
    slug: 'potegi',
    title: 'Potęgi',
    grades: '7–8',
    section: 'Potęgi i pierwiastki',
    order: 3,
    levels: ['potegi-1', 'potegi-2', 'potegi-3'],
    description: 'wartość potęgi, iloczyn i iloraz potęg, potęga potęgi',
  },
  {
    slug: 'pierwiastki',
    title: 'Pierwiastki',
    grades: '7–8',
    section: 'Potęgi i pierwiastki',
    order: 4,
    levels: ['pierwiastki-1', 'pierwiastki-2', 'pierwiastki-3'],
    description: '√ i ∛, szacowanie, wyłączanie czynnika przed pierwiastek',
  },
];
