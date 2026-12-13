import { expect, type Page } from '@playwright/test';

/** Zbiera wyjątki z kodu strony. Wyjątek w React usuwa całe ćwiczenie z ekranu. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

/** Otwiera stronę, przewija do ćwiczeń i czeka, aż przyciski zaczną działać (wyspa Astro traci wtedy atrybut „ssr”). */
export async function openExercises(page: Page, path: string, section = '#cwiczenia'): Promise<void> {
  await page.goto(path);
  await page.locator(`${section} astro-island`).scrollIntoViewIfNeeded();
  await expect(page.locator(`${section} astro-island`)).not.toHaveAttribute('ssr');
}
