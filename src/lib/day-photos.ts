// Zdjęcia pór dnia (wygenerowane w Canvie 2026-12-15, public/pory-dnia/). Brak zdjęcia: scena narysowana w kodzie (day-scenes.ts).
import { scene, type ScenePart } from './day-scenes';

const FILES: Record<string, string> = { ranek: 'ranek', 'przedpołudnie': 'przedpoludnie', 'południe': 'poludnie', 'popołudnie': 'popoludnie', 'wieczór': 'wieczor', noc: 'noc' };
// Zdjęcia czekają: Canva dała tylko miniatury 199×150 i skończyły się kredyty AI. Dopisz porę, gdy plik jest w public/pory-dnia/.
export const HAS_PHOTO = new Set<string>([]);

export function photo(part: string): string {
  if (!HAS_PHOTO.has(part)) return scene(part as ScenePart);
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `<img class="day-photo" src="${base}/pory-dnia/${FILES[part]}.jpg" alt="${part}" width="200" height="150" loading="lazy" />`;
}
