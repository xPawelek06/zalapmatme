// Wszystkie zadania obrazkowe: działy „Zerówki” (zerowka-liczenie-l1-1 … zerowka-gry-l3-3)
// i „Kalendarz i czas” z klas 1–3 (klasy13-czas-l1-1 …).
import { timePictureLevels } from '../klasy13';
import { k13PictureLevels } from '../../data/k13';
import { cyfry } from './cyfry';
import { dzialania } from './dzialania';
import { figury } from './figury';
import { gry } from './gry';
import { kalendarz } from './kalendarz';
import { liczenie } from './liczenie';
import { makePictureTask, type PictureLevel, type PictureLevels, type PictureTask } from './picture-task';
import { polozenie } from './polozenie';
import { porownywanie } from './porownywanie';

const units: Record<string, PictureLevels[]> = { liczenie, polozenie, porownywanie, figury, cyfry, dzialania, kalendarz, gry };

export const pictureLevels: Record<string, PictureLevel> = { ...Object.fromEntries(Object.entries(units).flatMap(([unit, lessons]) =>
  lessons.flatMap((levels, lesson) => levels.map((level, index) => [`zerowka-${unit}-l${lesson + 1}-${index + 1}`, level])))), ...timePictureLevels, ...k13PictureLevels };

export function generatePictureTask(type: string, seed: number): PictureTask {
  const level = pictureLevels[type];
  if (!level) throw new Error(`Nieznany typ zadania: ${type}`);
  return makePictureTask(type, level, seed);
}
