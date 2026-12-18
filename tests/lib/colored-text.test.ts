// Kolorowe słowa w lekcjach: znacznik `[słowo|kolor]` zamienia się na kawałek tekstu, surowy znacznik nie ma prawa się pokazać.
import { describe, expect, it } from 'vitest';
import { colorParts, plainText } from '../../src/lib/colored-text';
import { TONES } from '../../src/lib/kid-pictures';
import { k13Content } from '../../src/data/k13';
import { timeContent } from '../../src/data/klasy13-tresc';
import { kidContent } from '../../src/data/zerowka-tresc';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi! + 0.05) / (lo! + 0.05); };

describe('colorParts', () => {
  it('dzieli tekst na kawałki z kolorami', () => {
    expect(colorParts('Dziś [środa|fiolet], jutro [czwartek|niebieski].')).toEqual([
      { text: 'Dziś ' }, { text: 'środa', tone: 'fiolet' }, { text: ', jutro ' }, { text: 'czwartek', tone: 'niebieski' }, { text: '.' },
    ]);
    expect(plainText('A [b|zielony] c')).toBe('A b c');
  });
  it('nieznany kolor zostaje jawnym tekstem, żeby test go wyłapał', () => {
    expect(plainText('[x|różowy]')).toBe('[x|różowy]');
  });
  it('żaden tekst lekcji nie zawiera surowego znacznika', () => {
    for (const [name, content] of Object.entries({ ...kidContent, ...timeContent, ...k13Content })) {
      for (const { title, text } of content.blocks) for (const part of [title, plainText(text)]) expect(part, name).not.toMatch(/[[\]|]/);
    }
  });
  it('napisy w kolorach mają kontrast co najmniej 4,5 do swojego tła i do bieli', () => {
    for (const [name, { bg, fg }] of Object.entries(TONES)) {
      expect(contrast(fg, bg), `${name} na tle`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(fg, '#FFFFFF'), `${name} na bieli`).toBeGreaterThanOrEqual(4.5);
    }
  });
});

/** „pt.” pasuje do „piątek”: te same litery po kolei, ta sama pierwsza litera. */
const matches = (word: string, label: string) => { const letters = [...label.replace('.', '').toLowerCase()]; let at = 0; for (const letter of word.toLowerCase()) if (letter === letters[at]) at++; return at === letters.length; };

describe('kolory dni w lekcji „Dni tygodnia”', () => {
  const content = timeContent['kalendarz-i-czas/dni-tygodnia']!;
  it('słowo w tekście ma ten sam kolor co pole dnia na rysunku', () => {
    let checked = 0;
    for (const { text, pics } of content.blocks) {
      for (const { text: word, tone } of colorParts(text).filter((part) => part.tone && part.tone !== 'tarcza')) {
        const svg = pics.map(({ svg }) => svg).join('');
        // pole dnia: data-cell (skróty „pon.”) albo data-day (pełna nazwa), potem pierwsza ramka
        const cell = [...svg.matchAll(/data-(?:cell|day)="([^"]+)"[^>]*?(?:>[^<]*<rect [^>]*)?stroke="(#[0-9A-F]{6})"/g)].find(([, label]) => matches(word, label!));
        expect(cell, `brak pola dla „${word}”`).toBeDefined();
        expect(cell![2], word).toBe(TONES[tone as keyof typeof TONES].fg);
        checked++;
      }
    }
    expect(checked).toBeGreaterThanOrEqual(5);
  });
});
