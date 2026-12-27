import { expect, test, type Page } from '@playwright/test';

/** Lista na stronie głównej: zwinięta przy wejściu, po powrocie otwarta tylko tam, skąd uczeń wrócił. */
const opened = (page: Page) => page.locator('.toc details[open]').evaluateAll((items) => items.map(({ id }) => id));
const LESSON = 'tematy/ulamki/dzielenie/';
const lessonLink = (page: Page) => page.locator(`.toc a[href$="/${LESSON}"]`);

test('przy wejściu wszystkie klasy są zwinięte', async ({ page }) => {
  await page.goto('');
  expect(await opened(page)).toEqual([]);
});

test('adres z # dalej otwiera wskazany dział', async ({ page }) => {
  await page.goto('#ulamki');
  expect(await opened(page)).toEqual(['klasy-4-6', 'ulamki']);
});

for (const [name, viewport] of [['komputer', { width: 1280, height: 720 }], ['telefon', { width: 390, height: 844 }]] as const) {
  test.describe(name, () => {
    test.use({ viewport });

    for (const link of ['Załap Matmę', 'Tematy']) test(`powrót linkiem „${link}”`, async ({ page }) => {
      await page.goto(LESSON);
      await page.locator('header').getByRole('link', { name: link }).click();
      await expect(lessonLink(page)).toBeInViewport();
      expect(await opened(page)).toEqual(['klasy-4-6', 'ulamki']);
      await page.reload();
      expect(await opened(page)).toEqual([]);
    });

    test('powrót przyciskiem „wstecz” zwija inne otwarte klasy', async ({ page }) => {
      await page.goto('');
      for (const id of ['klasy-1-3', 'klasy-4-6', 'ulamki']) await page.locator(`#${id} > summary`).click();
      await lessonLink(page).click();
      await expect(page).toHaveURL(new RegExp(LESSON));
      await page.goBack();
      await expect(lessonLink(page)).toBeInViewport();
      await expect.poll(() => opened(page)).toEqual(['klasy-4-6', 'ulamki']);
    });

    test('powrót „wstecz”, zanim lekcja się cała załaduje', async ({ page }) => {
      // Koniec ładowania nigdy nie dociera do skryptów strony, tak jak przy bardzo szybkim „wstecz”.
      await page.addInitScript(() => window.addEventListener('pageshow', (event) => event.stopImmediatePropagation(), true));
      await page.goto('');
      for (const id of ['klasy-1-3', 'klasy-4-6', 'ulamki']) await page.locator(`#${id} > summary`).click();
      await lessonLink(page).click();
      await expect(page).toHaveURL(new RegExp(LESSON));
      await expect(page.locator('#cwiczenia')).toBeAttached();
      await page.goBack();
      await expect(lessonLink(page)).toBeInViewport();
      await expect.poll(() => opened(page)).toEqual(['klasy-4-6', 'ulamki']);
    });

    test('powrót ze strony całego działu', async ({ page }) => {
      await page.goto('tematy/ulamki/');
      await page.locator('header').getByRole('link', { name: 'Tematy' }).click();
      await expect(page.locator('#ulamki > summary')).toBeInViewport();
      expect(await opened(page)).toEqual(['klasy-4-6', 'ulamki']);
    });
  });
}
