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
    svg += `<path data-part="${i}"${shaded ? ' data-shaded="1"' : ''} d="${d}" fill="${fill}" fill-opacity="${opacity}" stroke="${INK}" stroke-width="2"/>`;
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

/** Ułamek HTML (pionowy). */
export function fractionHtml(n: number | string, d: number | string): string {
  return `<span class="fr" role="math" aria-label="${n} przez ${d}"><span>${n}</span><span>${d}</span></span>`;
}

/** Liczba mieszana HTML, np. 2 i 3/4. */
export function mixedHtml(whole: number | string, n: number | string, d: number | string): string {
  return `<span class="mx" role="math" aria-label="${whole} i ${n} przez ${d}">${whole}${fractionHtml(n, d)}</span>`;
}

/** Ułamek w tekście: „{{3/8}}” zamienia na pionowy ułamek HTML, „{{2 3/8}}” na liczbę mieszaną. Reszta tekstu jest escapowana. */
export function richText(source: string): string {
  const escaped = source.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return escaped.replace(/\{\{(?:(\d+) )?(\d+)\/(\d+)\}\}/g, (_, whole: string | undefined, n: string, d: string) =>
    whole === undefined ? fractionHtml(n, d) : mixedHtml(whole, n, d));
}

/** Kilka kół obok siebie: całe koła i jedno z zamalowanymi pierwszymi częściami. */
export function piesSvg(whole: number, part: number, parts: number, size = 80): string {
  const full = Array.from({ length: parts }, (_, index) => index);
  const pies = Array.from({ length: whole }, () => pieSvg(parts, { shaded: full, size, label: 'całe koło zamalowane' }));
  if (part > 0) pies.push(pieSvg(parts, { shaded: full.slice(0, part), size, label: `koło, zamalowane ${part} z ${parts} równych części` }));
  return `<div class="pies">${pies.join('')}</div>`;
}
