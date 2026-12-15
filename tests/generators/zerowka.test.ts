// Zerówka: odpowiedzi sprawdzane z samego rysunku i polecenia, a nie z kodu, który je ułożył.
import { describe, expect, it } from 'vitest';
import { topics } from '../../src/data/topics';
import { kidContent } from '../../src/data/zerowka-tresc';
import { generatePictureTask, pictureLevels } from '../../src/generators/zerowka';
import { checkChoice, type PictureTask } from '../../src/generators/zerowka/picture-task';

const SEEDS = Array.from({ length: 250 }, (_, i) => i * 37 + 1);
const tasks = (type: string) => SEEDS.map((seed) => generatePictureTask(type, seed));
const each = (types: string | string[], check: (task: PictureTask, at: string) => void) => {
  for (const type of [types].flat()) for (const task of tasks(type)) check(task, `${type} ziarno ${task.seed}: ${task.prompt}`);
};
const unit = (name: string, ...ids: string[]) => ids.map((id) => `zerowka-${name}-${id}`);
const count = (svg: string | undefined, needle: string) => (svg ?? '').split(needle).length - 1;
const right = (task: PictureTask) => task.options.find(({ id }) => id === task.answers[0])!;
const value = (task: PictureTask) => Number(right(task).label.match(/\d+/)![0]);
const all = (svg: string | undefined, pattern: RegExp) => [...(svg ?? '').matchAll(pattern)].map((match) => match[1]!);
/** Wartości data-… z rysunku, w kolejności rysowania. */
const marks = (svg: string | undefined, name: string) => all(svg, new RegExp(`data-${name}="([^"]*)"`, 'g'));
const texts = (svg: string | undefined) => all(svg, />([^<>]+)<\/text>/g);
/** Dobre są dokładnie te odpowiedzi, które spełniają warunek. */
const onlyGood = (task: PictureTask, at: string, good: (option: PictureTask['options'][number]) => boolean) =>
  expect(task.options.filter(good).map(({ id }) => id), at).toEqual(task.options.filter(({ id }) => task.answers.includes(id)).map(({ id }) => id));

describe('wszystkie zadania zerówki', () => {
  const lessons = topics.filter(({ grades }) => grades === 'Zerówka').flatMap(({ slug, lessons: list }) => list!.map((lesson) => ({ slug, lesson })));
  const types = Object.keys(pictureLevels).filter((type) => type.startsWith('zerowka-'));

  it('każda z 43 lekcji ma treść i trzy poziomy, bez nadmiarowych', () => {
    expect(lessons).toHaveLength(43);
    expect(Object.keys(kidContent).sort()).toEqual(lessons.map(({ slug, lesson }) => `${slug}/${lesson.slug}`).sort());
    expect([...types].sort()).toEqual(lessons.flatMap(({ lesson }) => lesson.pictureLevels!).sort());
  });

  it('teksty bez pustych miejsc, myślników i błędnej odmiany przy liczbie', () => {
    const few = 'jabłka|gruszki|piłki|gwiazdki|kwiatki|rybki|balony|listki|samochody|klocki', many = 'jabłek|gruszek|piłek|gwiazdek|kwiatków|rybek|balonów|listków|samochodów|klocków';
    const wrongForms = new RegExp(`(^|[^\\d])1 (${few}|${many})|(^|[^\\d])[234] (${many})|\\b([5-9]|1\\d) (${few})`);
    const text = (words: string, at: string) => {
      expect(words, at).not.toMatch(/undefined|NaN|null|\[object| [–—] | {2}|\.\.|\$\{/);
      expect(words, at).not.toMatch(wrongForms);
    };
    each(types, (task, at) => { for (const words of [task.prompt, task.explain, ...task.options.map(({ label }) => label)]) text(words, at); });
    for (const [id, { blocks, play, careful }] of Object.entries(kidContent)) for (const words of [play ?? '', careful ?? '', ...blocks.flatMap(({ title, text: body }) => [title, body])]) text(words, id);
  });

  it('odpowiedzi różne, dobra jest na liście, zła zostaje odrzucona', () => {
    each(types, (task, at) => {
      const ids = task.options.map(({ id }) => id), look = (id: string) => { const { label, svg } = task.options.find((option) => option.id === id)!; return label + (svg ?? ''); };
      expect(new Set(ids).size, at).toBe(ids.length);
      expect(ids.length, at).toBeGreaterThan(task.answers.length);
      expect(task.many ? 1 : task.answers.length, at).toBe(1);
      expect(task.answers.length, at).toBeGreaterThan(0);
      for (const id of task.answers) expect(ids, at).toContain(id);
      expect(checkChoice(task, task.answers), at).toBe('right');
      const wrong = ids.filter((id) => !task.answers.includes(id));
      expect(checkChoice(task, [wrong[0]!]), at).not.toBe('right');
      // Zła odpowiedź nie może wyglądać tak samo jak dobra.
      for (const id of wrong) expect(task.answers.map(look), at).not.toContain(look(id));
    });
  });

  it('rysunki nie mają błędnych liczb ani wymiarów', () => {
    each(types, (task, at) => {
      for (const svg of [task.picture, task.explainPicture, ...task.options.map((option) => option.svg)]) if (svg) {
        expect(svg, at).not.toMatch(/NaN|undefined|Infinity|(width|height)="(0"|-)/);
        expect(count(svg, '<svg'), at).toBe(count(svg, '</svg>'));
      }
    });
  });

  it('zadania na poziomie są różne, a dobra odpowiedź zmienia miejsce', () => {
    for (const type of types) {
      const list = tasks(type);
      expect(new Set(list.map(({ prompt, picture, options }) => prompt + picture + options.map(({ id, svg }) => id + svg).join())).size, type).toBeGreaterThanOrEqual(8);
      expect(new Set(list.map((task) => task.options.findIndex(({ id }) => id === task.answers[0]))).size, type).toBeGreaterThan(1);
    }
  });
});

describe('liczenie', () => {
  it('liczba rzeczy na rysunku', () => {
    each(unit('liczenie', 'l1-1', 'l1-2', 'l2-1', 'l2-2', 'l4-2', 'l5-1', 'l5-2', 'l6-1', 'l6-2'), (task, at) => expect(count(task.picture, 'data-item='), at).toBe(value(task)));
    each(unit('liczenie', 'l1-3'), (task, at) => { const n = Number(task.prompt.match(/\d/)![0]); onlyGood(task, at, ({ svg }) => count(svg, 'data-item=') === n); });
  });
  it('tylko jeden rodzaj', () => each(unit('liczenie', 'l2-3'), (task, at) => {
    const ids = marks(task.explainPicture, 'item');
    expect(new Set(ids).size, at).toBe(1);
    expect(marks(task.picture, 'item').filter((id) => id === ids[0]).length, at).toBe(value(task));
  }));
  it('puste pola i kropki ponad 5', () => {
    each(unit('liczenie', 'l3-1', 'l3-2'), (task, at) => expect(count(task.picture, 'data-empty'), at).toBe(value(task)));
    each(unit('liczenie', 'l4-1'), (task, at) => expect(count(task.picture, 'data-item=') - 5, at).toBe(value(task)));
  });
  it('pary do 5 i 10: tylko jedna dobra', () => each(unit('liczenie', 'l3-3'), (task, at) => {
    const whole = Number(task.prompt.match(/razem (\d+)/)![1]);
    onlyGood(task, at, ({ label }) => { const [a, b] = label.split(' i ').map(Number); return a! + b! === whole; });
  }));
  it('piątka i reszta', () => each(unit('liczenie', 'l4-3'), (task, at) => {
    const split = task.prompt.match(/^(\d+) to 5/), join = task.prompt.match(/5 i (\d)\?/);
    expect(split ? Number(split[1]) - 5 : 5 + Number(join![1]), at).toBe(value(task));
  }));
  it('brakująca liczba w ciągu', () => each([...unit('liczenie', 'l5-3', 'l6-3'), ...unit('cyfry', 'l6-2')], (task, at) => {
    const row = texts(task.picture), hole = row.indexOf('?'), step = hole >= 2 ? Number(row[1]) - Number(row[0]) : Number(row[3]) - Number(row[2]);
    expect(Number(row[hole - 1]) + step, at).toBe(value(task));
  }));
});

describe('położenie', () => {
  const spots = (svg?: string) => [...svg!.matchAll(/data-item="(\w+)"[^>]*translate\(([\d.]+) ([\d.]+)\)/g)].map(([, id, x, y]) => ({ id: id!, x: Number(x), y: Number(y) }));
  it('lewa i prawa', () => {
    each(unit('polozenie', 'l1-1'), (task, at) => expect(marks(task.picture, 'item')[task.prompt.includes('lewej') ? 0 : 1], at).toBe(task.answers[0]));
    each(unit('polozenie', 'l1-2'), (task, at) => {
      if (task.picture) expect(count(task.picture, 'data-flip') === 1 ? 'left' : 'right', at).toBe(task.answers[0]);
      else expect({ 'w lewo': 'left', 'w prawo': 'right', 'w górę': 'up', 'w dół': 'down' }[task.prompt.match(/w [^?]+/)![0]], at).toBe(marks(right(task).svg, 'direction')[0]);
    });
    each(unit('polozenie', 'l1-3'), (task, at) => expect(spots(task.picture)[0]!.x < 130 ? 'w lewej' : 'w prawej', at).toBe(task.answers[0]));
  });
  it('miejsce na kartce i rogi', () => {
    each(unit('polozenie', 'l2-1'), (task, at) => { const { x, y } = spots(task.picture)[0]!; expect(y < 50 ? 'na górze' : y > 150 ? 'na dole' : x < 50 ? 'po lewej stronie' : x > 150 ? 'po prawej stronie' : 'na środku', at).toBe(task.answers[0]); });
    each(unit('polozenie', 'l2-2'), (task, at) => expect(spots(task.picture).find(({ x, y }) => (x < 100) === task.prompt.includes('lewym') && (y < 100) === task.prompt.includes('górnym'))!.id, at).toBe(task.answers[0]));
  });
  it('chodzenie po kratkach', () => each(unit('polozenie', 'l2-3'), (task, at) => {
    const start = Number(all(task.picture, /data-pos="(\d)"[^>]*stroke-width="5"/g)[0]);
    expect(marks(task.picture, 'item')[start + (task.prompt.includes('w lewo') ? -1 : 1) + (task.prompt.includes('w górę') ? -3 : 3)], at).toBe(task.answers[0]);
  }));
  it('miejsce względem stołu i pudełka', () => each(unit('polozenie', 'l3-1', 'l3-2'), (task, at) => expect(marks(task.picture, 'place')[0], at).toBe(task.answers[0])));
  it('między, nad i pod, kolejka', () => {
    each(unit('polozenie', 'l3-3', 'l4-3'), (task, at) => { const i = marks(task.picture, 'item').indexOf(task.answers[0]!); expect(i, at).toBeGreaterThan(0); expect(i, at).toBeLessThan(4); });
    // Rzecz z polecenia to jedyna, której nie ma wśród odpowiedzi.
    each(unit('polozenie', 'l4-1'), (task, at) => { const ids = marks(task.picture, 'item'), asked = ids.findIndex((id) => !task.options.some((option) => option.id === id)); expect(ids[asked + (task.prompt.includes(' nad ') ? -1 : 1)], at).toBe(task.answers[0]); });
    each(unit('polozenie', 'l4-2'), (task, at) => {
      const ids = marks(task.picture, 'item').filter((id) => id !== 'house'), asked = ids.findIndex((id) => !task.options.some((option) => option.id === id));
      const home = spots(task.picture).find(({ id }) => id === 'house')!.x > 50 ? 1 : -1;
      expect(ids[asked + (task.prompt.includes('przed') ? home : -home)], at).toBe(task.answers[0]);
    });
  });
});

describe('porównywanie', () => {
  it('wielkość i liczba', () => {
    each(unit('porownywanie', 'l1-1'), (task, at) => { const scale = (svg?: string) => Number(all(svg, /scale\(([\d.]+)\)/g)[0]), sizes = task.options.map(({ svg }) => scale(svg)); expect(scale(right(task).svg), at).toBe(task.prompt.includes('największy') ? Math.max(...sizes) : Math.min(...sizes)); });
    each(unit('porownywanie', 'l1-2', 'l1-3'), (task, at) => { const counts = task.options.map(({ svg }) => count(svg, 'data-item=')); expect(count(right(task).svg, 'data-item='), at).toBe(/więcej/i.test(task.prompt) ? Math.max(...counts) : Math.min(...counts)); });
  });
  it('dwa rzędy', () => {
    const split = (task: PictureTask) => { const ids = marks(task.picture, 'item'), first = ids.filter((id) => id === ids[0]).length; return [first, ids.length - first] as const; };
    each(unit('porownywanie', 'l2-1', 'l2-2'), (task, at) => { const [n, m] = split(task); expect(task.options.findIndex(({ id }) => id === task.answers[0]), at).toBe(n > m ? 0 : m > n ? 1 : 2); });
    each(unit('porownywanie', 'l2-3'), (task, at) => { const [n, m] = split(task); expect(n - m, at).toBe(value(task)); });
  });
  it('figury: dobre są dokładnie te, o które pyta polecenie', () => each(unit('porownywanie', 'l3-1', 'l3-2'), (task, at) => {
    const colors = { czerwone: 'czerwon', niebieskie: 'niebiesk', zielone: 'zielon', żółte: 'żółt' }, kinds = { koła: 'koło', kwadraty: 'kwadrat', trójkąty: 'trójkąt' };
    const fits = (label: string, names: Record<string, string>) => { const asked = Object.entries(names).find(([word]) => task.prompt.includes(word)); return !asked || label.includes(asked[1]); };
    onlyGood(task, at, ({ label }) => fits(label, colors) && fits(label, kinds));
  }));
  it('długość', () => {
    const length = (svg?: string) => Number(marks(svg, 'pencil')[0]);
    each(unit('porownywanie', 'l4-1'), (task, at) => { const lengths = task.options.map(({ svg }) => length(svg)); expect(length(right(task).svg), at).toBe(task.prompt.includes('najdłuższy') ? Math.max(...lengths) : Math.min(...lengths)); });
    each(unit('porownywanie', 'l4-2'), (task, at) => { expect(count(task.picture, 'data-unit'), at).toBe(value(task)); expect(length(task.picture), at).toBe(value(task)); });
    each(unit('porownywanie', 'l4-3'), (task, at) => { const [n, m] = marks(task.picture, 'pencil').map(Number) as [number, number]; expect(task.options.findIndex(({ id }) => id === task.answers[0]), at).toBe(n > m ? 0 : m > n ? 1 : 2); });
  });
  it('huśtawka: niższa strona jest cięższa', () => {
    each(unit('porownywanie', 'l5-1', 'l5-2'), (task, at) => {
      const tilt = Number(marks(task.picture, 'tilt')[0]), [left, rightSide] = marks(task.picture, 'item'), heavyLeft = tilt < 0;
      expect(tilt === 0 ? 'ważą tyle samo' : heavyLeft === task.prompt.includes('cięższe') ? left : rightSide, at).toBe(task.answers[0]);
    });
    each(unit('porownywanie', 'l5-3'), (task, at) => {
      const ids = marks(task.picture, 'item'), score: Record<string, number> = {};
      marks(task.picture, 'tilt').map(Number).forEach((tilt, i) => { const pair = [ids[i * 2]!, ids[i * 2 + 1]!], [heavy, light] = tilt < 0 ? pair : pair.reverse(); score[heavy!] = (score[heavy!] ?? 0) + 1; score[light!] = (score[light!] ?? 0) - 1; });
      expect(score[task.answers[0]!], at).toBe(task.prompt.includes('najcięższe') ? 1 : -1);
    });
  });
  it('klocki na wadze', () => {
    each(unit('porownywanie', 'l6-1', 'l6-3'), (task, at) => expect(count(task.picture, 'data-block'), at).toBe(value(task)));
    each(unit('porownywanie', 'l6-2'), (task, at) => { const [n, m] = task.picture!.split('</svg>').map((part) => count(part, 'data-block')) as [number, number]; expect(marks(task.picture, 'item')[(n > m) === task.prompt.includes('cięższe') ? 0 : 1], at).toBe(task.answers[0]); });
  });
});

describe('figury', () => {
  it('kwadraciki', () => {
    const shapeOf = (cells: string[]) => { const list = cells.map((cell) => cell.split(',').map(Number) as [number, number]), x0 = Math.min(...list.map(([x]) => x)), y0 = Math.min(...list.map(([, y]) => y)); return list.map(([x, y]) => `${x - x0},${y - y0}`).sort().join(' '); };
    each(unit('figury', 'l1-1'), (task, at) => expect(count(task.picture, 'data-tile'), at).toBe(value(task)));
    each(unit('figury', 'l1-2'), (task, at) => onlyGood(task, at, ({ svg }) => shapeOf(marks(svg, 'tile')) === shapeOf(marks(task.picture, 'tile'))));
    each(unit('figury', 'l1-3'), (task, at) => {
      const holes = [...task.picture!.matchAll(/data-ghost="1" x="(\d+)" y="(\d+)" width="(\d+)"/g)].map(([, x, y, w]) => `${(Number(x) - 2) / Number(w)},${(Number(y) - 2) / Number(w)}`);
      onlyGood(task, at, ({ svg }) => shapeOf(marks(svg, 'tile')) === shapeOf(holes));
    });
  });
  it('nazwy figur: przy prostokącie kwadrat nie jest złą odpowiedzią', () => {
    const asked: Record<string, string> = { koł: 'circle', kwadrat: 'square', prostokąt: 'rect', trójkąt: 'triangle' };
    each(unit('figury', 'l2-1', 'l2-2'), (task, at) => {
      const kind = Object.entries(asked).find(([stem]) => task.prompt.includes(` ${stem}`))![1];
      onlyGood(task, at, ({ svg }) => marks(svg, 'shape')[0] === kind);
      if (kind === 'rect') expect(task.options.some(({ svg }) => svg!.includes('data-shape="square"')), at).toBe(false);
    });
  });
  it('figury na obrazku', () => {
    const kinds = { kół: 'circle', kwadratów: 'square', trójkątów: 'triangle' }, set = (svg?: string) => marks(svg, 'shape').sort().join();
    each(unit('figury', 'l3-1'), (task, at) => { const kind = Object.entries(kinds).find(([word]) => task.prompt.includes(word))![1]; expect(marks(task.picture, 'shape').filter((shape) => shape === kind).length, at).toBe(value(task)); });
    each(unit('figury', 'l3-2'), (task, at) => onlyGood(task, at, ({ svg }) => set(svg) === set(task.picture)));
  });
  it('bryły: sześcian i prostopadłościan nie stoją razem przy pytaniu o jedną z nich', () => each(unit('figury', 'l4-1', 'l4-2'), (task, at) => {
    if (['cube', 'cuboid'].includes(task.answers[0]!)) expect(task.options.flatMap(({ svg }) => marks(svg, 'solid')).filter((kind) => ['cube', 'cuboid'].includes(kind)), at).toHaveLength(1);
  }));
  it('wzory: jest tylko jedna dobra odpowiedź', () => each(unit('figury', 'l5-1', 'l5-2', 'l5-3'), (task, at) => {
    const row = marks(task.picture, 'token'), hole = row.indexOf('?');
    onlyGood(task, at, ({ id }) => [2, 3].some((period) => { const full = row.map((token, i) => (i === hole ? id : token)); return full.length > period && full.every((token, i) => i < period || token === full[i - period]); }));
  }));
  it('symetria', () => {
    const symmetric = (cells: string[]) => cells.every((cell) => { const [x, y] = cell.split(',').map(Number) as [number, number]; return cells.includes(`${5 - x},${y}`); });
    each(unit('figury', 'l6-1'), (task, at) => onlyGood(task, at, ({ svg }) => { const [left, other] = svg!.split('data-wing="right"').map((half) => marks(half, 'dot').sort().join()); return left === other; }));
    each(unit('figury', 'l6-2'), (task, at) => onlyGood(task, at, ({ svg }) => symmetric([...marks(task.picture, 'tile'), ...marks(svg, 'tile').map((cell) => `${Number(cell[0]) + 3},${cell[2]}`)])));
    each(unit('figury', 'l6-3'), (task, at) => onlyGood(task, at, ({ svg }) => symmetric(marks(svg, 'tile'))));
  });
});

describe('cyfry', () => {
  const ORDER = ['pierwszym', 'drugim', 'trzecim', 'czwartym', 'piątym', 'szóstym', 'siódmym', 'ósmym', 'dziewiątym', 'dziesiątym'];
  it('ile rzeczy i która cyfra', () => {
    each(unit('cyfry', 'l1-1', 'l2-1', 'l3-1', 'l5-1'), (task, at) => expect(String(count(task.picture, 'data-item=')), at).toBe(marks(right(task).svg, 'digit')[0]));
    each(unit('cyfry', 'l1-2', 'l2-2', 'l3-2', 'l5-2'), (task, at) => onlyGood(task, at, ({ svg }) => String(count(svg, 'data-item=')) === marks(task.picture, 'digit')[0]));
    each(unit('cyfry', 'l1-3', 'l2-3', 'l3-3', 'l5-3'), (task, at) => onlyGood(task, at, ({ svg }) => marks(svg, 'digit')[0] === task.prompt.match(/\d/)![0] && !svg!.includes('data-mirrored')));
  });
  it('lekcja używa tylko cyfr, które dziecko już zna', () => {
    for (const [lesson, limit] of [['l1', 3], ['l2', 5], ['l3', 7]] as const) each(unit('cyfry', `${lesson}-1`, `${lesson}-2`, `${lesson}-3`), (task, at) => {
      for (const n of [task.picture, ...task.options.map(({ svg }) => svg)].flatMap((svg) => marks(svg, 'digit'))) expect(Number(n), at).toBeLessThanOrEqual(limit);
    });
  });
  it('miejsce w rzędzie', () => {
    const fromFlag = (svg?: string) => { const ids = marks(svg, 'item'); return marks(svg, 'start')[0] === 'right' ? ids.reverse() : ids; };
    each(unit('cyfry', 'l4-1', 'l4-3', 'l7-1', 'l7-3'), (task, at) => expect(fromFlag(task.picture)[ORDER.findIndex((word) => task.prompt.includes(`na ${word} miejscu`))], at).toBe(task.answers[0]));
    each(unit('cyfry', 'l4-2', 'l7-2'), (task, at) => expect(right(task).label, at).toBe(ORDER[Number(task.answers[0]) - 1]));
  });
  it('do 10, świeczki, numery', () => {
    const FROM = ['zera', 'jednego', 'dwóch', 'trzech', 'czterech', 'pięciu', 'sześciu', 'siedmiu', 'ośmiu', 'dziewięciu', 'dziesięciu'];
    each(unit('cyfry', 'l6-1'), (task, at) => expect(count(task.picture, 'data-item='), at).toBe(value(task)));
    each(unit('cyfry', 'l6-3'), (task, at) => {
      const list = task.options.map(({ label }) => Number(label));
      if (task.prompt.startsWith('Która')) expect(value(task), at).toBe(task.prompt.includes('największa') ? Math.max(...list) : Math.min(...list));
      else expect(value(task), at).toBe(FROM.indexOf(task.prompt.match(/od (\S+)\?/)![1]!) + (task.prompt.includes('większa') ? 1 : -1));
    });
    each(unit('cyfry', 'l8-2'), (task, at) => onlyGood(task, at, ({ svg }) => count(svg, 'data-candle') === Number(task.prompt.match(/\d/)![0])));
    each(unit('cyfry', 'l8-3'), (task, at) => { const numbers = marks(task.picture, 'number').map(Number); expect([0, 1, 2, 3, 4].map((i) => numbers[0]! + i).find((n) => !numbers.includes(n)), at).toBe(value(task)); });
  });
});

describe('działania', () => {
  const calc = (text: string) => { const [, a, sign, b] = text.match(/(\d+) ([+−]) (\d+)/)!; return sign === '+' ? Number(a) + Number(b) : Number(a) - Number(b); };
  it('wynik działania z polecenia, w zakresie 10', () => each(unit('dzialania', 'l1-1', 'l1-2', 'l3-1', 'l3-2', 'l4-1', 'l5-1', 'l5-2'), (task, at) => {
    expect(calc(task.prompt), at).toBe(value(task));
    expect(value(task), at).toBeGreaterThanOrEqual(0);
    expect(value(task), at).toBeLessThanOrEqual(10);
    if (task.picture) expect(count(task.picture, 'data-item=') - Number(marks(task.picture, 'taken')[0] ?? count(task.picture, 'data-crossed')), at).toBe(value(task));
  }));
  it('historyjka i działanie', () => each(unit('dzialania', 'l1-3', 'l3-3'), (task, at) => {
    const [a, b] = task.prompt.match(/\d+/g)!;
    expect(task.answers[0], at).toBe(`${a} ${/Dostaje|Znajduje/.test(task.prompt) ? '+' : '−'} ${b}`);
    for (const { label } of task.options) expect(calc(label), at).toBeGreaterThanOrEqual(0);
  }));
  it('pieniądze', () => {
    const sum = (svg?: string) => marks(svg, 'money').map(Number).reduce((a, b) => a + b, 0);
    each(unit('dzialania', 'l2-1', 'l2-3'), (task, at) => onlyGood(task, at, ({ svg }) => sum(svg) === Number(task.prompt.match(/\d+/)![0])));
    each(unit('dzialania', 'l2-2'), (task, at) => expect(sum(task.picture), at).toBe(value(task)));
  });
  it('skreślony obrazek i działanie', () => {
    const read = (svg?: string) => `${count(svg, 'data-item=')} − ${count(svg, 'data-crossed')}`;
    each(unit('dzialania', 'l4-2'), (task, at) => onlyGood(task, at, ({ svg }) => task.prompt.includes(` ${read(svg)}?`)));
    each(unit('dzialania', 'l4-3'), (task, at) => expect(read(task.picture), at).toBe(task.answers[0]));
  });
  it('brakujący znak', () => each(unit('dzialania', 'l5-3'), (task, at) => { const [a, , b, , result] = texts(task.picture); expect(calc(`${a} ${task.answers[0]} ${b}`), at).toBe(Number(result)); }));
});

describe('kalendarz', () => {
  const DAYS = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela'];
  const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
  it('wczoraj, dzisiaj, jutro', () => each(unit('kalendarz', 'l2-1', 'l2-2', 'l2-3'), (task, at) => {
    const known = DAYS.findIndex((day) => task.prompt.includes(day)), step = /będzie jutro|^Wczoraj/.test(task.prompt) ? 1 : 6;
    expect(DAYS[(known + step) % 7], at).toBe(task.answers[0]);
  }));
  it('brakujący dzień i miesiąc', () => {
    each(unit('kalendarz', 'l3-1'), (task, at) => expect(DAYS.filter((day) => !marks(task.picture, 'day').includes(day)), at).toEqual(task.answers));
    each(unit('kalendarz', 'l5-1'), (task, at) => expect(MONTHS.filter((month) => !marks(task.picture, 'month').includes(month)), at).toEqual(task.answers));
  });
  it('dzień i miesiąc po i przed', () => {
    const check = (type: string, names: string[], po: string[], przed: string[]) => each(type, (task, at) => {
      const [, how, word] = task.prompt.match(/(po|przed) (\S+)\?/)!;
      expect(names[how === 'po' ? (po.indexOf(word!) + 1) % names.length : (przed.indexOf(word!) + names.length - 1) % names.length], at).toBe(task.answers[0]);
    });
    check('zerowka-kalendarz-l3-2', DAYS, ['poniedziałku', 'wtorku', 'środzie', 'czwartku', 'piątku', 'sobocie', 'niedzieli'], ['poniedziałkiem', 'wtorkiem', 'środą', 'czwartkiem', 'piątkiem', 'sobotą', 'niedzielą']);
    check('zerowka-kalendarz-l5-2', MONTHS, ['styczniu', 'lutym', 'marcu', 'kwietniu', 'maju', 'czerwcu', 'lipcu', 'sierpniu', 'wrześniu', 'październiku', 'listopadzie', 'grudniu'], ['styczniem', 'lutym', 'marcem', 'kwietniem', 'majem', 'czerwcem', 'lipcem', 'sierpniem', 'wrześniem', 'październikiem', 'listopadem', 'grudniem']);
  });
});

describe('gry', () => {
  const tile = (label: string) => label.match(/\d/g)!.map(Number) as [number, number];
  it('kostka i pionek', () => {
    const pips = (svg?: string) => count(svg, 'data-item="pip"'), pawn = (task: PictureTask) => Number(marks(task.picture, 'pawn')[0]);
    each(unit('gry', 'l1-1', 'l2-2'), (task, at) => expect(pips(task.picture), at).toBe(value(task)));
    each(unit('gry', 'l1-2'), (task, at) => { expect(pawn(task) + pips(task.picture), at).toBe(value(task)); expect(value(task), at).toBeLessThanOrEqual(12); });
    each(unit('gry', 'l1-3'), (task, at) => expect(pawn(task) + pips(right(task).svg), at).toBe(Number(task.prompt.match(/\d+/)![0])));
  });
  it('domino: dokładnie jedna pasująca kostka', () => {
    each(unit('gry', 'l2-1'), (task, at) => { const need = Number(task.explain.match(/oczek jest (\d)/)![1]); onlyGood(task, at, ({ label }) => tile(label).includes(need)); });
    each(unit('gry', 'l2-3'), (task, at) => { const [a, b] = tile(task.explain); onlyGood(task, at, ({ label }) => { const [x, y] = tile(label); return (x === a && y === b) || (x === b && y === a); }); });
  });
  it('inny obrazek, brakująca rzecz, taki sam układ', () => {
    each(unit('gry', 'l3-1'), (task, at) => onlyGood(task, at, ({ svg }) => task.options.filter((other) => other.svg === svg).length === 1));
    each(unit('gry', 'l3-2'), (task, at) => { const [first, second] = task.picture!.split('</svg>').map((half) => marks(half, 'item')) as [string[], string[]]; expect(first.filter((id) => !second.includes(id)), at).toEqual(task.answers); });
    each(unit('gry', 'l3-3'), (task, at) => onlyGood(task, at, ({ svg }) => marks(svg, 'item').join() === marks(task.picture, 'item').join()));
  });
});
