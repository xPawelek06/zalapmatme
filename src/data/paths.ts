export interface PathStage {
  level: number;
  symbol: string;
  title: string;
  description: string;
  leftToRight?: boolean;
}

export const paths: Record<'kolejnosc-dzialan' | 'ulamki', PathStage[]> = {
  'kolejnosc-dzialan': [
    { level: 1, symbol: '( )', title: 'Nawiasy', description: 'Najpierw to, co w środku.' },
    { level: 2, symbol: 'x² √', title: 'Potęgi i pierwiastki', description: 'Policz potęgi i pierwiastki.' },
    { level: 3, symbol: '· :', title: 'Mnożenie i dzielenie', description: 'Działania równorzędne.', leftToRight: true },
    { level: 4, symbol: '+ −', title: 'Dodawanie i odejmowanie', description: 'Działania równorzędne.', leftToRight: true },
  ],
  ulamki: [
    { level: 1, symbol: '1½', title: 'Liczby mieszane', description: 'Zamień na ułamki niewłaściwe.' },
    { level: 2, symbol: 'x²', title: 'Potęgi', description: 'Podnieś licznik i mianownik.' },
    { level: 3, symbol: ':', title: 'Dzielenie', description: 'Pomnóż przez odwrotność.' },
    { level: 4, symbol: '·', title: 'Mnożenie', description: 'Najpierw skróć na krzyż.' },
    { level: 5, symbol: '+ −', title: 'Dodawanie i odejmowanie', description: 'Znajdź wspólny mianownik.', leftToRight: true },
    { level: 6, symbol: '=', title: 'Wynik', description: 'Skróć i wyłącz całości.' },
  ],
};
