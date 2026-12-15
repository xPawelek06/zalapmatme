// Zdjęcia pór dnia (wygenerowane w Canvie 2026-12-15, public/pory-dnia/). Brak zdjęcia: rysunek nieba.
import { sky } from './kid-pictures';

const FILES: Record<string, string> = { ranek: 'ranek', 'przedpołudnie': 'przedpoludnie', 'południe': 'poludnie', 'popołudnie': 'popoludnie', 'wieczór': 'wieczor', noc: 'noc' };
const SKY: Record<string, Parameters<typeof sky>[0]> = { ranek: 'rano', 'przedpołudnie': 'przed południem', 'południe': 'w południe', 'popołudnie': 'po południu', 'wieczór': 'wieczorem', noc: 'w nocy' };
// Zdjęcia czekają: Canva dała tylko miniatury 199×150 i skończyły się kredyty AI. Dopisz porę, gdy plik jest w public/pory-dnia/.
export const HAS_PHOTO = new Set<string>([]);

export function photo(part: string): string {
  if (!HAS_PHOTO.has(part)) return sky(SKY[part]!);
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `<img class="day-photo" src="${base}/pory-dnia/${FILES[part]}.jpg" alt="${part}" width="200" height="150" loading="lazy" />`;
}
