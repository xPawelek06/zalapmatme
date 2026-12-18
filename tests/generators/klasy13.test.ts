// „Kalendarz i czas” (klasy 1–3): odpowiedzi liczone osobno, z rysunku i z polecenia.
// Daty liczy wbudowany Date, godziny czytamy z kątów wskazówek, a nie z kodu zadania.
import { describe, expect, it } from 'vitest';
import { timeTopic } from '../../src/data/klasy13';
import { timeContent } from '../../src/data/klasy13-tresc';
import { generateInputTask, inputGenerators } from '../../src/generators';
import { timePictureLevels } from '../../src/generators/klasy13';
import { generatePictureTask } from '../../src/generators/zerowka';
import { checkField, type InputTask } from '../../src/generators/input-task';
import type { PictureTask } from '../../src/generators/zerowka/picture-task';

const SEEDS = Array.from({ length: 500 }, (_, i) => i * 1999 + 1);
const id = (name: string) => `klasy13-czas-${name}`;
const each = (names: string[], check: (task: PictureTask, at: string) => void) => { for (const name of names) for (const seed of SEEDS) { const task = generatePictureTask(id(name), seed); check(task, `${name} ziarno ${seed}: ${task.prompt}`); } };
const eachInput = (names: string[], check: (task: InputTask, at: string) => void) => { for (const name of names) for (const seed of SEEDS) { const task = generateInputTask(id(name), seed); check(task, `${name} ziarno ${seed}: ${task.prompt}`); } };
const right = (task: PictureTask) => task.options.find((option) => option.id === task.answers[0])!;
const DAYS = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela'];
const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const GEN = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Godzina z tarczy (minuty od 12:00) z kątów wskazówek. Krótka musi zgadzać się z długą. */
function handsTime(svg: string | undefined, at: string): number {
  const angle = (hand: string) => Number(svg!.match(new RegExp(`data-hand="${hand}"[^>]*rotate\\(([\\d.]+) `))![1]);
  const minute = angle('minute') / 6, total = angle('hour') * 2;
  expect(total % 60, at).toBeCloseTo(minute);
  return Math.round(total);
}
const clockText = (text: string) => { const [, h, m] = text.match(/(\d+):(\d\d)/)!; return Number(h) * 60 + Number(m); };
const times = (text: string) => [...text.matchAll(/(\d+):(\d\d)/g)].map(([, h, m]) => Number(h) * 60 + Number(m));
const shown = (svg?: string) => clockText(svg!.match(/data-display="([^"]+)"/)![1]!);
const HOUR_WORDS: [RegExp, number][] = [[/dwunast/, 12], [/jedenast/, 11], [/dziesiąt/, 10], [/dziewiąt/, 9], [/ósm/, 8], [/siódm/, 7], [/szóst/, 6], [/piąt/, 5], [/czwart/, 4], [/trzeci/, 3], [/drug/, 2], [/pierwsz/, 1]];
const NUMBERS: Record<string, number> = { zero: 0, jeden: 1, dwa: 2, trzy: 3, cztery: 4, 'pięć': 5, 'sześć': 6, siedem: 7, osiem: 8, 'dziewięć': 9, 'dziesięć': 10, 'piętnaście': 15, 'dwadzieścia': 20, 'trzydzieści': 30, 'czterdzieści': 40, 'pięćdziesiąt': 50 };
const numberOf = (words: string) => words.split(' ').reduce((sum, word) => sum + (NUMBERS[word] ?? 0), 0);
/** „wpół do ósmej” → minuty od 12:00. */
function heard(words: string): number {
  const hour = HOUR_WORDS.find(([pattern]) => pattern.test(words.split(' ').at(-1)!))![1] % 12 * 60;
  const shift = /wpół do/.test(words) ? -30 : /^za kwadrans/.test(words) ? -15 : /^kwadrans po/.test(words) ? 15 : /^za /.test(words) ? -numberOf(words) : / po /.test(words) ? numberOf(words.split(' po ')[0]!) : 0;
  return mod(hour + shift, 720);
}
/** „1 godzinę i 20 minut”, „85 minut” → minuty. */
const amount = (text: string) => Number(text.match(/(\d+) (?:godzin|godz\.)/)?.[1] ?? 0) * 60 + Number(text.match(/(\d+) min/)?.[1] ?? 0);
const values = (task: InputTask) => task.fields.map(({ answer }) => Number(answer));
const typedTime = (task: InputTask) => { const [h, m] = values(task); return h! * 60 + m!; };
const parseDate = (text: string) => {
  const [, day, middle, year] = text.match(/(\d+)(?:\.| )([^\s.]+)(?:\.| )(\d{4})/)!;
  const month = /^\d+$/.test(middle!) ? Number(middle) - 1 : GEN.includes(middle!) ? GEN.indexOf(middle!) : ROMAN.indexOf(middle!) - 1;
  return Date.UTC(Number(year), month, Number(day));
};

describe('cały dział', () => {
  it('12 lekcji, każda z treścią i trzema poziomami', () => {
    expect(timeTopic.lessons).toHaveLength(12);
    expect(Object.keys(timeContent)).toEqual(timeTopic.lessons!.map(({ slug }) => `kalendarz-i-czas/${slug}`));
    const types = [...Object.keys(timePictureLevels), ...Object.keys(inputGenerators).filter((type) => type.startsWith('klasy13-'))];
    expect(types.sort()).toEqual(timeTopic.lessons!.flatMap((lesson) => lesson.inputLevels ?? lesson.pictureLevels ?? lesson.mixedLevels!.map(({ type }) => type)).sort());
  });

  it('lekcja 8 ma poziomy 1 i 2 z wyborem, a poziom 3 z wpisywaniem; każdy rodzaj ma swój generator', () => {
    const lesson = timeTopic.lessons!.find(({ slug }) => slug === 'zegar-wskazowkowy')!;
    expect(lesson.mixedLevels!.map(({ kind }) => kind)).toEqual(['picture', 'picture', 'input']);
    for (const { type, kind } of lesson.mixedLevels!) expect(kind === 'picture' ? type in timePictureLevels : type in inputGenerators, type).toBe(true);
    // żaden typ nie jest w obu rejestrach
    for (const { type } of lesson.mixedLevels!) expect(type in timePictureLevels && type in inputGenerators, type).toBe(false);
  });

  const clean = (words: string, at: string) => {
    expect(words, at).not.toMatch(/undefined|NaN|null|\[object| [–—-] | {2}|\.\.|\$\{/);
    expect(words, at).not.toMatch(/(^|[^\d:])1 (godziny|godzin|minuty|minut|dni|miesiące|miesięcy)(?![a-ząćęłńóśźż])|(^|[^\d:])[234] (godzin|minut|miesięcy)(?![a-ząćęłńóśźż])|(^|[^\d:])([5-9]|1\d) (godziny|minuty|miesiące)(?![a-ząćęłńóśźż])/);
  };
  it('teksty i odmiana', () => {
    each(Object.keys(timePictureLevels).map((type) => type.replace('klasy13-czas-', '')), (task, at) => [task.prompt, task.explain, ...task.options.map(({ label }) => label)].forEach((text) => clean(text, at)));
    eachInput(['l8-3', 'l9-1', 'l9-2', 'l9-3', 'l10-1', 'l10-2', 'l10-3', 'l11-1', 'l11-2', 'l11-3'], (task, at) => [task.prompt, task.hint, ...task.steps.flatMap(({ label, text }) => [label, text])].forEach((text) => clean(text, at)));
    for (const [name, { blocks, play, careful }] of Object.entries(timeContent)) [play ?? '', careful ?? '', ...blocks.flatMap(({ title, text, pics }) => [title, text, ...pics.map(({ caption }) => caption ?? '')])].forEach((text) => clean(text, name));
  });

  it('każdy rachunek w krokach i w treści lekcji jest prawdziwy', () => {
    const verify = (text: string, at: string) => {
      for (const [whole, left, result] of text.matchAll(/((?:\d+ [+−·] )+\d+) = (\d+)/g)) {
        const tokens = left!.split(' ');
        let total = Number(tokens[0]);
        for (let i = 1; i < tokens.length; i += 2) { const n = Number(tokens[i + 1]); total = tokens[i] === '+' ? total + n : tokens[i] === '−' ? total - n : total * n; }
        expect(total, `${at}: ${whole}`).toBe(Number(result));
      }
    };
    each(Object.keys(timePictureLevels).map((type) => type.replace('klasy13-czas-', '')), (task, at) => verify(task.explain, at));
    eachInput(['l8-3', 'l9-1', 'l9-2', 'l9-3', 'l10-1', 'l10-2', 'l10-3', 'l11-1', 'l11-2', 'l11-3'], (task, at) => [task.hint, ...task.steps.map(({ text }) => text)].forEach((text) => verify(text, at)));
    for (const [name, { blocks, careful }] of Object.entries(timeContent)) [careful ?? '', ...blocks.map(({ text }) => text)].forEach((text) => verify(text, name));
  });

  it('odpowiedzi do wyboru są różne i dokładnie jedna jest dobra', () => each(Object.keys(timePictureLevels).map((type) => type.replace('klasy13-czas-', '')), (task, at) => {
    const looks = task.options.map(({ label, svg }) => label + (svg ?? ''));
    expect(new Set(looks).size, at).toBe(looks.length);
    expect(task.options.length, at).toBeGreaterThanOrEqual(3);
    for (const answer of task.answers) expect(task.options.map((option) => option.id), at).toContain(answer);
    if (!task.many) expect(task.answers, at).toHaveLength(1);
    expect(task.options.length, at).toBeGreaterThan(task.answers.length);
  }));
});

describe('kalendarz', () => {
  it('plan dnia i pory dnia', () => {
    const ORD = ['pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma'];
    const ON = ['na poniedziałek', 'na wtorek', 'na środę', 'na czwartek', 'na piątek', 'na sobotę', 'na niedzielę'];
    const seen = { days: new Set<number>(), counts: new Set<number>(), places: new Set<number>() };
    each(['l1-3'], (task, at) => {
      const list = task.options.map(({ label }) => clockText(label)).sort((a, b) => a - b), count = list.length;
      const day = ON.findIndex((phrase) => task.prompt.startsWith(`To plan ${phrase}.`)), place = ORD.findIndex((word) => task.prompt.includes(`będzie ${word}`));
      expect(count, at).toBeGreaterThanOrEqual(4); expect(count, at).toBeLessThanOrEqual(8); expect(new Set(list).size, at).toBe(count);
      expect(day, at).toBeGreaterThanOrEqual(0); expect(place, at).toBeGreaterThanOrEqual(0); expect(place, at).toBeLessThan(count);
      expect(task.prompt.includes('czyli ostatnia'), at).toBe(place === count - 1);
      expect(clockText(right(task).label), at).toBe(list[place]);
      // co najmniej dwie rzeczy w tej samej godzinie, żeby porównać minuty
      expect(new Set(list.map((t) => Math.floor(t / 60))).size, at).toBeLessThan(count);
      const names = task.options.map(({ label }) => label.replace(/^\d+:\d\d /, '')), time = (name: string) => clockText(task.options.find(({ label }) => label.replace(/^\d+:\d\d /, '') === name)!.label);
      // weekend bez szkoły, dni szkolne ze szkołą tylko tam, gdzie pasuje
      if (day >= 5) for (const name of names) expect(name, at).not.toMatch(/szkoł|lekcj|odrabian|drugie śniadanie/);
      if (names.includes('śniadanie') && names.includes('wyjście do szkoły')) expect(time('śniadanie'), at).toBeLessThan(time('wyjście do szkoły'));
      if (names.includes('lekcja WF') && names.includes('wyjście do szkoły')) expect(time('lekcja WF'), at).toBeGreaterThan(time('wyjście do szkoły'));
      expect(task.compact, at).toBe(true);
      seen.days.add(day); seen.counts.add(count); seen.places.add(place);
    });
    expect([...seen.days].sort(), 'każdy dzień tygodnia').toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect([...seen.counts].sort(), 'od 4 do 8 czynności').toEqual([4, 5, 6, 7, 8]);
    expect([...seen.places].sort(), 'pytanie o każde miejsce, także 6., 7. i 8.').toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    // pora dnia liczona niezależnie od generatora: widełki z docs/content.md
    const part = (t: number) => { const h = Math.floor(t / 60); return t === 720 ? 'południe' : h >= 6 && h < 10 ? 'ranek' : h >= 10 && h < 12 ? 'przedpołudnie' : h >= 12 && h < 18 ? 'popołudnie' : h >= 18 && h < 22 ? 'wieczór' : 'noc'; };
    each(['l1-1'], (task, at) => { const [hh, mm] = task.prompt.match(/Jest (\d+):(\d+)/)!.slice(1).map(Number); expect(part(hh! * 60 + mm!), at).toBe(task.answers[0]); });
    each(['l1-2'], (task, at) => expect(part(shown(task.picture)), at).toBe(task.answers[0]));
  });
  it('dni tygodnia', () => each(['l2-2', 'l2-3'], (task, at) => {
    const today = DAYS.findIndex((day) => task.prompt.startsWith(`Dzisiaj jest ${day}`)), count = Number(task.prompt.match(/\d+/)?.[0]);
    const step = task.prompt.includes('przedwczoraj') ? -2 : task.prompt.includes('wczoraj') ? -1 : task.prompt.includes('pojutrze') ? 2 : task.prompt.includes('jutro') ? 1 : task.prompt.includes('temu') ? -count : count;
    expect(DAYS[mod(today + step, 7)], at).toBe(task.answers[0]);
  }));
  it('miesiące', () => {
    each(['l3-2'], (task, at) => { const n = Number(task.prompt.match(/numer (\d+)\?/)?.[1]); expect(n ? MONTHS[n - 1] : String(MONTHS.findIndex((name) => task.prompt.endsWith(`ma ${name}?`)) + 1), at).toBe(task.answers[0]); });
    each(['l3-3'], (task, at) => { const now = MONTHS.findIndex((name) => task.prompt.startsWith(`Teraz jest ${name}`)), n = Number(task.prompt.match(/\d+/)![0]); expect(MONTHS[mod(now + (task.prompt.includes('temu') ? -n : n), 12)], at).toBe(task.answers[0]); });
  });
  it('długość miesięcy i roku', () => {
    const length = (name: string) => new Date(Date.UTC(2025, MONTHS.indexOf(name) + 1, 0)).getUTCDate();
    each(['l4-1'], (task, at) => { const n = length(task.prompt.match(/ma (\S+)\?/)![1]!); expect(n === 28 ? '28 albo 29' : String(n), at).toBe(task.answers[0]); });
    each(['l4-2'], (task, at) => expect(task.options.filter(({ id: name }) => length(name) === Number(task.prompt.match(/\d+/)![0])).map(({ id: name }) => name), at).toEqual(task.answers));
    each(['l4-3'], (task, at) => {
      const year = task.prompt.match(/Rok (\d{4})/), pair = task.prompt.match(/razem (\S+) i (\S+)\?/), last = task.prompt.match(/miesiąca: (\d+) (\S+)\./);
      if (year) { const feb = new Date(Date.UTC(Number(year[1]), 2, 0)).getUTCDate(); expect([String(feb), feb === 28], at).toEqual([task.answers[0], task.prompt.includes('nie jest')]); }
      else if (pair) expect(String(length(pair[1]!) + length(pair[2]!)), at).toBe(task.answers[0]);
      else if (last) { const next = new Date(Date.UTC(2025, GEN.indexOf(last[2]!), Number(last[1]) + 1)); expect(`${next.getUTCDate()} ${GEN[next.getUTCMonth()]}`, at).toBe(task.answers[0]); expect(next.getUTCDate(), at).toBe(1); }
      else expect(task.answers[0], at).toBe(task.prompt.includes('przestępny') ? '366' : '365');
    });
  });
  it('daty: ta sama data w obu zapisach, a każda zła jest inną datą', () => {
    each(['l5-1', 'l5-2'], (task, at) => { const date = parseDate(task.prompt); expect(task.options.filter(({ label }) => parseDate(label) === date).map((option) => option.id), at).toEqual(task.answers); });
    each(['l5-3'], (task, at) => {
      if (task.prompt.startsWith('Która')) { const list = task.options.map(({ label }) => parseDate(label)); expect(parseDate(right(task).label), at).toBe(task.prompt.includes('najwcześniejsza') ? Math.min(...list) : Math.max(...list)); }
      else expect(parseDate(right(task).label), at).toBe(parseDate(task.prompt) + Number(task.prompt.match(/za (\d+)/)![1]) * 86_400_000);
    });
  });
  it('znaki rzymskie', () => {
    each(['l6-1'], (task, at) => expect(ROMAN.indexOf(task.prompt.match(/: (\w+)\?/)![1]!), at).toBe(Number(task.answers[0])));
    each(['l6-2'], (task, at) => expect(ROMAN[Number(task.prompt.match(/\d+/)![0])], at).toBe(task.answers[0]));
    each(['l6-3'], (task, at) => {
      if (task.prompt.startsWith('Który')) expect(ROMAN[Number(task.prompt.match(/\d+/)![0])], at).toBe(task.answers[0]);
      else expect(task.options.filter(({ label }) => parseDate(label) === parseDate(task.prompt)).map((option) => option.id), at).toEqual(task.answers);
    });
  });
});

describe('zegary', () => {
  it('zegar elektroniczny', () => {
    each(['l7-2'], (task, at) => { const asked = clockText(task.prompt), answer = clockText(right(task).label); expect(Math.abs(asked - answer), at).toBe(720); });
    each(['l7-3'], (task, at) => expect(right(task).label, at).toBe((() => { const end = shown(task.picture) + Number(task.prompt.match(/za (\d+)/)![1]); return `${Math.floor(end / 60)}:${String(end % 60).padStart(2, '0')}`; })()));
    each(['l7-1'], (task, at) => {
      const time = shown(task.picture), [first, ...rest] = right(task).label.split(' ');
      expect(HOUR_WORDS.find(([pattern]) => pattern.test(first!))![1] * 60 + numberOf(rest.join(' ')), at).toBe(time);
    });
  });
  it('zegar wskazówkowy, wybór: dobra odpowiedź zgadza się z kątami wskazówek, zła nie', () => each(['l8-1', 'l8-2'], (task, at) => {
    const read = (label: string) => /\d:/.test(label) ? mod(clockText(label), 720) : heard(label);
    const asked = task.picture ? handsTime(task.picture, at) : read(task.prompt.match(/godzinę (\d+:\d\d)|pokazuje ([^?]+)\?|Jest ([^.]+)\./)!.slice(1).find(Boolean)!);
    const good = task.options.filter(({ label, svg }) => (svg ? handsTime(svg, at) : read(label)) === asked).map((option) => option.id);
    expect(good, at).toEqual(task.answers);
  }));
  it('zegar wskazówkowy, poziom 2: kwadranse, wpół do i co 5 minut, pełne godziny rzadko, cyframi albo słowami', () => {
    let full = 0, quarters = 0, other = 0, wordsPicked = 0, wordsShown = 0;
    each(['l8-2'], (task, at) => {
      const asked = task.prompt.match(/pokazuje ([^\d?]+)\?/)?.[1], byWords = asked !== undefined && !/godzinę$/.test(asked);
      const minute = task.picture ? Math.round(handsTime(task.picture, at) % 60) : (byWords ? heard(asked) : clockText(task.prompt)) % 60;
      const spokenOptions = !task.options[0]!.svg && !/\d/.test(task.answers[0]!);
      if (byWords || spokenOptions) { expect([15, 30, 45], at).toContain(minute); expect(task.options.length, at).toBeGreaterThanOrEqual(3); }
      if (byWords) wordsShown++;
      if (spokenOptions) wordsPicked++;
      if (minute === 0) full++; else if (minute % 15 === 0) quarters++; else other++;
      expect(minute % 5, at).toBe(0);
      for (const { label } of task.options) if (!task.options[0]!.svg) expect(label, at).toMatch(spokenOptions ? /^(wpół do |za kwadrans |kwadrans po |[a-ząćęłńóśźż]+$)/ : /^\d+:\d\d$/);
    });
    expect(wordsShown / SEEDS.length).toBeGreaterThan(0.1);
    expect(wordsPicked / SEEDS.length).toBeGreaterThan(0.1);
    expect(full / SEEDS.length).toBeLessThan(0.15);
    expect(quarters).toBeGreaterThan(other / 2);
    expect(other).toBeGreaterThan(0);
  });
  it('zegar wskazówkowy, poziom 2: błędne odpowiedzi to typowe pomyłki', () => {
    // 3:00 przeczytane jako 12:15 (zamienione wskazówki) jest wśród złych odpowiedzi, gdy tylko pasuje do zadania
    let swappedSeen = 0, nextHourSeen = 0;
    each(['l8-2'], (task) => {
      if (!task.picture) return;
      const time = handsTime(task.picture, ''), hour = Math.floor(time / 60) || 12, minute = time % 60, labels = task.options.map(({ label }) => label);
      if (labels.includes(`${minute / 5 || 12}:${String(hour % 12 * 5).padStart(2, '0')}`)) swappedSeen++;
      if (labels.includes(`${hour % 12 + 1}:${String(minute).padStart(2, '0')}`)) nextHourSeen++;
    });
    expect(swappedSeen).toBeGreaterThan(50);
    expect(nextHourSeen).toBeGreaterThan(50);
  });
  const PARTS: Record<string, [number, number]> = { rano: [5, 9], 'przed południem': [10, 11], 'po południu': [13, 17], wieczorem: [18, 21], wieczór: [18, 21] };
  it('lekcja 8, poziom 3: sam tekst, zapis 12- i 24-godzinny uznany', () => eachInput(['l8-3'], (task, at) => {
    expect(task.picture, at).toBeUndefined();
    expect(task.prompt, at).toMatch(/^Jest .+\. Zapisz tę godzinę cyframi\.$/);
    const words = task.prompt.match(/^Jest ([^.]+)\./)![1]!, [hourField, minuteField] = task.fields as [Extract<InputTask['fields'][number], { kind: 'num' }>, typeof task.fields[number]];
    expect(heard(words), at).toBe(mod(typedTime(task), 720));
    const hour = Number(hourField.answer);
    expect(hour >= 1 && hour <= 12, at).toBe(true);
    const others = hour === 12 ? [0] : [hour + 12];
    for (const accepted of [hour, ...others]) expect(checkField(hourField, [String(accepted)]).ok, `${at}: ${accepted}`).toBe(true);
    expect(checkField(hourField, [String(hour === 12 ? 24 : hour + 1)]).ok, at).toBe(false);
    expect(checkField(minuteField, [String(minuteField.answer)]).ok, at).toBe(true);
  }));
  it('lekcja 9, poziomy 1 i 3: odczyt z zegara z porą dnia w poleceniu', () => {
    const seenMinutes = { 1: new Set<number>(), 3: new Set<number>() };
    for (const level of [1, 3] as const) eachInput([`l9-${level}`], (task, at) => {
      const part = Object.keys(PARTS).find((name) => task.prompt.startsWith(name === 'wieczorem' ? 'Jest wieczór.' : `Jest ${name}.`))!;
      expect(task.prompt, at).toMatch(/^Jest (przed południem|po południu|wieczór)\. Którą godzinę pokazuje zegar\?$/);
      expect(task.fields.map(({ label }) => label), at).toEqual(['godzina', 'minuty']);
      const shownTime = handsTime(task.picture, at), typed = typedTime(task), [from, to] = PARTS[part]!;
      const [hourField] = task.fields as [Extract<InputTask['fields'][number], { kind: 'num' }>];
      expect(mod(typed, 720), at).toBe(shownTime);
      const hour = Math.floor(typed / 60), minute = typed % 60;
      expect(part === 'przed południem' ? hour >= 6 && hour <= 11 : hour >= from && hour <= to, `${at}: ${hour}`).toBe(true);
      if (level === 1) expect(minute % 5, at).toBe(0);
      seenMinutes[level].add(minute);
      // po południu i wieczorem godzina jest zapisana 13–21; 3:20 dostaje komunikat o dodaniu 12, nie zwykłe „źle”
      if (hour >= 13) {
        const result = checkField(hourField, [String(hour - 12)]);
        expect(result.ok, at).toBe(false);
        expect(result.note, at).toBe(`Minuty dobrze. Jest ${part === 'wieczorem' ? 'wieczorem' : 'po południu'}, więc do godziny dodaj 12: ${hour - 12} + 12 = ${hour}.`);
      } else expect(hourField.almost, at).toBeUndefined();
    });
    expect(seenMinutes[1].size).toBe(12);
    expect(seenMinutes[3].size).toBeGreaterThan(40);
    expect([...seenMinutes[3]].some((m) => m % 5 !== 0)).toBe(true);
  });
  it('lekcja 9, poziom 2: sam tekst z porą dnia, godzina zgadza się z porą', () => {
    const seen = new Set<string>();
    eachInput(['l9-2'], (task, at) => {
      expect(task.picture, at).toBeUndefined();
      const [, words, part] = task.prompt.match(/^Jest (.+) (rano|przed południem|po południu|wieczorem)\. Zapisz to cyframi\.$/)!;
      const typed = typedTime(task), hour = Math.floor(typed / 60), [from, to] = PARTS[part!]!;
      expect(mod(typed, 720), at).toBe(heard(words!));
      expect(hour >= from && hour <= to, `${at}: ${hour}`).toBe(true);
      seen.add(part!);
      if (hour >= 13) expect(checkField(task.fields[0]!, [String(hour - 12)]).note, at).toContain(`${hour - 12} + 12 = ${hour}`);
    });
    expect([...seen].sort()).toEqual(['po południu', 'przed południem', 'rano', 'wieczorem']);
  });
});

describe('upływ czasu i jednostki', () => {
  it('początek, czas trwania i koniec się zgadzają', () => eachInput(['l10-1', 'l10-2', 'l10-3'], (task, at) => {
    const [first, second] = times(task.prompt), isTime = task.layout === 'division', given = amount(task.prompt);
    if (isTime) {
      expect(typedTime(task), at).toBe(first! + (task.prompt.includes('się zaczyna?') ? -given : given));
      expect(values(task)[0]! < 24 && values(task)[1]! < 60, at).toBe(true);
    } else {
      const unit = task.fields.map(({ label }) => label.startsWith('godziny') ? 60 : 1);
      expect(values(task).reduce((sum, value, i) => sum + value * unit[i]!, 0), at).toBe(second! - first!);
    }
  }));
  it('zamiana jednostek', () => {
    eachInput(['l11-2'], (task, at) => {
      const n = Number(task.prompt.match(/\d+/)![0]), [answer] = values(task);
      expect(answer, at).toBe(/sekund/.test(task.prompt) ? n * 60 : /dob/.test(task.prompt) ? n * 24 : /kwadrans/.test(task.prompt) ? n * 15 : amount(task.prompt.replace('Ile minut', '')));
    });
    eachInput(['l11-3'], (task, at) => {
      if (task.fields[0]!.kind === 'choice') { const [left, other] = task.prompt.replace('Wstaw znak: ', '').split(' □ ').map(amount) as [number, number]; expect(left > other ? '>' : left < other ? '<' : '=', at).toBe(task.fields[0]!.answer); }
      else { expect(typedTime(task), at).toBe(Number(task.prompt.match(/\d+/)![0])); expect(values(task)[1]!, at).toBeLessThan(60); }
    });
  });
  it('rysunek nie zdradza odpowiedzi', () => eachInput(['l10-1', 'l10-2', 'l10-3'], (task, at) => {
    if (task.layout !== 'division') return;
    const [hour, minute] = values(task);
    expect(task.picture, at).not.toContain(`>${hour}:${String(minute).padStart(2, '0')}<`);
  }));
});
