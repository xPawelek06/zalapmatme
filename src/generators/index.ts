import { generateLevel1 } from './kolejnosc-dzialan/level1';
import { generateLevel2 } from './kolejnosc-dzialan/level2';
import { generateLevel3 } from './kolejnosc-dzialan/level3';
import type { Answer } from '../lib/answers';

export interface Step { label: string; text: string; formulaId?: string; latex?: string }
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
};

export function generateTask(type: string, seed: number): Task {
  const generator = generators[type];
  if (!generator) throw new Error(`Nieznany typ zadania: ${type}`);
  return generator(seed);
}

export function hasGenerators(types: string[]): boolean {
  return types.every((type) => type in generators);
}
