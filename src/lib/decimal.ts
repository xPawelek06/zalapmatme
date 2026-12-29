// Ułamki dziesiętne na liczbach całkowitych, bez floatów: 3,45 to { units: 345, places: 2 }.

export interface Decimal { units: number; places: number }

/** Usuwa zera na końcu części po przecinku: 0,50 → 0,5. */
export function normalizeDecimal({ units, places }: Decimal): Decimal {
  while (places > 0 && units % 10 === 0) { units /= 10; places--; }
  return { units, places };
}

/** Zapis z przecinkiem. Liczba cyfr po przecinku taka jak `places` (zera na końcu zostają). */
export function decimalText({ units, places }: Decimal): string {
  if (places === 0) return String(units);
  const digits = String(units).padStart(places + 1, '0');
  return `${digits.slice(0, -places)},${digits.slice(-places)}`;
}

/** Dopisuje zera na końcu, żeby po przecinku było `places` cyfr. */
export function padDecimal(value: Decimal, places: number): Decimal {
  return { units: value.units * 10 ** (places - value.places), places };
}

/** Usuwa spacje z brzegów i spacje oddzielające tysiące: „19 500” → „19500”. „1 2” zostaje bez zmian. */
export function joinThousands(text: string): string {
  const trimmed = text.trim();
  return /^\d{1,3}(?:\s\d{3})+(?![\d\s])/.test(trimmed) ? trimmed.replace(/\s/g, '') : trimmed;
}

/** „0,75”, „0.75”, „0. 75”, „3” → Decimal bez zer na końcu. Inny zapis → null. */
export function parseDecimal(text: string): Decimal | null {
  const match = joinThousands(text).match(/^(\d{1,10})(?:\s*[,.]\s*(\d{1,8}))?$/);
  if (!match) return null;
  const after = match[2] ?? '';
  return normalizeDecimal({ units: Number(match[1]! + after), places: after.length });
}
