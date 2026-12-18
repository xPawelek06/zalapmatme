// Zadania obrazkowe działu „Kalendarz i czas” (klasy 1–3): lekcje 1–8 i 12. Lekcje 9–11 mają pola do wpisania (czas.ts).
import type { PictureLevel } from '../zerowka/picture-task';
import { calendarLessons } from './kalendarz';
import { reviewLesson } from './powtorzenie';
import { clockLessons } from './zegar';

const lessons: { number: number; levels: PictureLevel[] }[] = [...[...calendarLessons, ...clockLessons].map((levels, index) => ({ number: index + 1, levels })), { number: 12, levels: reviewLesson }];

export const timePictureLevels: Record<string, PictureLevel> = Object.fromEntries(lessons.flatMap(({ number, levels }) =>
  levels.map((level, index) => [`klasy13-czas-l${number}-${index + 1}`, level])));
