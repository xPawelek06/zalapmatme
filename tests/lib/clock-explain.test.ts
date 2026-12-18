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

// ---- godzina cyframi: „Ustaw zegar: 15:20” (lekcja Godziny i minuty, powtórzenie) ----
import { howToSetDigits } from '../../src/lib/clock';
import { drawDigits, drawWords } from '../../src/lib/clock-game';
import { createRandom } from '../../src/lib/random';

describe('howToSetDigits', () => {
  // wszystkie godziny, które mogą paść: 0:00 (nie losujemy, ale też ma działać) do 21:59, każda minuta
  const ALL = Array.from({ length: 22 * 60 }, (_, time) => time);
  it('przykłady z lekcji', () => {
    expect(howToSetDigits(at(15, 20))).toBe('15:20 to po południu. Odejmij 12: 15 − 12 = 3, więc na tarczy ustawiasz 3:20. Długa wskazówka stoi na 4, bo 4 · 5 = 20. Krótka jest już za 3, ale jeszcze nie doszła do 4.');
    expect(howToSetDigits(at(10, 23))).toBe('Długa wskazówka jest 3 kreski za 4, bo 20 + 3 = 23. Krótka jest już za 10, ale jeszcze nie doszła do 11.');
  });
  it('liczby w tekście zgadzają się z wskazówkami na rysunku dla każdej godziny i minuty', () => {
    const texts = new Set<string>();
    for (const time of ALL) {
      const text = howToSetDigits(time), face = clock(time), at$ = `${Math.floor(time / 60)}:${String(time % 60).padStart(2, '0')} → ${text}`;
      texts.add(text);
      expect(text, at$).not.toMatch(/undefined|NaN| [–—-] |\s{2}|\.\./);
      const minutes = angle(face, 'minute') / 6, dialHour = Math.floor(angle(face, 'hour') / 30) || 12, hour = Math.floor(time / 60);
      // minuty: piątki albo kreski za liczbą z tarczy (0–4 kresek za 12 też)
      const fives = text.match(/stoi na (\d+), bo (\d+) · 5 = (\d+)\./), lines = text.match(/jest (\d) (kreska|kreski|kresek) za (\d+), bo (\d+) \+ (\d) = (\d+)\.|jest (\d) (kreska|kreski|kresek) za 12, więc minut jest (\d+)\./);
      if (minutes === 0) expect(text, at$).toContain('Długa wskazówka stoi na 12, bo jest równa godzina.');
      else if (minutes % 5 === 0) { expect(Number(fives![1]) * 5, at$).toBe(minutes); expect(Number(fives![3]), at$).toBe(minutes); }
      else if (lines![1]) { expect(Number(lines![3]) * 5 + Number(lines![1]), at$).toBe(minutes); expect(Number(lines![6]), at$).toBe(minutes); expect(lines![2], at$).toBe(Number(lines![1]) === 1 ? 'kreska' : 'kreski'); }
      else { expect(Number(lines![7]), at$).toBe(minutes); expect(minutes, at$).toBeLessThan(5); }
      // krótka wskazówka: już za godziną z tarczy, jeszcze nie doszła do następnej
      if (minutes > 0) expect(text, at$).toContain(`Krótka jest już za ${dialHour}, ale jeszcze nie doszła do ${dialHour % 12 + 1}.`);
      else expect(text, at$).toContain(`Krótka stoi prosto na ${dialHour}.`);
      // odejmowanie 12 tylko po 12:59, dla 12:xx nic nie odejmujemy
      if (hour >= 13) { expect(text, at$).toContain(`${hour} − 12 = ${hour - 12}`); expect(text, at$).toContain(`ustawiasz ${dialHour}:${String(minutes).padStart(2, '0')}`); expect(text, at$).toContain(hour < 18 ? 'po południu' : 'wieczorem'); }
      else expect(text, at$).not.toContain('Odejmij');
    }
    expect(texts.size).toBeGreaterThan(1200);
  });
});

describe('losowanie godziny do ustawienia', () => {
  const seeds = Array.from({ length: 6000 }, (_, i) => i * 104729 + 3);
  it('„Zegar wskazówkowy”: tylko pełne godziny, wpół do i kwadranse', () => {
    const seen = new Set<number>();
    for (const seed of seeds) { const time = drawWords(createRandom(seed)); expect([0, 15, 30, 45], `${seed}`).toContain(time % 60); expect(time, `${seed}`).toBeLessThan(720); seen.add(time); }
    expect(seen.size).toBe(48);
  });
  it('„Godziny i minuty”: połowa po 12:59, większość minut spoza piątek, każda godzina 1–12 i 13–21', () => {
    let afternoon = 0, odd = 0; const hours = new Set<number>(), minutes = new Set<number>();
    for (const seed of seeds) {
      const time = drawDigits(createRandom(seed)), hour = Math.floor(time / 60);
      expect((hour >= 1 && hour <= 12) || (hour >= 13 && hour <= 21), `${seed}: ${hour}`).toBe(true);
      if (hour >= 13) afternoon++;
      if (time % 5 !== 0) odd++;
      hours.add(hour); minutes.add(time % 60);
    }
    expect(afternoon / seeds.length).toBeGreaterThan(0.45); expect(afternoon / seeds.length).toBeLessThan(0.55);
    expect(odd / seeds.length).toBeGreaterThan(0.6);
    expect([...hours].sort((a, b) => a - b)).toEqual([...Array(21)].map((_, i) => i + 1));
    expect(minutes.size).toBe(60);
  });
});
