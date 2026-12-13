// Ćwiczenia krok po kroku: uczeń losuje zadanie, odsłania wynik i przechodzi kroki do końca.
// Czy wynik jest policzony dobrze, sprawdzają testy Vitest. Tutaj: czy strona działa po każdym kliknięciu.
import { expect, test, type Page } from '@playwright/test';
import { generateTask, type Task } from '../src/generators';
import { answerToLatex } from '../src/lib/answers';
import { collectErrors, openExercises } from './helpers';

const ROUNDS = 15;
const PAGES = [
  { name: 'kolejność działań', path: 'tematy/kolejnosc-dzialan/', types: 'kolejnosc' },
  { name: 'ułamki, działania łączne', path: 'tematy/ulamki/dzialania-laczne/', types: 'ulamki' },
  { name: 'działania na potęgach', path: 'tematy/potegi/dzialania-na-potegach/', types: 'potegi', section: '#krok-po-kroku' },
];

const button = (page: Page, name: string) => page.locator('.exercise').getByRole('button', { name, exact: true });

/** Adres strony zawiera typ i numer zadania, np. ?z=kolejnosc-1.123. */
function taskFromAddress(page: Page): Task {
  const [type, seed] = new URL(page.url()).searchParams.get('z')!.split('.');
  return generateTask(type!, Number(seed));
}

/** Świeże zadanie: widać właściwą treść, a wynik i rozwiązanie są schowane. */
async function expectFreshTask(page: Page, type: string): Promise<Task> {
  const task = taskFromAddress(page);
  expect(task.type).toBe(type);
  await expect(page.locator('.task-card .math annotation')).toHaveText(task.promptLatex);
  await expect(page.locator('.result')).toHaveCount(0);
  await expect(page.locator('.solution')).toHaveCount(0);
  return task;
}

for (const { name, path, types, section } of PAGES) for (const level of [1, 2, 3]) {
  const type = `${types}-${level}`;
  test(`${name}, poziom ${level}`, async ({ page }) => {
    const errors = collectErrors(page);
    await openExercises(page, path, section);
    await page.locator('.exercise .levels button').nth(level - 1).click();
    await button(page, 'Losuj zadanie').click();

    for (let round = 0; round < ROUNDS; round++) {
      await test.step(`runda ${round + 1}`, async () => {
        const task = await expectFreshTask(page, type);
        await button(page, 'Pokaż wynik').click();
        await expect(page.locator('.result annotation')).toHaveText(answerToLatex(task.answer));

        // Co trzecia runda: nowe zadanie od razu po wyniku. Pozostałe: przez całe rozwiązanie.
        if (round % 3 === 0) return button(page, 'Następne zadanie').click();

        await button(page, 'Pokaż rozwiązanie').click();
        const steps = task.methods[0]!.steps.length;
        for (let step = 1; step <= steps; step++) {
          await expect(page.locator('.step-count')).toHaveText(`Krok ${step} z ${steps}`);
          if (step < steps) await button(page, 'Dalej').click();
        }
        await button(page, round % 3 === 1 ? 'Następne zadanie' : 'Inne zadanie').click();
      });
      expect(errors, 'błędy w kodzie strony').toEqual([]);
    }
    await expectFreshTask(page, type);
  });
}
