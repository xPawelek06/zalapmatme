import { describe, expect, it } from 'vitest';
import { richText } from '../src/lib/fraction-pictures';
import { lessonText } from '../src/lib/lesson-text';

describe('tekst z działaniami', () => {
  it('działanie zostaje w jednym wierszu, łamać wolno przed znakiem równości', () => {
    expect(richText('Liczysz 24 : 8 = 3, więc 5.')).toBe('Liczysz <span class="nw">24 : 8</span> <span class="nw">= 3,</span> więc 5.');
    expect(richText('1,2 < 1,25')).toBe('1,2 <span class="nw">&lt; 1,25</span>');
  });
  it('ułamek z działaniem i pogrubienie w treści lekcji', () => {
    const html = lessonText('**Tak:** {{2 · 4|3 · 4}} = {{8/12}}');
    expect(html).toContain('<b>Tak:</b>');
    expect(html).toContain('<span>2 · 4</span><span>3 · 4</span>');
    expect(html).not.toMatch(/[{}|\uE000\uE001]/);
  });
});
