// Dział „Wyrażenia algebraiczne” (klasy 7–8). Specyfikacja: docs/content.md, „Dział: Wyrażenia algebraiczne”.
import { bare, minus, next, reduceTerms, sameExpression, sum, term, type Term } from '../../lib/algebra';
import { PATTERNS, patternSvg } from '../../lib/patterns';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputField, InputTask } from '../input-task';
import { drawUntil, makeTask, pick } from '../potegi-lekcje/shared';
import { STORIES } from './opisy';

type Expr = Extract<InputField, { kind: 'expr' }>;
const exprF = (answer: string, step: number, label: string, extra: Partial<Expr> = {}): Expr => ({ kind: 'expr', label, answer, step, ...extra });
const intF = (answer: number, step: number, label: string): InputField => ({ kind: 'int', label, answer, step });
const coin = (random: RandomSource) => random.int(0, 1) === 0;
/** Liczba od min do max z losowym znakiem. */
const signed = (random: RandomSource, max: number, min = 1) => random.int(min, max) * (coin(random) ? 1 : -1);
const t = (c: number, v = ''): Term => ({ c, v });
const flip = ({ c, v }: Term): Term => ({ c: -c, v });
function shuffle<T>(random: RandomSource, items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) { const j = random.int(0, i); [copy[i], copy[j]] = [copy[j]!, copy[i]!]; }
  return copy;
}
const inBrackets = (n: number) => (n < 0 ? `(${minus(n)})` : String(n));

// ---- Lekcja 1: Od wzorków do wzorów ----
export function l1Level1(seed: number): InputTask {
  const random = createRandom(seed), v = pick(random, ['n', 'x', 'a']), a = random.int(2, 9), form = random.int(0, 2);
  const x = form === 2 ? -random.int(2, 6) : random.int(2, 9), b = form === 1 ? -random.int(1, 9) : random.int(1, 15);
  const tail = next(t(b));
  return makeTask('wyrazenia-l1-1', seed, `Oblicz wartość wyrażenia ${sum([t(a, v), t(b)])} dla ${v} = ${minus(x)}.`, [intF(a * x + b, 1, 'Wartość')], [
    ['Wstaw liczbę za literę', `${a}${v} to ${a} · ${v}, więc masz ${a} · ${inBrackets(x)}${tail}.`],
    ['Policz, najpierw mnożenie', `${a} · ${inBrackets(x)} = ${minus(a * x)}, a potem ${minus(a * x)}${tail} = ${minus(a * x + b)}.`],
  ], x < 0 ? `Dodatnia razy ujemna daje wynik ujemny: ${a} · (${minus(x)}) = ${minus(a * x)}, a nie ${-a * x}.` : `${a}${v} to mnożenie. Dla ${v} = ${x} to ${a} · ${x} = ${a * x}, a nie ${a}${x}.`);
}

export function l1Level2(seed: number): InputTask {
  const random = createRandom(seed), { prompt, answer, steps, hint, almost } = pick(random, STORIES)(random);
  return makeTask('wyrazenia-l1-2', seed, prompt, [exprF(answer, 1, 'Wyrażenie', almost ? { almost } : {})], steps, hint);
}

export function l1Level3(seed: number): InputTask {
  const random = createRandom(seed), p = pick(random, PATTERNS), { a, b, things } = p, n = random.int(5, 30), f = (k: number) => a * k + b, rule = sum([t(a, 'n'), t(b)]);
  const diff = b > 0 ? `Brakuje ${b}, więc dodajesz ${b}` : `To o ${-b} za dużo, więc odejmujesz ${-b}`;
  const wrong = `Dla figury 2 daje ${2 + a}, a na rysunku jest ${f(2)}.`;
  return { ...makeTask('wyrazenia-l1-3', seed, `${p.intro} Ile ${things} ma figura numer n? Ile ${things} ma figura numer ${n}?`, [
    exprF(rule, 2, 'Wzór dla figury n', b === 1 ? { almost: { value: `n + ${a}`, note: `Wzór n + ${a} pasuje tylko do figury 1. ${wrong}` } } : {}),
    intF(f(n), 3, `Figura numer ${n}`),
  ], [
    ['Policz pierwsze figury', `Figury 1, 2 i 3 mają po kolei ${f(1)}, ${f(2)} i ${f(3)} ${things}.`],
    ['Sprawdź, ile przybywa', `${f(2)} − ${f(1)} = ${a} i ${f(3)} − ${f(2)} = ${a}. Za każdym razem przybywa tyle samo, więc we wzorze jest ${a}n.`],
    ['Dopasuj resztę', `Dla n = 1 samo ${a}n daje ${a}, a na rysunku jest ${f(1)}. ${diff}: ${rule}.`],
    [`Wstaw n = ${n}`, `${a} · ${n}${next(t(b))} = ${f(n)}.`],
  ], `Nie pisz n + ${a}. ${wrong} Wzór zawsze sprawdź na dwóch figurach.`), picture: patternSvg(p) };
}

// ---- Lekcja 2: Suma algebraiczna i jej wyrazy ----
const LETTERS: [string, string][] = [['x', 'y'], ['a', 'b'], ['m', 'n'], ['x', 'z']];
const ORDER = ['Pierwszy', 'Drugi', 'Trzeci', 'Czwarty'];
const lostMinus = (one: Term) => one.c < 0 ? { almost: { value: bare(one), note: `Zgubiony minus. Znak należy do wyrazu, więc to nie jest ${bare(one)}.` } } : {};

export function l2Level1(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS), four = coin(random);
  const terms = drawUntil(() => shuffle(random, [t(signed(random, 9, 2), p), t(signed(random, 9), q), t(signed(random, 12)), ...(four ? [t(signed(random, 9, 2), p + q)] : [])]), (list) => list.slice(1).some(({ c }) => c < 0), [t(3, p), t(-5, q), t(2)]);
  const lost = terms.slice(1).find(({ c }) => c < 0)!;
  return makeTask('wyrazenia-l2-1', seed, `Wypisz po kolei wyrazy sumy ${sum(terms)}.`, terms.map((one, i) => exprF(term(one), i, `${ORDER[i]} wyraz`, { short: true, ...lostMinus(one) })),
    terms.map((one, i): [string, string] => [`${ORDER[i]} wyraz`, i === 0 && one.c > 0 ? `Na początku nie ma znaku, czyli jest plus. Wyraz to ${term(one)}.` : `Stoi przed nim ${one.c < 0 ? 'minus' : 'plus'}. Wyraz to ${term(one)}.`]),
    `Znak przed składnikiem należy do wyrazu. W tej sumie jest wyraz ${term(lost)}, a nie ${bare(lost)}.`);
}

export function l2Level2(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS), unit = coin(random) ? 1 : -1, other = signed(random, 12, 2), free = signed(random, 15), swap = coin(random);
  const first = t(swap ? other : unit, p), second = t(swap ? unit : other, q), hidden = swap ? second : first;
  const why = (one: Term) => Math.abs(one.c) === 1 ? `${term(one)} = ${minus(one.c)} · ${one.v}, więc współczynnik to ${minus(one.c)}.` : `Wyraz to ${term(one)}, więc współczynnik to ${minus(one.c)}.`;
  return makeTask('wyrazenia-l2-2', seed, `Podaj współczynniki i wyraz wolny w sumie ${sum(shuffle(random, [first, second, t(free)]))}.`, [intF(first.c, 0, `Współczynnik przy ${p}`), intF(second.c, 1, `Współczynnik przy ${q}`), intF(free, 2, 'Wyraz wolny')], [
    [`Znajdź wyraz z literą ${p}`, why(first)], [`Znajdź wyraz z literą ${q}`, why(second)], ['Znajdź wyraz bez litery', `To ${minus(free)}, razem ze znakiem.`],
  ], `Przed ${hidden.v} nie widać liczby, ale współczynnik to ${minus(hidden.c)}, a nie 0. Gdyby był 0, tego wyrazu by nie było.`);
}

export function l2Level3(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS), mixed = coin(random), v = mixed ? p + q : p, trap = mixed ? p : p + q;
  const main = random.int(2, 9), [c1, c2] = drawUntil((): [number, number] => [signed(random, 9), signed(random, 9)], ([x, y]) => x !== y && x !== main && y !== main, [-1, main + 1]);
  const rest = shuffle(random, [t(c1, v), t(c2, v), t(main, trap), t(signed(random, 9, 2), q), t(signed(random, 9))]);
  const terms = [t(main, v), ...rest], found = rest.filter((one) => one.v === v);
  return makeTask('wyrazenia-l2-3', seed, `W sumie ${sum(terms)} znajdź dwa wyrazy podobne do ${main}${v}. Wypisz je po kolei.`, found.map((one, i) => exprF(term(one), 1, `${ORDER[i]} znaleziony`, { short: true, ...lostMinus(one) })), [
    ['Popatrz na litery', `W wyrazie ${main}${v} ${v.length > 1 ? `są litery ${v}` : `jest litera ${v}`}. Szukasz wyrazów, które mają dokładnie to samo po liczbie.`],
    ['Wypisz je ze znakami', `${found.map(term).join(' oraz ')}.`],
  ], `Liczba przed literami nie ma znaczenia. ${main}${trap} ma tę samą liczbę, ale inne litery, więc nie jest podobny do ${main}${v}.`);
}

// ---- Lekcja 3: Opuszczanie nawiasów ----
interface Bracket { sign: 1 | -1; inside: Term[] }
/** Część działania: sam wyraz albo nawias ze znakiem przed nim. */
type Part = Bracket | Term;
const isBracket = (part: Part): part is Bracket => 'inside' in part;
const showBracket = ({ sign, inside }: Bracket, first: boolean) => `${first ? (sign < 0 ? '−' : '') : ` ${sign < 0 ? '−' : '+'}\u00A0`}(${sum(inside)})`;
const show = (parts: Part[]) => parts.map((part, i) => isBracket(part) ? showBracket(part, i === 0) : i ? next(part) : term(part)).join('');
const opened = (parts: Part[]): Term[] => parts.flatMap((part) => isBracket(part) ? (part.sign < 0 ? part.inside.map(flip) : part.inside) : [part]);
/** Typowa pomyłka: minus zmienia tylko pierwszy znak w nawiasie. */
const onlyFirst = (parts: Part[]): Term[] => parts.flatMap((part) => isBracket(part) ? part.inside.map((one, i) => (part.sign < 0 && i === 0 ? flip(one) : one)) : [part]);
const FIRST_ONLY = 'Minus przed nawiasem zmienia znak każdego wyrazu w nawiasie, nie tylko pierwszego.';
/** Przy dwóch minusach pomyłki mogą się znieść i dać dobry wynik. Takich zadań nie dajemy. */
const mistakeShows = (parts: Part[]) => !sameExpression(opened(parts), onlyFirst(parts));
const withSign = (one: Term) => `${one.c < 0 ? '−' : '+'}${bare(one)}`;
const bracketStep = (part: Bracket): [string, string] => [`Nawias (${sum(part.inside)})`, part.sign < 0
  ? `Stoi przed nim minus, więc każdy wyraz zmienia znak: ${part.inside.map((one) => `${withSign(one)} → ${withSign(flip(one))}`).join(', ')}.`
  : 'Stoi przed nim plus, więc znaki zostają.'];

function openTask(type: string, seed: number, parts: Part[], extra: [string, string][] = []): InputTask {
  const brackets = parts.filter(isBracket), negative = brackets.find(({ sign }) => sign < 0), answer = sum(opened(parts));
  return makeTask(type, seed, `Opuść ${brackets.length > 1 ? 'nawiasy' : 'nawias'}: ${show(parts)}`, [exprF(answer, brackets.length, 'Bez nawiasów', { open: true, ...(negative ? { almost: { value: sum(onlyFirst(parts)), note: FIRST_ONLY } } : {}) })], [
    ...brackets.map(bracketStep), ['Zapisz bez nawiasów', `${answer}.`], ...extra,
  ], negative ? `Minus zmienia znak każdego wyrazu w nawiasie (${sum(negative.inside)}). Jego drugi wyraz to teraz ${withSign(flip(negative.inside[1]!))}, a nie ${withSign(negative.inside[1]!)}.` : 'Gdy przed nawiasem stoi plus, znaki w nawiasie się nie zmieniają. Zmienia je tylko minus.');
}

export function l3Level1(seed: number): InputTask {
  const random = createRandom(seed), x = random.int(2, 6), sign = random.int(0, 2) ? -1 : 1;
  const inside = coin(random) ? [t(random.int(1, 5), 'x'), t(signed(random, 9))] : [t(random.int(2, 9)), t(signed(random, 5), 'x')];
  const outer = t(random.int(5, 20)), parts: Part[] = [outer, { sign, inside }];
  const size = ({ c, v }: Term) => (v === '' ? `${Math.abs(c)}` : Math.abs(c) === 1 ? `${x}` : `${Math.abs(c)} · ${x}`);
  const numbers = (terms: Term[]) => terms.map((one, i) => `${i ? ` ${one.c < 0 ? '−' : '+'} ` : one.c < 0 ? '−' : ''}${size(one)}`).join('');
  const value = minus(opened(parts).reduce((total, one) => total + one.c * (one.v ? x : 1), 0));
  return openTask('wyrazenia-l3-1', seed, parts, [['Sprawdź na liczbie', `Dla x = ${x}: ${outer.c} ${sign < 0 ? '−' : '+'} (${numbers(inside)}) = ${value} i ${numbers(opened(parts))} = ${value}. Zgadza się.`]]);
}

export function l3Level2(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS);
  const [first, ...rest] = shuffle(random, [t(signed(random, 9), p), t(signed(random, 9), q), t(signed(random, 12))]);
  const bracket: Bracket = { sign: -1, inside: [t(Math.abs(first!.c), first!.v), ...rest] }, outside = t(signed(random, 9, 2), pick(random, [p, q]));
  return openTask('wyrazenia-l3-2', seed, coin(random) ? [bracket, outside] : [t(Math.abs(outside.c), outside.v), bracket]);
}

export function l3Level3(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS), signs = pick(random, [[-1, 1], [1, -1], [-1, -1]] as const);
  const inside = (v: string) => coin(random) ? [t(random.int(1, 9), v), t(signed(random, 12))] : [t(random.int(1, 12)), t(signed(random, 9), v)];
  const make = (): Part[] => [t(random.int(2, 9), p), { sign: signs[0], inside: inside(q) }, { sign: signs[1], inside: inside(pick(random, [p, q])) }];
  return openTask('wyrazenia-l3-3', seed, drawUntil(make, mistakeShows, [t(5, p), { sign: -1, inside: [t(2, q), t(-3)] }, { sign: 1, inside: [t(4, q), t(1)] }]));
}

// ---- Lekcja 4: Porządkowanie wyrazów ----
const total = (list: Term[]) => list.reduce((value, { c }) => value + c, 0);
/** Kroki redukcji: które wyrazy są podobne, dodawanie współczynników, wynik. */
function reduceSteps(terms: Term[]): [string, string][] {
  const letters = [...new Set(terms.map(({ v }) => v))].sort((a, b) => Number(a === '') - Number(b === ''));
  const groups = letters.map((v) => ({ v, list: terms.filter((one) => one.v === v) }));
  return [
    ['Znajdź wyrazy podobne, razem ze znakami', `${groups.map(({ v, list }) => `${v ? `Z literą ${v}` : 'Bez litery'}: ${list.map(term).join(', ')}`).join('. ')}.`],
    ['Dodaj współczynniki', `${groups.filter(({ list }) => list.length > 1).map(({ v, list }) => `${v ? `Przy ${v}` : 'Bez litery'}: ${sum(list.map(({ c }) => t(c)))} = ${minus(total(list))}`).join('. ')}.`],
    ['Zapisz wynik', `${sum(reduceTerms(terms))}.`],
  ];
}
/** Każdy rodzaj wyrazu zostaje w wyniku, a liczby są nieduże. */
const niceResult = (terms: Term[], kinds: number) => { const result = reduceTerms(terms); return result.length === kinds && result.every(({ c }) => Math.abs(c) <= 20); };
const mixedUp = (list: Term[]) => list[0]!.c > 0 && list[0]!.v !== list[1]!.v;

export function l4Level1(seed: number): InputTask {
  const random = createRandom(seed), v = pick(random, ['x', 'a', 'n', 'y']);
  const terms = drawUntil(() => shuffle(random, [t(random.int(2, 9), v), t(signed(random, 9, 2), v), t(signed(random, 12)), t(signed(random, 12))]), (list) => niceResult(list, 2) && mixedUp(list), [t(3, v), t(5), t(4, v), t(-2)]);
  const result = reduceTerms(terms), [letter, free] = result as [Term, Term];
  return makeTask('wyrazenia-l4-1', seed, `Zredukuj wyrazy podobne: ${sum(terms)}`, [exprF(sum(result), 2, 'Wynik')], reduceSteps(terms), `Wynik ${sum(result)} to już koniec. ${term(letter)} i ${term(free)} nie są podobne, więc ich nie łączysz.`);
}

export function l4Level2(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS);
  const make = () => shuffle(random, [t(random.int(2, 9), p), t(coin(random) ? 1 : -1, p), t(signed(random, 9, 2), q), t(signed(random, 9, 2), q), t(signed(random, 12)), ...(coin(random) ? [t(signed(random, 12))] : [])]);
  const terms = drawUntil(make, (list) => niceResult(list, 3) && mixedUp(list), [t(5, p), t(-2, q), t(3), t(-1, p), t(6, q)]);
  const [big, one] = terms.filter(({ v }) => v === p).sort((a, b) => Math.abs(b.c) - Math.abs(a.c)) as [Term, Term];
  return makeTask('wyrazenia-l4-2', seed, `Zredukuj wyrazy podobne: ${sum(terms)}`, [exprF(sum(reduceTerms(terms)), 2, 'Wynik')], reduceSteps(terms),
    `Samo ${p} to 1${p}. Dlatego ${sum([big, one])} = ${term(t(big.c + one.c, p))}, a nie ${one.c < 0 ? big.c : term(big)}.`);
}

export function l4Level3(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS);
  const make = (): [Term, Bracket, Bracket] => [t(random.int(2, 9), p), { sign: -1, inside: [t(random.int(1, 9), p), t(signed(random, 9), q), t(signed(random, 9))] }, { sign: coin(random) ? 1 : -1, inside: [t(random.int(1, 9), q), t(signed(random, 12))] }];
  const parts = drawUntil<[Term, Bracket, Bracket]>(make, (list) => niceResult(opened(list), 3) && mistakeShows(list), [t(6, p), { sign: -1, inside: [t(2, p), t(-3, q), t(5)] }, { sign: 1, inside: [t(4, q), t(-1)] }]);
  const terms = opened(parts), { inside } = parts[1];
  return makeTask('wyrazenia-l4-3', seed, `Opuść nawiasy i zredukuj wyrazy podobne: ${show(parts)}`, [exprF(sum(reduceTerms(terms)), 3, 'Wynik', { almost: { value: sum(reduceTerms(onlyFirst(parts))), note: FIRST_ONLY } })], [
    ['Opuść nawiasy', `Minus przed nawiasem zmienia w nim wszystkie znaki, a plus niczego nie zmienia: ${sum(terms)}.`], ...reduceSteps(terms),
  ], `Zacznij od nawiasów. Po minusie ostatni wyraz z nawiasu (${sum(inside)}) to ${withSign(flip(inside[2]!))}, a nie ${withSign(inside[2]!)}.`);
}

const LEVELS = [[l1Level1, l1Level2, l1Level3], [l2Level1, l2Level2, l2Level3], [l3Level1, l3Level2, l3Level3], [l4Level1, l4Level2, l4Level3]];
export const algebraGenerators: Record<string, (seed: number) => InputTask> = Object.fromEntries(
  LEVELS.flatMap((levels, lesson) => levels.map((generator, level) => [`wyrazenia-l${lesson + 1}-${level + 1}`, generator])));

/** „Sprawdź się” w każdej lekcji: jedno zadanie ze stałymi liczbami. */
export const checks: InputTask[] = [
  makeTask('wyrazenia-l1-sprawdz', 0, 'Gra kosztuje 40 zł, a wysyłka całej paczki 12 zł. Ile złotych zapłacisz za x gier z wysyłką? Ile to jest dla x = 3?', [exprF('40x + 12', 1, 'Wyrażenie'), intF(132, 2, 'Dla x = 3')], [['Policz gry', 'x gier po 40 zł to 40x.'], ['Dodaj wysyłkę', 'Wysyłka jest jedna: 40x + 12.'], ['Wstaw x = 3', '40 · 3 + 12 = 132.']], 'Wysyłkę płacisz raz, więc 12 nie mnożysz przez x.'),
  makeTask('wyrazenia-l2-sprawdz', 0, `Wypisz po kolei wyrazy sumy ${sum([t(4, 'a'), t(-1, 'b'), t(6)])}. Jaki współczynnik stoi przy b?`, [exprF('4a', 0, 'Pierwszy wyraz', { short: true }), exprF('−b', 1, 'Drugi wyraz', { short: true, ...lostMinus(t(-1, 'b')) }), exprF('6', 2, 'Trzeci wyraz', { short: true }), intF(-1, 3, 'Współczynnik przy b')], [['Pierwszy wyraz', 'Na początku nie ma znaku, czyli jest plus. Wyraz to 4a.'], ['Drugi wyraz', 'Stoi przed nim minus. Wyraz to −b.'], ['Trzeci wyraz', 'Stoi przed nim plus. Wyraz to 6.'], ['Współczynnik przy b', '−b = −1 · b, więc współczynnik to −1.']], 'Drugi wyraz to −b, a nie b. Znak należy do wyrazu.'),
  openTask('wyrazenia-l3-sprawdz', 0, [t(9), { sign: -1, inside: [t(2, 'x'), t(-5)] }], [['Sprawdź na liczbie', 'Dla x = 4: 9 − (2 · 4 − 5) = 6 i 9 − 2 · 4 + 5 = 6. Zgadza się.']]),
  makeTask('wyrazenia-l4-sprawdz', 0, `Opuść nawias i zredukuj wyrazy podobne: ${show([t(6, 'a'), { sign: -1, inside: [t(2, 'a'), t(-5)] }, t(1)])}`, [exprF('4a + 6', 3, 'Wynik', { almost: { value: '4a − 4', note: FIRST_ONLY } })], [['Opuść nawias', `Przed nawiasem stoi minus, więc znaki się zmieniają: ${sum([t(6, 'a'), t(-2, 'a'), t(5), t(1)])}.`], ...reduceSteps([t(6, 'a'), t(-2, 'a'), t(5), t(1)])], '4a + 6 to już koniec. 4a i 6 nie są podobne, więc nie łączysz ich w 10a.'),
];
