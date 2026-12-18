// Zabawa „Jaki to będzie dzień?”: odpowiedzi liczymy prawdziwymi datami, a nie funkcją z gry.
import { describe, expect, it } from 'vitest';
import { answerOf, DAY_NAMES, drawQuestion, judge, promptOf, type Question } from '../../src/lib/day-game';
import { createRandom } from '../../src/lib/random';
import { timeContent } from '../../src/data/klasy13-tresc';

const SEEDS = Array.from({ length: 4000 }, (_, i) => i * 104729 + 11);
const questions = SEEDS.map((seed) => ({ seed, question: drawQuestion(createRandom(seed)) }));
const dayName = (date: Date) => new Intl.DateTimeFormat('pl-PL', { weekday: 'long', timeZone: 'UTC' }).format(date);
/** Poniedziałek 14.12.2026 jako początek; „today” to numer dnia od poniedziałku. */
const dateOf = (today: number, shift: number) => new Date(Date.UTC(2026, 11, 14 + today + shift));
const at = (seed: number, question: Question) => `ziarno ${seed}: ${promptOf(question)}`;

describe('losowanie pytań', () => {
  it('nazwy dni zgadzają się z kalendarzem (Intl)', () => {
    expect(Array.from({ length: 7 }, (_, i) => dayName(dateOf(0, i)))).toEqual(DAY_NAMES);
  });

  it('oba rodzaje pytań, każdy dzień dzisiejszy, liczby po równo w trzech przedziałach', () => {
    const which = questions.filter((entry) => entry.question.kind === 'which').map((entry) => entry.question as Extract<Question, { kind: 'which' }>);
    const until = questions.filter((entry) => entry.question.kind === 'until').map((entry) => entry.question as Extract<Question, { kind: 'until' }>);
    expect(which.length).toBeGreaterThan(1500); expect(until.length).toBeGreaterThan(1500);
    expect(new Set(questions.map(({ question }) => question.today)).size).toBe(7);
    const band = (n: number) => (n <= 6 ? 0 : n <= 13 ? 1 : 2), counts = [0, 0, 0];
    for (const { days } of which) { expect(days).toBeGreaterThanOrEqual(1); expect(days).toBeLessThanOrEqual(20); counts[band(days)]!++; }
    for (const count of counts) expect(count / which.length).toBeGreaterThan(0.3);
    expect(new Set(which.map(({ days }) => days)).size).toBe(20);
    expect(new Set(until.map(({ target, today }) => ((target - today + 7) % 7))).size).toBe(6);
  });
});

describe('dobra odpowiedź', () => {
  it('„za N dni” i „najbliższy dzień” według prawdziwych dat', () => {
    for (const { seed, question } of questions) {
      if (question.kind === 'which') {
        expect(DAY_NAMES[answerOf(question)], at(seed, question)).toBe(dayName(dateOf(question.today, question.days)));
      } else {
        let found = 0;
        for (let shift = 1; shift <= 7 && !found; shift++) if (dayName(dateOf(question.today, shift)) === DAY_NAMES[question.target]) found = shift;
        expect(found, at(seed, question)).toBeGreaterThanOrEqual(1); expect(found, at(seed, question)).toBeLessThanOrEqual(6);
        expect(answerOf(question), at(seed, question)).toBe(found);
        expect(question.target, at(seed, question)).not.toBe(question.today);
      }
    }
  });

  it('dobra odpowiedź daje pochwałę, a nie tłumaczenie', () => {
    for (const { seed, question } of questions) {
      const right = judge(question, question.kind === 'which' ? answerOf(question) : String(answerOf(question)));
      expect([right.result, right.text.startsWith('Dobrze!')], at(seed, question)).toEqual(['right', true]);
      expect(right.text, at(seed, question)).not.toContain('Jeszcze nie');
    }
  });
});

describe('treść pytań i wytłumaczeń', () => {
  it('pytanie ma poprawną odmianę', () => {
    for (const { seed, question } of questions) {
      const prompt = promptOf(question), name = DAY_NAMES[question.today]!;
      expect(prompt.startsWith(`Dzisiaj jest ${name}.`), at(seed, question)).toBe(true);
      if (question.kind === 'which') expect(prompt, at(seed, question)).toMatch(/Jaki dzień będzie za (1 dzień|(\d+) dni)\?$/);
      else {
        const target = DAY_NAMES[question.target]!, feminine = ['środa', 'sobota', 'niedziela'].includes(target);
        expect(prompt, at(seed, question)).toContain(`Za ile dni będzie ${feminine ? 'najbliższa' : 'najbliższy'} ${target}?`);
      }
      expect(prompt, at(seed, question)).not.toMatch(/\b1 dni|[2-9] dzień|undefined|NaN| [–—-] /);
    }
  });

  it('zły dzień w „za N dni”: tłumaczenie zgodne z wzorem i prawdziwym kalendarzem', () => {
    for (const { seed, question } of questions) {
      if (question.kind !== 'which') continue;
      const wrongDay = (answerOf(question) + 1) % 7, verdict = judge(question, wrongDay), text = verdict.text, n = question.days, answer = dayName(dateOf(question.today, n));
      expect(verdict.result, at(seed, question)).toBe('wrong');
      expect(text.startsWith('Jeszcze nie. '), at(seed, question)).toBe(true);
      expect(text.endsWith(n % 7 === 0 ? `znowu będzie ${dayName(dateOf(question.today, 0))}.` : `będzie ${answer}.`), `${at(seed, question)} → ${text}`).toBe(true);
      // dni wypisane po „Licz …:” to kolejne prawdziwe dni od jutra
      const listed = text.match(/Licz (?:jeszcze )?(\d+) (?:dzień|dni): ([^.]+)\./);
      if (n % 7 !== 0) {
        expect(listed, text).not.toBeNull();
        const count = Number(listed![1]);
        expect(count, text).toBe(n % 7);
        expect(listed![2]!.split(', '), text).toEqual(Array.from({ length: count }, (_, i) => dayName(dateOf(question.today, i + 1))));
      }
      if (n < 7) expect(text, text).toContain('Dzisiaj nie liczysz, pierwszy dzień to jutro.');
      if (n > 7 && n % 7 !== 0) {
        const sum = text.match(/(\d+) to ((?:7 \+ )+\d+)\./)!;
        expect(Number(sum[1]), text).toBe(sum[2]!.split(' + ').reduce((total, part) => total + Number(part), 0));
        expect(text, text).toContain(`Po ${Math.floor(n / 7) * 7} dniach znowu jest ${dayName(dateOf(question.today, 0))}.`);
      }
      if (n % 7 === 0) expect(text, text).toMatch(n === 7 ? /7 dni to cały tydzień/ : /14 to 7 \+ 7, czyli 2 całe tygodnie/);
      expect(text, text).not.toMatch(/undefined|NaN| [–—-] |\s{2}/);
    }
  });

  it('wzorcowe teksty z polecenia', () => {
    const today = 2; // środa
    expect(judge({ kind: 'which', today, days: 3 }, 0).text).toBe('Jeszcze nie. Dzisiaj nie liczysz, pierwszy dzień to jutro. Licz 3 dni: czwartek, piątek, sobota. Za 3 dni będzie sobota.');
    expect(judge({ kind: 'which', today, days: 17 }, 0).text).toBe('Jeszcze nie. Co 7 dni wypada ten sam dzień. 17 to 7 + 7 + 3. Po 14 dniach znowu jest środa. Licz jeszcze 3 dni: czwartek, piątek, sobota. Za 17 dni będzie sobota.');
    expect(judge({ kind: 'which', today, days: 9 }, 0).text).toBe('Jeszcze nie. Co 7 dni wypada ten sam dzień. 9 to 7 + 2. Po 7 dniach znowu jest środa. Licz jeszcze 2 dni: czwartek, piątek. Za 9 dni będzie piątek.');
    expect(judge({ kind: 'which', today, days: 14 }, 0).text).toBe('Jeszcze nie. Co 7 dni wypada ten sam dzień. 14 to 7 + 7, czyli 2 całe tygodnie. Za 14 dni znowu będzie środa.');
    expect(judge({ kind: 'until', today, target: 5 }, '1').text).toBe('Jeszcze nie. Licz od jutra do soboty: czwartek 1, piątek 2, sobota 3. Najbliższa sobota będzie za 3 dni.');
    expect(judge({ kind: 'until', today, target: 5 }, '10').text).toBe('Jeszcze nie. Za 10 dni też będzie sobota, ale najbliższa jest wcześniej. Licz od jutra do soboty: czwartek 1, piątek 2, sobota 3. Najbliższa sobota będzie za 3 dni.');
    expect(judge({ kind: 'until', today, target: 3 }, '2').text).toBe('Jeszcze nie. Licz od jutra do czwartku: czwartek 1. Najbliższy czwartek będzie za 1 dzień.');
  });

  it('zły albo pusty wpis w pytaniu o liczbę dni', () => {
    for (const { seed, question } of questions) {
      if (question.kind !== 'until') continue;
      const answer = answerOf(question), target = DAY_NAMES[question.target]!;
      for (const typed of ['', '  ', 'abc', 'trzy', '-', '2,5']) expect(judge(question, typed), `${at(seed, question)} wpis „${typed}”`).toEqual({ result: 'empty', text: 'Wpisz liczbę dni.' });
      const wrong = judge(question, String(answer === 6 ? 5 : answer + 1));
      expect(wrong.result, at(seed, question)).toBe('wrong');
      // chodzenie po prawdziwych datach: dzień po N dniach od dzisiaj
      const steps = [...wrong.text.matchAll(/(\p{L}+) (\d)[,.]/gu)].map(([, name, step]) => [name, Number(step)] as const);
      expect(steps.length, wrong.text).toBe(answer);
      for (const [name, step] of steps) expect(name, wrong.text).toBe(dayName(dateOf(question.today, step)));
      expect(wrong.text.endsWith(`będzie za ${answer === 1 ? '1 dzień' : `${answer} dni`}.`), wrong.text).toBe(true);
      expect(wrong.text, wrong.text).toContain(` ${target} będzie za `);
      // dobra odpowiedź + 7 albo + 14 dostaje dodatkowe zdanie, ale tylko wtedy
      for (const extra of [7, 14]) expect(judge(question, String(answer + extra)).text, `${at(seed, question)} +${extra}`).toContain(`Za ${answer + extra} dni też będzie ${target}, ale ${/a$/.test(target) ? 'najbliższa' : 'najbliższy'} jest wcześniej.`);
      expect(wrong.text, at(seed, question)).not.toContain('też będzie');
      expect(judge(question, ` ${answer} `).result, at(seed, question)).toBe('right');
    }
  });
});

describe('lekcja', () => {
  it('Dni tygodnia ma zabawę na ekranie zamiast zabawy bez ekranu', () => {
    const lesson = timeContent['kalendarz-i-czas/dni-tygodnia']!;
    expect(lesson.game).toBe('jaki-dzien');
    expect(lesson.play).toBeUndefined();
    expect(timeContent['kalendarz-i-czas/zegar-wskazowkowy']!.play).toBeUndefined();
  });
});
