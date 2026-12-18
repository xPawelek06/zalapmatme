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
  await expect(play.locator('.verdict')).toContainText('Najpierw przesuń wskazówki'); // bez ruchu nie liczy się jako próba
  await button('− 1 godz.').click();
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Spróbuj jeszcze raz. Jeśli się nie uda, pokażę Ci, jak to ustawić.');
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Najpierw przesuń wskazówki'); // drugi raz bez ruchu też nie
  await expect(play.locator('.clock-answer')).toHaveCount(0);
  await button('+ 5 min').click();
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Zobacz, jak to ustawić.');
  await expect(play.locator('.clock-answer')).toContainText('Wpół do siódmej to 6:30. Długa wskazówka stoi na 6');
  // jeden zegar: poprawne wskazówki w kolorach i szare wskazówki ucznia pod nimi, bez małego drugiego zegara
  await expect(play.locator('svg')).toHaveCount(1);
  await expect(play.locator('svg [data-hand]')).toHaveCount(2);
  await expect(play.locator('svg [data-ghost]')).toHaveCount(2);
  await expect(play.locator('.clock-legend')).toHaveText('Szare wskazówki to Twoje ustawienie.');
  expect(await play.locator('svg [data-hand="minute"]').getAttribute('data-angle')).toBe('180');
  expect(await play.locator('svg [data-ghost="minute"]').getAttribute('data-angle')).toBe('30'); // dziecko ustawiło 6:05
  await expect(button('Sprawdź')).toHaveCount(0);
  // w tym stanie wskazówek nie da się ruszyć
  await expect(button('+ 5 min')).toBeDisabled();
  await play.locator('svg').click({ position: { x: 200, y: 40 }, force: true });
  expect(await play.locator('svg [data-ghost="minute"]').getAttribute('data-angle')).toBe('30');
  // legenda jest pod zegarem, nie z boku
  const clockBox = (await play.locator('svg').boundingBox())!, legend = (await play.locator('.clock-legend').boundingBox())!;
  expect(legend.y).toBeGreaterThan(clockBox.y + clockBox.height - 1);

  // Następna godzina zeruje próby: jeden błąd znowu daje tylko zapowiedź.
  await button('Następna godzina').click();
  await expect(play.locator('.clock-answer')).toHaveCount(0);
  await button('+ 5 min').click();
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Spróbuj jeszcze raz');
  await expect(play.locator('.clock-answer')).toHaveCount(0);
  for (let i = 0; i < 2; i++) await button('+ 5 min').click();
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Dobrze!');
  expect(errors).toEqual([]);
});

test('zegar mieści się na telefonie', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(PATH);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test('równo 12:00 to południe, a 0:00 północ', async ({ page }) => {
  await page.goto(PATH);
  const play = page.locator('.clock-play'), button = (name: string) => play.getByRole('button', { name, exact: true });
  await play.scrollIntoViewIfNeeded();
  await expect(page.locator('#zegar astro-island')).not.toHaveAttribute('ssr');
  await button('+ 5 min').click(); // 7:35
  for (let i = 0; i < 5; i++) await button('+ 1 godz.').click(); // 12:35
  for (let i = 0; i < 7; i++) await button('− 5 min').click(); // 12:00
  await expect(play.locator('.clock-digits')).toHaveText('12:00');
  await expect(play.locator('small')).toHaveText('południe');
  await button('+ 1 min').click();
  await expect(play.locator('small')).toHaveText('po południu');
  for (let i = 0; i < 12; i++) await button('+ 1 godz.').click(); // 0:01 następnego dnia
  await button('− 1 min').click();
  await expect(play.locator('.clock-digits')).toHaveText('0:00');
  await expect(play.locator('small')).toHaveText('północ');
});

// ---- „Która godzina będzie?” (lekcja Upływ czasu) ----
const GAME = 'tematy/kalendarz-i-czas/uplyw-czasu/';
/** Ile minut później: liczone z polecenia („za kwadrans”, „za godzinę i 25 minut”), osobno od kodu zabawy. */
function addedMinutes(phrase: string): number {
  if (phrase === 'za kwadrans') return 15;
  if (phrase === 'za pół godziny') return 30;
  if (phrase === 'za trzy kwadranse') return 45;
  if (phrase === 'za godzinę') return 60;
  if (phrase === 'za 2 godziny') return 120;
  const withHour = phrase.match(/^za godzinę i (\d+) minut/);
  if (withHour) return 60 + Number(withHour[1]);
  return phrase === 'za minutę' ? 1 : Number(phrase.match(/^za (\d+) minut/)![1]);
}
async function openGame(page: import('@playwright/test').Page) {
  await page.goto(GAME);
  const play = page.locator('#zabawa .clock-play');
  await play.scrollIntoViewIfNeeded();
  await expect(page.locator('#zabawa astro-island')).not.toHaveAttribute('ssr');
  await expect(play.locator('.clock-goal')).toContainText('Jest ');
  return play;
}
/** Ustawia zegar na godzinę startową + minuty, licząc prawdziwą datą. Zwraca godzinę poprawną i polecenie. */
async function plan(play: import('@playwright/test').Locator) {
  const prompt = (await play.locator('.clock-goal').innerText()).trim();
  const [, hour, minute, phrase] = prompt.match(/^Jest (\d+):(\d\d)\. Ustaw na zegarze, która godzina będzie (.+)\.$/)!;
  const end = new Date(2026, 0, 1, Number(hour), Number(minute) + addedMinutes(phrase!));
  return { prompt, add: addedMinutes(phrase!), end, text: `${end.getHours()}:${String(end.getMinutes()).padStart(2, '0')}` };
}
async function moveBy(play: import('@playwright/test').Locator, minutes: number) {
  const button = (name: string) => play.getByRole('button', { name, exact: true });
  let left = minutes;
  while (left >= 60) { await button('+ 1 godz.').click(); left -= 60; }
  while (left >= 5) { await button('+ 5 min').click(); left -= 5; }
  while (left > 0) { await button('+ 1 min').click(); left -= 1; }
}

test('Która godzina będzie: dobra odpowiedź dostaje pochwałę z godziną', async ({ page }) => {
  const errors = collectErrors(page);
  for (let round = 0; round < 6; round++) {
    const play = await openGame(page), { add, text } = await plan(play);
    await moveBy(play, add);
    await play.getByRole('button', { name: 'Sprawdź', exact: true }).click();
    await expect(play.locator('.verdict')).toContainText(`Dobrze! Będzie ${text}.`);
    await expect(play.locator('.clock-answer')).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('Która godzina będzie: pierwszy błąd daje zapowiedź, drugi pokazuje poprawne i szare wskazówki z wytłumaczeniem', async ({ page }) => {
  const errors = collectErrors(page);
  const play = await openGame(page), { add, text } = await plan(play), button = (name: string) => play.getByRole('button', { name, exact: true });
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Najpierw przesuń wskazówki'); // bez ruchu to nie próba
  await button('+ 5 min').click();
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Jeszcze nie. Spróbuj jeszcze raz. Jeśli się nie uda, pokażę Ci, jak to ustawić.');
  await expect(play.locator('.clock-answer')).toHaveCount(0);
  await button('+ 1 godz.').click();
  await button('Sprawdź').click();
  await expect(play.locator('.verdict')).toContainText('Zobacz, jak to ustawić.');
  await expect(play.locator('svg [data-hand]')).toHaveCount(2);
  await expect(play.locator('svg [data-ghost]')).toHaveCount(2);
  const explain = play.locator('.clock-answer');
  await expect(explain).toContainText('Szare wskazówki to Twoje ustawienie.');
  await expect(explain).toContainText(`Będzie ${text}`);
  // poprawna minuta na zegarze zgadza się z liczoną datą
  const minute = Number(text.split(':')[1]);
  expect(Number(await play.locator('svg [data-hand="minute"]').getAttribute('data-angle'))).toBe(minute * 6);
  void add;
  await button('Następne pytanie').click();
  await expect(play.locator('svg [data-ghost]')).toHaveCount(0);
  await expect(play.locator('.clock-answer')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('Która godzina będzie: spis sekcji i nagłówek, brak starego ruchomego zegara i zabawy bez ekranu', async ({ page }) => {
  await page.goto(GAME);
  await expect(page.locator('.anchors a')).toHaveText(['Wyjaśnienie', 'Zabawa: która godzina będzie?', 'Ćwiczenia']);
  await expect(page.locator('#zabawa h2')).toHaveText('Zabawa: która godzina będzie?');
  await expect(page.locator('#zegar')).toHaveCount(0);
  await expect(page.getByText('Zabawa bez ekranu')).toHaveCount(0);
  await page.goto('tematy/kalendarz-i-czas/godziny-i-minuty/');
  await expect(page.getByText('Zabawa bez ekranu')).toHaveCount(0);
});

// ---- powiększanie zegara w wyjaśnieniu ----
test('zegar w wyjaśnieniu da się powiększyć: Enter, Escape, przycisk, kliknięcie obok, fokus wraca', async ({ page }) => {
  await page.goto('tematy/kalendarz-i-czas/godziny-i-minuty/');
  const figure = page.locator('figure[data-zoom]').first(), dialog = page.locator('#clock-zoom');
  await figure.scrollIntoViewIfNeeded();
  await expect(figure.locator('.zoom-hint')).toContainText('Kliknij, żeby powiększyć');
  await figure.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  const small = (await figure.locator('svg.kid-picture').boundingBox())!, big = (await dialog.locator('svg').boundingBox())!;
  expect(big.width).toBeGreaterThan(small.width * 1.8);
  await expect(dialog.locator('svg [data-hand]')).toHaveCount(2);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(figure).toBeFocused();
  await figure.click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Zamknij' }).click();
  await expect(dialog).toBeHidden();
  await figure.click();
  await page.mouse.click(5, 5); // poza oknem
  await expect(dialog).toBeHidden();
  await expect(figure).toBeFocused();
});

test('liczby z tarczy w tekście wyglądają jak liczby na zegarze', async ({ page }) => {
  await page.goto('tematy/kalendarz-i-czas/godziny-i-minuty/');
  const word = page.locator('.tone-tarcza').first(), dial = page.locator('figure svg [data-dial]').first();
  await expect(page.locator('.tone-tarcza')).not.toHaveCount(0);
  const style = await word.evaluate((el) => { const css = getComputedStyle(el); return { color: css.color, family: css.fontFamily }; });
  const dialStyle = await dial.evaluate((el) => { const css = getComputedStyle(el); return { color: css.fill, family: css.fontFamily }; });
  expect(style).toEqual(dialStyle);
});
