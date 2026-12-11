import { generateLevel1 } from './kolejnosc-dzialan/level1';
import { generateLevel2 } from './kolejnosc-dzialan/level2';
import { generateLevel3 } from './kolejnosc-dzialan/level3';
import { generateLevel1 as generateFractionsLevel1 } from './ulamki/level1';
import { generateLevel2 as generateFractionsLevel2 } from './ulamki/level2';
import { generateLevel3 as generateFractionsLevel3 } from './ulamki/level3';
import { generateLevel1 as generatePowersLevel1 } from './potegi/level1';
import { generateLevel2 as generatePowersLevel2 } from './potegi/level2';
import { generateLevel3 as generatePowersLevel3 } from './potegi/level3';
import { generateLesson1Level1, generateLesson1Level2, generateLesson1Level3 } from './ulamki-lekcje/czym-jest-ulamek';
import { generateLesson2Level1, generateLesson2Level2, generateLesson2Level3 } from './ulamki-lekcje/wlasciwe-niewlasciwe-mieszane';
import type { InputGenerator, InputTask } from './input-task';
import type { Answer } from '../lib/answers';
import type { StepVisual } from './visual';

export interface Step { label: string; text: string; formulaId?: string; latex?: string; visual: StepVisual }
export interface Method { name: string; steps: Step[] }
export interface Task {
  type: string;
  seed: number;
  promptText: string;
  promptLatex: string;
  answer: Answer;
  methods: Method[];
  hint?: string;
}
export type Generator = (seed: number) => Task;

export const generators: Record<string, Generator> = {
  'kolejnosc-1': generateLevel1,
  'kolejnosc-2': generateLevel2,
  'kolejnosc-3': generateLevel3,
  'ulamki-1': generateFractionsLevel1,
  'ulamki-2': generateFractionsLevel2,
  'ulamki-3': generateFractionsLevel3,
  'potegi-1': generatePowersLevel1,
  'potegi-2': generatePowersLevel2,
  'potegi-3': generatePowersLevel3,
};

export function generateTask(type: string, seed: number): Task {
  const generator = generators[type];
  if (!generator) throw new Error(`Nieznany typ zadania: ${type}`);
  return generator(seed);
}

export function hasGenerators(types: string[]): boolean {
  return types.every((type) => type in generators);
}

/** Zadania z polami do wpisania (lekcje działów). */
export const inputGenerators: Record<string, InputGenerator> = {
  'ulamki-l1-1': generateLesson1Level1,
  'ulamki-l1-2': generateLesson1Level2,
  'ulamki-l1-3': generateLesson1Level3,
  'ulamki-l2-1': generateLesson2Level1,
  'ulamki-l2-2': generateLesson2Level2,
  'ulamki-l2-3': generateLesson2Level3,
};

export function generateInputTask(type: string, seed: number): InputTask {
  const generator = inputGenerators[type];
  if (!generator) throw new Error(`Nieznany typ zadania: ${type}`);
  return generator(seed);
}
