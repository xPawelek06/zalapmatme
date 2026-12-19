// Krótki zapis treści lekcji: {{3/4}} i {{2 3/4}} jak w zadaniach, {{2 · 4|3 · 4}} ułamek z działaniem, **pogrubienie**.
import { fractionHtml, richText } from './fraction-pictures';
import { markText } from './marks';

export function lessonText(source: string): string {
  return markText(source, richText)
    .replace(/\{\{([^{}|]+)\|([^{}|]+)\}\}/g, (_, n: string, d: string) => fractionHtml(n, d))
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}
