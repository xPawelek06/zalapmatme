// „Zerówka” i klasy 1–3: dziecko klika obrazki, bez wpisywania. Czy odpowiedzi są policzone dobrze, sprawdza Vitest.
// Tutaj: czy każda lekcja działa po każdym kliknięciu, na komputerze i na telefonie.
import { expect, test, type Page } from '@playwright/test';
import { topics } from '../src/data/topics';
import { generatePictureTask } from '../src/generators/zerowka';
import type { PictureTask } from '../src/generators/zerowka/picture-task';
import { collectErrors, openExercises } from './helpers';

const ROUNDS = 8;
const lessons = topics.flatMap((topic) => (topic.lessons ?? []).filter(({ pictureLevels }) => pictureLevels).map((lesson) => ({ topic, lesson, path: `./tematy/${topic.slug}/${lesson.slug}/` })));

/** Numery zadań po kolei zamiast losowych, żeby test wiedział, które zadanie widać. */
async function useKnownSeeds(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const state = window as unknown as { lastSeed: number };
    state.lastSeed = 0;
    crypto.getRandomValues = ((array: Uint32Array) => { array[0] = state.lastSeed++; return array; }) as typeof crypto.getRandomValues;
  });
}
const view = (page: Page) => page.locator('.picture-task');
const option = (page: Page, id: string) => view(page).locator(`[data-option="${id}"]`);
const button = (page: Page, name: string) => view(page).getByRole('button', { name, exact: true });

/** Świeże zadanie: właściwe polecenie i odpowiedzi, nic nie zaznaczone, bez werdyktu i podpowiedzi. */
async function freshTask(page: Page, type: string): Promise<PictureTask> {
  const task = generatePictureTask(type, await page.evaluate(() => (window as unknown as { lastSeed: number }).lastSeed));
  await expect(view(page), `ćwiczenie zniknęło (${type}, ziarno ${task.seed})`).toBeVisible();
  await expect(view(page).locator('.q')).toHaveText(task.prompt);
  await expect(view(page).locator('[data-option]')).toHaveCount(task.options.length);
  await expect(view(page).locator('[aria-pressed="true"], .ok, .bad, .verdict, .explain')).toHaveCount(0);
  return task;
}

async function solve(page: Page, task: PictureTask, round: number): Promise<void> {
  const wrong = task.options.find(({ id }) => !task.answers.includes(id))!.id;
  if (task.many && round === 1) { await button(page, 'Sprawdź').click(); await expect(view(page).locator('.note')).toHaveText('Najpierw zaznacz obrazki.'); }
  if (round % 2 === 1) {
    await option(page, wrong).click();
    if (task.many) await button(page, 'Sprawdź').click();
    await expect(view(page).locator('.verdict')).toContainText(task.many ? 'Coś tu nie pasuje' : 'Spróbuj jeszcze raz');
    await expect(option(page, wrong)).toHaveClass(/bad/);
    if (task.many) await option(page, wrong).click();
  }
  if (round % 4 === 2) { await button(page, 'Pokaż, jak').click(); await expect(view(page).locator('.explain p')).toHaveText(task.explain); }
  for (const [index, id] of task.answers.entries()) {
    await option(page, id).click();
    if (task.many && index === 0 && task.answers.length > 1) { await button(page, 'Sprawdź').click(); await expect(view(page).locator('.verdict')).toContainText('Poszukaj jeszcze'); }
  }
  if (task.many) await button(page, 'Sprawdź').click();
  await expect(view(page).locator('.verdict')).toHaveText('✓Dobrze!');
  await expect(view(page).locator('.ok')).toHaveCount(task.answers.length);
}

for (const { topic, lesson, path } of lessons) {
  test(`${topic.grades}, ${topic.title}, lekcja ${lesson.number}: wszystkie poziomy`, async ({ page }) => {
    const errors = collectErrors(page);
    await useKnownSeeds(page);
    await openExercises(page, path);
    for (const [index, type] of lesson.pictureLevels!.entries()) {
      await page.locator('.lesson-exercise .levels button').nth(index).click();
      for (let round = 0; round < ROUNDS; round++) {
        const task = await freshTask(page, type);
        // Co któreś zadanie pomijamy bez odpowiedzi, resztę rozwiązujemy do końca.
        if (round === 5) await button(page, 'Inne zadanie').click();
        else { await solve(page, task, round); await button(page, round % 2 ? 'Następne zadanie' : 'Inne zadanie').click(); }
      }
    }
    expect(errors).toEqual([]);
  });

  test(`${topic.grades}, ${topic.title}, lekcja ${lesson.number}: telefon`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.setViewportSize({ width: 360, height: 740 });
    await openExercises(page, path);
    for (let level = 0; level < 3; level++) {
      await page.locator('.lesson-exercise .levels button').nth(level).click();
      for (let round = 0; round < 6; round++) {
        await button(page, 'Pokaż, jak').click();
        const tooWide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(tooWide, `strona szersza niż telefon, poziom ${level + 1}`).toBeLessThanOrEqual(0);
        // Nic nie wystaje poza kartę zadania, a palec dziecka trafia w każdy przycisk.
        const problems = await view(page).evaluate((root) => {
          const card = root.getBoundingClientRect();
          return [...root.querySelectorAll('svg, [data-option]')].flatMap((node) => {
            if (node.getClientRects().length === 0) return []; // ukryty układ tygodnia (4 + 3 na telefonie się nie pokazuje)
            const box = node.getBoundingClientRect(), small = node.matches('[data-option]') && (box.width < 64 || box.height < 48);
            return box.right > card.right + 1 || box.left < card.left - 1 || small || box.width < 10 ? [`${node.tagName} ${Math.round(box.width)}×${Math.round(box.height)}`] : [];
          });
        });
        expect(problems, await view(page).locator('.q').innerText()).toEqual([]);
        await button(page, 'Inne zadanie').click();
      }
    }
    expect(errors).toEqual([]);
  });
}
