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
  // pasek dni: wszystkie 7 skrótami w jednej linii; pon. zielone, śr. fioletowe, pt. niebieskie
  const block = (title: string) => page.locator('#wyjasnienie .block', { has: page.getByRole('heading', { name: title, exact: true }) });
  const SHORT = ['pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.', 'ndz.'];
  const strip = async (title: string) => {
    const cells = block(title).locator('rect[data-cell]');
    expect(await cells.evaluateAll((all) => all.map((cell) => cell.getAttribute('data-cell')))).toEqual(SHORT);
    expect(new Set(await cells.evaluateAll((all) => all.map((cell) => cell.getAttribute('y')))).size).toBe(1);
    return cells.evaluateAll((all) => all.map((cell) => cell.getAttribute('stroke')));
  };
  expect(await strip('Przedwczoraj i pojutrze')).toEqual(['#15803D', '#1F2430', '#6D28D9', '#1F2430', '#1D4ED8', '#1F2430', '#1F2430']);
  // „Za 10 dni”: wt. fioletowy, pt. zielony
  expect(await strip('Za 10 dni')).toEqual(['#1F2430', '#6D28D9', '#1F2430', '#1F2430', '#15803D', '#1F2430', '#1F2430']);
  await expect(block('Za 10 dni').locator('td, table')).toHaveCount(0);
  // blok „Skróty dni” stoi przed „Przedwczoraj i pojutrze”, każdy skrót z pełną nazwą
  const titles = await page.locator('#wyjasnienie .block h3').allInnerTexts();
  expect(titles.indexOf('Skróty dni')).toBe(titles.indexOf('Przedwczoraj i pojutrze') - 1);
  await expect(block('Skróty dni')).toContainText('Skrót to krótszy zapis słowa. Zamiast „poniedziałek” możesz napisać „pon.”. Tak zapisujesz dni w kalendarzu i w planie lekcji.');
  const named = await block('Skróty dni').locator('g[data-short]').evaluateAll((all) => all.map((g) => `${g.getAttribute('data-short')} ${g.querySelectorAll('text')[1]!.textContent}`));
  expect(named).toEqual(['pon. poniedziałek', 'wt. wtorek', 'śr. środa', 'czw. czwartek', 'pt. piątek', 'sob. sobota', 'ndz. niedziela']);
});

test('tydzień: na komputerze 4 dni na górze i 3 na dole, na telefonie 3 + 3 + 1 z czytelnymi napisami', async ({ page }) => {
  await page.goto(`${BASE}dni-tygodnia/`);
  const rows = async (selector: string) => { const ys = await page.locator(selector).first().locator('rect').evaluateAll((all) => all.map((rect) => Number(rect.getAttribute('y')))); return [...new Set(ys)].map((y) => ys.filter((value) => value === y).length); };
  expect(await rows('.week-wide')).toEqual([4, 3]);
  expect(await rows('.week-narrow')).toEqual([3, 3, 1]);
  await expect(page.locator('.week-wide').first()).toBeVisible();
  await expect(page.locator('.week-narrow').first()).toBeHidden();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.week-narrow').first()).toBeVisible();
  const svg = page.locator('.week-narrow svg').first(), box = (await svg.boundingBox())!, viewBox = (await svg.getAttribute('viewBox'))!.split(' ').map(Number);
  expect(16 * box.width / viewBox[2]!).toBeGreaterThanOrEqual(14); // napis 16 px w rysunku, efektywnie min. 14 px
  // paski ze skrótami też są czytelne na 390 px
  const strip = (await page.locator('#wyjasnienie .block svg', { has: page.locator('rect[data-cell="pon."]') }).last().boundingBox())!;
  expect(strip.width).toBeLessThanOrEqual(390);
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
