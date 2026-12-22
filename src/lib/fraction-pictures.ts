// Rysunki ułamków jako SVG (koło i pasek z d równymi częściami).
// Każda część ma data-part, zamalowana dodatkowo data-shaded="1" (testy liczą te atrybuty).

const INK = '#1F2430';
export const PERSON_COLORS = ['#6D28D9', '#15803D', '#C2410C', '#0E7490'];

export interface PictureOptions {
  /** indeksy zamalowanych części */
  shaded?: number[];
  /** kolor każdej części (zamiast zamalowania), np. podział pizzy między osoby */
  colors?: string[];
  size?: number;
  label?: string;
  /** grubsze linie: na ile części koło było pokrojone wcześniej (musi dzielić liczbę części) */
  thick?: number;
}

function fillFor(index: number, options: PictureOptions): { fill: string; opacity: number; shaded: boolean } {
  if (options.colors) return { fill: options.colors[index] ?? '#fff', opacity: 0.8, shaded: false };
  const shaded = options.shaded?.includes(index) ?? false;
  return { fill: shaded ? '#6D28D9' : '#fff', opacity: shaded ? 0.85 : 1, shaded };
}

const round = (value: number) => Math.round(value * 100) / 100;

export function pieSvg(parts: number, options: PictureOptions = {}): string {
  const size = options.size ?? 120;
  const c = size / 2, r = size / 2 - 3;
  const label = options.label ?? `koło podzielone na ${parts} równych części`;
  let svg = `<svg class="fraction-picture" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${label}">`;
  for (let i = 0; i < parts; i++) {
    const a0 = (-90 + (i * 360) / parts) * Math.PI / 180;
    const a1 = (-90 + ((i + 1) * 360) / parts) * Math.PI / 180;
    const { fill, opacity, shaded } = fillFor(i, options);
    const d = `M${c} ${c} L${round(c + r * Math.cos(a0))} ${round(c + r * Math.sin(a0))} A${r} ${r} 0 0 1 ${round(c + r * Math.cos(a1))} ${round(c + r * Math.sin(a1))} Z`;
    svg += `<path data-part="${i}"${shaded ? ' data-shaded="1"' : ''} d="${d}" fill="${fill}" fill-opacity="${opacity}" stroke="${INK}" stroke-width="${options.thick ? 1.2 : 2}"/>`;
  }
  for (let i = 0; i < (options.thick ?? 0); i++) {
    const a = (-90 + (i * 360) / options.thick!) * Math.PI / 180;
    svg += `<line x1="${c}" y1="${c}" x2="${round(c + r * Math.cos(a))}" y2="${round(c + r * Math.sin(a))}" stroke="${INK}" stroke-width="3.5"/>`;
  }
  return `${svg}</svg>`;
}

export function barSvg(parts: number, options: PictureOptions = {}): string {
  const width = options.size ?? 360, height = 54, cell = width / parts;
  const label = options.label ?? `pasek podzielony na ${parts} równych części`;
  let svg = `<svg class="fraction-picture" width="${width + 4}" height="${height + 4}" viewBox="-2 -2 ${width + 4} ${height + 4}" role="img" aria-label="${label}">`;
  for (let i = 0; i < parts; i++) {
    const { fill, opacity, shaded } = fillFor(i, options);
    svg += `<rect data-part="${i}"${shaded ? ' data-shaded="1"' : ''} x="${round(i * cell)}" y="0" width="${round(cell)}" height="${height}" fill="${fill}" fill-opacity="${opacity}" stroke="${INK}" stroke-width="2"/>`;
  }
  return `${svg}</svg>`;
}

/** Koło z n pierwszymi częściami zamalowanymi. */
export const pizza = (n: number, d: number, size = 110, thick?: number): string =>
  pieSvg(d, { shaded: Array.from({ length: n }, (_, i) => i), size, label: `pizza, zamalowane ${n} z ${d} równych części`, ...(thick ? { thick } : {}) });

/** Rysunki obok siebie, każdy z podpisem (HTML). */
export const picturesRow = (...items: [string, string][]): string =>
  `<div class="step-pics">${items.map(([svg, caption]) => `<figure>${svg}<figcaption>${caption}</figcaption></figure>`).join('')}</div>`;

const plain = (part: number | string) => String(part).replace(/<[^>]+>/g, '');

/** Ułamek HTML (pionowy). */
export function fractionHtml(n: number | string, d: number | string): string {
  return `<span class="fr" role="math" aria-label="${plain(n)} przez ${plain(d)}"><span>${n}</span><span>${d}</span></span>`;
}

/** Liczba mieszana HTML, np. 2 i 3/4. */
export function mixedHtml(whole: number | string, n: number | string, d: number | string): string {
  return `<span class="mx" role="math" aria-label="${plain(whole)} i ${plain(n)} przez ${plain(d)}">${whole}${fractionHtml(n, d)}</span>`;
}

// Działanie nie łamie się w połowie: „24 : 8” i „= 3” zostają w jednym wierszu. Tak samo „i 5”, „w 0,4”.
// Liczbą jest też potęga (3^4, (−2)^3, 10^−4) i pierwiastek (√72, 6√2, √[36 · 2]).
const NUMBER = String.raw`\d+(?:\u00A0\d{3})*(?:,\d+)?`;
const OPERAND = String.raw`(?:\(?(?:\{\{[^{}]+\}\}|\uE010.\uE011|−?(?:${NUMBER})?[√∛](?:\[[^\]]+\]|${NUMBER})|−?${NUMBER})(?:\^−?[\da-z□]+)?\)?(?:\^−?[\da-z□]+)?)`;
const EXPRESSION = new RegExp(String.raw`(?:[=<>] )?${OPERAND}(?: [·:+−…] ${OPERAND})*[.,;]?`, 'g');
// Krótkie działanie z wynikiem („5 > 2”, „2 · 4 = 8”) stoi w całości w jednym wierszu. Dłuższe łamie się przed „=”.
const WITH_RESULT = new RegExp(String.raw`${OPERAND}(?: [·:+−] ${OPERAND})* [=<>] ${OPERAND}(?![\d^)]|,\d| [·:+−=<>])[.,;]?|${EXPRESSION.source}`, 'g');
const SHORT = 18;
const OPEN = '\uE000', CLOSE = '\uE001';

function keepTogether(source: string): string {
  const parts = (text: string) => text.replace(EXPRESSION, (match) => (/ [·:+−…] |^[=<>] |^[.,;]$/.test(match.replace(/\{\{[^{}]+\}\}/g, '')) ? OPEN + match + CLOSE : match));
  return source
    .replace(WITH_RESULT, (match) => (/^[^{\uE010]+ [=<>] /.test(match) && match.length <= SHORT && !match.includes('{') ? OPEN + match + CLOSE : parts(match)))
    .replace(/(^|[\s(„])([aiouwz]) (?=\S)/gi, '$1$2\u00A0');
}

/** Potęgi „3^4”, „10^−4”, „2^{m + n}” i pierwiastki „√72”, „∛[−27]”, „√[36 · 2]” na HTML. */
function powersAndRoots(html: string): string {
  const spoken = (inside: string) => inside
    .replace(/<sup[^>]*aria-label="([^"]+)">.*?<\/sup>/g, ' $1')
    .replace(/<span class="fr"[^>]*aria-label="([^"]+)"><span>.*?<\/span><span>.*?<\/span><\/span>/g, '$1')
    .replace(/<[^>]+>/g, '');
  const root = (sign: string, inside: string) =>
    `<span class="rt" role="math" aria-label="${sign === '√' ? 'pierwiastek z' : 'pierwiastek sześcienny z'} ${spoken(inside)}"><span class="sg">${sign}</span><span class="rad">${inside}</span></span>`;
  return html
    .replace(/\^(?:\{([^{}]+)\}|(−?[\da-z□]+))/g, (_, group: string | undefined, single: string) => `<sup role="math" aria-label="do potęgi ${group ?? single}">${group ?? single}</sup>`)
    .replace(/([√∛])\[([^\]]+)\]/g, (_, sign: string, inside: string) => root(sign, inside))
    .replace(/([√∛])(\d+(?:,\d+)?|[a-z])/g, (_, sign: string, inside: string) => root(sign, inside));
}

/** Ułamek w tekście: „{{3/8}}” zamienia na pionowy ułamek HTML, „{{2 3/8}}” na liczbę mieszaną. Reszta tekstu jest escapowana. */
export function richText(source: string): string {
  const escaped = keepTogether(source).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return powersAndRoots(escaped.replace(/\{\{(?:(\d+) )?(\d+)\/(\d+)\}\}/g, (_, whole: string | undefined, n: string, d: string) =>
    whole === undefined ? fractionHtml(n, d) : mixedHtml(whole, n, d)))
    .replaceAll(OPEN, '<span class="nw">').replaceAll(CLOSE, '</span>');
}

/** Kilka kół obok siebie: całe koła i jedno z zamalowanymi pierwszymi częściami. */
export function piesSvg(whole: number, part: number, parts: number, size = 80): string {
  const full = Array.from({ length: parts }, (_, index) => index);
  const pies = Array.from({ length: whole }, () => pieSvg(parts, { shaded: full, size, label: 'całe koło zamalowane' }));
  if (part > 0) pies.push(pieSvg(parts, { shaded: full.slice(0, part), size, label: `koło, zamalowane ${part} z ${parts} równych części` }));
  return `<div class="pies">${pies.join('')}</div>`;
}

/** Prostokąt podzielony na rows × cols równych pól; shade mówi, które pole jest zamalowane i jak mocno (0–1). */
export function gridSvg(rows: number, cols: number, shade: (row: number, col: number) => number, label: string, cell = 18): string {
  const width = cols * cell, height = rows * cell;
  let svg = `<svg class="fraction-picture" width="${width + 4}" height="${height + 4}" viewBox="-2 -2 ${width + 4} ${height + 4}" role="img" aria-label="${label}">`;
  for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
    const opacity = shade(row, col);
    svg += `<rect x="${col * cell}" y="${row * cell}" width="${cell}" height="${cell}" fill="${opacity > 0 ? '#6D28D9' : '#fff'}" fill-opacity="${opacity > 0 ? opacity : 1}" stroke="${INK}" stroke-width="1.5"/>`;
  }
  return `${svg}</svg>`;
}
