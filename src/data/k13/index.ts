// Działy klas 1–3 (bez „Kalendarza i czasu”, który ma własne pliki). Każdy dział: src/data/k13/<slug>.ts.
// Typy zadań: k13-<dział>-l<lekcja>-<poziom>.
import type { InputGenerator } from '../../generators/input-task';
import type { PictureLevel } from '../../generators/zerowka/picture-task';
import type { Lesson, Topic } from '../topics';
import type { KidContent } from '../zerowka-tresc';
import { addTo10 } from './dodawanie-do-10';
import { addTo100 } from './dodawanie-do-100';
import { multiply } from './mnozenie';
import { numbersTo1000 } from './liczby-do-1000';
import { position } from './polozenie';
import { shapes13 } from './figury';
import { numbersTo10, numbersTo100 } from './liczby-do-100';
import { inputGenerator, type Unit13 } from './helpers';

export const units13: Unit13[] = [position, numbersTo10, addTo10, numbersTo100, addTo100, multiply, numbersTo1000, shapes13];

const typeOf = (unit: string, lesson: number) => `k13-${unit}-l${lesson}`;
export const k13Topics: Topic[] = units13.map(({ slug, title, section, order, description, lessons }) => ({
  slug, title, grades: '1–3', section, order, description,
  lessons: lessons.map(({ slug: id, title: name, description: about, levels }, i): Lesson => {
    const type = typeOf(slug, i + 1), list: [string, string, string] = [`${type}-1`, `${type}-2`, `${type}-3`];
    return { number: i + 1, slug: id, title: name, description: about, ready: true, ...('input' in levels ? { inputLevels: list } : { pictureLevels: list }) };
  }),
}));
export const k13Content: Record<string, KidContent> = Object.fromEntries(units13.flatMap(({ slug, lessons }) => lessons.map((l) => [`${slug}/${l.slug}`, l.content])));
export const k13InputGenerators: Record<string, InputGenerator> = Object.fromEntries(units13.flatMap(({ slug, lessons }) => lessons.flatMap(({ levels }, i) =>
  'input' in levels ? levels.input.map((level, j) => { const type = `${typeOf(slug, i + 1)}-${j + 1}`; return [type, inputGenerator(type, level)]; }) : [])));
export const k13PictureLevels: Record<string, PictureLevel> = Object.fromEntries(units13.flatMap(({ slug, lessons }) => lessons.flatMap(({ levels }, i) =>
  'picture' in levels ? levels.picture.map((level, j) => [`${typeOf(slug, i + 1)}-${j + 1}`, level]) : [])));
