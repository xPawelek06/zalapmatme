// Kolorowe słowa w tekście lekcji klas 1–3: `[wtorek|fiolet]`. Słowo ma ten sam kolor co pole na rysunku.
// `[4|tarcza]` to liczba z tarczy zegara: wygląda tak samo jak liczby na rysunku zegara (kids.css, `.tone-tarcza`).
// Nie wstrzykujemy HTML: tekst dzieli się na kawałki, a komponent rysuje z nich <span>.
import { TONES, type Tone } from './kid-pictures';

/** Kolory dni i liczba z tarczy zegara. */
export type TextTone = Tone | 'tarcza';
export interface TextPart { text: string; tone?: TextTone }

const MARK = new RegExp(`\\[([^\\]|[]+)\\|(${[...Object.keys(TONES), 'tarcza'].join('|')})\\]`, 'g');

export function colorParts(source: string): TextPart[] {
  const parts: TextPart[] = [];
  let from = 0;
  for (const match of source.matchAll(MARK)) {
    if (match.index > from) parts.push({ text: source.slice(from, match.index) });
    parts.push({ text: match[1]!, tone: match[2] as TextTone });
    from = match.index + match[0].length;
  }
  if (from < source.length) parts.push({ text: source.slice(from) });
  return parts;
}

/** Tekst bez znaczników: do testów i czytników. */
export const plainText = (source: string): string => colorParts(source).map(({ text }) => text).join('');
