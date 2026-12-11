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
    expect(markup).toContain('<span class="neg-sign">−</span><span>5</span>');
  });

  it('rezerwuje miejsce pod ułamkiem w wyniku ramki, żeby nie ucinało mianownika', () => {
    const tall = renderToStaticMarkup(createElement(StepVisual, { visual: { stage: 1, line: [
      { k: 'box', body: [{ k: 'mixed', w: 1, n: 3, d: 4 }], result: [{ k: 'frac', n: 7, d: 4 }] },
    ] } }));
    const flat = renderToStaticMarkup(createElement(StepVisual, { visual: { stage: 3, line: [
      { k: 'box', body: [{ k: 'int', v: 12 }, { k: 'op', v: ':' }, { k: 'int', v: 3 }], result: [{ k: 'int', v: 4 }] },
    ] } }));
    expect(tall).toContain('result-box tall-result');
    expect(tall).toMatch(/box-result-line">.*fraction-top">7<.*fraction-bottom">4</);
    expect(flat).not.toContain('result-box tall-result');
  });

  it('skracanie na krzyż: skreślone liczby z nowymi, pary w kolorach A i B', () => {
    const markup = renderToStaticMarkup(createElement(StepVisual, { visual: { stage: 4, line: [
      { k: 'cross', left: { n: 5, d: 4 }, right: { n: 8, d: 5 }, a: { by: 5, top: 1, bottom: 1 }, b: { by: 4, top: 2, bottom: 1 } },
    ] } }));
    expect(markup).toContain('cross-top cross-c1"><span class="cross-cut top" data-mark="pairA"><span>5</span><b>1</b>');
    expect(markup).toContain('cross-bottom cross-c1"><span class="cross-cut bottom" data-mark="pairB"><span>4</span><b>1</b>');
    expect(markup).toContain('cross-top cross-c3"><span class="cross-cut top" data-mark="pairB"><span>8</span><b>2</b>');
    expect(markup).toContain('class="pair-a"');
    expect(markup).toContain('class="pair-b"');
  });
});
