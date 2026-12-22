// Zapis słowny ułamków zwykłych (lekcja 1 działu Ułamki).
// Tabela form mianownika wpisana na sztywno, według docs/content.md („Odmiana zapisu słownego”).

export type DenominatorForm = 'sg' | 'pl' | 'gen';

const DENOMINATORS: Record<number, Record<DenominatorForm, string>> = {
  2: { sg: 'druga', pl: 'drugie', gen: 'drugich' },
  3: { sg: 'trzecia', pl: 'trzecie', gen: 'trzecich' },
  4: { sg: 'czwarta', pl: 'czwarte', gen: 'czwartych' },
  5: { sg: 'piąta', pl: 'piąte', gen: 'piątych' },
  6: { sg: 'szósta', pl: 'szóste', gen: 'szóstych' },
  7: { sg: 'siódma', pl: 'siódme', gen: 'siódmych' },
  8: { sg: 'ósma', pl: 'ósme', gen: 'ósmych' },
  9: { sg: 'dziewiąta', pl: 'dziewiąte', gen: 'dziewiątych' },
  10: { sg: 'dziesiąta', pl: 'dziesiąte', gen: 'dziesiątych' },
  11: { sg: 'jedenasta', pl: 'jedenaste', gen: 'jedenastych' },
  12: { sg: 'dwunasta', pl: 'dwunaste', gen: 'dwunastych' },
  100: { sg: 'setna', pl: 'setne', gen: 'setnych' },
};

export const SUPPORTED_DENOMINATORS = Object.keys(DENOMINATORS).map(Number);

const UNITS = ['', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć'];
const TEENS = ['dziesięć', 'jedenaście', 'dwanaście', 'trzynaście', 'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście', 'dziewiętnaście'];
const TENS = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt', 'sześćdziesiąt', 'siedemdziesiąt', 'osiemdziesiąt', 'dziewięćdziesiąt'];

/** Licznik słowami (rodzaj żeński, jak w „dwie piąte”), 1–99. */
export function numeratorWords(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > 99) throw new Error(`Licznik poza zakresem 1–99: ${n}`);
  if (n === 1) return 'jedna';
  if (n === 2) return 'dwie';
  if (n < 10) return UNITS[n]!;
  if (n < 20) return TEENS[n - 10]!;
  const tens = Math.floor(n / 10), unit = n % 10;
  if (unit === 0) return TENS[tens]!;
  return `${TENS[tens]} ${unit === 2 ? 'dwie' : UNITS[unit]}`;
}

/** Która forma mianownika po danym liczniku: 1 → sg, końcówka 2–4 (poza 12–14) → pl, reszta → gen. */
export function denominatorForm(n: number): DenominatorForm {
  if (n === 1) return 'sg';
  const unit = n % 10, lastTwo = n % 100;
  if (unit >= 2 && unit <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) return 'pl';
  return 'gen';
}

export function denominatorWord(d: number, form: DenominatorForm): string {
  const entry = DENOMINATORS[d];
  if (!entry) throw new Error(`Brak mianownika ${d} w tabeli odmiany`);
  return entry[form];
}

/** Cały ułamek słowami, np. fractionWords(22, 100) = „dwadzieścia dwie setne”. */
export function fractionWords(n: number, d: number): string {
  return `${numeratorWords(n)} ${denominatorWord(d, denominatorForm(n))}`;
}

/** Odmiana rzeczownika po liczbie: 1 → one, 2–4 (bez 12–14, też 22–24…) → few, reszta → many. */
export function plural(count: number, one: string, few: string, many: string): string {
  if (count === 1) return one;
  const last = count % 10, lastTwo = count % 100;
  return last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14) ? few : many;
}

/** „4 równe kawałki”, „5 równych kawałków”. */
export function equalPieces(count: number): string {
  return `${count} ${plural(count, 'równy kawałek', 'równe kawałki', 'równych kawałków')}`;
}

/** Dlaczego mianownik ma taką formę, np. „Licznik to 3, a przy 2, 3, 4 mówisz «ósme».” Licznik do 99. */
export function denominatorReason(n: number, d: number): string {
  const word = denominatorWord(d, denominatorForm(n));
  if (n === 1) return `Licznik to 1, więc mówisz „${word}”.`;
  if (n <= 4) return `Licznik to ${n}, a przy 2, 3, 4 mówisz „${word}”.`;
  if (n <= 21) return `Licznik jest od 5 do 21, więc mówisz „${word}”.`;
  return `Licznik jest od 22 do 99, więc patrzysz na ostatnią cyfrę. To ${n % 10}, więc mówisz „${word}”.`;
}
