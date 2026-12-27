// Klikane elementy w treści lekcji z ułamków: czytanie dziesiętnych, odwrotność, przesuwanie przecinka.
import { expect, test, type Page } from '@playwright/test';
import { collectErrors } from './helpers';

async function open(page: Page, path: string) {
  await page.goto(path);
  const box = page.locator('.tryout').first();
  await box.scrollIntoViewIfNeeded();
  await expect(box.locator('xpath=ancestor::astro-island')).not.toHaveAttribute('ssr');
  return box;
}

for (const width of [1280, 360]) test.describe(`szerokość ${width}`, () => {
  test.use({ viewport: { width, height: 800 } });
  const fits = (page: Page) => expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

  test('lekcja 6: czytanie przykładu, własnej liczby i komunikat przy złym zapisie', async ({ page }) => {
    const errors = collectErrors(page), box = await open(page, 'tematy/ulamki/ulamki-dziesietne/');
    await box.getByRole('button', { name: '2,4', exact: true }).click();
    await expect(box.locator('.steps li')).toHaveCount(1);
    await box.getByRole('button', { name: 'Pokaż wszystko' }).click();
    await expect(box).toContainText('dwa i cztery dziesiąte');
    await box.locator('input').fill('0,102');
    await box.getByRole('button', { name: 'Pokaż wszystko' }).click();
    await expect(box).toContainText('sto dwie tysięczne');
    await fits(page);
    for (const bad of ['5', '3,', 'abc', '3,00']) { await box.locator('input').fill(bad); await expect(box.locator('.note')).toContainText('Wpisz liczbę z przecinkiem'); }
    expect(errors).toEqual([]);
  });

  test('lekcja 9: odwrotność ułamka, liczby naturalnej i mieszanej', async ({ page }) => {
    const errors = collectErrors(page), box = await open(page, 'tematy/ulamki/dzielenie/');
    for (const [name, steps] of [['5', 3], ['2 i 1 przez 2', 3], ['2 przez 3', 2]] as const) {
      await box.getByRole('button', { name, exact: true }).click();
      await box.getByRole('button', { name: 'Pokaż wszystko' }).click();
      await expect(box.locator('.steps li')).toHaveCount(steps);
      await fits(page);
    }
    expect(errors).toEqual([]);
  });

  test('lekcja 10: każde działanie i własna liczba', async ({ page }) => {
    const errors = collectErrors(page), box = await open(page, 'tematy/ulamki/dzialania-dziesietne/');
    for (const [name, result] of [['razy 10', '35'], ['razy 100', '350'], ['razy 1000', '3500'], ['podzielić przez 10', '0,35'], ['podzielić przez 100', '0,035'], ['podzielić przez 1000', '0,0035']] as const) {
      await box.getByRole('button', { name, exact: true }).click();
      await box.getByRole('button', { name: 'Pokaż wszystko' }).click();
      await expect(box.locator('.steps li').last()).toContainText(`Wychodzi ${result}.`);
      await fits(page);
    }
    await box.locator('input').fill('0');
    await expect(box.locator('.note')).toContainText('Wpisz liczbę większą od 0');
    expect(errors).toEqual([]);
  });
});
