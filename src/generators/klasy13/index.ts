// Zadania obrazkowe działu „Kalendarz i czas” (klasy 1–3): lekcje 1–8 i 12. Lekcje 9–11 mają pola do wpisania (czas.ts).
import type { PictureLevel } from '../zerowka/picture-task';
import { calendarLessons } from './kalendarz';
import { reviewLesson } from './powtorzenie';
import { clockLessons, handsPictureLevels } from './zegar';

// Lekcje 1–7 i 12 mają trzy poziomy z wyborem. Lekcja 8 ma wybór tylko na poziomach 1 i 2 (poziom 3 wpisuje się: czas.ts).
const lessons: { number: number; levels: PictureLevel[] }[] = [...[...calendarLessons, ...clockLessons].map((levels, index) => ({ number: index + 1, levels })), { number: 8, levels: handsPictureLevels }, { number: 12, levels: reviewLesson }];

export const timePictureLevels: Record<string, PictureLevel> = Object.fromEntries(lessons.flatMap(({ number, levels }) =>
  levels.map((level, index) => [`klasy13-czas-l${number}-${index + 1}`, level])));
