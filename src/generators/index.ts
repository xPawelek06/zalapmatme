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
import { generateLesson3Level1, generateLesson3Level2, generateLesson3Level3 } from './ulamki-lekcje/rozszerzanie';
import { generateLesson4Level1, generateLesson4Level2, generateLesson4Level3 } from './ulamki-lekcje/skracanie';
import { generateLesson5Level1, generateLesson5Level2, generateLesson5Level3 } from './ulamki-lekcje/porownywanie';
import { generateLesson6Level1, generateLesson6Level2, generateLesson6Level3 } from './ulamki-lekcje/ulamki-dziesietne';
import { generateLesson7Level1, generateLesson7Level2, generateLesson7Level3 } from './ulamki-lekcje/dodawanie-odejmowanie';
import { generateLesson8Level1, generateLesson8Level2, generateLesson8Level3 } from './ulamki-lekcje/mnozenie';
import { generateLesson9Level1, generateLesson9Level2, generateLesson9Level3 } from './ulamki-lekcje/dzielenie';
import { generateLesson10Level1, generateLesson10Level2, generateLesson10Level3 } from './ulamki-lekcje/dzialania-dziesietne';
import { generateLesson12Level1, generateLesson12Level2, generateLesson12Level3 } from './ulamki-lekcje/wszystko-naraz';
import * as power1 from './potegi-lekcje/wykladnik-naturalny';
import * as power2 from './potegi-lekcje/iloczyn-i-iloraz';
import * as power3 from './potegi-lekcje/potegowanie-potegi';
import * as power4 from './potegi-lekcje/potegowanie-iloczynu';
import * as power5 from './potegi-lekcje/dzialania-na-potegach';
import * as power6 from './potegi-lekcje/notacja-wykladnicza';
import * as power7 from './potegi-lekcje/pierwiastki';
import * as power8 from './potegi-lekcje/dzialania-na-pierwiastkach';
import * as power9 from './potegi-lekcje/potegi-i-pierwiastki';
import * as power10 from './potegi-lekcje/powtorzenie';
import { timeLessons } from './klasy13/czas';
import { percentGenerators } from './procenty/procenty';
import { algebraGenerators, algebraPools } from './wyrazenia/wyrazenia';
import { k13InputGenerators } from '../data/k13';
import type { InputGenerator, InputTask } from './input-task';
import type { Answer } from '../lib/answers';
import type { StepVisual } from './visual';

/** Ile różnych rodzajów zadania ma typ (lib/task-queue.ts). Takie typy losujemy bez powtórek. */
export const taskPools: Record<string, number> = algebraPools;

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

/** Brak typów (dział „Zerówki”) znaczy: temat nie ma ćwiczeń krok po kroku. */
export function hasGenerators(types?: string[]): types is [string, string, string] {
  return !!types && types.every((type) => type in generators);
}

/** Lekcje 1–10 działu „Potęgi i pierwiastki”: typy potegi-l1-1 … potegi-l10-3. */
const powerGenerators: Record<string, InputGenerator> = Object.fromEntries(
  [power1, power2, power3, power4, power5, power6, power7, power8, power9, power10].flatMap(({ level1, level2, level3 }, index) =>
    [level1, level2, level3].map((generator, level) => [`potegi-l${index + 1}-${level + 1}`, generator])),
);

/** Zadania z polami do wpisania (lekcje działów). */
export const inputGenerators: Record<string, InputGenerator> = {
  'ulamki-l1-1': generateLesson1Level1,
  'ulamki-l1-2': generateLesson1Level2,
  'ulamki-l1-3': generateLesson1Level3,
  'ulamki-l2-1': generateLesson2Level1,
  'ulamki-l2-2': generateLesson2Level2,
  'ulamki-l2-3': generateLesson2Level3,
  'ulamki-l3-1': generateLesson3Level1,
  'ulamki-l3-2': generateLesson3Level2,
  'ulamki-l3-3': generateLesson3Level3,
  'ulamki-l4-1': generateLesson4Level1,
  'ulamki-l4-2': generateLesson4Level2,
  'ulamki-l4-3': generateLesson4Level3,
  'ulamki-l5-1': generateLesson5Level1,
  'ulamki-l5-2': generateLesson5Level2,
  'ulamki-l5-3': generateLesson5Level3,
  'ulamki-l6-1': generateLesson6Level1,
  'ulamki-l6-2': generateLesson6Level2,
  'ulamki-l6-3': generateLesson6Level3,
  'ulamki-l7-1': generateLesson7Level1,
  'ulamki-l7-2': generateLesson7Level2,
  'ulamki-l7-3': generateLesson7Level3,
  'ulamki-l8-1': generateLesson8Level1,
  'ulamki-l8-2': generateLesson8Level2,
  'ulamki-l8-3': generateLesson8Level3,
  'ulamki-l9-1': generateLesson9Level1,
  'ulamki-l9-2': generateLesson9Level2,
  'ulamki-l9-3': generateLesson9Level3,
  'ulamki-l10-1': generateLesson10Level1,
  'ulamki-l10-2': generateLesson10Level2,
  'ulamki-l10-3': generateLesson10Level3,
  'ulamki-l12-1': generateLesson12Level1,
  'ulamki-l12-2': generateLesson12Level2,
  'ulamki-l12-3': generateLesson12Level3,
  ...powerGenerators,
  ...timeLessons,
  ...percentGenerators,
  ...algebraGenerators,
  ...k13InputGenerators,
};

export function generateInputTask(type: string, seed: number): InputTask {
  const generator = inputGenerators[type];
  if (!generator) throw new Error(`Nieznany typ zadania: ${type}`);
  return generator(seed);
}
