// Ruchomy zegar: przyciski, przeciąganie wskazówki i zadanie „Ustaw zegar”.
import { expect, test } from '@playwright/test';
import { collectErrors } from './helpers';

const PATH = 'tematy/kalendarz-i-czas/zegar-wskazowkowy/';

test('wskazówki chodzą razem, a ustawiona godzina jest sprawdzana', async ({ page }) => {
  const errors = collectErrors(page);
  await page.addInitScript(() => { Math.random = () => 0.5; }); // godzina 6:30
  await page.goto(PATH);
  const play = page.locator('.clock-play'), digits = play.locator('.clock-digits'), button = (name: string) => play.getByRole('button', { name, exact: true });
  await play.scrollIntoViewIfNeeded();
  await expect(page.locator('#zegar astro-island')).not.toHaveAttribute('ssr');
  await expect(digits).toHaveText('7:30');
  await button('+ 5 min').click();
  await button('− 1 godz.').click();
  await button('− 1 min').click();
  await expect(digits).toHaveText('6:34');

  // Przeciągnięcie długiej wskazówki przez dwunastkę zmienia też godzinę.
  const box = (await play.locator('svg').boundingBox())!, point = (minute: number): [number, number] => [box.x + box.width / 2 + box.width * 0.33 * Math.sin(minute * Math.PI / 30), box.y + box.height / 2 - box.height * 0.33 * Math.cos(minute * Math.PI / 30)];
  await page.mouse.move(...point(34));
  await page.mouse.down();
  for (const minute of [40, 45, 50, 55, 0, 5, 10]) await page.mouse.move(...point(minute));
  await page.mouse.up();
  await expect(digits).toHaveText('7:10');

  await button('Daj mi godzinę do ustawienia').click();
  await expect(play.locator('.clock-goal')).toHaveText('Ustaw zegar: wpół do siódmej');
  await expect(digits).toHaveCount(0);
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Spróbuj jeszcze raz');
  await button('− 1 godz.').click();
  for (let i = 0; i < 4; i++) await button('+ 5 min').click();
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Dobrze!');
  expect(errors).toEqual([]);
});

test('zegar mieści się na telefonie', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(PATH);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
