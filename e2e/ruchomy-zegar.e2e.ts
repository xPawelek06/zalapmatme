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
  await expect(play.locator('.clock-legend')).toHaveText(['Kolorowe wskazówki to poprawna odpowiedź.', 'Szare wskazówki to Twoje ustawienie.']);
  expect(await play.locator('svg [data-hand="minute"]').getAttribute('data-angle')).toBe('180');
  expect(await play.locator('svg [data-ghost="minute"]').getAttribute('data-angle')).toBe('90'); // dziecko ustawiło 6:15
  await expect(button('Sprawdź')).toHaveCount(0);
  // w tym stanie wskazówek nie da się ruszyć
  await expect(button('+ 5 min')).toBeDisabled();
  await play.locator('svg').click({ position: { x: 200, y: 40 }, force: true });
  expect(await play.locator('svg [data-ghost="minute"]').getAttribute('data-angle')).toBe('90');
  // legenda jest pod zegarem, nie z boku
  const clockBox = (await play.locator('svg').boundingBox())!, legend = (await play.locator('.clock-legend').first().boundingBox())!;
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
  const [, hour, minute, phrase] = prompt.match(/^Jest (\d+):(\d\d)\. Ustaw na zegarze godzinę, która będzie (.+)\.$/)!;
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
  await expect(explain).toContainText(`będzie ${text}`, { ignoreCase: true });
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
  await expect(figure.locator('.zoom-hint')).toBeHidden();
  await figure.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await expect(dialog).not.toContainText('kreski');
  const box = (await dialog.boundingBox())!, size = page.viewportSize()!;
  expect(Math.abs(box.x + box.width / 2 - size.width / 2)).toBeLessThan(12);
  expect(Math.abs(box.y + box.height / 2 - size.height / 2)).toBeLessThan(12);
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

test('zegary w ćwiczeniach: zegar z zadania powiększa kliknięcie, zegar do wyboru lupa, która nie wybiera odpowiedzi', async ({ page }) => {
  const dialog = page.locator('#clock-zoom'), tasks = page.locator('#cwiczenia'), other = tasks.getByRole('button', { name: 'Inne zadanie' });
  await page.goto('tematy/kalendarz-i-czas/godziny-i-minuty/');
  await tasks.scrollIntoViewIfNeeded();
  await expect(async () => { await tasks.locator('.levels button').nth(2).click(); await expect(tasks.locator('.levels button').nth(2)).toHaveAttribute('aria-pressed', 'true', { timeout: 300 }); }).toPass();
  const picture = tasks.locator('.picture[data-zoom]');
  const angle = await picture.locator('svg.kid-picture [data-hand="minute"]').getAttribute('data-angle');
  await picture.click();
  await expect(dialog).toBeVisible();
  expect(await dialog.locator('[data-hand="minute"]').getAttribute('data-angle')).toBe(angle);
  await page.keyboard.press('Escape');
  await expect(picture).toBeFocused();

  await page.goto('tematy/kalendarz-i-czas/zegar-wskazowkowy/');
  await tasks.scrollIntoViewIfNeeded();
  const zooms = tasks.locator('.zoom-option .zoom-mini');
  // Zmiana poziomu dopiero po uruchomieniu ćwiczenia: pierwsze zadanie ze strony jest wtedy podmieniane na wylosowane.
  await expect(async () => { await tasks.locator('.levels button').nth(1).click(); await expect(tasks.locator('.levels button').nth(1)).toHaveAttribute('aria-pressed', 'true', { timeout: 300 }); }).toPass();
  await expect(async () => { if (await zooms.count() === 0) await other.click(); await expect(zooms.first()).toBeAttached({ timeout: 300 }); }).toPass();
  await zooms.nth(1).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tasks.locator('[data-option][aria-pressed="true"]')).toHaveCount(0);
  await expect(tasks.locator('.verdict')).toHaveCount(0);
  await tasks.locator('[data-option]').first().click();
  await expect(dialog).toBeHidden();
  await expect(tasks.locator('.verdict')).toHaveCount(1);
});

test('liczby z tarczy w tekście wyglądają jak liczby na zegarze', async ({ page }) => {
  await page.goto('tematy/kalendarz-i-czas/godziny-i-minuty/');
  const word = page.locator('.tone-tarcza').first(), dial = page.locator('figure svg [data-dial]').first();
  await expect(page.locator('.tone-tarcza')).not.toHaveCount(0);
  const style = await word.evaluate((el) => { const css = getComputedStyle(el); return { color: css.color, family: css.fontFamily }; });
  const dialStyle = await dial.evaluate((el) => { const css = getComputedStyle(el); return { color: css.fill, family: css.fontFamily }; });
  expect(style).toEqual(dialStyle);
});

// ---- każda lekcja z ruchomym zegarem ma inne zadania (ten sam zegar, inne losowanie i polecenie) ----
const LESSONS = {
  words: 'tematy/kalendarz-i-czas/zegar-wskazowkowy/',
  digits: 'tematy/kalendarz-i-czas/godziny-i-minuty/',
  mixed: 'tematy/kalendarz-i-czas/powtorzenie/',
};
const HOURS_WORDS: [RegExp, number][] = [[/dwunast/, 12], [/jedenast/, 11], [/dziesiąt/, 10], [/dziewiąt/, 9], [/ósm/, 8], [/siódm/, 7], [/szóst/, 6], [/piąt/, 5], [/czwart/, 4], [/trzeci/, 3], [/drug/, 2], [/pierwsz/, 1]];
/** Godzina z polecenia słowami, minuty od 12:00 (pełne godziny, wpół do, kwadranse): liczona osobno od kodu strony. */
function wordsToMinutes(words: string): number {
  const hour = HOURS_WORDS.find(([pattern]) => pattern.test(words.split(' ').at(-1)!))![1] % 12 * 60;
  const shift = /^wpół do/.test(words) ? -30 : /^za kwadrans/.test(words) ? -15 : /^kwadrans po/.test(words) ? 15 : 0;
  return ((hour + shift) % 720 + 720) % 720;
}
async function setTo(play: import('@playwright/test').Locator, from: number, to: number) {
  await moveBy(play, ((to - from) % 720 + 720) % 720);
}

test('Zegar wskazówkowy: zadanie słowami (pełna godzina, wpół do, kwadrans), ustawienie i sprawdzenie', async ({ page }) => {
  await page.goto(LESSONS.words);
  const play = page.locator('#zegar .clock-play');
  await play.scrollIntoViewIfNeeded();
  await expect(page.locator('#zegar astro-island')).not.toHaveAttribute('ssr');
  await expect(page.locator('#zegar > p')).toContainText('godzinę podaną słowami');
  for (let round = 0; round < 6; round++) {
    await play.getByRole('button', { name: round === 0 ? 'Daj mi godzinę do ustawienia' : 'Inna godzina', exact: true }).click();
    const goal = (await play.locator('.clock-goal').innerText()).replace('Ustaw zegar: ', '');
    expect(goal).not.toMatch(/\d/);
    const target = wordsToMinutes(goal);
    expect([0, 15, 30, 45]).toContain(target % 60);
    const current = Number(await play.locator('svg [data-hand="minute"]').getAttribute('data-angle')) / 6 + 60 * (Number(await play.locator('svg [data-hand="hour"]').getAttribute('data-angle')) / 30 | 0);
    await setTo(play, current, target);
    await play.getByRole('button', { name: 'Sprawdź', exact: true }).click();
    await expect(play.locator('.verdict')).toContainText('Dobrze!');
  }
});

test('Godziny i minuty: godzina cyframi co do minuty, także po południu; dobra odpowiedź; tarcza 12-godzinna', async ({ page }) => {
  await page.goto(LESSONS.digits);
  const play = page.locator('#zegar .clock-play');
  await play.scrollIntoViewIfNeeded();
  await expect(page.locator('#zegar astro-island')).not.toHaveAttribute('ssr');
  await expect(page.locator('#zegar > p')).toContainText('godzinę zapisaną cyframi');
  const seen = { afternoon: 0, odd: 0, total: 0 };
  for (let round = 0; round < 12; round++) {
    await play.getByRole('button', { name: round === 0 ? 'Daj mi godzinę do ustawienia' : 'Inna godzina', exact: true }).click();
    const [, hour, minute] = (await play.locator('.clock-goal').innerText()).match(/Ustaw zegar: (\d+):(\d\d)$/)!.map(Number) as [unknown, number, number];
    seen.total++; if (hour >= 13) seen.afternoon++; if (minute % 5) seen.odd++;
    const shownHand = Number(await play.locator('svg [data-hand="hour"]').getAttribute('data-angle')), shownMinute = Number(await play.locator('svg [data-hand="minute"]').getAttribute('data-angle')) / 6;
    await setTo(play, Math.floor(shownHand / 30) * 60 + shownMinute, hour * 60 + minute); // tarcza ma 12 godzin: 15:20 ustawia się jak 3:20
    await play.getByRole('button', { name: 'Sprawdź', exact: true }).click();
    await expect(play.locator('.verdict')).toContainText('Dobrze!');
  }
  expect(seen.odd).toBeGreaterThan(5);
});

test('Godziny i minuty: po dwóch błędach wytłumaczenie z odjęciem 12, na telefonie da się ustawić pojedynczą minutę', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(LESSONS.digits);
  const play = page.locator('#zegar .clock-play'), button = (name: string) => play.getByRole('button', { name, exact: true });
  await play.scrollIntoViewIfNeeded();
  await expect(page.locator('#zegar astro-island')).not.toHaveAttribute('ssr');
  await button('Daj mi godzinę do ustawienia').click();
  const [, hour, minute] = (await play.locator('.clock-goal').innerText()).match(/(\d+):(\d\d)$/)!.map(Number) as [unknown, number, number];
  // przyciski ± 1 min mieszczą się na ekranie i mają co najmniej 44 px
  const plus = (await button('+ 1 min').boundingBox())!;
  expect(plus.height).toBeGreaterThanOrEqual(44);
  expect(plus.x + plus.width).toBeLessThanOrEqual(390);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  // pojedyncza minuta: z 7:30 o jedną minutę dalej
  await button('+ 1 min').click();
  expect(Number(await play.locator('svg [data-hand="minute"]').getAttribute('data-angle'))).toBe(31 * 6);
  // dwa błędy
  await button('Sprawdź').click();
  await button('+ 1 min').click();
  await button('Sprawdź').click();
  const text = await play.locator('.clock-answer').innerText();
  if (hour >= 13) expect(text).toContain(`${hour} − 12 = ${hour - 12}`);
  else expect(text).not.toContain('Odejmij');
  expect(text).toMatch(minute === 0 ? /stoi na 12/ : minute % 5 === 0 ? /bo \d+ · 5 = \d+/ : /kresk/);
});

test('Powtórzenie: zadania wszystkich trzech rodzajów', async ({ page }) => {
  await page.goto(LESSONS.mixed);
  const play = page.locator('#zegar .clock-play');
  await play.scrollIntoViewIfNeeded();
  await expect(page.locator('#zegar astro-island')).not.toHaveAttribute('ssr');
  await expect(page.locator('#zegar > p')).toContainText('słowami, raz cyframi');
  const kinds = new Set<string>();
  for (let round = 0; round < 40 && kinds.size < 3; round++) {
    await play.getByRole('button', { name: round === 0 ? 'Daj mi godzinę do ustawienia' : 'Inne zadanie', exact: true }).click();
    const goal = await play.locator('.clock-goal').innerText();
    kinds.add(/^Jest \d+:\d\d\./.test(goal) ? 'za' : /\d:\d\d$/.test(goal) ? 'cyframi' : 'słowami');
  }
  expect([...kinds].sort()).toEqual(['cyframi', 'słowami', 'za']);
});
