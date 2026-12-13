import { describe, expect, it } from 'vitest';
import { topics } from '../../src/data/topics';
import { hasGenerators } from '../../src/generators';

describe('topics', () => {
  it('contains the four MVP topics in the documented order', () => {
    expect(topics.map(({ slug }) => slug)).toEqual([
      'kolejnosc-dzialan',
      'ulamki',
      'potegi',
      'pierwiastki',
    ]);
  });

  it('places each topic in the grade used by most textbooks (docs/spis-klas.md)', () => {
    expect(topics.map(({ slug, grade }) => [slug, grade])).toEqual([
      ['kolejnosc-dzialan', 4],
      ['ulamki', 5],
      ['potegi', 7],
      ['pierwiastki', 7],
    ]);
  });

  it('assigns three exercise types to every topic', () => {
    expect(topics.every(({ levels }) => levels.length === 3)).toBe(true);
  });

  it('shows exercises when all topic types have registered generators', () => {
    expect(hasGenerators(topics[0].levels)).toBe(true);
    expect(hasGenerators(topics[1].levels)).toBe(true);
    expect(hasGenerators(['missing-1', 'missing-2', 'missing-3'])).toBe(false);
  });
});
