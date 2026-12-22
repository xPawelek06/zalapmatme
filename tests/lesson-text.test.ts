import { describe, expect, it } from 'vitest';
import { richText } from '../src/lib/fraction-pictures';
import { lessonText } from '../src/lib/lesson-text';

describe('tekst z działaniami', () => {
  it('krótkie działanie z wynikiem zostaje w jednym wierszu, długie łamie się przed znakiem równości', () => {
    expect(richText('Liczysz 24 : 8 = 3, więc 5.')).toBe('Liczysz <span class="nw">24 : 8 = 3,</span> więc 5.');
    expect(richText('1,2 < 1,25')).toBe('<span class="nw">1,2 &lt; 1,25</span>');
    expect(richText('1250 + 3400 + 12 = 4662')).toBe('<span class="nw">1250 + 3400 + 12</span> <span class="nw">= 4662</span>');
  });
  it('ułamek z działaniem i pogrubienie w treści lekcji', () => {
    const html = lessonText('**Tak:** {{2 · 4|3 · 4}} = {{8/12}}');
    expect(html).toContain('<b>Tak:</b>');
    expect(html).toContain('<span>2 · 4</span><span>3 · 4</span>');
    expect(html).not.toMatch(/[{}|\uE000\uE001]/);
  });
});
