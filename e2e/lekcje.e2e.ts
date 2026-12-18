// Lekcje wszystkich działów: uczeń wpisuje odpowiedzi, klika „Sprawdź”, potem bierze nowe zadanie.
// Czy odpowiedzi są policzone dobrze, sprawdzają testy Vitest. Tutaj: czy strona działa po każdym kliknięciu.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { topics } from '../src/data/topics';
import { generateInputTask } from '../src/generators';
import { generatePictureTask } from '../src/generators/zerowka';
import { fieldParts, type InputField, type InputTask } from '../src/generators/input-task';
import { richText } from '../src/lib/fraction-pictures';
import { collectErrors, openExercises } from './helpers';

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

test('strona główna: działy z lekcjami rozwijają się i prowadzą do każdej lekcji', async ({ page, request }) => {
  const errors = collectErrors(page);
  await page.goto('');
  for (const topic of topics.filter(({ lessons }) => lessons)) {
    const unit = page.locator(`details.dzial#${topic.slug}`);
    await unit.locator('summary').click();
    const links = unit.locator('.lessons a');
    await expect(links).toHaveText(topic.lessons!.filter(({ ready }) => ready).map(({ title }) => title));
    for (const link of await links.all()) {
      await expect(link).toBeVisible();
      expect((await request.get((await link.getAttribute('href'))!)).status()).toBe(200);
    }
  }
  expect(errors).toEqual([]);
});

const lessons = topics.flatMap((topic) => (topic.lessons ?? []).filter(({ ready }) => ready)
  .map((lesson) => ({ ...lesson, name: `${topic.slug}, lekcja ${lesson.number}`, path: `tematy/${topic.slug}/${lesson.slug}/` })));

for (const lesson of lessons) {
  const { path, name } = lesson;

  test(`${name}: strona, spis sekcji i „Sprawdź się”`, async ({ page }) => {
    const errors = collectErrors(page);
    await openExercises(page, path);
    // Każda pozycja spisu prowadzi do istniejącej sekcji.
    for (const anchor of await page.locator('.anchors a').all()) await expect(page.locator((await anchor.getAttribute('href'))!)).toHaveCount(1);
    // W treści nie widać surowego zapisu wzorów ani braków.
    expect(await page.locator('main').innerText()).not.toMatch(/\{\{|\}\}|\^|\*\*|undefined|NaN/);
    // Zadanie „Sprawdź się” stoi nad ćwiczeniami: puste, potem rozwiązanie.
    const check = page.locator('main > .card .check-task');
    for (const task of await check.all()) {
      await task.scrollIntoViewIfNeeded();
      await expect(task.locator('xpath=ancestor::astro-island')).not.toHaveAttribute('ssr');
      await task.getByRole('button', { name: 'Sprawdź', exact: true }).click();
      await expect(task).toContainText('Najpierw wpisz odpowiedź w pola.');
      await task.getByRole('button', { name: 'Sprawdź rozwiązanie' }).click();
      await expect(task.locator('.steps li').first()).toBeVisible();
    }
    expect(errors, 'błąd w kodzie strony').toEqual([]);
  });

  if (lesson.pictureLevels) continue; // ćwiczenia „Zerówki” sprawdza zerowka.e2e.ts

  test(`${name}: mieści się na telefonie`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await openExercises(page, path);
    const levels = await page.locator('#cwiczenia .levels button').count();
    for (let level = 0; level < levels; level++) {
      await page.locator('#cwiczenia .levels button').nth(level).click();
      for (let round = 0; round < 12; round++) {
        for (const label of ['Losuj zadanie', 'Pokaż rozwiązanie', 'Sprawdź rozwiązanie']) {
          const action = page.locator('#cwiczenia').getByRole('button', { name: label, exact: true });
          if (await action.count() > 0) await action.click();
        }
        const wider = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(wider, `poziom ${level + 1}, zadanie ${round + 1}: strona szersza niż ekran\n${await page.locator('#cwiczenia').innerText()}`).toBeLessThanOrEqual(0);
        await page.locator('#cwiczenia').getByRole('button', { name: 'Inne zadanie', exact: true }).first().click();
      }
    }
  });

  const levels = lesson.inputLevels;
  if (!levels) continue; // ćwiczenia krok po kroku sprawdza krok-po-kroku.e2e.ts

  for (const [index, type] of levels.entries()) {
    test(`${name}, poziom ${index + 1}: nowe zadanie po sprawdzeniu`, async ({ page }) => {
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

  test(`${name}: zmiana poziomu po sprawdzeniu`, async ({ page }) => {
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

// Lekcje z poziomami o różnych rodzajach zadań (lekcja 8 działu Kalendarz i czas): wybór na poziomach 1 i 2, wpisywanie na 3.
for (const lesson of lessons.filter(({ mixedLevels }) => mixedLevels)) {
  test(`${lesson.name}: poziomy z wyborem i z wpisywaniem, błąd i dobra odpowiedź na każdym`, async ({ page }) => {
    const errors = collectErrors(page);
    await useKnownSeeds(page);
    await openExercises(page, lesson.path);
    for (const [index, { type, kind }] of lesson.mixedLevels!.entries()) {
      await exercise(page).locator('.levels button').nth(index).click();
      for (let round = 0; round < 8; round++) {
        const seed = await lastSeed(page);
        if (kind === 'picture') {
          const task = generatePictureTask(type, seed), view = exercise(page).locator('.picture-task');
          await expect(view.locator('.q'), `${type} ziarno ${seed}`).toHaveText(task.prompt);
          await expect(view.locator('[data-option]')).toHaveCount(task.options.length);
          await expect(exercise(page).locator('.field input')).toHaveCount(0);
          await view.locator(`[data-option="${task.options.find(({ id }) => !task.answers.includes(id))!.id}"]`).click();
          await expect(view.locator('.verdict')).toContainText('Spróbuj jeszcze raz');
          await view.locator(`[data-option="${task.answers[0]}"]`).click();
          await expect(view.locator('.verdict')).toContainText('Dobrze!');
          await view.getByRole('button', { name: 'Następne zadanie', exact: true }).click();
        } else {
          const task = await expectFreshTask(page, type);
          await act(page, task, 'wszystko źle');
          await fill(exercise(page).locator('.field').nth(0), task.fields[0]!, [rightValues(task.fields[0]!)[0]!]);
          await act(page, task, 'wszystko dobrze');
          await button(page, 'Następne zadanie').click();
        }
        expect(errors, `${type} ziarno ${seed}`).toEqual([]);
      }
    }
  });

  test(`${lesson.name}: poziom 3 uznaje zapis 12- i 24-godzinny`, async ({ page }) => {
    await useKnownSeeds(page);
    await openExercises(page, lesson.path);
    await exercise(page).locator('.levels button').nth(2).click();
    const task = generateInputTask(lesson.mixedLevels![2].type, await lastSeed(page)), hour = Number(task.fields[0]!.answer);
    await exercise(page).locator('input').nth(0).fill(String(hour === 12 ? 0 : hour + 12));
    await exercise(page).locator('input').nth(1).fill(String(task.fields[1]!.answer));
    await button(page, 'Sprawdź').click();
    await expect(exercise(page).locator('.verdict')).toContainText('Dobrze!');
  });
}

test('lekcja 9: po południu zapis 3:20 dostaje komunikat o dodaniu 12', async ({ page }) => {
  await useKnownSeeds(page);
  await openExercises(page, 'tematy/kalendarz-i-czas/godziny-i-minuty/');
  // znajdź pierwsze ziarno poziomu łatwego z godziną po południu
  for (let round = 0; round < 30; round++) {
    const task = generateInputTask('klasy13-czas-l9-1', await lastSeed(page)), hour = Number(task.fields[0]!.answer);
    if (hour < 13) { await button(page, 'Inne zadanie').click(); continue; }
    await exercise(page).locator('input').nth(0).fill(String(hour - 12));
    await exercise(page).locator('input').nth(1).fill(String(task.fields[1]!.answer));
    await button(page, 'Sprawdź').click();
    await expect(exercise(page).locator('.verdict')).toContainText(`Minuty dobrze. Jest ${task.prompt.includes('wieczór') ? 'wieczorem' : 'po południu'}, więc do godziny dodaj 12: ${hour - 12} + 12 = ${hour}.`);
    return;
  }
  throw new Error('nie trafiono zadania z godziną po południu');
});

test('pola odpowiedzi: ramka wyraźnie ciemniejsza (kontrast 3:1), godzina i minuty blisko siebie', async ({ page }) => {
  await openExercises(page, 'tematy/kalendarz-i-czas/godziny-i-minuty/');
  const input = exercise(page).locator('.field input').first();
  const border = await input.evaluate((el) => getComputedStyle(el).borderTopColor);
  const [r, g, b] = border.match(/\d+/g)!.map(Number).map((v) => { const c = v! / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  expect(1.05 / (0.2126 * r! + 0.7152 * g! + 0.0722 * b! + 0.05)).toBeGreaterThanOrEqual(3);
  const labels = await exercise(page).locator('.field-label').allInnerTexts();
  expect(labels).toEqual(['godzina', 'minuty']);
  const first = (await exercise(page).locator('.field').nth(0).boundingBox())!, second = (await exercise(page).locator('.field').nth(1).boundingBox())!;
  expect(second.x - (first.x + first.width)).toBeLessThan(50);
});
