import { describe, expect, it } from 'vitest';
import { DIVISORS, divisibilitySteps, EXAMPLE_NUMBERS, RULES } from '../src/lib/divisibility';
import { denominatorReason, fractionWords, SUPPORTED_DENOMINATORS } from '../src/lib/fraction-words';
import { markText, unmark } from '../src/lib/marks';

describe('cechy podzielności krok po kroku', () => {
  it('wniosek zgadza się z dzieleniem dla każdej liczby od 10 do 9999', () => {
    for (const d of DIVISORS) for (let n = 10; n <= 9999; n += n < 1300 ? 1 : 37) {
      const steps = divisibilitySteps(n, d), last = steps.at(-1)!, before = steps.slice(0, -1).map(({ text }) => text).join(' ');
      expect(last.text.includes(`nie dzieli się przez ${d} bez`), `${n} przez ${d}`).toBe(n % d !== 0);
      expect(last.text).toContain(n % d === 0 ? `= ${n / d}, bez reszty` : `= ${Math.floor(n / d)} reszta ${n % d}`);
      // Kroki prowadzą do tego samego wniosku co dzielenie.
      if (d === 3 || d === 4 || d === 9) expect(before.includes('bez reszty') && !before.includes('nie dzieli'), `${n} przez ${d}: ${before}`).toBe(n % d === 0);
      if ([2, 5, 10, 25, 100].includes(d)) expect(before.includes('nie pasuje'), `${n} przez ${d}`).toBe(n % d !== 0);
      expect(JSON.stringify(steps)).not.toMatch(/undefined|NaN/);
    }
  });
  it('przykłady startowe dzielą się bez reszty, a każda reguła ma opis', () => {
    for (const d of DIVISORS) { expect(EXAMPLE_NUMBERS[d]! % d).toBe(0); expect(RULES[d]).toBeTruthy(); }
  });
});

describe('dlaczego „ósme”, a nie „ósmych”', () => {
  it('uzasadnienie podaje tę samą formę, która stoi w odczytanym ułamku', () => {
    for (const d of SUPPORTED_DENOMINATORS) for (let n = 1; n <= Math.min(d, 99); n++) {
      const form = denominatorReason(n, d).match(/„(.+)”/)![1]!;
      expect(fractionWords(n, d).endsWith(` ${form}`), `${n}/${d}`).toBe(true);
    }
  });
});

describe('ułamki w kolorach', () => {
  it('licznik fioletowy, mianownik zielony, całości niebieskie', () => {
    expect(markText('{{*3/4}}')).toBe('<span class="fr" role="math" aria-label="3 przez 4"><span><span class="tm k1">3</span></span><span><span class="tm k2">4</span></span></span>');
    expect(markText('{{*2 3/4}}')).toContain('<span class="tm k4">2</span>');
    expect(markText('{{*3 · [k3|2]|4 · [k3|2]}}')).toContain('<span class="tm k3">2</span>');
    for (const text of ['{{*3/4}} = {{*3 · [k3|2]|4 · [k3|2]}}', '{{[k1|4]/9}}', '{{□/[k2|8]}}', '[k3|4] · {{*2 3/4}}']) expect(markText(text)).not.toMatch(/[{}[\]|*\uE000-\uF8FF]/);
  });
  it('unmark zostawia zwykły zapis', () => expect(unmark('{{*3 · [k3|2]|4}} i {{*2 1/3}}')).toBe('{{3 · 2|4}} i {{2 1/3}}'));
});
