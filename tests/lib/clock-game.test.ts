// Zabawa „Która godzina będzie?”: godzina poprawna liczona wbudowanym Date, osobno od kodu zabawy.
import { describe, expect, it } from 'vitest';
import { answerOf, drawQuestion, explainOf, phraseOf, praiseOf, promptOf, type Question } from '../../src/lib/clock-game';
import { at, clock, dayPart, digital, minuteOf } from '../../src/lib/clock';
import { createRandom } from '../../src/lib/random';

const SEEDS = Array.from({ length: 4000 }, (_, i) => i * 7919 + 1);
const questions = SEEDS.map((seed) => ({ seed, question: drawQuestion(createRandom(seed)) }));
const MINUTES_PER = { 'za kwadrans': 15, 'za pół godziny': 30, 'za trzy kwadranse': 45, 'za godzinę': 60, 'za 2 godziny': 120 } as Record<string, number>;
/** Ile minut później, z samego polecenia. */
const addFromPhrase = (phrase: string) => MINUTES_PER[phrase] ?? (phrase === 'za minutę' ? 1 : phrase.startsWith('za godzinę i ') ? 60 + Number(phrase.match(/\d+/)![0]) : Number(phrase.match(/\d+/)![0]));
const viaDate = (start: number, add: number) => { const d = new Date(2026, 0, 1, Math.floor(start / 60), start % 60 + add); return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };

describe('Która godzina będzie?', () => {
  it('poprawna godzina zgadza się z liczoną prawdziwą datą', () => {
    for (const { seed, question } of questions) {
      const phrase = phraseOf(question);
      expect(addFromPhrase(phrase), `${seed}: ${phrase}`).toBe(question.add);
      expect(digital(answerOf(question)), `${seed}: ${promptOf(question)}`).toBe(viaDate(question.start, addFromPhrase(phrase)));
    }
  });
  it('wszystkie rodzaje zadań, polecenie według wzoru i poprawna odmiana', () => {
    const kinds = new Set(questions.map(({ question }) => question.kind));
    expect([...kinds].sort()).toEqual(['half', 'hour', 'hourAndMinutes', 'minutes', 'quarter', 'threeQuarters', 'twoHours']);
    expect(promptOf({ kind: 'quarter', start: at(13, 15), add: 15 })).toBe('Jest 13:15. Ustaw na zegarze, która godzina będzie za kwadrans.');
    const phrases = new Set(questions.map(({ question }) => phraseOf(question)));
    for (const expected of ['za minutę', 'za 2 minuty', 'za 5 minut', 'za 22 minuty', 'za 12 minut', 'za godzinę i 5 minut', 'za godzinę i 25 minut']) expect(phrases, expected).toContain(expected);
    for (const phrase of phrases) {
      expect(phrase, phrase).not.toMatch(/ 1 minut|(^| )[2-4] minut(?!y)|(^| )(0|NaN|undefined)|(^| )[5-9] minuty|(^| )1[0-9] minuty/);
    }
  });
  it('minuty 1–59 są losowane, minuty godziny dodatkowej co 5, start co 5 minut', () => {
    const minutes = new Set(questions.filter(({ question }) => question.kind === 'minutes').map(({ question }) => question.add));
    expect(minutes.size).toBe(59);
    for (const { seed, question } of questions) {
      expect(minuteOf(question.start) % 5, `${seed}`).toBe(0);
      if (question.kind === 'hourAndMinutes') expect((question.add - 60) % 5 === 0 && question.add > 60 && question.add < 120, `${seed}`).toBe(true);
    }
  });
  it('przejście przez pełną godzinę jest częste', () => {
    const crossing = questions.filter(({ question }) => question.add % 60 !== 0 && Math.floor((question.start + question.add) / 60) !== Math.floor(question.start / 60) + Math.floor(question.add / 60));
    const others = questions.filter(({ question }) => question.add % 60 !== 0);
    expect(crossing.length / others.length).toBeGreaterThan(0.5);
  });
  it('wytłumaczenie ma prawdziwe rachunki i kończy się poprawną godziną', () => {
    for (const { seed, question } of questions) {
      const text = explainOf(question), end = viaDate(question.start, question.add), at$ = `${seed}: ${promptOf(question)} → ${text}`;
      expect(text, at$).not.toMatch(/undefined|NaN| [–—-] |\s{2}|\.\./);
      expect(text, at$).toContain(`ędzie ${end}`);
      for (const [, a, op, b, result] of text.matchAll(/(\d+) ([+−]) (\d+) = (\d+)/g)) expect(op === '+' ? Number(a) + Number(b) : Number(a) - Number(b), at$).toBe(Number(result));
      expect(praiseOf(question), at$).toBe(`Dobrze! Będzie ${end}.`);
    }
  });
  it('wzory z polecenia', () => {
    expect(explainOf({ kind: 'quarter', start: at(13, 15), add: 15 })).toBe('Od 13:15 do 13:30 mija kwadrans, czyli 15 minut. 15 + 15 = 30, więc będzie 13:30.');
    expect(explainOf({ kind: 'minutes', start: at(13, 50), add: 25 })).toBe('Od 13:50 do 14:00 mija 10 minut. Z 25 minut zostaje 15, bo 25 − 10 = 15. Będzie 14:15.');
    expect(explainOf({ kind: 'hour', start: at(13, 15), add: 60 })).toBe('Za godzinę długa wskazówka wraca na to samo miejsce, a krótka przechodzi do następnej liczby. Będzie 14:15.');
    const q: Question = { kind: 'hourAndMinutes', start: at(10, 35), add: 90 };
    expect(explainOf(q)).toBe('Najpierw dodaj godzinę: z 10:35 robi się 11:35. Od 11:35 do 12:00 mija 25 minut. Z 30 minut zostaje 5, bo 30 − 25 = 5. Będzie 12:05.');
  });
});

describe('pora dnia pod ruchomym zegarem', () => {
  it('równo 12:00 to południe, 0:00 północ', () => {
    expect(dayPart(at(12))).toBe('południe');
    expect(dayPart(at(12, 1))).toBe('po południu');
    expect(dayPart(at(11, 59))).toBe('przed południem');
    expect(dayPart(0)).toBe('północ');
    expect(dayPart(at(0, 30))).toBe('noc');
    expect(dayPart(at(19))).toBe('wieczór');
  });
});

describe('szare wskazówki ucznia', () => {
  const angle = (svg: string, attribute: string, hand: string) => Number(svg.match(new RegExp(`${attribute}="${hand}" data-angle="([\\d.]+)"`))![1]);
  it('są osobno od poprawnych (data-ghost), poprawne zostają w data-hand', () => {
    const svg = clock(at(6, 30), { minutes: true, ghost: at(6, 5) });
    expect(angle(svg, 'data-hand', 'minute')).toBe(180);
    expect(angle(svg, 'data-ghost', 'minute')).toBe(30);
    expect(angle(svg, 'data-ghost', 'hour')).toBeCloseTo(182.5);
    expect(svg.match(/data-hand=/g)).toHaveLength(2);
    expect(svg.indexOf('data-ghost')).toBeLessThan(svg.indexOf('data-hand')); // szare pod poprawnymi
    expect(clock(at(6, 30)).includes('data-ghost')).toBe(false);
  });
});
