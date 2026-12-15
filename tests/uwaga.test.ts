import { describe, expect, it } from 'vitest';
import { uwagaKind } from '../src/lib/uwaga';

// „Na co uważać” = typowy błąd, „Zwróć uwagę” = spostrzeżenie (Paweł 2026-12-12).
describe('rodzaj ramki', () => {
  it('błąd uczniów', () => {
    for (const text of ['0,4 · 0,6 to 0,24, a nie 2,4.', 'Nie dodasz liczb zapisanych na dwa różne sposoby.', 'Odwracasz tylko drugą liczbę.', 'Większy mianownik to mniejsze kawałki. Dlatego 1/8 < 1/4, choć 8 > 4.', 'Gdy pomnożysz sam licznik, wyjdzie 6/4.'])
      expect(uwagaKind(text), text).toBe('uwazaj');
  });
  it('spostrzeżenie', () => {
    for (const text of ['W obu zamianach mianownik zostaje ten sam.', 'Gdy trwa krócej niż godzinę, w okienko godzin wpisz 0.', 'Zostało to wszystkie kawałki minus zjedzone: 8 − 3 = 5.'])
      expect(uwagaKind(text), text).toBe('zwroc');
  });
});
