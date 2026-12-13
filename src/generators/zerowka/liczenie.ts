// Zerówka, dział „Liczenie”. Opis poziomów: docs/content.md, „Blok: Zerówka”.
import { boxes, frame, rows, scattered, sticks } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { are, countTo, countWord, jitter, numberOptions, pick, range, repeat, sample, shuffle, textOptions, thing, type PictureDraft, type PictureLevels } from './picture-task';

const LAST = 'Ostatnia liczba mówi, ile jest razem.';

function countRow(random: RandomSource, min: number, max: number): PictureDraft {
  const what = thing(random), n = random.int(min, max);
  return {
    prompt: `Ile jest ${what.many}?`, picture: rows(repeat(what.id, n), { size: 64 }), options: numberOptions(random, n, 1, max + 1), answers: [String(n)],
    explain: `Dotykaj po kolei i licz: ${countTo(n)}. ${LAST}`, explainPicture: rows(repeat(what.id, n), { numbers: true }),
  };
}

function countScattered(random: RandomSource, min: number, max: number): PictureDraft {
  const what = thing(random), n = random.int(min, max);
  return {
    prompt: `Ile jest ${what.many}?`, picture: scattered(repeat(what.id, n), sample(random, range(0, 14), n), jitter(random, n)), options: numberOptions(random, n, 1, max + 1), answers: [String(n)],
    explain: `Każdą rzecz policz tylko raz. Razem ${are(n)} ${countWord(n, what)}. Gdy ustawisz wszystko w rzędzie, liczy się łatwiej.`, explainPicture: rows(repeat(what.id, n), { numbers: true }),
  };
}

function chooseGroup(random: RandomSource): PictureDraft {
  const what = thing(random), counts = sample(random, range(1, 6), 3), n = counts[0]!;
  return {
    prompt: `Gdzie ${are(n)} ${countWord(n, what)}?`, answers: [String(n)],
    options: shuffle(random, counts).map((count) => ({ id: String(count), label: countWord(count, what), svg: scattered(repeat(what.id, count), sample(random, range(0, 5), count), jitter(random, count), { cols: 3, rowCount: 2, size: 34 }) })),
    explain: `Policz rzeczy na każdym obrazku. Szukasz tego, na którym kończysz na liczbie ${n}.`, explainPicture: rows(repeat(what.id, n), { numbers: true }),
  };
}

function countOneKind(random: RandomSource): PictureDraft {
  const first = thing(random);
  let second = thing(random);
  while (second.id === first.id) second = thing(random);
  const n = random.int(3, 8), other = random.int(2, 12 - n);
  const ids = shuffle(random, [...repeat(first.id, n), ...repeat(second.id, other)]);
  return {
    prompt: `Ile jest ${first.many}? Nie licz ${second.many}.`, picture: scattered(ids, sample(random, range(0, 14), ids.length), jitter(random, ids.length)),
    options: numberOptions(random, n, 1, 10), answers: [String(n)], explain: `Licz tylko ${first.few}: ${countTo(n)}. ${LAST}`, explainPicture: rows(repeat(first.id, n), { numbers: true }),
  };
}

function missingTo(whole: 5 | 10) {
  return (random: RandomSource): PictureDraft => {
    const n = random.int(whole === 5 ? 0 : 1, whole), rest = whole - n, color = pick(random, ['violet', 'blue', 'red', 'green'] as const);
    return {
      prompt: `Ile kropek brakuje do ${whole}?`, picture: frame(n, whole, color), options: numberOptions(random, rest, 0, whole), answers: [String(rest)],
      explain: rest === 0 ? `Wszystkie pola mają kropkę, więc niczego nie brakuje. ${n} i 0 to razem ${whole}.` : `Policz puste pola. Jest ich ${rest}, więc ${n} i ${rest} to razem ${whole}.`,
      explainPicture: rest === 0 ? undefined : frame(whole, whole, color, { from: n, color: 'orange' }),
    };
  };
}

function pairsTo(random: RandomSource): PictureDraft {
  const whole = pick(random, [5, 10]), a = random.int(1, whole - 1), label = (x: number, y: number) => `${x} i ${y}`;
  const wrong = [...new Set(range(1, whole - 1).flatMap((x) => [label(x, whole - x + 1), label(x, whole - x - 1)]))].filter((text) => !/ 0$/.test(text));
  return {
    prompt: `Które dwie liczby to razem ${whole}?`, options: shuffle(random, textOptions([label(a, whole - a), ...sample(random, wrong, 2)])), answers: [label(a, whole - a)],
    explain: `Weź ${a}, a potem dołóż ${whole - a}. Razem masz ${whole}.`, explainPicture: frame(whole, whole, 'violet', { from: a, color: 'orange' }),
  };
}

const aboveFive = (ask: 'rest' | 'all') => (random: RandomSource): PictureDraft => {
  const n = random.int(5, 10), rest = n - 5, color = pick(random, ['violet', 'blue', 'red', 'green'] as const), answer = ask === 'rest' ? rest : n;
  return {
    prompt: ask === 'rest' ? 'W górnym rzędzie jest 5 kropek. Ile kropek jest ponad 5?' : 'Ile kropek jest razem? Spróbuj nie liczyć górnego rzędu.',
    picture: frame(n, 10, color), options: ask === 'rest' ? numberOptions(random, answer, 0, 5) : numberOptions(random, answer, 4, 10), answers: [String(answer)],
    explain: rest === 0 ? 'Na dole nie ma żadnej kropki. Jest 5 i 0, czyli razem 5.' : ask === 'rest' ? `Policz tylko kropki na dole. Jest ich ${rest}, więc razem to 5 i ${rest}, czyli ${n}.` : `Na górze jest 5, więc licz dalej od pięciu: ${countTo(n, 6)}. Razem ${n}.`,
    explainPicture: frame(n, 10, color, { from: 5, color: 'orange' }),
  };
};

function fiveAnd(random: RandomSource): PictureDraft {
  const n = random.int(6, 10), reverse = random.int(0, 1) === 1, answer = reverse ? n : n - 5;
  return {
    prompt: reverse ? `Ile to jest 5 i ${n - 5}?` : `${n} to 5 i ile jeszcze?`, options: reverse ? numberOptions(random, n, 5, 10) : numberOptions(random, n - 5, 1, 6), answers: [String(answer)],
    explain: `Pokaż 5 palców jednej ręki. Na drugiej wyprostuj ${n - 5}. Razem to ${n}.`, explainPicture: frame(n, 10, 'violet', { from: 5, color: 'orange' }),
  };
}

const fives = (loose: boolean) => (random: RandomSource): PictureDraft => {
  if (!loose && random.int(0, 1) === 0) {
    const what = thing(random), count = random.int(1, 4), total = count * 5;
    return {
      prompt: `W każdym rzędzie jest 5 ${what.many}. Ile ${what.many} jest razem?`, picture: rows(repeat(what.id, total), { size: 44 }), options: [5, 10, 15, 20].map((n) => ({ id: String(n), label: String(n) })), answers: [String(total)],
      explain: `Każdy rząd to 5 więcej: ${range(1, count).map((row) => row * 5).join(', ')}.`,
    };
  }
  const bundles = random.int(1, loose ? 3 : 4), extra = loose ? random.int(1, 4) : 0, n = bundles * 5 + extra;
  const options = loose ? numberOptions(random, n, 1, 20) : [5, 10, 15, 20].map((value) => ({ id: String(value), label: String(value) }));
  const steps = range(1, bundles).map((b) => b * 5).join(', ');
  return {
    prompt: loose ? 'Ile jest wszystkich patyczków?' : 'W każdym pęczku jest 5 patyczków. Ile jest wszystkich patyczków?', picture: sticks(bundles, extra), options, answers: [String(n)],
    explain: loose ? `Pęczki licz piątkami: ${steps}. Potem dolicz pojedyncze: ${countTo(n, bundles * 5 + 1)}.` : `Każdy pęczek to 5 więcej: ${steps}.`,
  };
};

function sequence(values: number[], random: RandomSource, options: (answer: number) => { id: string; label: string }[], explain: (answer: number) => string): PictureDraft {
  const at = random.int(1, values.length - 1), answer = values[at]!;
  return {
    prompt: 'Jaka liczba powinna być w miejscu znaku zapytania?', picture: boxes(values.map((value, i) => (i === at ? null : value))), options: options(answer), answers: [String(answer)],
    explain: explain(answer), explainPicture: boxes(values, { mark: at }),
  };
}

function fiveSequence(random: RandomSource): PictureDraft {
  const length = random.int(4, 5), start = random.int(0, 6 - length + 1), values = range(start, start + length - 1).map((n) => n * 5);
  return sequence(values, random, (answer) => [answer, ...sample(random, [answer - 5, answer - 1, answer + 1, answer + 5].filter((n) => n >= 0), 3)].sort((a, b) => a - b).map((n) => ({ id: String(n), label: String(n) })), (answer) => `Każda następna liczba jest o 5 większa, więc po liczbie ${answer - 5} jest ${answer}.`);
}

const frameOverTen = (random: RandomSource): PictureDraft => {
  const n = random.int(11, 20), color = pick(random, ['violet', 'blue', 'red', 'green'] as const);
  return {
    prompt: 'Ile kropek jest razem?', picture: frame(n, 20, color), options: numberOptions(random, n, 10, 20), answers: [String(n)],
    explain: `Dwa górne rzędy to 10. Licz dalej: ${countTo(n, 11)}. Liczba ${n} to 10 i ${n - 10}.`, explainPicture: frame(n, 20, color, { from: 10, color: 'orange' }),
  };
};

const rowsOverTen = (random: RandomSource): PictureDraft => {
  const what = thing(random), n = random.int(11, 20);
  return {
    prompt: `Ile jest ${what.many}? W każdym pełnym rzędzie jest 5.`, picture: rows(repeat(what.id, n), { size: 44 }), options: numberOptions(random, n, 10, 20), answers: [String(n)],
    explain: `Pełne rzędy licz piątkami: ${range(1, Math.floor(n / 5)).map((b) => b * 5).join(', ')}. ${n % 5 ? `Potem dolicz resztę: ${countTo(n, n - (n % 5) + 1)}.` : 'Nic już nie zostało do doliczenia.'}`,
    explainPicture: rows(repeat(what.id, n), { size: 40, numbers: true }),
  };
};

const sequenceTo20 = (random: RandomSource): PictureDraft => {
  const start = random.int(8, 16);
  return sequence(range(start, start + 4), random, (answer) => numberOptions(random, answer, 8, 20), (answer) => `Licz po kolei od ${start}. Po liczbie ${answer - 1} jest ${answer}.`);
};

export const liczenie: PictureLevels[] = [
  [(r) => countRow(r, 1, 6), (r) => countScattered(r, 2, 6), chooseGroup],
  [(r) => countRow(r, 5, 10), (r) => countScattered(r, 5, 10), countOneKind],
  [missingTo(5), missingTo(10), pairsTo],
  [aboveFive('rest'), aboveFive('all'), fiveAnd],
  [fives(false), fives(true), fiveSequence],
  [frameOverTen, rowsOverTen, sequenceTo20],
];
