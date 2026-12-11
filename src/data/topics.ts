export interface Topic {
  slug: string;
  title: string;
  grade: number;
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
  { number: 3, slug: 'rozszerzanie', title: 'Rozszerzanie ułamków', description: 'ten sam ułamek, inny zapis', ready: false },
  { number: 4, slug: 'skracanie', title: 'Skracanie ułamków', description: 'najprostszy zapis ułamka', ready: false },
  { number: 5, slug: 'porownywanie', title: 'Porównywanie ułamków', description: 'który większy i dlaczego', ready: false },
  { number: 6, slug: 'ulamki-dziesietne', title: 'Ułamki dziesiętne', description: 'zapis, czytanie, zamiana na zwykłe i odwrotnie', ready: false },
  { number: 7, slug: 'dodawanie-odejmowanie', title: 'Dodawanie i odejmowanie', description: 'ten sam i różne mianowniki', ready: false },
  { number: 8, slug: 'mnozenie', title: 'Mnożenie', description: 'skracanie na krzyż, ułamek z liczby', ready: false },
  { number: 9, slug: 'dzielenie', title: 'Dzielenie', description: 'mnożenie przez odwrotność', ready: false },
  { number: 10, slug: 'dzialania-dziesietne', title: 'Działania na ułamkach dziesiętnych', description: 'dodawanie, odejmowanie, mnożenie, dzielenie', ready: false },
  { number: 11, slug: 'dzialania-laczne', title: 'Działania łączne', description: 'długie działania krok po kroku', ready: true },
  { number: 12, slug: 'wszystko-naraz', title: 'Wszystko naraz', description: 'zadania mieszane ze wszystkich lekcji', ready: false },
];

export const topics: Topic[] = [
  {
    slug: 'kolejnosc-dzialan',
    title: 'Kolejność działań',
    grade: 7,
    section: 'Liczby i działania',
    order: 1,
    levels: ['kolejnosc-1', 'kolejnosc-2', 'kolejnosc-3'],
    description: 'nawiasy, potęgi, mnożenie i dzielenie od lewej',
  },
  {
    slug: 'ulamki',
    title: 'Ułamki',
    grade: 7,
    section: 'Liczby i działania',
    order: 2,
    levels: ['ulamki-1', 'ulamki-2', 'ulamki-3'],
    description: '12 lekcji: od tego, czym jest ułamek, do działań na wszystkim naraz',
    lessons: fractionLessons,
  },
  {
    slug: 'potegi',
    title: 'Potęgi',
    grade: 7,
    section: 'Potęgi',
    order: 3,
    levels: ['potegi-1', 'potegi-2', 'potegi-3'],
    description: 'wartość potęgi, iloczyn i iloraz potęg, potęga potęgi',
  },
  {
    slug: 'pierwiastki',
    title: 'Pierwiastki',
    grade: 7,
    section: 'Pierwiastki',
    order: 4,
    levels: ['pierwiastki-1', 'pierwiastki-2', 'pierwiastki-3'],
    description: '√ i ∛, szacowanie, wyłączanie czynnika przed pierwiastek',
  },
];
