// Wyrażenia algebraiczne: kroki do przeklikiwania, kolory wyrazów i nowe komunikaty.
import { expect, test } from '@playwright/test';
import { collectErrors, openExercises } from './helpers';

test('kroki w lekcji: Dalej, Wstecz, Pokaż wszystko, Od początku', async ({ page }) => {
  const errors = collectErrors(page);
  await openExercises(page, 'tematy/wyrazenia/od-wzorkow-do-wzorow/');
  const player = page.locator('#wzorek ~ astro-island .player').first();
  await player.scrollIntoViewIfNeeded();
  await expect(player.locator('xpath=ancestor::astro-island')).not.toHaveAttribute('ssr');
  const shown = player.locator('.steps li'), click = (name: string) => player.getByRole('button', { name, exact: true }).click();
  const note = player.locator('xpath=ancestor::astro-island').locator('.uwaga');
  await expect(shown).toHaveCount(1);
  await expect(note).toHaveCount(0); // uwaga dopiero po wszystkich krokach
  await expect(player.getByRole('button', { name: 'Wstecz' })).toBeDisabled();
  await click('Dalej');
  await expect(shown).toHaveCount(2);
  await expect(shown.first()).toHaveClass(/past/);
  await click('Wstecz');
  await expect(shown).toHaveCount(1);
  await click('Pokaż wszystko');
  await expect(shown).toHaveCount(6);
  await expect(note).toContainText('to nie n + 3');
  await expect(player.locator('li.past')).toHaveCount(0);
  await expect(player.getByRole('button', { name: 'Dalej' })).toBeDisabled();
  await click('Od początku');
  await expect(shown).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('wyrazy w dowolnej kolejności, ramki dopiero po rozwiązaniu, uwaga tylko po błędzie', async ({ page }) => {
  await openExercises(page, 'tematy/wyrazenia/suma-algebraiczna/');
  const check = page.locator('main > .card .check-task');
  await check.scrollIntoViewIfNeeded();
  await expect(check.locator('xpath=ancestor::astro-island')).not.toHaveAttribute('ssr');
  const write = async (...values: string[]) => { for (const [i, value] of values.entries()) await check.locator('input').nth(i).fill(value); };
  const press = (name: string) => check.getByRole('button', { name, exact: true }).click();
  await write('6', '-b', '4a', '-1');
  await press('Sprawdź');
  await expect(check.locator('.verdict')).toContainText('Dobrze!');
  await expect(check.locator('.q .tm')).toHaveCount(0);
  await press('Sprawdź rozwiązanie');
  await expect(check.locator('.q .tm')).toHaveText(['4a', /−\s*b/, /\+\s*6/]);
  await expect(check.locator('.uwaga')).toHaveCount(0);
  await write('6', 'b', '4a', '-1');
  await press('Sprawdź');
  await expect(check.locator('.verdict')).toContainText('Zgubiony minus');
  await press('Sprawdź rozwiązanie');
  await expect(check.locator('.uwaga')).toContainText('−b, a nie b');
});

test('przypadkowe litery: podpowiedź zamiast „źle”', async ({ page }) => {
  await openExercises(page, 'tematy/wyrazenia/od-wzorkow-do-wzorow/');
  const exercise = page.locator('.lesson-exercise');
  await exercise.locator('.levels button').nth(1).click();
  await exercise.locator('input').first().fill('ds');
  await exercise.getByRole('button', { name: 'Sprawdź', exact: true }).click();
  await expect(exercise.locator('.verdict')).toContainText('Nie rozumiem tego zapisu. Użyj cyfr, liter');
  await expect(exercise).not.toContainText('Wpisuj tak');
});
