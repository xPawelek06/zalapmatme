// Wyjaśnienie „jak ustawić zegar” dla wszystkich 144 godzin (12 × co 5 minut). Liczby czytamy z tekstu i porównujemy z kątami wskazówek.
import { describe, expect, it } from 'vitest';
import { at, clock, howToSet, spoken } from '../../src/lib/clock';

const TIMES = Array.from({ length: 12 }, (_, h) => Array.from({ length: 12 }, (_, m) => at(h, m * 5))).flat();
const angle = (svg: string, hand: string) => Number(svg.match(new RegExp(`data-hand="${hand}" data-angle="([\\d.]+)"`))![1]);

describe('howToSet', () => {
  it('ma 144 różne wyjaśnienia bez błędów w zapisie', () => {
    expect(new Set(TIMES.map(howToSet)).size).toBe(144);
    for (const time of TIMES) expect(howToSet(time), spoken(time)).not.toMatch(/undefined|NaN| [–—-] |\s{2}|\.\./);
  });

  it('liczby w tekście zgadzają się z wskazówkami na rysunku', () => {
    for (const time of TIMES) {
      const text = howToSet(time), face = clock(time), at$ = `${spoken(time)} (${text})`;
      const minuteHand = angle(face, 'minute'), hourHand = angle(face, 'hour');
      // godzina na tarczy i minuty z kątów, nie z funkcji pomocniczych tekstu
      const hour = Math.floor(hourHand / 30) || 12, minutes = minuteHand / 6;
      const [, shownHour, shownMinute] = text.match(/ to (\d+):(\d\d)\./)!;
      expect([Number(shownHour), Number(shownMinute)], at$).toEqual([hour, minutes]);
      const number = Number(text.match(/Długa wskazówka stoi na (\d+)/)?.[1] ?? text.match(/długa wskazówka stoi na (\d+)/)![1]);
      expect(number * 5 % 60, at$).toBe(minutes);
      expect(text[0], at$).toBe(text[0]!.toUpperCase());
      if (minutes === 0) expect(text, at$).toContain(`krótka prosto na ${hour}`);
      if (minutes > 0 && minutes < 30) expect(text, at$).toMatch(new RegExp(`za ${hour}[,.]`));
      if (minutes === 30) expect(text, at$).toContain(`między ${hour} i ${hour % 12 + 1}`);
      if (minutes > 30) expect(text, at$).toMatch(new RegExp(`(między ${hour} i ${hour % 12 + 1}|blisko ${hour % 12 + 1}),?`));
      if (minutes > 30) expect(text, at$).toMatch(new RegExp(`brakuje (kwadransa|${60 - minutes} minut)`));
      if (minutes > 0 && minutes < 30 && minutes !== 15) expect(text, at$).toContain(`od 12 do ${number} mija ${minutes} minut`);
    }
  });

  it('przykłady z lekcji', () => {
    expect(howToSet(at(4))).toBe('Czwarta to 4:00. Długa wskazówka stoi na 12, a krótka prosto na 4.');
    expect(howToSet(at(11, 5))).toBe('Pięć po jedenastej to 11:05. Długa wskazówka stoi na 1, bo od 12 do 1 mija 5 minut. Krótka jest tuż za 11.');
    expect(howToSet(at(7, 30))).toBe('Wpół do ósmej to 7:30. Długa wskazówka stoi na 6, bo minęło pół godziny. Krótka jest w połowie drogi między 7 i 8.');
    expect(howToSet(at(7, 50))).toBe('Za dziesięć ósma to 7:50. Do ósmej brakuje 10 minut, więc długa wskazówka stoi na 10. Krótka jest już blisko 8, ale jeszcze do niej nie doszła.');
  });

  it('przejście 12 → 1 i północ', () => {
    expect(howToSet(at(12, 50))).toContain('Do pierwszej brakuje 10 minut');
    expect(howToSet(at(0, 30))).toContain('między 12 i 1');
    expect(howToSet(at(0))).toBe('Dwunasta to 12:00. Długa wskazówka stoi na 12, a krótka prosto na 12.');
    expect(howToSet(at(11, 45))).toContain('Do dwunastej brakuje kwadransa');
  });
});
