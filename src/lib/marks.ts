// Kolorowe ramki wyrazów: „[k2|− 5y]” to ramka w kolorze 2 (0 = szara). Używane w lekcjach i rozwiązaniach.
import { next, term, type Term } from './algebra';
import { fractionHtml, mixedHtml, richText } from './fraction-pictures';

const MARK = /(\[k\d\|[^\]]*\])/;
const MARKS = /\[k(\d)\|([^\]]*)\]/g;

// Ułamek w kolorach: „{{*3/4}}” (licznik k1, mianownik k2), „{{*2 3/4}}” (całości k4), „{{*3 · [k3|2]|4 · [k3|2]}}” (z działaniem).
// Bez gwiazdki kolor mają tylko liczby w ramkach: „{{[k3|4]/9}}”.
const FRACTION = /\{\{(\*?)((?:\[k\d\|[^\]]*\]|[^{}[\]])+)\}\}/g;
const span = (color: string | number, text: string) => `<span class="tm k${color}">${text}</span>`;

function coloredFraction(star: boolean, body: string): string {
  const marks: string[] = [];
  const hidden = body.replace(MARKS, (_, color: string, text: string) => { marks.push(span(color, text)); return String.fromCharCode(0xE100 + marks.length - 1); });
  const paint = (text: string, color: number) => (star ? text.replace(/\d[\d,]*|[a-z]/g, (value) => span(color, value)) : text)
    .replace(/[\uE100-\uE1FF]/g, (char) => marks[char.charCodeAt(0) - 0xE100]!);
  const [left, bottom] = hidden.split(hidden.includes('|') ? '|' : '/') as [string, string];
  const whole = hidden.includes('|') ? null : left.match(/^(\S+) (.+)$/);
  return whole ? mixedHtml(paint(whole[1]!, 4), paint(whole[2]!, 1), paint(bottom, 2)) : fractionHtml(paint(left, 1), paint(bottom, 2));
}

/** Znak działania zostaje przy ramce, a wiersz łamie się przed „=”. */
const glue = (text: string): string => text
  .replace(/([\]}]) ([·:+−]) /g, '$1\u00A0$2\u00A0').replace(/ ([·:+−]) (?=\[k|\{\{\*)/g, '\u00A0$1\u00A0').replace(/([=<>]) (?=\[k|\{\{)/g, '$1\u00A0');

export const markText = (source: string, inner: (text: string) => string = richText): string => {
  const fractions: string[] = [];
  const hidden = (/\[k\d|\{\{\*/.test(source) ? glue(source) : source).replace(FRACTION, (whole, star: string, body: string) => {
    if (!star && !body.includes('[k')) return whole;
    fractions.push(coloredFraction(!!star, body));
    return `\uE010${String.fromCharCode(0xE200 + fractions.length - 1)}\uE011`;
  });
  return hidden.split(MARK).map((part) => {
    const match = part.match(/^\[k(\d)\|(.*)\]$/);
    return match ? span(match[1]!, inner(match[2]!)) : part && inner(part);
  }).join('')
    // Twarda spacja nie wystarcza przed ramką i ułamkiem (przeglądarka i tak tam łamie), dlatego znak i to, co po nim, są w jednym elemencie.
    .replace(/(=|&lt;|&gt;|[·:+−])\u00A0(\uE010.\uE011|<span class="tm k\d">[^<]*<\/span>)/g, '<span class="nw">$1\u00A0$2</span>')
    .replace(/\uE010(.)\uE011/g, (_, char: string) => fractions[char.charCodeAt(0) - 0xE200]!);
};

/** Ten sam tekst bez ramek. */
export const unmark = (source: string): string => source.replace(MARKS, '$2').replace(/\{\{\*/g, '{{');

export const mark = (color: number, text: string) => `[k${color}|${text}]`;
/** Suma, w której każdy wyraz stoi w ramce razem ze swoim znakiem. color null: bez ramki. */
export const markedSum = (terms: Term[], color: (one: Term, index: number) => number | null): string =>
  terms.map((one, i) => {
    const text = i ? next(one).trimStart() : term(one), k = color(one, i);
    return k === null ? text : mark(k, text);
  }).join(' ');
