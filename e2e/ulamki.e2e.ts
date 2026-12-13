// Lekcje ułamków: uczeń wpisuje odpowiedzi, klika „Sprawdź”, potem bierze nowe zadanie.
// Czy odpowiedzi są policzone dobrze, sprawdzają testy Vitest. Tutaj: czy strona działa po każdym kliknięciu.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { fractionLessons } from '../src/data/topics';
import { generateInputTask } from '../src/generators';
import { fieldParts, type InputField, type InputTask } from '../src/generators/input-task';
import { richText } from '../src/lib/fraction-pictures';
import { collectErrors, openExercises } from './helpers';

/** Na razie lekcje odebrane przez Pawła. Po odbiorze następnej dopisz jej numer. */
const READY_LESSONS = [1, 2];
const ROUNDS = 24;

/** Co uczeń robi w kolejnych rundach, zanim weźmie nowe zadanie. */
const ACTIONS = ['wszystko dobrze', 'wszystko źle', 'pierwsze pole dobrze', 'sam licznik dobrze', 'samo rozwiązanie', 'puste pola'] as const;

/**
 * Strona losuje numer zadania przez crypto.getRandomValues. Podmieniamy je na liczby po kolei,
 * żeby test wiedział, które zadanie widać, i żeby każdy błąd dało się powtórzyć.
 */
async function useKnownSeeds(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const state = window as unknown as { lastSeed: number };
    state.lastSeed = 0;
    crypto.getRandomValues = ((array: Uint32Array) => { array[0] = state.lastSeed++; return array; }) as typeof crypto.getRandomValues;
  });
}

const lastSeed = (page: Page) => page.evaluate(() => (window as unknown as { lastSeed: number }).lastSeed);
/** Sekcja ćwiczeń. W lekcji jest wyżej drugie zadanie („Sprawdź się”), bez losowania. */
const exercise = (page: Page) => page.locator('.lesson-exercise');
const button = (page: Page, name: string) => exercise(page).getByRole('button', { name, exact: true });

function plainText(source: string): string {
  return richText(source).replace(/<[^>]+>/g, '').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
}

function rightValues(field: InputField): string[] {
  return Array.isArray(field.answer) ? field.answer.map(String) : [String(field.answer)];
}

/** Złe wartości, każda inna, żeby przypadkiem nie wyszedł ułamek równy dobremu. */
function wrongValues(field: InputField): string[] {
  if (field.kind === 'choice') return [field.options.find((option) => option !== field.answer)!];
  if (field.kind === 'text') return ['xyz'];
  return ['991', '983', '977'].slice(0, fieldParts(field));
}

async function fill(view: Locator, field: InputField, values: string[]): Promise<void> {
  if (field.kind === 'choice') {
    await view.locator('.choice button').getByText(values[0]!, { exact: true }).click();
    return;
  }
  for (const [index, value] of values.entries()) await view.locator('input').nth(index).fill(value);
}

/** Świeże zadanie: widać właściwą treść i pola, wszystkie puste, bez werdyktu i rozwiązania. */
async function expectFreshTask(page: Page, type: string): Promise<InputTask> {
  const task = generateInputTask(type, await lastSeed(page));
  await expect(exercise(page).locator('.check-task'), `ćwiczenie zniknęło (${type}, ziarno ${task.seed})`).toBeVisible();
  await expect(exercise(page).locator('.q')).toHaveText(plainText(task.prompt));
  await expect(exercise(page).locator('.field-label')).toHaveText(task.fields.map((field) => field.label));
  for (const input of await exercise(page).locator('.field input').all()) await expect(input).toHaveValue('');
  await expect(exercise(page).locator('.field input.ok, .field input.bad, .field .mark')).toHaveCount(0);
  await expect(exercise(page).locator('.verdict')).toHaveCount(0);
  await expect(exercise(page).locator('.steps')).toHaveCount(0);
  return task;
}

async function act(page: Page, task: InputTask, action: typeof ACTIONS[number]): Promise<void> {
  const verdict = exercise(page).locator('.verdict');
  if (action === 'puste pola') {
    await button(page, 'Sprawdź').click();
    await expect(exercise(page).locator('.check-task')).toContainText('Najpierw wpisz odpowiedź w pola.');
    return;
  }
  if (action === 'samo rozwiązanie') {
    await button(page, 'Sprawdź rozwiązanie').click();
    await expect(exercise(page).locator('.steps li')).toHaveCount(task.steps.length);
    return;
  }
  const fraction = task.fields.findIndex((field) => field.kind === 'frac');
  if (action === 'sam licznik dobrze' && fraction >= 0) {
    for (const [index, field] of task.fields.entries()) {
      const values = wrongValues(field);
      if (index === fraction) values[0] = rightValues(field)[0]!;
      await fill(exercise(page).locator('.field').nth(index), field, values);
    }
    await button(page, 'Sprawdź').click();
    await expect(exercise(page).locator('.field-note')).toHaveText('Licznik dobrze, mianownik źle.');
    await expect(verdict).not.toContainText('Wszystko źle');
    return;
  }
  const isRight = (index: number) => action === 'wszystko dobrze' || (action === 'pierwsze pole dobrze' && index === 0);
  for (const [index, field] of task.fields.entries()) {
    await fill(exercise(page).locator('.field').nth(index), field, isRight(index) ? rightValues(field) : wrongValues(field));
  }
  await button(page, 'Sprawdź').click();
  const good = task.fields.filter((_, index) => isRight(index)).length;
  if (good === task.fields.length) await expect(verdict).toContainText('Dobrze!');
  else if (good === 0) await expect(verdict).toContainText('Wszystko źle');
  else await expect(verdict).toContainText(`${good} z ${task.fields.length} dobrze`);
}

for (const lesson of fractionLessons.filter(({ number }) => READY_LESSONS.includes(number))) {
  const path = `tematy/ulamki/${lesson.slug}/`;
  const levels = lesson.inputLevels!;

  for (const [index, type] of levels.entries()) {
    test(`ułamki, lekcja ${lesson.number}, poziom ${index + 1}: nowe zadanie po sprawdzeniu`, async ({ page }) => {
      const errors = collectErrors(page);
      await useKnownSeeds(page);
      await openExercises(page, path);
      await exercise(page).locator('.levels button').nth(index).click();

      for (let round = 0; round < ROUNDS; round++) {
        const action = ACTIONS[round % ACTIONS.length]!;
        await test.step(`runda ${round + 1}: ${action}`, async () => {
          const task = await expectFreshTask(page, type);
          await act(page, task, action);
          await button(page, action === 'wszystko dobrze' ? 'Następne zadanie' : 'Inne zadanie').click();
          expect(errors, `błąd w kodzie strony po zadaniu: ${task.prompt}`).toEqual([]);
        });
      }
      await expectFreshTask(page, type);
    });
  }

  test(`ułamki, lekcja ${lesson.number}: zmiana poziomu po sprawdzeniu`, async ({ page }) => {
    const errors = collectErrors(page);
    await useKnownSeeds(page);
    await openExercises(page, path);
    for (const [round, level] of [0, 1, 2, 0, 2, 1, 0, 1, 2, 1, 0].entries()) {
      await test.step(`przejście ${round + 1}: poziom ${level + 1}`, async () => {
        await exercise(page).locator('.levels button').nth(level).click();
        expect(errors, 'błąd w kodzie strony').toEqual([]);
        await act(page, await expectFreshTask(page, levels[level]!), 'wszystko źle');
      });
    }
  });
}
