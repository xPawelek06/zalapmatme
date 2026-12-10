import type { VNode } from '../../generators/visual';
import type { MockupStep } from './step-visual';

// Przykłady ścieżki potęg, zapisane wprost jako StepVisual (bez makiety HTML).
const i = (v: number): VNode => (v < 0 ? { k: 'neg', body: [{ k: 'int', v: -v }] } : { k: 'int', v });
const x: VNode = { k: 'op', v: '·' };
const d: VNode = { k: 'op', v: ':' };
const plus: VNode = { k: 'op', v: '+' };
const p = (a: number, e: number): VNode => ({ k: 'pow', base: [i(a)], exp: e });
const pp = (a: number, m: number, n: number): VNode => ({ k: 'pow', base: [{ k: 'paren', v: '(' }, p(a, m), { k: 'paren', v: ')' }], exp: n });
const box = (body: VNode[], result: VNode[]): VNode => ({ k: 'box', body, result });
const times = (a: number, n: number): VNode[] => Array.from({ length: n }, (_, k) => (k ? [x, i(a)] : [i(a)])).flat();
const par = (body: VNode[]): VNode[] => [{ k: 'paren', v: '(' }, ...body, { k: 'paren', v: ')' }];
const s = (stage: number, line: VNode[], say: string): MockupStep => ({ visual: { stage, line }, say });

export const examples: Record<string, MockupStep[]> = {
  'Wartość potęgi': [
    s(0, [p(3, 4)], 'Potęga to krótszy zapis mnożenia tej samej liczby. W 3⁴ podstawa to 3, a wykładnik 4 mówi, ile trójek stoi w mnożeniu.'),
    s(3, [box([p(3, 4)], times(3, 4))], '<b>Stopień 3.</b> Rozpisz: 3⁴ = 3 · 3 · 3 · 3. To nie 3 · 4 = 12.'),
    s(3, [box(times(3, 4), [i(81)])], 'Mnożysz od lewej: 3 · 3 = 9, 9 · 3 = 27, 27 · 3 = 81.'),
    s(99, [i(81)], '<b>Wynik: 81.</b>'),
  ],
  'Minus i nawias': [
    s(0, [{ k: 'neg', body: [p(3, 2)] }, plus, { k: 'pow', base: par([i(-3)]), exp: 2 }], 'Te dwie potęgi różnią się tylko nawiasem. Potęga dotyczy tylko tego, co stoi tuż przed wykładnikiem.'),
    s(3, [{ k: 'neg', body: [box([p(3, 2)], [i(9)])] }, plus, box([{ k: 'pow', base: par([i(-3)]), exp: 2 }], [i(9)])], '<b>Stopień 3.</b> W −3² potęgujesz samo 3: 3 · 3 = 9, a minus zostaje przed wynikiem. W (−3)² minus jest w nawiasie: (−3) · (−3) = 9.'),
    s(4, [box([i(-9), plus, i(9)], [i(0)])], 'Teraz dodawanie: −9 + 9 = 0.'),
    s(99, [i(0)], '<b>Wynik: 0.</b> Zapamiętaj: −3² = −9, ale (−3)² = 9.'),
  ],
  'Ułamek do potęgi': [
    s(0, [{ k: 'pow', base: [{ k: 'frac', n: 2, d: 3 }], exp: 2 }], 'Ułamek w nawiasie do kwadratu to ułamek pomnożony przez siebie: 2/3 · 2/3.'),
    s(3, [box([{ k: 'pow', base: [{ k: 'frac', n: 2, d: 3 }], exp: 2 }], [{ k: 'frac', n: 4, d: 9 }])], '<b>Stopień 3.</b> Do potęgi idzie i licznik, i mianownik: 2² = 4, 3² = 9.'),
    s(99, [{ k: 'frac', n: 4, d: 9 }], '<b>Wynik: 4/9.</b> Nie 4/3: mianownik też podnosisz do potęgi.'),
  ],
  'Mnożenie potęg': [
    s(0, [p(2, 3), x, p(2, 2)], 'Obie potęgi mają tę samą podstawę 2. Wtedy nie musisz liczyć wartości, wystarczą wykładniki.'),
    s(2, [box([p(2, 3), x, p(2, 2)], [...par(times(2, 3)), x, ...par(times(2, 2))])], '<b>Stopień 2.</b> Rozpisz: 2³ to trzy dwójki w mnożeniu, 2² to dwie dwójki.'),
    s(2, [box([...par(times(2, 3)), x, ...par(times(2, 2))], [p(2, 5)])], 'Razem mnożysz 3 + 2 = 5 dwójek. Przy mnożeniu potęg o tej samej podstawie wykładniki dodajesz.'),
    s(99, [p(2, 5)], '<b>Wynik: 2⁵.</b> Możesz też najpierw policzyć wartości: 8 · 4 = 32, a 2⁵ = 32. Wynik ten sam, ale reguła wykładników jest szybsza.'),
  ],
  'Dzielenie potęg': [
    s(0, [p(5, 6), d, p(5, 4)], 'Ta sama podstawa 5, więc znowu liczysz tylko wykładniki.'),
    s(2, [box([p(5, 6), d, p(5, 4)], [...par(times(5, 6)), d, ...par(times(5, 4))])], '<b>Stopień 2.</b> Rozpisz: sześć piątek dzielisz przez cztery piątki.'),
    s(2, [box([...par(times(5, 6)), d, ...par(times(5, 4))], [p(5, 2)])], 'Dzielenie zabiera 4 piątki z 6, zostają 6 − 4 = 2. Przy dzieleniu potęg o tej samej podstawie wykładniki odejmujesz.'),
    s(99, [p(5, 2)], '<b>Wynik: 5².</b>'),
  ],
  'Potęga potęgi': [
    s(0, [pp(2, 3, 2)], 'Potęga w nawiasie, a cały nawias jeszcze raz do potęgi.'),
    s(1, [box([pp(2, 3, 2)], [p(2, 3), x, p(2, 3)])], '<b>Stopień 1.</b> (2³)² to dwa razy 2³: 2³ · 2³.'),
    s(1, [box([p(2, 3), x, p(2, 3)], [p(2, 6)])], '2³ · 2³ to 3 + 3 = 6 dwójek. Dwa razy po 3 to 3 · 2 = 6, dlatego w potędze potęgi wykładniki mnożysz.'),
    s(99, [p(2, 6)], '<b>Wynik: 2⁶.</b> Nie 2⁵: tu nie dodajesz 3 + 2.'),
  ],
  'Długie działanie': [
    s(0, [pp(2, 3, 2), x, p(2, 4), d, p(2, 5)], 'Idziesz po ścieżce: najpierw potęga potęgi, potem mnożenie i dzielenie od lewej.'),
    s(1, [box([pp(2, 3, 2)], [p(2, 6)]), x, p(2, 4), d, p(2, 5)], '<b>Stopień 1.</b> Potęga potęgi: 3 · 2 = 6.'),
    s(2, [box([p(2, 6), x, p(2, 4)], [p(2, 10)]), d, p(2, 5)], '<b>Stopień 2, od lewej.</b> Mnożenie: 6 + 4 = 10.'),
    s(2, [box([p(2, 10), d, p(2, 5)], [p(2, 5)])], 'Dzielenie: 10 − 5 = 5.'),
    s(99, [p(2, 5)], '<b>Wynik: 2⁵.</b>'),
  ],
};
