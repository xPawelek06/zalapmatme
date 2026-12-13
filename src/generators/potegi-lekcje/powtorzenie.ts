// Lekcja 10 działu „Potęgi i pierwiastki”: zadania z lekcji 1–9 wymieszane.
import { createRandom } from '../../lib/random';
import type { InputGenerator, InputTask } from '../input-task';
import * as lesson5 from './dzialania-na-potegach';
import * as lesson8 from './dzialania-na-pierwiastkach';
import * as lesson2 from './iloczyn-i-iloraz';
import * as lesson6 from './notacja-wykladnicza';
import * as lesson7 from './pierwiastki';
import * as lesson4 from './potegowanie-iloczynu';
import * as lesson3 from './potegowanie-potegi';
import * as lesson9 from './potegi-i-pierwiastki';
import { makeTask, numField, pick } from './shared';
import * as lesson1 from './wykladnik-naturalny';

const LESSONS = [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7, lesson8, lesson9];

function mixed(type: string, seed: number, pool: InputGenerator[]): InputTask {
  const random = createRandom(seed);
  return { ...pick(random, pool)(random.int(1, 999999)), type, seed };
}

export const level1 = (seed: number) => mixed('potegi-l10-1', seed, LESSONS.map((lesson) => lesson.level1));
export const level2 = (seed: number) => mixed('potegi-l10-2', seed, LESSONS.map((lesson) => lesson.level2));
export const level3 = (seed: number) => mixed('potegi-l10-3', seed, LESSONS.map((lesson) => lesson.level3));

export const check: InputTask = makeTask('potegi-l10-sprawdz', 0, 'Zapisz (2^4)^3 : 2^5 w postaci jednej potęgi, a potem oblicz √50 · √2.', [
  { kind: 'power', label: 'Jedna potęga', answer: [2, 7], step: 1 }, numField(10, 2, 'Iloczyn pierwiastków'),
], [
  ['Policz potęgę potęgi', '4 · 3 = 12, więc (2^4)^3 = 2^12.'],
  ['Podziel potęgi', '12 − 5 = 7, więc 2^12 : 2^5 = 2^7.'],
  ['Pomnóż pierwiastki', '√50 · √2 = √[50 · 2] = √100 = 10.'],
], 'Najpierw nazwij działanie, a dopiero potem wybierz regułę. Potęga potęgi to mnożenie wykładników, a dzielenie potęg to odejmowanie.');
