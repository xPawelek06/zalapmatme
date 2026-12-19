import { describe, expect, it } from 'vitest';
import { isReviewed, PASSWORD_HASH, reviewed } from '../../src/data/sprawdzone';
import { topics } from '../../src/data/topics';

describe('sprawdzone lekcje', () => {
  it('każdy wpis to istniejąca, gotowa lekcja albo dział bez lekcji', () => {
    const real = topics.flatMap(({ slug, lessons }) => lessons ? lessons.filter(({ ready }) => ready).map((lesson) => `${slug}/${lesson.slug}`) : [slug]);
    for (const path of reviewed) expect(real, path).toContain(path);
  });

  it('ta sama nazwa lekcji w innym dziale nie otwiera się przypadkiem', () => {
    expect(isReviewed('wyrazenia', 'suma-algebraiczna')).toBe(true);
    expect(isReviewed('potegi', 'suma-algebraiczna')).toBe(false);
    expect(isReviewed('wyrazenia')).toBe(false);
  });

  it('w kodzie jest tylko skrót hasła', () => expect(PASSWORD_HASH).toMatch(/^[0-9a-f]{64}$/));
});
