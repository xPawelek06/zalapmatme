import { timeTopic } from './klasy13';
import { k13Topics } from './k13';
import { kidTopics } from './zerowka';

export interface Topic {
  slug: string;
  title: string;
  /** blok klas, jak w curriculum.ts */
  grades: 'Zerówka' | '1–3' | '4–6' | '7–8';
  section: string;
  order: number;
  /** ćwiczenia krok po kroku; „Zerówka” i klasy 1–3 ich nie mają, tylko zadania w lekcjach */
  levels?: [string, string, string];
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
  /** typy zadań obrazkowych „Zerówki” i klas 1–3 (generators/zerowka, generators/klasy13) */
  pictureLevels?: [string, string, string];
}

/** Nazwa bloku taka jak w spisie: „Zerówka” albo „Klasy 4–6”. */
export const blockName = ({ grades }: Topic): string => grades === 'Zerówka' ? grades : `Klasy ${grades}`;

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

/** Lekcje działu „Potęgi i pierwiastki”, tabela w docs/content.md. */
export const powerLessons: Lesson[] = [
  { number: 1, slug: 'wykladnik-naturalny', title: 'Potęga o wykładniku naturalnym', description: 'podstawa, wykładnik, minus i nawias, potęga ułamka', ready: true, inputLevels: ['potegi-l1-1', 'potegi-l1-2', 'potegi-l1-3'] },
  { number: 2, slug: 'iloczyn-i-iloraz', title: 'Iloczyn i iloraz potęg o jednakowych podstawach', description: 'dodawanie i odejmowanie wykładników', ready: true, inputLevels: ['potegi-l2-1', 'potegi-l2-2', 'potegi-l2-3'] },
  { number: 3, slug: 'potegowanie-potegi', title: 'Potęgowanie potęgi', description: 'mnożenie wykładników', ready: true, inputLevels: ['potegi-l3-1', 'potegi-l3-2', 'potegi-l3-3'] },
  { number: 4, slug: 'potegowanie-iloczynu', title: 'Potęgowanie iloczynu i ilorazu', description: 'potęgi o tym samym wykładniku', ready: true, inputLevels: ['potegi-l4-1', 'potegi-l4-2', 'potegi-l4-3'] },
  { number: 5, slug: 'dzialania-na-potegach', title: 'Działania na potęgach', description: 'kilka reguł w jednym działaniu', ready: true, inputLevels: ['potegi-l5-1', 'potegi-l5-2', 'potegi-l5-3'] },
  { number: 6, slug: 'notacja-wykladnicza', title: 'Notacja wykładnicza', description: 'bardzo duże i bardzo małe liczby', ready: true, inputLevels: ['potegi-l6-1', 'potegi-l6-2', 'potegi-l6-3'] },
  { number: 7, slug: 'pierwiastki', title: 'Pierwiastki', description: 'kwadratowy i sześcienny, szacowanie', ready: true, inputLevels: ['potegi-l7-1', 'potegi-l7-2', 'potegi-l7-3'] },
  { number: 8, slug: 'dzialania-na-pierwiastkach', title: 'Działania na pierwiastkach', description: 'mnożenie, dzielenie, wyłączanie czynnika, dodawanie', ready: true, inputLevels: ['potegi-l8-1', 'potegi-l8-2', 'potegi-l8-3'] },
  { number: 9, slug: 'potegi-i-pierwiastki', title: 'Działania na potęgach i pierwiastkach', description: 'kolejność działań, pole i objętość', ready: true, inputLevels: ['potegi-l9-1', 'potegi-l9-2', 'potegi-l9-3'] },
  { number: 10, slug: 'powtorzenie', title: 'Powtórzenie', description: 'zadania wymieszane ze wszystkich lekcji', ready: true, inputLevels: ['potegi-l10-1', 'potegi-l10-2', 'potegi-l10-3'] },
];

/** Lekcje działu „Procenty”, tabela w docs/content.md („Dział: Procenty”). */
const PERCENT_ROWS: [string, string, string][] = [
  ['procenty-i-ulamki', 'Procenty i ułamki', 'procent jako ułamek zwykły i dziesiętny'],
  ['jaki-to-procent', 'Jaki to procent?', 'jakim procentem jednej liczby jest druga'],
  ['procent-liczby', 'Obliczanie procentu danej liczby', 'szybkie procenty i liczenie przez 1%'],
  ['podwyzki-i-obnizki', 'Podwyżki i obniżki', 'zmiana ceny o dany procent, dwie zmiany po kolei'],
  ['liczba-z-procentu', 'Obliczanie liczby, gdy dany jest jej procent', 'cena przed obniżką'],
  ['punkty-procentowe', 'O ile procent więcej, o ile mniej. Punkty procentowe', 'porównywanie, „niż”, punkty procentowe'],
  ['powtorzenie', 'Powtórzenie', 'zadania wymieszane ze wszystkich lekcji'],
];
export const percentLessons: Lesson[] = PERCENT_ROWS.map(([slug, title, description], i) =>
  ({ number: i + 1, slug, title, description, ready: true, inputLevels: [1, 2, 3].map((l) => `procenty-l${i + 1}-${l}`) as [string, string, string] }));

/** Lekcje działu „Wyrażenia algebraiczne”, tabela w docs/content.md („Dział: Wyrażenia algebraiczne”). */
const ALGEBRA_ROWS: [string, string, string][] = [
  ['od-wzorkow-do-wzorow', 'Od wzorków do wzorów', 'co znaczy litera, zapisywanie i obliczanie wyrażeń'],
  ['suma-algebraiczna', 'Suma algebraiczna i jej wyrazy', 'wyraz ze znakiem, współczynnik, wyrazy podobne'],
  ['opuszczanie-nawiasow', 'Opuszczanie nawiasów', 'plus i minus przed nawiasem'],
  ['porzadkowanie-wyrazow', 'Porządkowanie wyrazów w sumach algebraicznych', 'redukcja wyrazów podobnych'],
];
export const algebraLessons: Lesson[] = ALGEBRA_ROWS.map(([slug, title, description], i) =>
  ({ number: i + 1, slug, title, description, ready: true, inputLevels: [1, 2, 3].map((l) => `wyrazenia-l${i + 1}-${l}`) as [string, string, string] }));

export const topics: Topic[] = [
  ...kidTopics,
  timeTopic,
  ...k13Topics,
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
    title: 'Potęgi i pierwiastki',
    grades: '7–8',
    section: 'Potęgi i pierwiastki',
    order: 3,
    levels: ['potegi-1', 'potegi-2', 'potegi-3'],
    description: '10 lekcji: od tego, czym jest potęga, do działań na pierwiastkach',
    lessons: powerLessons,
  },
  {
    slug: 'procenty',
    title: 'Procenty',
    grades: '7–8',
    section: 'Procenty',
    order: 4,
    description: '7 lekcji: od tego, czym jest procent, do punktów procentowych',
    lessons: percentLessons,
  },
  {
    slug: 'wyrazenia',
    title: 'Wyrażenia algebraiczne',
    grades: '7–8',
    section: 'Wyrażenia algebraiczne',
    order: 5,
    description: '4 lekcje: od tego, co znaczy litera, do porządkowania długich sum',
    lessons: algebraLessons,
  },
];
