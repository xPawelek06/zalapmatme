import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import StepVisual from '../../src/components/exercise/StepVisual';

describe('StepVisual', () => {
  it('renderuje ramkę, mnożnik, skracanie na krzyż i listę NWW', () => {
    const markup = renderToStaticMarkup(createElement(StepVisual, { visual: {
      stage: 4,
      list: { d1: 4, m1: [4, 8, 12], d2: 6, m2: [6, 12], lcm: 12 },
      line: [
        { k: 'box', body: [{ k: 'frac', n: 1, d: 2, mul: 3, cutN: { to: 1, mark: 'cut' } }], result: [{ k: 'mixed', w: 1, n: 1, d: 2 }] },
        { k: 'op', v: '·' },
        { k: 'cross', left: { n: 2, d: 3 }, right: { n: 3, d: 4 }, a: { by: 2, top: 1, bottom: 2 }, b: null },
        { k: 'pow', base: [{ k: 'neg', body: [{ k: 'int', v: 5 }] }], exp: 2 },
      ],
    } }));

    expect(markup).toContain('result-box');
    expect(markup).toContain('·3');
    expect(markup).toContain('pair-none');
    expect(markup).toContain('NWW(4, 6)');
    expect(markup).toContain('<sup>2</sup>');
    expect(markup).toContain('−<span>5</span>');
  });
});
