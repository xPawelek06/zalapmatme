// Losowanie planu dnia: liczba zajęć 5–8, różne godziny, sensowna kolejność.
import { describe, expect, it } from 'vitest';
import { ACTIVITIES, drawPlan } from '../../src/lib/plan-day';
import { createRandom } from '../../src/lib/random';

const SEEDS = Array.from({ length: 3000 }, (_, i) => i * 7919 + 3);
const plans = SEEDS.map((seed) => ({ seed, plan: drawPlan(createRandom(seed)) }));

describe('drawPlan', () => {
  it('losuje od 5 do 8 zajęć i każda liczba się zdarza', () => {
    const counts = new Set(plans.map(({ plan }) => plan.length));
    expect([...counts].sort()).toEqual([5, 6, 7, 8]);
  });
  it('zajęcia się nie powtarzają, godziny są różne i mieszczą się w widełkach', () => {
    for (const { seed, plan } of plans) {
      expect(new Set(plan.map(({ name }) => name)).size, `ziarno ${seed}`).toBe(plan.length);
      expect(new Set(plan.map(({ time }) => time)).size, `ziarno ${seed}`).toBe(plan.length);
      for (const { name, time } of plan) {
        const [, from, to] = ACTIVITIES.find(([activity]) => activity === name)!;
        expect(time, `${name} ziarno ${seed}`).toBeGreaterThanOrEqual(from);
        expect(time, `${name} ziarno ${seed}`).toBeLessThanOrEqual(to);
        expect(time % 5, name).toBe(0);
      }
    }
  });
  it('śniadanie jest przed wyjściem do szkoły, a WF po wyjściu', () => {
    let both = 0, wf = 0;
    for (const { seed, plan } of plans) {
      const sorted = [...plan].sort((a, b) => a.time - b.time).map(({ name }) => name), place = (name: string) => sorted.indexOf(name);
      if (place('śniadanie') >= 0 && place('wyjście do szkoły') >= 0) { both++; expect(place('śniadanie'), `ziarno ${seed}`).toBeLessThan(place('wyjście do szkoły')); }
      if (place('lekcja WF') >= 0 && place('wyjście do szkoły') >= 0) { wf++; expect(place('lekcja WF'), `ziarno ${seed}`).toBeGreaterThan(place('wyjście do szkoły')); }
      if (place('kąpiel') >= 0 && place('czytanie przed snem') >= 0) expect(place('kąpiel'), `ziarno ${seed}`).toBeLessThan(place('czytanie przed snem'));
    }
    // test nie jest pusty: te zajęcia naprawdę trafiają do planów
    expect(both).toBeGreaterThan(50);
    expect(wf).toBeGreaterThan(50);
  });
  it('szkoła i wizyta u babci albo zakupy o 10:00 nie trafiają do jednego planu', () => {
    for (const { seed, plan } of plans) {
      const names = plan.map(({ name }) => name);
      expect(names.some((name) => ['wyjście do szkoły', 'lekcja WF'].includes(name)) && names.some((name) => ['wizyta u babci', 'zakupy z mamą'].includes(name)), `ziarno ${seed}`).toBe(false);
    }
  });
  it('zajęcia są zróżnicowane: każde trafia do jakiegoś planu', () => {
    const seen = new Set(plans.flatMap(({ plan }) => plan.map(({ name }) => name)));
    expect(seen.size).toBe(ACTIVITIES.length);
  });
});
