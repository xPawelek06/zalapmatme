// Sceny pór dnia: proporcje 4:3, unikalne numery gradientów, każde odwołanie url(#…) ma swoją definicję, nic z internetu.
import { describe, expect, it } from 'vitest';
import { scene, type ScenePart } from '../../src/lib/day-scenes';
import { DAY_PARTS } from '../../src/generators/klasy13/kalendarz';
import { photo } from '../../src/lib/day-photos';

const PARTS = ['ranek', 'przedpołudnie', 'południe', 'popołudnie', 'wieczór', 'noc'] as ScenePart[];
const ids = (svg: string) => [...svg.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id!);

describe('sceny pór dnia', () => {
  it('są wszystkie pory z lekcji, każda inna', () => {
    expect(DAY_PARTS.map(({ name }) => name)).toEqual(PARTS);
    expect(new Set(PARTS.map((part) => scene(part).replace(/ds\d+/g, 'x'))).size).toBe(6);
  });
  it('mają proporcje 4:3 i opis', () => {
    for (const part of PARTS) { const svg = scene(part, 200); expect(svg).toContain('width="200" height="150"'); expect(svg).toContain(`aria-label="${part}"`); }
    expect(scene('noc', 120)).toContain('height="90"');
  });
  it('numery gradientów nie powtarzają się nawet przy wielu scenach na stronie', () => {
    const all = [...PARTS, ...PARTS].flatMap((part) => ids(scene(part)));
    expect(new Set(all).size).toBe(all.length);
  });
  it('każde url(#) i każde odwołanie ma definicję, bez zasobów z internetu', () => {
    for (const part of PARTS) {
      const svg = scene(part), defined = ids(svg);
      for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g)) expect(defined, `${part}: ${ref}`).toContain(ref);
      expect(svg).not.toMatch(/https?:|<image|href=/);
    }
  });
  it('photo() daje scenę, dopóki nie ma zdjęć', () => {
    for (const part of PARTS) expect(photo(part)).toContain('day-scene');
  });
});
