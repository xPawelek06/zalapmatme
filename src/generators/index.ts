import { generateLevel1 } from './kolejnosc-dzialan/level1';
import { generateLevel2 } from './kolejnosc-dzialan/level2';
import { generateLevel3 } from './kolejnosc-dzialan/level3';
import { generateLevel1 as generateFractionsLevel1 } from './ulamki/level1';
import { generateLevel2 as generateFractionsLevel2 } from './ulamki/level2';
import { generateLevel3 as generateFractionsLevel3 } from './ulamki/level3';
import type { Answer } from '../lib/answers';

export interface StepIllustration { kind: 'expression'; latex: string; numbers: number[] }
export interface Step { label: string; text: string; formulaId?: string; latex?: string; illustration: StepIllustration }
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
};

export function generateTask(type: string, seed: number): Task {
  const generator = generators[type];
  if (!generator) throw new Error(`Nieznany typ zadania: ${type}`);
  return generator(seed);
}

export function hasGenerators(types: string[]): boolean {
  return types.every((type) => type in generators);
}
