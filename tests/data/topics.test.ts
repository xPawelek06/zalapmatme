import { describe, expect, it } from 'vitest';
import { topics } from '../../src/data/topics';

describe('topics', () => {
  it('contains the four MVP topics in the documented order', () => {
    expect(topics.map(({ slug }) => slug)).toEqual([
      'kolejnosc-dzialan',
      'ulamki',
      'potegi',
      'pierwiastki',
    ]);
  });

  it('assigns three exercise types to every topic', () => {
    expect(topics.every(({ levels }) => levels.length === 3)).toBe(true);
  });
});
