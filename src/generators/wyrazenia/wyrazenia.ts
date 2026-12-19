// Dział „Wyrażenia algebraiczne” (klasy 7–8). Specyfikacja: docs/content.md, „Dział: Wyrażenia algebraiczne”.
import { bare, minus, next, reduceTerms, sameExpression, sum, term, type Term } from '../../lib/algebra';
import { plural } from '../../lib/fraction-words';
import { mark, markedSum } from '../../lib/marks';
import { PATTERNS, PATTERNS_2, patternSvg } from '../../lib/patterns';
import { createRandom, type RandomSource } from '../../lib/random';
import { variantOf } from '../../lib/task-queue';
import type { InputField, InputStep, InputTask } from '../input-task';
import { drawUntil, makeTask, pick } from '../potegi-lekcje/shared';
import { STORIES, STORIES_2 } from './opisy';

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
/** Kroki do przeklikiwania: [tytuł, wyjaśnienie, zapis na tym etapie]. */
const lines = (...list: [string, string, string][]): InputStep[] => list.map(([label, text, line]) => ({ label, text, line }));
const inBrackets = (n: number) => (n < 0 ? `(${minus(n)})` : String(n));

// ---- Lekcja 1: Od wzorków do wzorów ----
export function l1Level1(seed: number): InputTask {
  const random = createRandom(seed), v = pick(random, ['n', 'x', 'a']), a = random.int(2, 9), form = random.int(0, 2);
  const x = form === 2 ? -random.int(2, 6) : random.int(2, 9), b = form === 1 ? -random.int(1, 9) : random.int(1, 15);
  const tail = next(t(b));
  return { ...makeTask('wyrazenia-l1-1', seed, `Oblicz wartość wyrażenia ${sum([t(a, v), t(b)])} dla ${v} = ${minus(x)}.`, [intF(a * x + b, 2, 'Wartość')], [],
    x < 0 ? `Dodatnia razy ujemna daje wynik ujemny: ${a} · (${minus(x)}) = ${minus(a * x)}, a nie ${-a * x}.` : `${a}${v} to mnożenie. Dla ${v} = ${x} to ${a} · ${x} = ${a * x}, a nie ${a}${x}.`),
  steps: lines(
    ['Wstaw liczbę za literę', `${a}${v} to ${a} · ${v}, więc zamiast ${v} piszesz ${inBrackets(x)}.`, `${a} · ${mark(1, inBrackets(x))}${tail}`],
    ['Najpierw mnożenie', `${a} · ${inBrackets(x)} = ${minus(a * x)}.`, `${mark(1, minus(a * x))}${tail}`],
    [b < 0 ? 'Potem odejmowanie' : 'Potem dodawanie', `${minus(a * x)}${tail} = ${minus(a * x + b)}.`, minus(a * x + b)],
  ) };
}

/** Tyle jest różnych historii i wzorków. Nie powtarzają się, dopóki uczeń nie zobaczy wszystkich (lib/task-queue.ts). */
export const algebraPools: Record<string, number> = { 'wyrazenia-l1-2': STORIES.length, 'wyrazenia-l1-3': PATTERNS.length };
const fromPool = <T>(seed: number, first: T[], second: T[]): T => { const v = variantOf(seed, first.length); return (v.second ? second : first)[v.index]!; };

export function l1Level2(seed: number): InputTask {
  const { prompt, answer, steps, hint, almost } = fromPool(seed, STORIES, STORIES_2)(createRandom(seed));
  return { ...makeTask('wyrazenia-l1-2', seed, prompt, [exprF(answer, steps.length - 1, 'Wyrażenie', almost ? { almost } : {})], [], hint), steps };
}

const THINGS: Record<string, [string, string, string]> = { zapałek: ['zapałka', 'zapałki', 'zapałek'], kropek: ['kropka', 'kropki', 'kropek'], krzeseł: ['krzesło', 'krzesła', 'krzeseł'] };
export function l1Level3(seed: number): InputTask {
  const p = fromPool(seed, PATTERNS, PATTERNS_2), { a, b, things } = p, n = createRandom(seed).int(5, 30), f = (k: number) => a * k + b, rule = sum([t(a, 'n'), t(b)]);
  const grows = `${plural(a, 'Przybywa', 'Przybywają', 'Przybywa')} ${a} ${plural(a, ...THINGS[things]!)}`, plus = mark(1, `+ ${a}`);
  const diff = b > 0 ? `Brakuje ${b}, więc dodajesz ${b}.` : `To o ${-b} za dużo, więc odejmujesz ${-b}.`;
  const wrong = `Dla figury 2 daje ${2 + a}, a na rysunku jest ${f(2)}.`;
  return { ...makeTask('wyrazenia-l1-3', seed, `${p.intro} Ile ${things} ma figura numer n? Ile ${things} ma figura numer ${n}?`, [
    exprF(rule, 2, 'Wzór dla figury n', b === 1 ? { almost: { value: `n + ${a}`, note: `Wzór n + ${a} pasuje tylko do figury 1. ${wrong}` } } : {}),
    intF(f(n), 3, `Figura numer ${n}`),
  ], [], `${grows}, ale wzór to nie n + ${a}. Sprawdź na figurze 2: 2 + ${a} = ${2 + a}, a ${things} jest ${f(2)}.`),
  steps: lines(
    ['Policz pierwsze figury', `Tyle ${things} mają po kolei figury 1, 2 i 3.`, `${f(1)}, ${f(2)}, ${f(3)}`],
    ['Sprawdź, ile przybywa', `Za każdym razem przybywa tyle samo: ${a}. W figurze n jest więc n razy po ${a}, czyli ${a}n.`, `${f(1)} ${plus} → ${f(2)} ${plus} → ${f(3)}`],
    ['Dopasuj resztę', `Dla n = 1 samo ${a}n daje ${a}, a na rysunku jest ${f(1)}. ${diff}`, `${mark(1, `${a}n`)}${next(t(b))}`],
    [`Wstaw n = ${n}`, `${a} · ${n}${next(t(b))} = ${f(n)}.`, `${a} · ${mark(1, String(n))}${next(t(b))} = ${f(n)}`],
  ), picture: patternSvg(p) };
}

// ---- Lekcja 2: Suma algebraiczna i jej wyrazy ----
const LETTERS: [string, string][] = [['x', 'y'], ['a', 'b'], ['m', 'n'], ['x', 'z']];
const ORDER = ['Pierwszy', 'Drugi', 'Trzeci', 'Czwarty'];
/** Kolor ramki wyrazu według kolejności w sumie. */
const byPlace = (_: Term, index: number) => index + 1;
const NEW_TERM: [string, string] = ['Podziel sumę na wyrazy', 'Nowy wyraz zaczyna się przy każdym + albo −. Znak należy do wyrazu, który stoi za nim.'];
const termSteps = (terms: Term[]): [string, string][] => terms.map((one, i) => [`${ORDER[i]} wyraz`, i === 0 && one.c > 0 ? `Na początku nie ma znaku, czyli jest plus. Wyraz to ${mark(1, term(one))}.` : `Stoi przed nim ${one.c < 0 ? 'minus' : 'plus'}. Wyraz to ${mark(i + 1, term(one))}.`]);
const lostMinus = (one: Term) => one.c < 0 ? { almost: { value: bare(one), note: `Zgubiony minus. Znak należy do wyrazu, więc to nie jest ${bare(one)}.` } } : {};

export function l2Level1(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS), four = coin(random);
  const terms = drawUntil(() => shuffle(random, [t(signed(random, 9, 2), p), t(signed(random, 9), q), t(signed(random, 12)), ...(four ? [t(signed(random, 9, 2), p + q)] : [])]), (list) => list.slice(1).some(({ c }) => c < 0), [t(3, p), t(-5, q), t(2)]);
  const lost = terms.findIndex(({ c }, i) => i > 0 && c < 0), one = terms[lost]!;
  return { ...makeTask('wyrazenia-l2-1', seed, `Wypisz wyrazy sumy ${sum(terms)}.`, terms.map((item, i) => exprF(term(item), i + 1, 'Wyraz', { short: true, ...lostMinus(item) })), [NEW_TERM, ...termSteps(terms)],
    `W tej sumie jest wyraz ${term(one)}, a nie ${bare(one)}. Znak należy do wyrazu.`),
  markedPrompt: `Wypisz wyrazy sumy ${markedSum(terms, byPlace)}.`, anyOrder: terms.map((_, i) => i), hintField: lost };
}

export function l2Level2(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS), unit = coin(random) ? 1 : -1, other = signed(random, 12, 2), free = signed(random, 15), swap = coin(random);
  const first = t(swap ? other : unit, p), second = t(swap ? unit : other, q), hidden = swap ? second : first;
  const why = (one: Term, color: number) => `Wyraz to ${mark(color, term(one))}, ${Math.abs(one.c) === 1 ? `czyli ${minus(one.c)} · ${one.v}, ` : ''}więc współczynnik to ${minus(one.c)}.`;
  const terms = shuffle(random, [first, second, t(free)]);
  return { ...makeTask('wyrazenia-l2-2', seed, `Podaj współczynniki i wyraz wolny w sumie ${sum(terms)}.`, [intF(first.c, 0, `Współczynnik przy ${p}`), intF(second.c, 1, `Współczynnik przy ${q}`), intF(free, 2, 'Wyraz wolny')], [
    [`Znajdź wyraz z literą ${p}`, why(first, 1)], [`Znajdź wyraz z literą ${q}`, why(second, 2)], ['Znajdź wyraz bez litery', `To ${mark(3, minus(free))}, razem ze znakiem.`],
  ], `Przed ${hidden.v} nie stoi żadna liczba, więc współczynnik wynosi ${minus(hidden.c)}: ${term(hidden)} = ${minus(hidden.c)} · ${hidden.v}.`),
  markedPrompt: `Podaj współczynniki i wyraz wolny w sumie ${markedSum(terms, (one) => (one.v === p ? 1 : one.v === q ? 2 : 3))}.` };
}

export function l2Level3(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS), mixed = coin(random), v = mixed ? p + q : p, trap = mixed ? p : p + q;
  const main = random.int(2, 9), [c1, c2] = drawUntil((): [number, number] => [signed(random, 9), signed(random, 9)], ([x, y]) => x !== y && x !== main && y !== main, [-1, main + 1]);
  const rest = shuffle(random, [t(c1, v), t(c2, v), t(main, trap), t(signed(random, 9, 2), q), t(signed(random, 9))]);
  const terms = [t(main, v), ...rest], found = rest.filter((one) => one.v === v);
  const ask = (text: string, like: string) => `W sumie ${text} znajdź dwa wyrazy podobne do ${like}. Wypisz je ze znakami.`;
  return { ...makeTask('wyrazenia-l2-3', seed, ask(sum(terms), `${main}${v}`), found.map((one) => exprF(term(one), 1, 'Znaleziony wyraz', { short: true, ...lostMinus(one) })), [
    ['Popatrz na litery', `W wyrazie ${main}${v} ${v.length > 1 ? `są litery ${v}` : `jest litera ${v}`}. Szukasz wyrazów, które mają dokładnie to samo po liczbie.`],
    ['Wypisz je ze znakami', `${found.map((one) => mark(1, term(one))).join(' oraz ')}.`],
    ['Do czego to służy', `Podobne wyrazy możesz potem dodać do siebie: ${sum([t(main, v), ...found])} = ${sum(reduceTerms([t(main, v), ...found]))}. Tego nauczysz się w lekcji 4.`],
  ], `Porównuj litery, a nie liczby. ${main}${trap} ma tę samą liczbę, ale inne litery, więc nie jest podobny do ${main}${v}.`),
  markedPrompt: ask(markedSum(terms, (one) => (one.v === v ? 1 : 0)), mark(1, `${main}${v}`)), anyOrder: [0, 1] };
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

/** Działanie, w którym pierwsze `done` nawiasów jest już opuszczonych. Każdy nawias ma swój kolor, także po opuszczeniu. */
function coloredState(parts: Part[], done: number): string {
  let color = 0;
  return parts.map((part, i) => {
    if (!isBracket(part)) return (i ? next(part) : term(part)).trim();
    color++;
    if (color > done) return mark(color, showBracket(part, i === 0).trim());
    return opened([part]).map((one, k) => mark(color, (i + k ? next(one) : term(one)).trim())).join(' ');
  }).join(' ');
}
/** Kroki: pokaż nawiasy, potem opuszczaj po jednym. */
const openSteps = (parts: Part[]): InputStep[] => {
  const brackets = parts.filter(isBracket);
  return lines(['Popatrz na znak przed nawiasem', brackets.length > 1 ? 'Każdy nawias ma swój kolor. Opuszczasz je po kolei i patrzysz tylko na znak przed danym nawiasem.' : `Przed nawiasem stoi ${brackets[0]!.sign < 0 ? 'minus' : 'plus'}.`, coloredState(parts, 0)],
    ...brackets.map((part, i): [string, string, string] => [...bracketStep(part), coloredState(parts, i + 1)]));
};

function openTask(type: string, seed: number, parts: Part[], extra: [string, string][] = []): InputTask {
  const brackets = parts.filter(isBracket), negative = brackets.find(({ sign }) => sign < 0), answer = sum(opened(parts));
  return { ...makeTask(type, seed, `Opuść ${brackets.length > 1 ? 'nawiasy' : 'nawias'}: ${show(parts)}`, [exprF(answer, brackets.length + 1, 'Bez nawiasów', { open: true, ...(negative ? { almost: { value: sum(onlyFirst(parts)), note: FIRST_ONLY } } : {}) })], [],
    negative ? `Minus zmienia znak każdego wyrazu w nawiasie (${sum(negative.inside)}). Jego drugi wyraz to teraz ${withSign(flip(negative.inside[1]!))}, a nie ${withSign(negative.inside[1]!)}.` : 'Gdy przed nawiasem stoi plus, znaki w nawiasie się nie zmieniają. Zmienia je tylko minus.'),
  steps: [...openSteps(parts), ...lines(['Zapisz wynik', 'Nie ma już nawiasów, więc to koniec.', answer]), ...extra.map(([label, text]) => ({ label, text }))] };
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
/** Kroki redukcji: podobne w jednym kolorze, ustawione obok siebie, dodane. */
function reduceSteps(terms: Term[]): InputStep[] {
  const letters = [...new Set(terms.map(({ v }) => v))].sort((a, b) => Number(a === '') - Number(b === ''));
  const groups = letters.map((v) => ({ v, list: terms.filter((one) => one.v === v) })), color = ({ v }: Term) => letters.indexOf(v) + 1;
  const ordered = groups.flatMap(({ list }) => list);
  const move = ordered.every((one, i) => one === terms[i]) ? 'W tym przykładzie podobne wyrazy stoją już obok siebie, więc nic nie przesuwasz.'
    : 'Przesuwasz każdy wyraz razem z jego znakiem. Wartość się nie zmienia.';
  return lines(
    ['Znajdź wyrazy podobne, razem ze znakami', `Ten sam kolor to wyrazy podobne. ${groups.map(({ v, list }) => `${v ? `Z literą ${v}` : 'Bez litery'}: ${list.map(term).join(', ')}`).join('. ')}.`, markedSum(terms, color)],
    ['Ustaw podobne obok siebie', move, markedSum(ordered, color)],
    ['Dodaj współczynniki', `${groups.filter(({ list }) => list.length > 1).map(({ v, list }) => `${v ? `Przy ${v}` : 'Bez litery'}: ${sum(list.map(({ c }) => t(c)))} = ${minus(total(list))}`).join('. ')}.`, markedSum(reduceTerms(terms), color)],
  );
}
/** Najpierw nawiasy, potem redukcja. Dwa pola: zapis bez nawiasów i wynik. */
function openAndReduce(type: string, seed: number, parts: Part[], hint: string): InputTask {
  const terms = opened(parts), result = sum(reduceTerms(terms)), count = parts.filter(isBracket).length, shows = mistakeShows(parts);
  const almost = (value: string) => (shows ? { almost: { value, note: FIRST_ONLY } } : {}), steps = [...openSteps(parts), ...reduceSteps(terms)];
  return { ...makeTask(type, seed, `Opuść ${count > 1 ? 'nawiasy' : 'nawias'} i zredukuj wyrazy podobne: ${show(parts)}`, [
    exprF(sum(terms), count, count > 1 ? 'Po opuszczeniu nawiasów' : 'Po opuszczeniu nawiasu', { open: true, ...almost(sum(onlyFirst(parts))) }),
    exprF(result, steps.length - 1, 'Wynik', almost(sum(reduceTerms(onlyFirst(parts))))),
  ], [], hint), steps };
}
/** Każdy rodzaj wyrazu zostaje w wyniku, a liczby są nieduże. */
const niceResult = (terms: Term[], kinds: number) => { const result = reduceTerms(terms); return result.length === kinds && result.every(({ c }) => Math.abs(c) <= 20); };
const mixedUp = (list: Term[]) => list[0]!.c > 0 && list[0]!.v !== list[1]!.v;

export function l4Level1(seed: number): InputTask {
  const random = createRandom(seed), v = pick(random, ['x', 'a', 'n', 'y']);
  const terms = drawUntil(() => shuffle(random, [t(random.int(2, 9), v), t(signed(random, 9, 2), v), t(signed(random, 12)), t(signed(random, 12))]), (list) => niceResult(list, 2) && mixedUp(list), [t(3, v), t(5), t(4, v), t(-2)]);
  const result = reduceTerms(terms), [letter, free] = result as [Term, Term];
  return { ...makeTask('wyrazenia-l4-1', seed, `Zredukuj wyrazy podobne: ${sum(terms)}`, [exprF(sum(result), 2, 'Wynik')], [], `Wynik ${sum(result)} to już koniec. ${term(letter)} i ${term(free)} nie są podobne, więc ich nie łączysz.`), steps: reduceSteps(terms) };
}

export function l4Level2(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS), other = coin(random) ? q : '', four = random.int(0, 2) > 0;
  const make = (): Part[] => [t(random.int(2, 9), p), { sign: random.int(0, 3) ? -1 : 1, inside: [t(random.int(1, 9), p), t(signed(random, 9), other)] }, ...(four ? [t(signed(random, 12), other)] : [])];
  const parts = drawUntil<Part[]>(make, (list) => niceResult(opened(list), 2) && (mistakeShows(list) || (list[1] as Bracket).sign > 0), [t(8, p), { sign: -1, inside: [t(3, p), t(-2, other)] }, t(5, other)]);
  const { sign, inside } = parts[1] as Bracket, [letter, rest] = reduceTerms(opened(parts)) as [Term, Term];
  return openAndReduce('wyrazenia-l4-2', seed, parts, sign < 0
    ? `Zacznij od nawiasu. Po minusie drugi wyraz z nawiasu to ${withSign(flip(inside[1]!))}, a nie ${withSign(inside[1]!)}.`
    : `Wynik ${sum([letter, rest])} to już koniec. ${term(letter)} i ${term(rest)} nie są podobne, więc ich nie łączysz.`);
}

export function l4Level3(seed: number): InputTask {
  const random = createRandom(seed), [p, q] = pick(random, LETTERS);
  const make = (): [Term, Bracket, Bracket] => [t(random.int(2, 9), p), { sign: -1, inside: [t(random.int(1, 9), p), t(signed(random, 9), q), t(signed(random, 9))] }, { sign: coin(random) ? 1 : -1, inside: [t(random.int(1, 9), q), t(signed(random, 12))] }];
  const parts = drawUntil<[Term, Bracket, Bracket]>(make, (list) => niceResult(opened(list), 3) && mistakeShows(list), [t(6, p), { sign: -1, inside: [t(2, p), t(-3, q), t(5)] }, { sign: 1, inside: [t(4, q), t(-1)] }]);
  const { inside } = parts[1];
  return openAndReduce('wyrazenia-l4-3', seed, parts, `Zacznij od nawiasów. Po minusie ostatni wyraz z nawiasu (${sum(inside)}) to ${withSign(flip(inside[2]!))}, a nie ${withSign(inside[2]!)}.`);
}

const LEVELS = [[l1Level1, l1Level2, l1Level3], [l2Level1, l2Level2, l2Level3], [l3Level1, l3Level2, l3Level3], [l4Level1, l4Level2, l4Level3]];
export const algebraGenerators: Record<string, (seed: number) => InputTask> = Object.fromEntries(
  LEVELS.flatMap((levels, lesson) => levels.map((generator, level) => [`wyrazenia-l${lesson + 1}-${level + 1}`, generator])));

const CHECK_2 = [t(4, 'a'), t(-1, 'b'), t(6)];
/** „Sprawdź się” w każdej lekcji: jedno zadanie ze stałymi liczbami. */
export const checks: InputTask[] = [
  { ...makeTask('wyrazenia-l1-sprawdz', 0, 'Gra kosztuje 40 zł, a wysyłka całej paczki 12 zł. Ile złotych zapłacisz za x gier z wysyłką? Ile to jest dla x = 3?', [exprF('40x + 12', 1, 'Wyrażenie'), intF(132, 3, 'Dla x = 3')], [], 'Wysyłkę płacisz raz, więc 12 nie mnożysz przez x.'),
    steps: lines(['Policz gry', 'x gier po 40 zł to 40 · x, czyli 40x.', '[k1|40x]'], ['Dodaj wysyłkę', 'Wysyłka jest jedna, więc dodajesz 12.', '[k1|40x] [k2|+ 12]'], ['Wstaw x = 3', 'Zamiast x piszesz 3.', '40 · [k1|3] + 12'], ['Policz, najpierw mnożenie', '40 · 3 = 120, a 120 + 12 = 132.', '[k1|120] + 12 = 132']) },
  { ...makeTask('wyrazenia-l2-sprawdz', 0, `Wypisz wyrazy sumy ${sum(CHECK_2)}. Jaki współczynnik stoi przy b?`, [...CHECK_2.map((one, i) => exprF(term(one), i + 1, 'Wyraz', { short: true, ...lostMinus(one) })), intF(-1, 4, 'Współczynnik przy b')], [NEW_TERM, ...termSteps(CHECK_2), ['Współczynnik przy b', '−b = −1 · b, więc współczynnik to −1.']], 'W tej sumie jest wyraz −b, a nie b. Znak należy do wyrazu.'),
    markedPrompt: `Wypisz wyrazy sumy ${markedSum(CHECK_2, byPlace)}. Jaki współczynnik stoi przy b?`, anyOrder: [0, 1, 2], hintField: 1 },
  openTask('wyrazenia-l3-sprawdz', 0, [t(9), { sign: -1, inside: [t(2, 'x'), t(-5)] }], [['Sprawdź na liczbie', 'Dla x = 4: 9 − (2 · 4 − 5) = 6 i 9 − 2 · 4 + 5 = 6. Zgadza się.']]),
  openAndReduce('wyrazenia-l4-sprawdz', 0, [t(6, 'a'), { sign: -1, inside: [t(2, 'a'), t(-5)] }, t(1)], '4a + 6 to już koniec. 4a i 6 nie są podobne, więc nie łączysz ich w 10a.'),
];
