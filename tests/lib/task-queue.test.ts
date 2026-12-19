import { describe, expect, it } from 'vitest';
import { generateInputTask, taskPools } from '../../src/generators';
import { createRandom } from '../../src/lib/random';
import { taskQueue, variantOf } from '../../src/lib/task-queue';

describe('zadania bez powtórek', () => {
  it('każda runda ma wszystkie rodzaje po razie, druga to drugie warianty', () => {
    for (let start = 1; start <= 50; start++) {
      const random = createRandom(start), next = taskQueue(20, () => random.int(0, 4294967295)), seeds = Array.from({ length: 80 }, next);
      for (const round of [0, 1, 2, 3]) {
        const part = seeds.slice(round * 20, round * 20 + 20).map((seed) => variantOf(seed, 20));
        expect(new Set(part.map(({ index }) => index)).size).toBe(20);
        expect(part.every(({ second }) => second === (round % 2 === 1))).toBe(true);
      }
      for (const seed of seeds) { expect(seed).toBeGreaterThanOrEqual(1); expect(seed).toBeLessThanOrEqual(999999); }
      for (const i of [20, 40, 60]) expect(variantOf(seeds[i]!, 20).index).not.toBe(variantOf(seeds[i - 1]!, 20).index);
    }
  });
  it('40 kolejnych zadań z puli to 40 różnych treści', () => {
    for (const [type, size] of Object.entries(taskPools)) {
      const random = createRandom(7), next = taskQueue(size, () => random.int(0, 4294967295));
      const shapes = Array.from({ length: 2 * size }, () => generateInputTask(type, next()).prompt.replace(/\d+/g, '#'));
      expect(new Set(shapes).size, type).toBe(2 * size);
    }
  });
});
