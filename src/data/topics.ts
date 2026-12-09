export interface Topic {
  slug: string;
  title: string;
  grade: number;
  section: string;
  order: number;
  levels: [string, string, string];
  description: string;
}

export const topics: Topic[] = [
  {
    slug: 'kolejnosc-dzialan',
    title: 'Kolejność działań',
    grade: 7,
    section: 'Liczby i działania',
    order: 1,
    levels: ['kolejnosc-dzialan-1', 'kolejnosc-dzialan-2', 'kolejnosc-dzialan-3'],
    description: 'nawiasy, potęgi, mnożenie i dzielenie od lewej',
  },
  {
    slug: 'ulamki',
    title: 'Ułamki',
    grade: 7,
    section: 'Liczby i działania',
    order: 2,
    levels: ['ulamki-1', 'ulamki-2', 'ulamki-3'],
    description: 'dodawanie, odejmowanie, mnożenie, dzielenie, liczby mieszane',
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
