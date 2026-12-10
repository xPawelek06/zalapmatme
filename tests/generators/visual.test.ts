import { describe, expect, it } from 'vitest';
import type { StepVisual } from '../../src/generators/visual';

describe('typy danych wizualizacji', () => {
  it('zachowuje ułamek i ramkę z wynikiem jako oddzielne węzły', () => {
    const visual: StepVisual = {
      stage: 4,
      line: [{ k: 'box', body: [{ k: 'frac', n: 2, d: 3 }], result: [{ k: 'int', v: 1 }] }],
    };

    expect(visual.line[0]).toMatchObject({ k: 'box', result: [{ k: 'int', v: 1 }] });
  });
});
