import { describe, expect, it } from 'vitest';
import { curriculum } from '../../src/data/curriculum';
import { blockName, topics } from '../../src/data/topics';
import { hasGenerators } from '../../src/generators';

describe('spis materiału', () => {
  it('ma bloki klas z podstawy programowej', () => {
    expect(curriculum.map(({ title }) => title)).toEqual(['Zerówka', 'Klasy 1–3', 'Klasy 4–6', 'Klasy 7–8']);
  });

  it('nie ma pustych działów ani powtórzonych tytułów', () => {
    for (const { title: block, units } of curriculum) {
      expect(new Set(units.map(({ title }) => title)).size, block).toBe(units.length);
      for (const { title, topic, lessons } of units) {
        if (!topic) expect(lessons.length, `${block}, ${title}`).toBeGreaterThan(0);
        expect(new Set(lessons).size, `${block}, ${title}`).toBe(lessons.length);
      }
    }
  });

  it('każdy temat z ćwiczeniami stoi w spisie dokładnie raz, w swoim bloku', () => {
    const placed = curriculum.flatMap(({ title, units }) => units.flatMap(({ topic }) => topic ? [[topic, title]] : []));
    const ready = topics.filter(({ levels, lessons }) => lessons?.some(({ ready }) => ready) || hasGenerators(levels)).map((topic) => [topic.slug, blockName(topic)]);
    expect(placed.sort()).toEqual(ready.sort());
  });

  it('tytuły bez myślnika, gwiazdek i prac klasowych', () => {
    const titles = curriculum.flatMap(({ units }) => units.flatMap(({ title, lessons }) => [title, ...lessons]));
    for (const title of titles) expect(title).not.toMatch(/[–—*]| - |praca klasowa/i);
  });
});
