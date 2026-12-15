// Dział „Procenty” (klasy 4–8). Specyfikacja: docs/content.md, „Dział: Procenty”.
// Liczby losowane tak, żeby wynik był całkowity albo miał najwyżej 2 cyfry po przecinku (grosze).
import { decimalText, normalizeDecimal } from '../../lib/decimal';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputField, InputTask } from '../input-task';
import { drawUntil, fr, makeTask, pick } from '../potegi-lekcje/shared';
import { reduce } from '../ulamki-lekcje/shared';

/** Setne części jako tekst z przecinkiem: 1250 → „12,5”. */
export const hund = (units: number) => decimalText(normalizeDecimal({ units, places: 2 }));
/** Kwota w groszach: 420 → „4,20 zł”, 400 → „4 zł”. */
export const zl = (cents: number) => `${cents % 100 ? `${Math.floor(cents / 100)},${String(cents % 100).padStart(2, '0')}` : cents / 100} zł`;
const money = (cents: number) => (cents % 100 ? `${Math.floor(cents / 100)},${String(cents % 100).padStart(2, '0')}` : String(cents / 100));
const numF = (answer: number, step: number, label = 'Wynik'): InputField => ({ kind: 'num', label, answer, step });
const pctF = (hundredths: number, step: number, label = 'Procent (%)'): InputField => hundredths % 100 ? { kind: 'dec', label, answer: hund(hundredths), step } : numF(hundredths / 100, step, label);
const decF = (hundredths: number, step: number, label = 'Wynik'): InputField => ({ kind: 'dec', label, answer: hund(hundredths), step });
/** Dziesięciotysięczne: 1250 → „0,125”. */
const dec4 = (units: number) => decimalText(normalizeDecimal({ units, places: 4 }));
const zlF = (cents: number, step: number, label = 'Kwota (zł)'): InputField => ({ kind: 'dec', label, answer: hund(cents), step });
const PCT_NOTE = 'Wpisz samą liczbę, bez znaku %.';
const PEOPLE: [string, boolean][] = [['Ola', true], ['Tomek', false], ['Kasia', true], ['Kuba', false], ['Zosia', true], ['Bartek', false]];
const coin = (random: RandomSource) => random.int(0, 1) === 0;

// ---- Lekcja 1: Procenty i ułamki ----
export function l1Level1(seed: number): InputTask {
  const type = 'procenty-l1-1', random = createRandom(seed), p = drawUntil(() => random.int(1, 99), (v) => v % 10 !== 0, 37);
  if (coin(random)) return makeTask(type, seed, `Zapisz ${p}% jako ułamek dziesiętny.`, [decF(p, 1, 'Ułamek dziesiętny')], [
    ['Zapisz jako setne', `${p}% to ${p} setnych, czyli ${fr(p, 100)}.`],
    ['Zamień na ułamek dziesiętny', `${fr(p, 100)} = ${hund(p)}.`],
  ], p < 10 ? `${p}% to ${hund(p)}, a nie 0,${p}. Setne części to dwie cyfry po przecinku, więc przed ${p} stoi zero.` : `Procent to setna część, więc po przecinku są dwie cyfry: ${p}% = ${hund(p)}.`);
  return makeTask(type, seed, `Zapisz ${hund(p)} w procentach. ${PCT_NOTE}`, [pctF(p * 100, 1)], [
    ['Odczytaj setne', `${hund(p)} to ${p} setnych, czyli ${fr(p, 100)}.`],
    ['Zapisz procent', `${fr(p, 100)} = ${p}%.`],
  ], `Żeby zamienić ułamek dziesiętny na procenty, mnożysz przez 100: ${hund(p)} · 100 = ${p}.`);
}

const NICE: [number, number][] = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [7, 20], [9, 20], [11, 20], [1, 25], [3, 25], [6, 25], [12, 25], [1, 50], [7, 50], [3, 50]];
export function l1Level2(seed: number): InputTask {
  const type = 'procenty-l1-2', random = createRandom(seed), [n, d] = pick(random, NICE), k = 100 / d, p = n * k;
  if (coin(random)) return makeTask(type, seed, `Zapisz ${p}% jako ułamek zwykły nieskracalny.`, [{ kind: 'frac', label: 'Ułamek', answer: [n, d], step: 2 }], [
    ['Zapisz jako setne', `${p}% = ${fr(p, 100)}.`],
    ['Skróć ułamek', `Licznik i mianownik dzielisz przez ${k}: ${fr(p, 100)} = ${fr(n, d)}.`],
  ], `${fr(p, 100)} to dobra wartość, ale polecenie każe skrócić. ${p} i 100 dzielą się przez ${k}.`);
  return makeTask(type, seed, `Zapisz ${fr(n, d)} w procentach. ${PCT_NOTE}`, [pctF(p * 100, 2)], [
    ['Rozszerz do mianownika 100', `100 : ${d} = ${k}, więc ${fr(n, d)} = ${fr(n * k, 100)}.`],
    ['Zapisz procent', `${fr(p, 100)} = ${p}%.`],
  ], `${fr(n, d)} to nie ${n}%. Procent mówi, ile części ze 100, więc najpierw rozszerzasz ułamek do mianownika 100.`);
}

export function l1Level3(seed: number): InputTask {
  const type = 'procenty-l1-3', random = createRandom(seed), form = random.int(0, 2);
  if (form === 0) {
    const [n, d] = pick(random, [[1, 8], [3, 8], [5, 8], [7, 8], [1, 40], [3, 40], [1, 16], [3, 16]] as [number, number][]), h = n * 10000 / d;
    return makeTask(type, seed, `Zapisz ${fr(n, d)} w procentach. ${PCT_NOTE}`, [pctF(h, 2)], [
      ['Podziel licznik przez mianownik', `${n} : ${d} = ${dec4(h)}.`],
      ['Pomnóż przez 100', `${dec4(h)} · 100 = ${hund(h)}, więc ${fr(n, d)} = ${hund(h)}%.`],
    ], `Mianownika ${d} nie rozszerzysz do 100 liczbą całkowitą, więc dzielisz licznik przez mianownik. Procent może mieć przecinek.`);
  }
  const p = form === 1 ? pick(random, [110, 120, 125, 150, 175, 200, 230, 250, 300]) : pick(random, [5, 25, 75]) / 10;
  const h = p * 100;
  return makeTask(type, seed, `Zapisz ${hund(h)}% jako liczbę dziesiętną.`, [{ kind: 'dec', label: 'Liczba', answer: dec4(h), step: 1 }], [
    ['Podziel przez 100', `${hund(h)}% = ${hund(h)} : 100 = ${dec4(h)}.`],
  ], form === 1 ? `100% to cała liczba, czyli 1. Więcej niż 100% to więcej niż 1: ${hund(h)}% = ${dec4(h)}.` : `${hund(h)}% to mniej niż 1%, więc wynik jest mniejszy od 0,01: ${dec4(h)}.`);
}

// ---- Lekcja 2: Jaki to procent? ----
function whatPercent(random: RandomSource, totals: number[], integer: boolean) {
  const whole = pick(random, totals);
  const part = drawUntil(() => random.int(1, whole - 1), (b) => (integer ? (b * 100) % whole === 0 : (b * 10000) % whole === 0 && (b * 100) % whole !== 0), 1);
  return { whole, part, h: (part * 10000) / whole };
}
const percentSteps = (part: number, whole: number, h: number): [string, string][] => {
  const [n, d] = reduce(part, whole);
  return [
    ['Zapisz jako ułamek', `${part} z ${whole} to ${fr(part, whole)}${n !== part ? ` = ${fr(n, d)}` : ''}.`],
    ['Zamień na procenty', `${fr(n, d)} · 100% = ${hund(h)}%.`],
  ];
};
export function l2Level1(seed: number): InputTask {
  const type = 'procenty-l2-1', random = createRandom(seed), { whole, part, h } = whatPercent(random, [10, 20, 25, 50, 100, 200], true);
  return makeTask(type, seed, `Jakim procentem liczby ${whole} jest liczba ${part}? ${PCT_NOTE}`, [pctF(h, 2)], percentSteps(part, whole, h),
    `Ułamek zapisujesz jako „ile z ilu”: ${part} na górze, ${whole} na dole. Odwrotnie wyjdzie ${fr(whole, part)}, a to więcej niż 1.`);
}
const SCENES: [string, string][] = [
  ['W klasie jest {W} uczniów. {P} z nich ma psa. Jaki procent uczniów ma psa?', 'uczniów'],
  ['{N} rozwiązał{a} {P} z {W} zadań na sprawdzianie. Jaki procent zadań rozwiązał{a}?', 'zadań'],
  ['W sadzie rośnie {W} drzew. {P} z nich to jabłonie. Jaki procent drzew to jabłonie?', 'drzew'],
  ['Na wycieczkę zapisało się {P} z {W} uczniów szkoły. Jaki procent uczniów jedzie na wycieczkę?', 'uczniów'],
];
const scene = (random: RandomSource, part: number, whole: number) => {
  const [name, she] = pick(random, PEOPLE), [text] = pick(random, SCENES);
  return text.replace('{W}', String(whole)).replace('{P}', String(part)).replace('{N}', name).replace(/\{a\}/g, she ? 'a' : '');
};
export function l2Level2(seed: number): InputTask {
  const type = 'procenty-l2-2', random = createRandom(seed), { whole, part, h } = whatPercent(random, [20, 25, 40, 50, 80, 200, 250, 400, 500], true);
  return makeTask(type, seed, `${scene(random, part, whole)} ${PCT_NOTE}`, [pctF(h, 2)], percentSteps(part, whole, h),
    `W mianowniku stoi wszystko, czyli ${whole}, a w liczniku część, czyli ${part}.`);
}
export function l2Level3(seed: number): InputTask {
  const type = 'procenty-l2-3', random = createRandom(seed);
  if (coin(random)) {
    const { whole, part, h } = whatPercent(random, [8, 16, 40, 80, 160, 200, 400], false);
    return makeTask(type, seed, `${scene(random, part, whole)} ${PCT_NOTE}`, [pctF(h, 2)], percentSteps(part, whole, h),
      `Wynik nie musi być liczbą całkowitą. ${fr(part, whole)} · 100% = ${hund(h)}%.`);
  }
  const whole = pick(random, [20, 40, 50, 80]), part = whole + pick(random, [5, 10, 20, 25, 40, 50].filter((v) => (v * 100) % whole === 0 && v < whole)), h = part * 10000 / whole;
  return makeTask(type, seed, `Ala miała w planie przeczytać ${whole} stron. Przeczytała ${part} stron. Jakim procentem planu jest to, co przeczytała? ${PCT_NOTE}`, [pctF(h, 2)], percentSteps(part, whole, h),
    `Ala przeczytała więcej niż plan, więc wynik jest większy niż 100%. Cały plan to 100%.`);
}

// ---- Lekcja 3: Procent danej liczby ----
const ofSteps = (p: number, a: number, cents = false): [string, string][] => {
  const v = (p * a) / 100, show = (x: number) => (cents ? money(Math.round(x * 100)) : hund(Math.round(x * 100)));
  return [
    ['Zamień procent na ułamek', `${p}% = ${fr(p, 100)}.`],
    ['Pomnóż', `${fr(p, 100)} · ${cents ? money(a * 100) : a} = ${show(v)}${cents ? ' zł' : ''}.`],
  ];
};
export function l3Level1(seed: number): InputTask {
  const type = 'procenty-l3-1', random = createRandom(seed), p = pick(random, [1, 10, 20, 25, 50]), a = pick(random, [20, 40, 60, 80, 100, 120, 200, 300, 400, 500, 600, 800]);
  const quick: Record<number, string> = { 1: `1% to setna część, więc dzielisz przez 100, czyli ${a} : 100 = ${hund(a)}.`, 10: `10% to dziesiąta część, więc dzielisz przez 10, czyli ${a} : 10 = ${hund(a * 10)}.`, 20: `20% to piąta część, więc dzielisz przez 5, czyli ${a} : 5 = ${hund(a * 20)}.`, 25: `25% to ćwiartka, więc dzielisz przez 4, czyli ${a} : 4 = ${hund(a * 25)}.`, 50: `50% to połowa, więc dzielisz przez 2, czyli ${a} : 2 = ${hund(a * 50)}.` };
  return makeTask(type, seed, `Oblicz ${p}% liczby ${a}.`, [(a * p) % 100 ? decF(a * p, 1) : numF((a * p) / 100, 1)], [['Policz szybko', quick[p]!]],
    `Procent liczby to nie odejmowanie. ${p}% z ${a} to część liczby ${a}, a nie ${a} − ${p}.`);
}
export function l3Level2(seed: number): InputTask {
  const type = 'procenty-l3-2', random = createRandom(seed), p = drawUntil(() => random.int(1, 19) * 5, (v) => ![10, 20, 25, 50].includes(v), 35), a = random.int(1, 20) * 20;
  return makeTask(type, seed, `Oblicz ${p}% liczby ${a}.`, [(a * p) % 100 ? decF(a * p, 2) : numF((a * p) / 100, 2)], [
    ['Policz 1%', `1% liczby ${a} to ${a} : 100 = ${hund(a)}.`],
    ['Pomnóż przez ' + p, `${hund(a)} · ${p} = ${hund(a * p)}.`],
  ], `Gdy procent nie jest „okrągły”, licz przez 1%: najpierw dzielisz przez 100, potem mnożysz przez ${p}.`);
}
export function l3Level3(seed: number): InputTask {
  const type = 'procenty-l3-3', random = createRandom(seed), [name, she] = pick(random, PEOPLE);
  const form = random.int(0, 2);
  if (form === 0) {
    const price = random.int(4, 60) * 5, p = pick(random, [5, 10, 15, 20, 30, 35, 40]);
    return makeTask(type, seed, `Kurtka kosztuje ${price} zł. W sklepie jest rabat ${p}%. Ile złotych wynosi rabat?`, [zlF(price * p, 2)], ofSteps(p, price, true),
      `Pytanie jest o sam rabat, czyli ${p}% ceny, a nie o cenę po rabacie.`);
  }
  if (form === 1) {
    const pocket = random.int(4, 30) * 10, p = pick(random, [10, 15, 20, 25, 30, 40]);
    return makeTask(type, seed, `${name} dostał${she ? 'a' : ''} ${pocket} zł kieszonkowego i ${p}% odłożył${she ? 'a' : ''} do skarbonki. Ile złotych odłożył${she ? 'a' : ''}?`, [zlF(pocket * p, 2)], ofSteps(p, pocket, true),
      `Liczysz ${p}% z ${pocket} zł: ${fr(p, 100)} · ${pocket}. Wynik musi być mniejszy niż ${pocket} zł.`);
  }
  const total = pick(random, [300, 400, 500, 600, 800, 1200]), p = pick(random, [12, 15, 24, 35, 45, 64]);
  return makeTask(type, seed, `W szkole jest ${total} uczniów. ${p}% z nich dojeżdża autobusem. Ilu uczniów dojeżdża autobusem?`, [numF((total * p) / 100, 2, 'Uczniów')], ofSteps(p, total),
    `${p}% to nie ${p} uczniów. To ${p} z każdych 100, a uczniów jest ${total}.`);
}

// ---- Lekcja 4: Podwyżki i obniżki ----
export function l4Level1(seed: number): InputTask {
  const type = 'procenty-l4-1', random = createRandom(seed), up = coin(random), p = pick(random, [10, 20, 25, 50]), price = random.int(2, 30) * 20, change = (price * p) / 100, after = up ? price + change : price - change;
  return makeTask(type, seed, `Rower kosztował ${price} zł. Cenę ${up ? 'podniesiono' : 'obniżono'} o ${p}%. Ile kosztuje teraz?`, [zlF(after * 100, 2, 'Nowa cena (zł)')], [
    [`Policz ${up ? 'podwyżkę' : 'obniżkę'}`, `${p}% z ${price} zł to ${fr(p, 100)} · ${price} = ${change} zł.`],
    [up ? 'Dodaj' : 'Odejmij', `${price} ${up ? '+' : '−'} ${change} = ${after} zł.`],
  ], `„O ${p}%” znaczy, że cena zmienia się o ${p}% ceny, czyli o ${change} zł, a nie o ${p} zł.`);
}
export function l4Level2(seed: number): InputTask {
  const type = 'procenty-l4-2', random = createRandom(seed), up = coin(random), p = drawUntil(() => random.int(1, 9) * 5, (v) => ![10, 20, 25].includes(v), 15), price = random.int(10, 200) * 2;
  const newPct = up ? 100 + p : 100 - p, cents = price * newPct;
  return makeTask(type, seed, `Gra kosztowała ${price} zł. Cenę ${up ? 'podniesiono' : 'obniżono'} o ${p}%. Ile kosztuje teraz? Policz od razu, jakim procentem starej ceny jest nowa.`, [zlF(cents, 2, 'Nowa cena (zł)')], [
    ['Jaki to procent starej ceny', `Stara cena to 100%. ${up ? `Po podwyżce: 100% + ${p}% = ${newPct}%` : `Po obniżce: 100% − ${p}% = ${newPct}%`}.`],
    ['Policz', `${newPct}% z ${price} zł to ${hund(newPct)} · ${price} = ${money(cents)} zł.`],
  ], up ? `Nie mnóż przez ${hund(p)}. To dałoby samą podwyżkę, a nowa cena to ${newPct}% starej.` : `Nie mnóż przez ${hund(p)}. To dałoby samą obniżkę, a cena po obniżce to ${newPct}% starej.`);
}
export function l4Level3(seed: number): InputTask {
  const type = 'procenty-l4-3', random = createRandom(seed), p = pick(random, [10, 20, 25, 50]), price = pick(random, [100, 200, 400, 800, 1000, 2000]), first = coin(random);
  // w groszach, bez ułamków
  const a = price * (first ? 100 + p : 100 - p), b = (a * (first ? 100 - p : 100 + p)) / 100;
  return makeTask(type, seed, `Telewizor kosztował ${price} zł. Najpierw cenę ${first ? 'podniesiono' : 'obniżono'} o ${p}%, a potem nową cenę ${first ? 'obniżono' : 'podniesiono'} o ${p}%. Ile kosztuje na końcu?`, [zlF(b, 3, 'Cena na końcu (zł)')], [
    ['Pierwsza zmiana', `${first ? `${100 + p}%` : `${100 - p}%`} z ${price} zł = ${money(a)} zł.`],
    ['Druga zmiana', `Liczysz od nowej ceny: ${first ? `${100 - p}%` : `${100 + p}%`} z ${money(a)} zł = ${money(b)} zł.`],
  ], `Cena nie wraca do ${price} zł, bo druga zmiana liczy się od innej kwoty niż pierwsza.`);
}

// ---- Lekcja 5: Liczba, gdy dany jest jej procent ----
export function l5Level1(seed: number): InputTask {
  const type = 'procenty-l5-1', random = createRandom(seed), p = pick(random, [1, 10, 20, 25, 50]), whole = pick(random, [40, 60, 80, 100, 120, 200, 300, 400, 500, 600, 1000].filter((w) => (w * p) % 100 === 0)), part = (whole * p) / 100;
  const times = 100 / p;
  return makeTask(type, seed, `${p}% pewnej liczby to ${part}. Jaka to liczba?`, [numF(whole, 1, 'Liczba')], [
    ['Ile razy więcej to 100%', `100% to ${times} razy więcej niż ${p}%, bo 100 : ${p} = ${times}.`],
    ['Pomnóż', `${part} · ${times} = ${whole}.`],
  ], `Szukasz całej liczby, czyli 100%. Wynik musi być większy niż ${part}.`);
}
export function l5Level2(seed: number): InputTask {
  const type = 'procenty-l5-2', random = createRandom(seed), p = drawUntil(() => random.int(1, 19) * 5, (v) => ![10, 20, 25, 50].includes(v), 30), whole = random.int(1, 25) * 20, part = (whole * p) / 100;
  return makeTask(type, seed, `${p}% pewnej liczby to ${hund(part * 100)}. Jaka to liczba?`, [numF(whole, 2, 'Liczba')], [
    ['Policz 1%', `${p}% to ${hund(part * 100)}, więc 1% to ${hund(part * 100)} : ${p} = ${hund(whole)}.`],
    ['Policz 100%', `${hund(whole)} · 100 = ${whole}.`],
  ], `Nie licz ${p}% z ${hund(part * 100)}. Liczba ${hund(part * 100)} to dopiero część, a szukasz całości.`);
}
export function l5Level3(seed: number): InputTask {
  const type = 'procenty-l5-3', random = createRandom(seed), p = pick(random, [10, 20, 25, 30, 40, 50]), before = random.int(2, 40) * 20, after = (before * (100 - p)) / 100;
  return makeTask(type, seed, `Po obniżce o ${p}% kurtka kosztuje ${after} zł. Ile kosztowała przed obniżką?`, [zlF(before * 100, 3, 'Cena przed obniżką (zł)')], [
    ['Jaki to procent starej ceny', `Po obniżce zostało 100% − ${p}% = ${100 - p}% starej ceny.`],
    ['Policz 1%', `${100 - p}% to ${after} zł, więc 1% to ${after} : ${100 - p} = ${hund((after * 100) / (100 - p))} zł.`],
    ['Policz 100%', `${hund((after * 100) / (100 - p))} · 100 = ${before} zł.`],
  ], `Nie dodawaj ${p}% do ${after} zł. Obniżkę liczono od starej ceny, a nie od nowej.`);
}

// ---- Lekcja 6: O ile procent więcej, o ile mniej. Punkty procentowe ----
export function l6Level1(seed: number): InputTask {
  const type = 'procenty-l6-1', random = createRandom(seed), before = pick(random, [20, 40, 50, 80, 100, 200]), up = coin(random);
  const diff = drawUntil(() => random.int(1, before - 1), (d) => (d * 100) % before === 0 && (up || d < before), before / 2), after = up ? before + diff : before - diff, h = (diff * 10000) / before;
  return makeTask(type, seed, `Bilet kosztował ${before} zł, a teraz kosztuje ${after} zł. O ile procent ${up ? 'podrożał' : 'potaniał'}? ${PCT_NOTE}`, [pctF(h, 2)], [
    ['Policz różnicę', `${up ? `${after} − ${before}` : `${before} − ${after}`} = ${diff} zł.`],
    ['Porównaj ze starą ceną', `${fr(diff, before)} · 100% = ${hund(h)}%.`],
  ], `Różnicę porównujesz ze starą ceną ${before} zł, a nie z nową.`);
}
export function l6Level2(seed: number): InputTask {
  const type = 'procenty-l6-2', random = createRandom(seed), a = pick(random, [20, 25, 40, 50, 80]), more = drawUntil(() => random.int(a + 1, a * 2), (b) => ((b - a) * 100) % a === 0 && ((b - a) * 100) % b === 0, a * 2);
  const askMore = coin(random), base = askMore ? a : more, h = ((more - a) * 10000) / base, name1 = 'Ola', name2 = 'Tomek';
  return makeTask(type, seed, `${name1} ma ${a} naklejek, a ${name2} ma ${more}. ${askMore ? `O ile procent więcej naklejek ma ${name2} niż ${name1}?` : `O ile procent mniej naklejek ma ${name1} niż ${name2}?`} ${PCT_NOTE}`, [pctF(h, 2)], [
    ['Policz różnicę', `${more} − ${a} = ${more - a}.`],
    ['Porównaj z liczbą po słowie „niż”', `Porównujesz z ${base}: ${fr(more - a, base)} · 100% = ${hund(h)}%.`],
  ], `Liczbę, z którą porównujesz, wskazuje słowo „niż”. „Więcej niż ${name1}” liczysz od ${a}, a „mniej niż ${name2}” od ${more}. Dlatego wyniki są różne.`);
}
export function l6Level3(seed: number): InputTask {
  const type = 'procenty-l6-3', random = createRandom(seed), before = pick(random, [10, 20, 25, 40, 50]), up = coin(random);
  const diff = drawUntil(() => random.int(1, 20), (d) => (d * 100) % before === 0 && (up ? before + d <= 100 : d < before), 5), after = up ? before + diff : before - diff;
  return makeTask(type, seed, `W ankiecie w zeszłym roku ${before}% uczniów wybrało piłkę nożną, a w tym roku ${after}%. O ile punktów procentowych i o ile procent ${up ? 'wzrosło' : 'spadło'} poparcie?`, [
    numF(diff, 1, 'Punkty procentowe'), pctF((diff * 10000) / before, 2, 'Procent (%)'),
  ], [
    ['Punkty procentowe', `Różnica procentów: ${up ? `${after} − ${before}` : `${before} − ${after}`} = ${diff} punktów procentowych.`],
    ['Procent', `Porównujesz różnicę z tym, co było: ${fr(diff, before)} · 100% = ${hund((diff * 10000) / before)}%.`],
  ], `Punkty procentowe to zwykła różnica procentów. Procent mówi, o jaką część starej wartości to zmiana. Dlatego ${diff} punktów procentowych to ${hund((diff * 10000) / before)}%.`);
}

// ---- Lekcja 7: Powtórzenie ----
const LEVELS = [[l1Level1, l1Level2, l1Level3], [l2Level1, l2Level2, l2Level3], [l3Level1, l3Level2, l3Level3], [l4Level1, l4Level2, l4Level3], [l5Level1, l5Level2, l5Level3], [l6Level1, l6Level2, l6Level3]];
const review = (level: number) => (seed: number): InputTask => {
  const random = createRandom(seed), lesson = random.int(0, 5);
  return { ...LEVELS[lesson]![level]!(seed * 7 + 3), type: `procenty-l7-${level + 1}`, seed };
};

export const percentGenerators: Record<string, (seed: number) => InputTask> = Object.fromEntries([
  ...LEVELS.flatMap((levels, lesson) => levels.map((generator, level) => [`procenty-l${lesson + 1}-${level + 1}`, generator])),
  ...[0, 1, 2].map((level) => [`procenty-l7-${level + 1}`, review(level)]),
]);

/** „Sprawdź się” w każdej lekcji: jedno zadanie ze stałymi liczbami. */
export const checks: InputTask[] = [
  makeTask('procenty-l1-sprawdz', 0, 'Zapisz 35% jako ułamek zwykły nieskracalny.', [{ kind: 'frac', label: 'Ułamek', answer: [7, 20], step: 2 }], [['Zapisz jako setne', `35% = ${fr(35, 100)}.`], ['Skróć przez 5', `${fr(35, 100)} = ${fr(7, 20)}.`]], `${fr(35, 100)} to dobra wartość, ale da się skrócić przez 5.`),
  makeTask('procenty-l2-sprawdz', 0, `Jakim procentem liczby 40 jest liczba 14? ${PCT_NOTE}`, [pctF(3500, 2)], percentSteps(14, 40, 3500), 'W mianowniku stoi całość, czyli 40.'),
  makeTask('procenty-l3-sprawdz', 0, 'Oblicz 15% liczby 260.', [numF(39, 2)], [['Policz 1%', '260 : 100 = 2,6.'], ['Pomnóż przez 15', '2,6 · 15 = 39.']], 'Najpierw 1%, potem mnożysz przez 15.'),
  makeTask('procenty-l4-sprawdz', 0, 'Buty kosztowały 180 zł. Cenę obniżono o 30%. Ile kosztują teraz?', [zlF(12600, 2, 'Nowa cena (zł)')], [['Jaki to procent starej ceny', '100% − 30% = 70%.'], ['Policz', '0,7 · 180 = 126 zł.']], 'Nie mnóż przez 0,3. To dałoby samą obniżkę, 54 zł.'),
  makeTask('procenty-l5-sprawdz', 0, '30% pewnej liczby to 18. Jaka to liczba?', [numF(60, 2, 'Liczba')], [['Policz 1%', '18 : 30 = 0,6.'], ['Policz 100%', '0,6 · 100 = 60.']], 'Nie licz 30% z 18. Liczba 18 to dopiero część.'),
  makeTask('procenty-l6-sprawdz', 0, `Poparcie wzrosło z 20% do 30%. O ile punktów procentowych i o ile procent wzrosło? ${PCT_NOTE}`, [numF(10, 1, 'Punkty procentowe'), pctF(5000, 2)], [['Punkty procentowe', '30 − 20 = 10 punktów procentowych.'], ['Procent', `${fr(10, 20)} · 100% = 50%.`]], 'Punkty procentowe to różnica procentów, a procent porównuje tę różnicę ze starą wartością.'),
  makeTask('procenty-l7-sprawdz', 0, 'Po podwyżce o 20% bluza kosztuje 96 zł. Ile kosztowała przed podwyżką?', [zlF(8000, 3, 'Cena przed podwyżką (zł)')], [['Jaki to procent starej ceny', '100% + 20% = 120%.'], ['Policz 1%', '96 : 120 = 0,8 zł.'], ['Policz 100%', '0,8 · 100 = 80 zł.']], 'Nie odejmuj 20% od 96 zł. Podwyżkę liczono od starej ceny.'),
];
