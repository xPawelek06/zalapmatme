import type { Task } from '../index';
import { buildOrderedTask } from './engine';

export function task(type: string, seed: number, expression: string, _value: number, _work: string[], _labels: string[], hint?: string): Task {
  return buildOrderedTask(type, seed, expression, hint, type !== 'kolejnosc-1');
}

export function divisionHint(expression: string, value: number): string {
  return `MnoĹĽenie i dzielenie sÄ… rĂłwnorzÄ™dne. W tym zadaniu policz od lewej: ${expression} = ${value}.`;
}

export function powerHint(expression: string, base: number, squared: number): string {
  return `W zadaniu ${expression} potÄ™ga dotyczy tylko podstawy ${base}: ${base} Â· ${base} = ${squared}.`;
}
