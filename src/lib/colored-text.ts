// Kolorowe słowa w tekście lekcji klas 1–3: `[wtorek|fiolet]`. Słowo ma ten sam kolor co pole na rysunku.
// Nie wstrzykujemy HTML: tekst dzieli się na kawałki, a komponent rysuje z nich <span>.
import { TONES, type Tone } from './kid-pictures';

export interface TextPart { text: string; tone?: Tone }

const MARK = new RegExp(`\\[([^\\]|[]+)\\|(${Object.keys(TONES).join('|')})\\]`, 'g');

export function colorParts(source: string): TextPart[] {
  const parts: TextPart[] = [];
  let from = 0;
  for (const match of source.matchAll(MARK)) {
    if (match.index > from) parts.push({ text: source.slice(from, match.index) });
    parts.push({ text: match[1]!, tone: match[2] as Tone });
    from = match.index + match[0].length;
  }
  if (from < source.length) parts.push({ text: source.slice(from) });
  return parts;
}

/** Tekst bez znaczników: do testów i czytników. */
export const plainText = (source: string): string => colorParts(source).map(({ text }) => text).join('');
