// Zasłona lekcji w trakcie sprawdzania: bez hasła nic nie widać, sprawdzone lekcje są otwarte.
import { expect, test } from '@playwright/test';
import { PASSWORD_HASH, UNLOCK_KEY } from '../src/data/sprawdzone';

test.use({ storageState: { cookies: [], origins: [] } });

for (const path of ['tematy/potegi/pierwiastki/', 'tematy/kalendarz-i-czas/miesiace/', 'podglad/']) {
  test(`zamknięte bez hasła: ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('.blokada')).toBeVisible();
    // Jedno zapytanie zamiast pętli: podgląd ma tysiące elementów.
    const visible = await page.locator('.blokada ~ *').evaluateAll((parts) => [parts.length, parts.filter((part) => part.getClientRects().length > 0).length]);
    expect(visible[0]).toBeGreaterThan(0);
    expect(visible[1]).toBe(0);
  });
}

for (const path of ['tematy/wyrazenia/od-wzorkow-do-wzorow/', 'tematy/kalendarz-i-czas/zegar-wskazowkowy/', 'tematy/ulamki/czym-jest-ulamek/', 'tematy/kolejnosc-dzialan/']) {
  test(`otwarte bez hasła: ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('.blokada')).toHaveCount(0);
    await expect(page.locator('#cwiczenia')).toBeVisible();
  });
}

test('złe hasło zostawia zasłonę i mówi, co się stało', async ({ page }) => {
  await page.goto('tematy/potegi/pierwiastki/');
  await page.getByLabel('Hasło').fill('matma');
  await page.getByRole('button', { name: 'Otwórz' }).click();
  await expect(page.getByRole('alert')).toContainText('To nie jest to hasło');
  await expect(page.locator('#cwiczenia')).toBeHidden();
});

test('dobre hasło otwiera lekcję, ćwiczenia działają, a otwarcie zostaje po odświeżeniu', async ({ page }) => {
  // Hasła nie ma w repo: strona dostaje skrót hasła testowego.
  await page.goto('tematy/potegi/pierwiastki/');
  const testHash = await page.evaluate(async () => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('testowe')))].map((b) => b.toString(16).padStart(2, '0')).join(''));
  await page.locator('.blokada').evaluate((box, hash) => { (box as HTMLElement).dataset.hash = hash; }, testHash);
  await page.getByLabel('Hasło').fill(' Testowe ');
  await page.getByRole('button', { name: 'Otwórz' }).click();
  await expect(page.locator('.blokada')).toBeHidden();
  await page.locator('#cwiczenia astro-island').scrollIntoViewIfNeeded();
  await expect(page.locator('#cwiczenia astro-island')).not.toHaveAttribute('ssr');
  expect(await page.evaluate((key) => localStorage.getItem(key), UNLOCK_KEY)).toBe(testHash);
  await page.evaluate(([key, hash]) => localStorage.setItem(key!, hash!), [UNLOCK_KEY, PASSWORD_HASH]);
  await page.reload();
  await expect(page.locator('.blokada')).toBeHidden();
  await expect(page.locator('#cwiczenia')).toBeVisible();
});

test('na liście dopisek mają tylko lekcje w trakcie sprawdzania', async ({ page }) => {
  await page.goto('tematy/ulamki/');
  const items = page.locator('.lessons > li');
  await expect(items.nth(0)).not.toContainText('w trakcie sprawdzania');
  await expect(items.nth(6)).toContainText('w trakcie sprawdzania');
});

test('zasłona mieści się na telefonie 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('tematy/potegi/pierwiastki/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
