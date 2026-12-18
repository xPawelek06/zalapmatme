// Dział „Kalendarz i czas”: zabawa „Jaki to będzie dzień?”, plan dnia, kolory dni i ćwiczenie z planem na telefonie.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { collectErrors } from './helpers';

const BASE = 'tematy/kalendarz-i-czas/';
const DAYS = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela'];
const mod7 = (n: number) => ((n % 7) + 7) % 7;

async function openIsland(page: Page, path: string, section: string): Promise<Locator> {
  await page.goto(path);
  await page.locator(`${section} astro-island`).scrollIntoViewIfNeeded();
  await expect(page.locator(`${section} astro-island`)).not.toHaveAttribute('ssr');
  return page.locator(section);
}

test('dni tygodnia: kolory w tekście i na pasku, bez surowych znaczników', async ({ page }) => {
  await page.goto(`${BASE}dni-tygodnia/`);
  const colors = { 'tone-fiolet': 'rgb(109, 40, 217)', 'tone-zielony': 'rgb(21, 128, 61)', 'tone-niebieski': 'rgb(29, 78, 216)' };
  for (const [name, rgb] of Object.entries(colors)) {
    const words = page.locator(`#wyjasnienie .${name}`);
    expect(await words.count(), name).toBeGreaterThan(0);
    for (const word of await words.all()) { await expect(word).toHaveCSS('color', rgb); await expect(word).toHaveCSS('font-weight', '700'); }
  }
  await expect(page.locator('#wyjasnienie .tone-fiolet').first()).toHaveText('środa');
  await expect(page.locator('#wyjasnienie .tone-zielony').first()).toHaveText('poniedziałek');
  await expect(page.locator('#wyjasnienie .tone-niebieski').first()).toHaveText('piątek');
  expect(await page.locator('body').innerText()).not.toMatch(/\[[^\]]*\|(fiolet|zielony|niebieski)\]|\|fiolet|\|zielony|\|niebieski/);
  // pole „środa” fioletowe, „pon.” zielone, „pt.” niebieskie
  const stroke = (label: string) => page.locator(`#wyjasnienie rect[data-cell="${label}"]`).getAttribute('stroke');
  expect([await stroke('pon.'), await stroke('środa'), await stroke('pt.')]).toEqual(['#15803D', '#6D28D9', '#1D4ED8']);
  expect(await stroke('wt.')).toBe('#1F2430');
});

test('jaki to będzie dzień: dobre i złe odpowiedzi, wiele pytań z rzędu', async ({ page }) => {
  const errors = collectErrors(page);
  const game = await openIsland(page, `${BASE}dni-tygodnia/`, '#zabawa');
  await expect(page.locator('#zabawa h2')).toHaveText('Zabawa: jaki to będzie dzień?');
  await expect(page.locator('#zabawa')).not.toContainText('Zabawa bez ekranu');
  const kinds = new Set<string>();
  for (let round = 0; round < 24; round++) {
    const prompt = await game.locator('.q').innerText(), today = DAYS.findIndex((day) => prompt.startsWith(`Dzisiaj jest ${day}.`));
    expect(today, prompt).toBeGreaterThanOrEqual(0);
    await expect(game.locator('.day-tile.today')).toContainText('dzisiaj');
    await expect(game.locator('.day-tile.today')).toContainText(DAYS[today]!);
    const right = round % 2 === 0;
    if (/Jaki dzień będzie za (\d+)/.test(prompt)) {
      kinds.add('which');
      const days = Number(prompt.match(/za (\d+)/)![1]), correct = mod7(today + days), wrong = mod7(correct + 1 + (round % 5));
      await game.locator('.day-tile').nth(right ? correct : wrong).click();
      if (right) await expect(game.locator('.explain')).toContainText('Dobrze!');
      else {
        await expect(game.locator('.explain')).toContainText('Jeszcze nie.');
        await expect(game.locator('.day-tile.answer')).toContainText(DAYS[correct]!);
        if (wrong !== today) await expect(game.locator('.day-tile.bad')).toContainText(DAYS[wrong]!);
        if (correct !== today) await expect(game.locator('.day-tile.today')).toContainText('dzisiaj'); // dzisiejszy dalej fioletowy
      }
    } else {
      kinds.add('until');
      const target = DAYS.findIndex((day) => prompt.includes(`najbliższ`) && prompt.endsWith(`${day}?`)), count = mod7(target - today);
      expect(target, prompt).toBeGreaterThanOrEqual(0);
      await game.locator('input').fill('');
      await game.locator('input').press('Enter');
      await expect(game.locator('.explain')).toHaveText('Wpisz liczbę dni.'); // puste pole to nie błąd
      await expect(game.getByRole('button', { name: 'Następne pytanie' })).toHaveCount(0);
      await game.locator('input').fill(right ? String(count) : String(count === 6 ? 5 : count + 1));
      await game.locator('input').press('Enter');
      if (right) await expect(game.locator('.explain')).toContainText('Dobrze!');
      else { await expect(game.locator('.explain')).toContainText(`Jeszcze nie. Licz od jutra do`); await expect(game.locator('.day-tile.answer')).toContainText(DAYS[target]!); }
    }
    await game.getByRole('button', { name: 'Następne pytanie' }).click();
    await expect(game.locator('.explain')).toHaveCount(0);
  }
  expect([...kinds].sort()).toEqual(['until', 'which']);
  expect(errors).toEqual([]);
});

test('plan dnia: od 5 do 8 zajęć, godziny różne, ułożenie po kolei daje brawo', async ({ page }) => {
  const errors = collectErrors(page);
  await openIsland(page, `${BASE}pory-dnia/`, '#zabawa');
  const game = page.locator('.plan-day');
  const counts = new Set<number>();
  for (let round = 0; round < 40; round++) {
    await game.getByRole('button', { name: /Wylosuj/ }).click();
    const labels = await game.locator('.plan-item b').allInnerTexts(), count = labels.length;
    counts.add(count);
    expect(count).toBeGreaterThanOrEqual(5); expect(count).toBeLessThanOrEqual(8);
    expect(new Set(labels).size).toBe(count);
    const minutes = labels.map((label) => { const [h, m] = label.split(':').map(Number); return h! * 60 + m!; });
    const order = minutes.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value);
    await expect(game.getByRole('button', { name: 'Sprawdź' })).toHaveCount(0);
    for (const { index } of order) await game.locator('.plan-item').nth(index).click();
    await game.getByRole('button', { name: 'Sprawdź' }).click();
    await expect(game.locator('.explain')).toContainText('Brawo, cały plan jest dobrze!');
  }
  expect([...counts].sort()).toEqual([5, 6, 7, 8]);
  expect(errors).toEqual([]);
});

test('ćwiczenie z planem dnia: 8 czynności mieści się na ekranie telefonu', async ({ page }) => {
  const errors = collectErrors(page);
  await page.setViewportSize({ width: 390, height: 844 });
  const exercise = await openIsland(page, `${BASE}pory-dnia/`, '#cwiczenia');
  await exercise.getByRole('button', { name: /Poziom 3/ }).click();
  const view = exercise.locator('.picture-task'), seen = new Set<number>();
  for (let round = 0; round < 60; round++) {
    const options = view.locator('[data-option]'), count = await options.count();
    seen.add(count);
    expect(count).toBeGreaterThanOrEqual(4); expect(count).toBeLessThanOrEqual(8);
    const top = (await view.locator('.other').boundingBox())!, last = (await options.last().boundingBox())!;
    expect(last.y + last.height - top.y, `${count} odpowiedzi`).toBeLessThanOrEqual(600);
    for (const box of await options.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height))) expect(box).toBeGreaterThanOrEqual(48);
    expect(await options.first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    await options.nth(round % count).click(); // dobra albo zła, obie nie psują ekranu
    await view.locator('.other').click();
  }
  expect([...seen].sort()).toEqual([4, 5, 6, 7, 8]);
  expect(errors).toEqual([]);
});

test('zegar wskazówkowy nie ma już zabawy bez ekranu', async ({ page }) => {
  await page.goto(`${BASE}zegar-wskazowkowy/`);
  await expect(page.locator('#zabawa')).toHaveCount(0);
  await expect(page.locator('.anchors a')).toHaveText(['Wyjaśnienie', 'Ruchomy zegar', 'Ćwiczenia']);
});
