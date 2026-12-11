// Stan kart ścieżki tematu przy danym kroku przykładu (docs/ui-design.md, „Ścieżka tematu”).
// active: stopień bieżącego kroku; done: wcześniejszy stopień użyty w tym przykładzie; skip: wcześniejszy nieużyty.

export type CardState = 'active' | 'done' | 'skip' | '';

export function pathCardStates(levels: number[], stepStages: number[], current: number): CardState[] {
  const stage = stepStages[current] ?? 0;
  const used = new Set(stepStages.slice(0, current).filter((value) => value > 0 && value < 99));
  return levels.map((level) => {
    if (level === stage) return 'active';
    if (level < stage) return used.has(level) ? 'done' : 'skip';
    return '';
  });
}

/** Czy przed linią historii stoi „=”: pierwsza linia (wyjściowy zapis) nie, każda kolejna tak. */
export function historyPrefix(index: number): string {
  return index === 0 ? '' : '=';
}
