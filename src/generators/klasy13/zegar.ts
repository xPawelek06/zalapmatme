// Klasy 1–3, dział „Kalendarz i czas”, lekcje 7 i 8: zegar elektroniczny i wskazówkowy (wybór odpowiedzi).
import { at, clock, dial, dialHour, digital, display, hourAfter, hourName, minuteOf, minutesWord, official, spoken } from '../../lib/clock';
import type { RandomSource } from '../../lib/random';
import { pick, range, sample, shuffle, type PictureLevel, type PictureLevels } from '../zerowka/picture-task';
import { withWrong } from './kalendarz';

// ---- 7. Zegar elektroniczny ----
const readDisplay: PictureLevel = (random) => {
  const hour = random.int(6, 12), minute = random.int(0, 11) * 5, time = at(hour, minute), other = (minute + 10 * random.int(1, 4)) % 60;
  return { prompt: 'Którą godzinę pokazuje zegar?', picture: display(time), options: withWrong(random, official(time), [at(hour === 12 ? 11 : hour + 1, minute), at(hour, other), at(hour - 1, minute)].map(official)), answers: [official(time)], stacked: true, explain: `Przed dwukropkiem stoi godzina: ${hour}. Za dwukropkiem stoją minuty: ${minute === 0 ? '00, czyli równo' : digital(time).split(':')[1]}. Czytasz: ${official(time)}.` };
};
const partOf = (hour: number) => hour < 18 ? 'po południu' : hour < 22 ? 'wieczorem' : 'w nocy';
const afternoonDisplay: PictureLevel = (random) => {
  const hour = random.int(13, 23), time = at(hour, random.int(0, 3) * 15), toDial = random.int(0, 1) === 0, part = partOf(hour);
  if (toDial) return { prompt: `Zegar pokazuje ${digital(time)}. Która to godzina ${part}?`, picture: display(time), options: withWrong(random, dial(time), [hour - 10, hour - 11, hour - 13].filter((h) => h >= 1 && h <= 12).map((h) => dial(at(h, minuteOf(time)))).concat(dial(at(hour + 2, minuteOf(time))), dial(at(hour + 3, minuteOf(time))))), answers: [dial(time)], explain: `Po dwunastej w południe liczysz dalej: 13, 14, 15. Dlatego odejmij 12: ${hour} − 12 = ${hour - 12}. ${digital(time)} to ${dial(time)} ${part}.` };
  return { prompt: `Jest ${dial(time)} ${part}. Co pokazuje zegar elektroniczny?`, options: withWrong(random, digital(time), [hour - 2, hour - 1, hour - 12, hour + 1].filter((h) => h <= 23).map((h) => digital(at(h, minuteOf(time))))), answers: [digital(time)], explain: `To godzina po dwunastej w południe, więc dodaj 12: ${hour - 12} + 12 = ${hour}. Zegar pokazuje ${digital(time)}.`, explainPicture: display(time) };
};
const overTheHour: PictureLevel = (random) => {
  const hour = random.int(6, 20), minute = random.int(51, 59), toFull = 60 - minute, step = random.int(toFull, 10), time = at(hour, minute), end = time + step, rest = step - toFull;
  return { prompt: `Co pokaże ten zegar za ${minutesWord(step).replace('minuta', 'minutę')}?`, picture: display(time), options: withWrong(random, digital(end), [`${hour}:${minute + step}`, digital(at(hour, rest)), digital(at(hour + 1, minute))]), answers: [digital(end)], explain: `Godzina ma 60 minut, więc po ${hour}:59 jest ${hour + 1}:00. Do ${hour + 1}:00 brakuje minut: ${toFull}. ${rest ? `Zostaje ${step} − ${toFull} = ${rest}, więc będzie ${digital(end)}.` : `Będzie równo ${digital(end)}.`}`, explainPicture: display(end) };
};

// ---- 8. Zegar wskazówkowy ----
const clockOption = (time: number) => ({ id: dial(time), label: `zegar z godziną ${dial(time)}`, svg: clock(time, { size: 132, label: 'zegar do wyboru' }) });
const clockOptions = (random: RandomSource, time: number, wrong: number[]) => {
  const seen = new Set([dial(time)]), others = wrong.filter((other) => !seen.has(dial(other)) && !!seen.add(dial(other))).slice(0, 2);
  return shuffle(random, [time, ...others].map(clockOption));
};
const explained = (time: number) => clock(time, { size: 200, minutes: true });
const fullWhy = (time: number) => `Długa wskazówka stoi na 12, więc jest równo. Krótka pokazuje godzinę: ${dialHour(time)}. Jest ${hourName(dialHour(time))}.`;
const fullHour: PictureLevel = (random) => {
  const hour = random.int(1, 12), time = at(hour);
  if (random.int(0, 2) > 0) return { prompt: 'Która jest godzina?', picture: clock(time), options: withWrong(random, dial(time), [hour % 12 + 1, (hour + 10) % 12 + 1, ...shuffle(random, range(1, 12))].map((h) => dial(at(h)))), answers: [dial(time)], explain: fullWhy(time), explainPicture: explained(time) };
  return { prompt: `Który zegar pokazuje godzinę ${dial(time)}?`, options: clockOptions(random, time, [at(hour + 1), at(hour + 11), ...sample(random, range(1, 12), 4).map((h) => at(h))]), answers: [dial(time)], explain: fullWhy(time), explainPicture: explained(time) };
};
const halfWhy = (time: number) => { const hour = dialHour(time), next = hour % 12 + 1; return `Długa wskazówka stoi na 6, więc minęło pół godziny. Krótka jest w połowie drogi między ${hour} a ${next}. Od ${hourAfter(hour)} minęło 30 minut, jest ${dial(time)}. Do ${hourAfter(next)} brakuje pół godziny, dlatego mówisz: ${spoken(time)}.`; };
const halfHour: PictureLevel = (random) => {
  const time = at(random.int(1, 12), 30), form = random.int(0, 2);
  if (form === 0) return { prompt: 'Która jest godzina?', picture: clock(time), options: withWrong(random, spoken(time), [spoken(time + 660), spoken(time + 60), spoken(time - 30)]), answers: [spoken(time)], stacked: true, explain: halfWhy(time), explainPicture: explained(time) };
  if (form === 1) return { prompt: `Jest ${spoken(time)}. Jak zapiszesz to cyframi?`, options: withWrong(random, dial(time), [time + 60, time + 30, time - 60].map(dial)), answers: [dial(time)], explain: halfWhy(time), explainPicture: explained(time) };
  return { prompt: `Który zegar pokazuje ${spoken(time)}?`, options: clockOptions(random, time, shuffle(random, [time + 60, time + 30])), answers: [dial(time)], explain: halfWhy(time), explainPicture: explained(time) };
};
const quarterWhy = (time: number) => { const hour = dialHour(time), next = hour % 12 + 1; return minuteOf(time) === 15 ? `Kwadrans to 15 minut. Długa wskazówka stoi na 3, więc od ${hourAfter(hour)} minęło 15 minut. Jest ${spoken(time)}, czyli ${dial(time)}.` : `Kwadrans to 15 minut. Długa wskazówka stoi na 9, więc do ${hourAfter(next)} brakuje 15 minut. Jest ${spoken(time)}, czyli ${dial(time)}.`; };
const quarter: PictureLevel = (random) => {
  const time = at(random.int(1, 12), pick(random, [15, 45])), swap = minuteOf(time) === 15 ? time + 30 : time - 30, form = random.int(0, 2), near = [time + 60, swap, time + 660];
  if (form === 0) return { prompt: 'Która jest godzina?', picture: clock(time), options: withWrong(random, spoken(time), near.map(spoken)), answers: [spoken(time)], stacked: true, explain: quarterWhy(time), explainPicture: explained(time) };
  if (form === 1) return { prompt: `Jest ${spoken(time)}. Jak zapiszesz to cyframi?`, options: withWrong(random, dial(time), near.map(dial)), answers: [dial(time)], explain: quarterWhy(time), explainPicture: explained(time) };
  return { prompt: `Który zegar pokazuje ${spoken(time)}?`, options: clockOptions(random, time, shuffle(random, near)), answers: [dial(time)], explain: quarterWhy(time), explainPicture: explained(time) };
};

export const clockLessons: PictureLevels[] = [
  [readDisplay, afternoonDisplay, overTheHour],
  [fullHour, halfHour, quarter],
];
