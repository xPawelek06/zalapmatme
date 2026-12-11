import { describe, expect, it } from 'vitest';
import { historyPrefix, pathCardStates } from '../../src/lib/path-state';
import { resolveBoxes } from '../../src/generators/visual';
import { examples as orderExamples } from '../../src/data/examples/kolejnosc-dzialan';
import { examples as fractionExamples } from '../../src/data/examples/ulamki';
import { examples as powerExamples } from '../../src/data/examples/potegi';
import { paths } from '../../src/data/paths';

describe('ścieżka tematu', () => {
  it('przy każdym kroku z stopniem dokładnie jedna karta jest aktywna i to stopień kroku', () => {
    const all = { 'kolejnosc-dzialan': orderExamples, ulamki: fractionExamples, potegi: powerExamples } as const;
    for (const [slug, examples] of Object.entries(all)) {
      const levels = paths[slug as keyof typeof paths].map((stage) => stage.level);
      for (const steps of Object.values(examples)) {
        const stages = steps.map((step) => step.visual.stage);
        stages.forEach((stage, current) => {
          const states = pathCardStates(levels, stages, current);
          const active = states.flatMap((state, i) => state === 'active' ? [levels[i]] : []);
          expect(active).toEqual(levels.includes(stage) ? [stage] : []);
        });
      }
    }
  });
  it('wcześniejsze stopnie: użyte „done”, pominięte „skip”', () => {
    expect(pathCardStates([1, 2, 3, 4], [0, 1, 3], 2)).toEqual(['done', 'skip', 'active', '']);
  });
  it('„=” nie stoi przed pierwszą linią historii', () => {
    expect(historyPrefix(0)).toBe('');
    expect(historyPrefix(1)).toBe('=');
  });
  it('ramka w podstawie potęgi też zamienia się na wynik', () => {
    const line = resolveBoxes([{ k: 'pow', base: [{ k: 'box', body: [{ k: 'int', v: 5 }], result: [{ k: 'int', v: 4 }] }], exp: 2 }], 'result');
    expect(JSON.stringify(line)).not.toContain('"box"');
    expect(line).toEqual([{ k: 'pow', base: [{ k: 'int', v: 4 }], exp: 2 }]);
  });
});
