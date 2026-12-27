// Kroki do zabaw w lekcjach 6 („Jak czytać”) i 10 („Razy i przez 10, 100, 1000”). Liczby od 0,001 do 999,999.
import { play, type InputStep } from '../generators/input-task';
import { decimalText, normalizeDecimal, type Decimal } from './decimal';
import { denominatorForm, numeratorWords, plural, type DenominatorForm } from './fraction-words';

const PARTS: Record<number, { group: string } & Record<DenominatorForm, string>> = {
  1: { group: 'dziesiąte', sg: 'dziesiąta', pl: 'dziesiąte', gen: 'dziesiątych' },
  2: { group: 'setne', sg: 'setna', pl: 'setne', gen: 'setnych' },
  3: { group: 'tysięczne', sg: 'tysięczna', pl: 'tysięczne', gen: 'tysięcznych' },
};
const HUNDREDS = ['', 'sto', 'dwieście', 'trzysta', 'czterysta', 'pięćset', 'sześćset', 'siedemset', 'osiemset', 'dziewięćset'];

/** Licznik 1–999 słowami: „jedna”, „dwie”, „sto dwadzieścia pięć”, „sto jeden”. */
function partWords(n: number): string {
  const rest = n % 100;
  if (n < 100) return numeratorWords(n);
  return [HUNDREDS[Math.floor(n / 100)], rest === 0 ? '' : rest === 1 ? 'jeden' : numeratorWords(rest)].filter(Boolean).join(' ');
}

/** Całości słowami: „jeden”, „dwa”, „dwadzieścia dwa”. */
const wholeWords = (n: number) => (n === 1 ? 'jeden' : partWords(n).replace(/dwie$/, 'dwa'));

/** Liczba z cyframi po przecinku tak, jak wpisał ją uczeń (zera na końcu zostają): „2,40”. Inny zapis → null. */
export function readTyped(text: string): Decimal | null {
  const match = text.trim().match(/^(\d{1,3})(?:[,.](\d{1,3}))?$/), after = match?.[2] ?? '';
  const units = match ? Number(match[1]! + after) : 0;
  return units === 0 ? null : { units, places: after.length };
}

const split = ({ units, places }: Decimal) => ({ whole: Math.floor(units / 10 ** places), part: units % 10 ** places });

/** Ułamek dziesiętny słowami: 2,4 → „dwa i cztery dziesiąte”. */
export function decimalWords(value: Decimal): string {
  const { whole, part } = split(value);
  const ending = part === 0 ? '' : `${partWords(part)} ${PARTS[value.places]![denominatorForm(part)]}`;
  return [whole === 0 ? '' : wholeWords(whole), ending].filter(Boolean).join(' i ');
}

function endingReason(n: number, places: number): string {
  const word = PARTS[places]![denominatorForm(n)];
  if (n === 1) return `Licznik to 1, więc mówisz „${word}”.`;
  if (n % 100 >= 12 && n % 100 <= 14) return `Licznik kończy się na ${n % 100}, a przy 12, 13 i 14 mówisz „${word}”.`;
  return denominatorForm(n) === 'pl'
    ? `Ostatnia cyfra licznika to ${n % 10}, a przy 2, 3, 4 mówisz „${word}”.`
    : `Ostatnia cyfra licznika to ${n % 10}, a nie 2, 3 ani 4, więc mówisz „${word}”.`;
}

/** Czytanie ułamka dziesiętnego. Liczba musi mieć coś po przecinku. */
export function readingSteps(value: Decimal): InputStep[] {
  const { places } = value, { whole, part } = split(value), text = decimalText(value), after = text.split(',')[1]!, target = 10 ** places;
  const fraction = `{{*${whole === 0 ? '' : `${whole} `}${part}/${target}}}`;
  return play(
    ['Przeczytaj całości', whole === 0 ? 'Przed przecinkiem stoi 0. Całości nie ma, więc nic nie mówisz.' : `Przed przecinkiem stoi ${whole}. Czytasz: ${wholeWords(whole)}.`, `[k4|${whole}],${after}`],
    ['Policz cyfry po przecinku', `Po przecinku ${plural(places, 'stoi 1 cyfra', `stoją ${places} cyfry`, `stoi ${places} cyfr`)}, więc to części ${PARTS[places]!.group}. Mianownik to ${target}.`, `${whole},[k2|${after}]`],
    ['Przeczytaj liczbę po przecinku', `${after.startsWith('0') ? 'Zera z przodu nie czytasz. ' : ''}To ${part}, czyli licznik. Czytasz: ${partWords(part)}.`, `${whole},${after.slice(0, places - String(part).length)}[k1|${part}]`],
    ['Dobierz końcówkę', endingReason(part, places), `{{[k1|${part}]/[k2|${target}]}}`],
    ['Przeczytaj całą liczbę', `${text} czytasz: ${decimalWords(value)}.`, `${text} = ${fraction}`]);
}

/** Mnożenie (`times`) albo dzielenie przez 10, 100, 1000 przez przesunięcie przecinka. */
export function shiftSteps(value: Decimal, zeros: number, times: boolean): InputStep[] {
  const number = normalizeDecimal(value), text = decimalText(number), power = 10 ** zeros, op = times ? '·' : ':';
  const places = plural(zeros, 'miejsce', 'miejsca', 'miejsc'), way = times ? 'prawo' : 'lewo';
  const result = decimalText(normalizeDecimal(times ? { units: number.units * power, places: number.places } : { units: number.units, places: number.places + zeros }));
  const comma = number.places === 0 ? ',' : '';
  const missing = times ? Math.max(0, zeros - number.places) : Math.max(0, zeros + 1 - text.split(',')[0]!.length);
  const added = `[k3|${'0'.repeat(missing)}]`, zerosText = `${missing} ${plural(missing, 'zero', 'zera', 'zer')}`;
  return play(
    ['Policz zera', `${power} ma ${zeros} ${plural(zeros, 'zero', 'zera', 'zer')}, więc przecinek przesuwasz o ${zeros} ${places}.${number.places === 0 ? ` W liczbie ${text} przecinka nie widać, ale stoi na końcu: ${text},0.` : ''}`, `${text} ${op} 1[k3|${'0'.repeat(zeros)}]`],
    ['Wybierz kierunek', `${times ? 'Mnożysz, więc liczba ma być większa' : 'Dzielisz, więc liczba ma być mniejsza'}. Przecinek idzie w ${way}.`, text],
    ...(missing === 0 ? [] : [['Dopisz zera', times
      ? `Za przecinkiem jest za mało cyfr, żeby przesunąć go o ${zeros} ${places}. Dopisujesz na końcu ${zerosText}.`
      : `Przed przecinkiem jest za mało cyfr. Dopisujesz z przodu ${zerosText}, żeby po przesunięciu coś przed nim zostało.`, times ? `${text}${comma}${added}` : `${added}${text}`] as [string, string, string]]),
    [`Przesuń przecinek o ${zeros} ${places} w ${way}`, `Wychodzi ${result}. Sprawdź: ${result} ${times ? ':' : '·'} ${power} = ${text}.`, `${text} ${op} ${power} = [k1|${result}]`]);
}
