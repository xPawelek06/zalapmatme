// Zadania bez powtórek: w puli jest `size` rodzajów zadania. Najpierw każdy raz, w losowej kolejności,
// potem runda podobnych (drugie warianty), potem znowu pierwsze z innymi liczbami. Numer zadania (seed) koduje rodzaj i rundę.
export interface Variant { index: number; second: boolean }

export function variantOf(seed: number, size: number): Variant {
  const at = (seed - 1) % (2 * size);
  return { index: at % size, second: at >= size };
}

/** random: nieujemna liczba całkowita (np. z crypto). Zwraca funkcję podającą kolejne numery zadań, 1–999999. */
export function taskQueue(size: number, random: () => number): () => number {
  const copies = Math.floor(999999 / (2 * size));
  let bag: number[] = [], round = -1, last = -1;
  return () => {
    if (bag.length === 0) {
      round++;
      bag = Array.from({ length: size }, (_, i) => i);
      for (let i = size - 1; i > 0; i--) { const j = random() % (i + 1); [bag[i], bag[j]] = [bag[j]!, bag[i]!]; }
      if (bag.at(-1) === last) bag.reverse(); // ten sam wzorek dwa razy z rzędu na przełomie rund
    }
    last = bag.pop()!;
    return 1 + last + (round % 2) * size + 2 * size * (random() % copies);
  };
}
