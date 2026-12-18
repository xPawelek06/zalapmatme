// Klasy 1–3, dział „Kalendarz i czas”, lekcje 7 i 8: zegar elektroniczny i wskazówkowy (wybór odpowiedzi).
import { at, clock, dial, dialHour, digital, display, hourName, minuteOf, minutesWord, official, spoken } from '../../lib/clock';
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
// Poziom 2: 4 na 10 zadań to „wpół do” i kwadranse słowami, reszta to dwie formy z poziomu 1 co 5 minut, z odpowiedziami cyframi.
/** „Za 30 minut będzie ósma, więc…”: jedno stałe zdanie dla „wpół do” i „za kwadrans”. */
const wordsWhy = (time: number) => {
  const hour = dialHour(time), next = hour % 12 + 1, minute = minuteOf(time), words = spoken(time);
  if (minute === 15) return `Kwadrans to 15 minut. Była ${hourName(hour)} i minęło 15 minut, więc jest ${dial(time)}. Mówisz: ${words}. Długa wskazówka stoi na 3.`;
  return `${minute === 30 ? 'Za 30 minut' : 'Kwadrans to 15 minut. Za 15 minut'} będzie ${hourName(next)}, więc teraz jest ${dial(time)}. Mówisz: ${words}. Długa wskazówka stoi na ${minute / 5}, a krótka ${minute === 30 ? `w połowie drogi między ${hour} i ${next}` : `jest już blisko ${next}`}.`;
};
const handsWords: PictureLevel = (random) => {
  const time = at(random.int(1, 12), pick(random, [15, 30, 30, 45])), minute = minuteOf(time);
  // Typowe pomyłki: godzina o 1 większa albo mniejsza (7:30 jako „wpół do siódmej”) i kwadrans po zamiast za.
  const wrong = [time + 60, time + 660, minute === 30 ? time + 30 : minute === 15 ? time + 30 : time - 30];
  if (random.int(0, 1) === 0) return { prompt: 'Która jest godzina?', picture: clock(time), options: withWrong(random, spoken(time), shuffle(random, wrong).map(spoken)), answers: [spoken(time)], stacked: true, explain: wordsWhy(time), explainPicture: explained(time) };
  return { prompt: `Który zegar pokazuje ${spoken(time)}?`, options: clockOptions(random, time, shuffle(random, wrong)), answers: [dial(time)], explain: wordsWhy(time), explainPicture: explained(time) };
};
const MEDIUM_MINUTES = [...Array(4).fill([15, 30, 45]).flat(), 5, 10, 20, 25, 35, 40, 50, 55, 0];
/** Zamienione wskazówki: krótka stoi tam, gdzie powinna długa, i odwrotnie (3:00 odczytane jako 12:15). */
const swapped = (time: number) => at(minuteOf(time) / 5 || 12, dialHour(time) % 12 * 5);
const handsWhy = (time: number) => {
  const hour = dialHour(time), next = hour % 12 + 1, minute = minuteOf(time), five = minute / 5;
  if (minute === 0) return fullWhy(time);
  const short = minute >= 30 ? `Krótka wskazówka jest ${minute === 30 ? `w połowie drogi między ${hour} i ${next}` : minute < 45 ? `już za połową drogi między ${hour} i ${next}` : `już blisko ${next}`}. Do ${next} jeszcze nie doszła, więc godzina to ${hour}.` : `Krótka wskazówka minęła ${hour}, więc godzina to ${hour}.`;
  return `${short} Długa wskazówka stoi na ${five}, a ${five} · 5 = ${minute}, więc minut jest ${minute}. Jest ${dial(time)}. Mówisz: ${spoken(time)}.`;
};
const handsDigits: PictureLevel = (random) => {
  const time = at(random.int(1, 12), pick(random, MEDIUM_MINUTES)), hour = dialHour(time), minute = minuteOf(time);
  // Typowe pomyłki: zamienione wskazówki, zła godzina przy „za…” (7:45 jako 8:45), minuty odczytane jako liczba z tarczy (7:45 jako 7:09).
  const readAsNumber = at(hour, minute === 0 ? 12 : minute / 5);
  const wrong = [swapped(time), at(hour % 12 + 1, minute), readAsNumber, at(hour, 60 - minute), at((hour + 10) % 12 + 1, minute)];
  if (random.int(0, 2) > 0) return { prompt: 'Która jest godzina?', picture: clock(time), options: withWrong(random, dial(time), wrong.map(dial)), answers: [dial(time)], explain: handsWhy(time), explainPicture: explained(time) };
  return { prompt: `Który zegar pokazuje godzinę ${dial(time)}?`, options: clockOptions(random, time, shuffle(random, wrong)), answers: [dial(time)], explain: handsWhy(time), explainPicture: explained(time) };
};

export const clockLessons: PictureLevels[] = [
  [readDisplay, afternoonDisplay, overTheHour],
];
/** Lekcja 8: poziomy 1 i 2 to wybór odpowiedzi (poziom 3 to wpisywanie, czas.ts). */
const handsMedium: PictureLevel = (random) => random.int(0, 9) < 4 ? handsWords(random) : handsDigits(random);
export const handsPictureLevels: [PictureLevel, PictureLevel] = [fullHour, handsMedium];
