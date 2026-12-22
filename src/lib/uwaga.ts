// Dwie ramki w lekcjach (Paweł 2026-12-12, zrobione 2026-12-15):
// „Na co uważać” = błąd, który uczniowie często robią. „Zwróć uwagę” = zwykłe spostrzeżenie.
export type UwagaKind = 'uwazaj' | 'zwroc';

/** Tekst, który pokazuje błąd („to nie”, „a nie”, „Gdy pomnożysz sam licznik…”, „tylko”), to „Na co uważać”, reszta to spostrzeżenie. */
const MISTAKE = [
  /(^|[\s„(])(nie|Nie|nigdy|Nigdy)(?=[\s,.:!?”)]|$)/,
  /Gdy (pomnożysz|podzielisz|dodasz|odejmiesz)/, /będzie zły/, /(^|\s)choć(?=\s|,|$)/, /jeszcze godzina/, /\btylko\b/, /[Pp]orównujesz dopiero/,
];
export function uwagaKind(text: string): UwagaKind {
  const plain = text.replace(/<\/?[a-z][^>]*>/gi, ' ');
  return MISTAKE.some((pattern) => pattern.test(plain)) ? 'uwazaj' : 'zwroc';
}

/** Działy, w których także „Zwróć uwagę” jest fioletowe z łapką (Paweł 2026-12-19 wyrażenia, 2026-12-22 ułamki). */
export const usesPaw = (type: string): boolean => /^(wyrazenia|ulamki)/.test(type);

export const UWAGA_LABEL: Record<UwagaKind, [string, string]> = { uwazaj: ['Na co', 'uważać'], zwroc: ['Zwróć', 'uwagę'] };
