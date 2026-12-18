// Klasy 1–3, dział „Kalendarz i czas”, lekcja 12: zadania z całego działu, wszystkie z wyborem odpowiedzi.
// Zadania z wpisywaniem (lekcje 9–11) dostają tu gotowe odpowiedzi do wyboru.
import { lasting, pad } from '../../lib/clock';
import type { RandomSource } from '../../lib/random';
import type { InputField, InputGenerator, InputTask } from '../input-task';
import { numberOptions, pick, textOptions, type PictureDraft, type PictureLevel, type PictureLevels } from '../zerowka/picture-task';
import { calendarLessons, withWrong } from './kalendarz';
import { timeLessons } from './czas';
import { clockLessons, handsPictureLevels } from './zegar';

const value = (field: InputField) => Number(field.answer);

function choices(random: RandomSource, task: InputTask): Pick<PictureDraft, 'options' | 'answers'> {
  const [first, second] = task.fields as [InputField, InputField?];
  if (first.kind === 'choice') return { options: textOptions(first.options), answers: [first.answer] };
  if (second) {
    const isTime = task.layout === 'division', total = value(first) * 60 + value(second), dial = first.label.includes('do 12');
    const show = (minutes: number) => { const hour = Math.floor(minutes / 60); return isTime ? `${dial ? (hour + 11) % 12 + 1 : hour}:${pad(minutes % 60)}` : lasting(minutes); };
    return { options: withWrong(random, show(total), [total + 60, total + 10, total - 10, total + 5].filter((minutes) => minutes > 0).map(show)), answers: [show(total)] };
  }
  const answer = value(first);
  if (answer < 13 && first.label !== 'minuty') return { options: numberOptions(random, answer, 1, 15), answers: [String(answer)] };
  const step = answer % 5 ? 2 : 5, wrong = [answer + step, answer - step, answer + 2 * step, answer + 3 * step].filter((n) => n > 0).slice(0, 3);
  return { options: textOptions([answer, ...wrong].sort((a, b) => a - b).map(String)), answers: [String(answer)] };
}

function asChoice(generator: InputGenerator): PictureLevel {
  return (random) => {
    const task = generator(random.int(1, 999999));
    return { prompt: task.prompt.replace('Zapisz to cyframi.', 'Jak zapiszesz to cyframi?').replace('Zapisz tę godzinę cyframi.', 'Jak zapiszesz tę godzinę cyframi?').replace('Wstaw znak:', 'Jaki znak wstawisz:'), picture: task.picture, ...choices(random, task), explain: task.steps.map(({ text }) => text.replace(/([^.!?])$/, '$1.')).join(' ') };
  };
}

const mixed = (index: 0 | 1 | 2): PictureLevel => {
  // Lekcja 8 ma wybór tylko na poziomach 1 i 2, poziom 3 to wpisywanie godziny z tekstu (zamieniane tu na wybór).
  const hands = index < 2 ? handsPictureLevels[index as 0 | 1] : asChoice(timeLessons['klasy13-czas-l8-3']!);
  const all = [...[...calendarLessons, ...clockLessons].map((levels) => levels[index]!), hands, ...[9, 10, 11].map((lesson) => asChoice(timeLessons[`klasy13-czas-l${lesson}-${index + 1}`]!))];
  return (random) => pick(random, all)(random);
};

export const reviewLesson: PictureLevels = [mixed(0), mixed(1), mixed(2)];
