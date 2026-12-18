import { k13Topics } from '../../src/data/k13';
import { describe, expect, it } from 'vitest';
import { topics } from '../../src/data/topics';
import { hasGenerators } from '../../src/generators';

describe('topics', () => {
  it('contains the ready topics in the documented order', () => {
    expect(topics.map(({ slug }) => slug)).toEqual([
      ...['liczenie', 'polozenie', 'porownywanie', 'figury', 'cyfry', 'dzialania', 'kalendarz', 'gry'].map((id) => `zerowka-${id}`),
      'kalendarz-i-czas',
      ...k13Topics.map(({ slug }) => slug),
      'kolejnosc-dzialan',
      'ulamki',
      'potegi',
      'procenty',
    ]);
  });

  it('assigns three exercise types to every topic, or to every lesson of the youngest', () => {
    expect(topics.every(({ grades, levels, lessons }) => grades === 'Zerówka' || grades === '1–3' ? lessons!.every(({ pictureLevels, inputLevels, mixedLevels }) => (pictureLevels ?? inputLevels ?? mixedLevels)?.length === 3) : levels?.length === 3 || (!!lessons && lessons.every(({ inputLevels }) => inputLevels?.length === 3)))).toBe(true);
  });

  it('shows exercises when all topic types have registered generators', () => {
    expect(hasGenerators(topics.find(({ slug }) => slug === 'kolejnosc-dzialan')!.levels)).toBe(true);
    expect(hasGenerators(topics.find(({ slug }) => slug === 'ulamki')!.levels)).toBe(true);
    expect(hasGenerators(['missing-1', 'missing-2', 'missing-3'])).toBe(false);
  });
});
