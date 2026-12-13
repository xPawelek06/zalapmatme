import { describe, expect, it } from 'vitest';
import { curriculum } from '../../src/data/curriculum';

describe('spis materiału klas 0–8', () => {
  it('ma każdą klasę raz, po kolei', () => {
    expect(curriculum.map(({ grade }) => grade)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it('nie ma pustych działów ani powtórzonych tytułów', () => {
    for (const { grade, units } of curriculum) {
      expect(new Set(units.map(({ title }) => title)).size, `klasa ${grade}`).toBe(units.length);
      for (const { title, lessons } of units) {
        expect(lessons.length, `klasa ${grade}, ${title}`).toBeGreaterThan(0);
        expect(new Set(lessons).size, `klasa ${grade}, ${title}`).toBe(lessons.length);
      }
    }
  });

  it('tytuły bez myślnika, gwiazdek i prac klasowych', () => {
    const titles = curriculum.flatMap(({ units }) => units.flatMap(({ title, lessons }) => [title, ...lessons]));
    for (const title of titles) expect(title).not.toMatch(/[–—*]| - |praca klasowa/i);
  });
});
