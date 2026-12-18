// Klasy 1–3, dział „Kalendarz i czas”, lekcje 7 i 8: zegar elektroniczny i wskazówkowy (wybór odpowiedzi).
import { at, clock, dial, dialHour, digital, display, hourName, minuteOf, minutesWord, official, spoken } from '../../lib/clock';
import { plural } from '../../lib/fraction-words';
import type { RandomSource } from '../../lib/random';
import { pick, shuffle, type PictureLevel, type PictureLevels } from '../zerowka/picture-task';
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
/** Błędne zegary różnią się od dobrego i od siebie o co najmniej 5 minut: liczy się typowa pomyłka, a nie dobry wzrok. */
const apart = (a: number, b: number) => { const gap = Math.abs(a - b) % 720; return Math.min(gap, 720 - gap) >= 5; };
const clockOptions = (random: RandomSource, time: number, wrong: number[]) => {
  const shown = [time];
  for (const other of wrong) if (shown.length < 3 && shown.every((used) => apart(used, other))) shown.push(other);
  return shuffle(random, shown.map(clockOption));
};
const explained = (time: number) => clock(time, { size: 200, minutes: true });
const fullWhy = (time: number) => `Długa wskazówka stoi na 12, więc jest równo. Krótka pokazuje godzinę: ${dialHour(time)}. Jest ${hourName(dialHour(time))}.`;
/** Lekcja 8 tylko „wskaż zegar”: od godziny do zegara. W drugą stronę, z zegara na cyfry, jest lekcja 9 (czas.ts). */
const fullHour: PictureLevel = (random) => {
  const hour = random.int(1, 12), time = at(hour), words = random.int(0, 1) === 0;
  // Druga błędna możliwość: zamienione wskazówki (3:00 jako 12:15).
  return { prompt: words ? `Jest ${hourName(hour)}. Który zegar to pokazuje?` : `Który zegar pokazuje godzinę ${dial(time)}?`, options: clockOptions(random, time, shuffle(random, [at(hour % 12 + 1), at((hour + 10) % 12 + 1), swapped(time)])), answers: [dial(time)], explain: fullWhy(time), explainPicture: explained(time) };
};
// Poziom 2: połowa zadań to „wpół do” i kwadranse słowami, reszta co 5 minut z godziną cyframi.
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
  return { prompt: `Jest ${spoken(time)}. Który zegar to pokazuje?`, options: clockOptions(random, time, shuffle(random, wrong)), answers: [dial(time)], explain: wordsWhy(time), explainPicture: explained(time) };
};
const MEDIUM_MINUTES = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
/** Zamienione wskazówki: krótka stoi tam, gdzie powinna długa, i odwrotnie (3:00 odczytane jako 12:15, 7:23 jako 4:37). */
const swapped = (time: number) => at(Math.floor(minuteOf(time) / 5) || 12, Math.floor(time % 720 / 12));
const handsWhy = (time: number) => {
  const hour = dialHour(time), next = hour % 12 + 1, minute = minuteOf(time), five = Math.floor(minute / 5), rest = minute % 5;
  const short = minute >= 30 ? `Krótka wskazówka jest ${minute === 30 ? `w połowie drogi między ${hour} i ${next}` : minute < 45 ? `już za połową drogi między ${hour} i ${next}` : `już blisko ${next}`}. Do ${next} jeszcze nie doszła, więc godzina to ${hour}.` : `Krótka wskazówka minęła ${hour}, więc godzina to ${hour}.`;
  const lines = `${rest} ${plural(rest, 'kreskę', 'kreski', 'kresek')}`;
  const long = rest === 0 ? `Długa wskazówka stoi na ${five}, a ${five} · 5 = ${minute}, więc minut jest ${minute}.`
    : five === 0 ? `Długa wskazówka stoi ${lines} za 12. Jedna kreska to 1 minuta, więc minut jest ${minute}.`
      : `Długa wskazówka minęła ${five}, czyli ${five * 5} minut, i stoi ${lines} dalej: ${five * 5} + ${rest} = ${minute}.`;
  return `${short} ${long} Jest ${dial(time)}. Mówisz: ${spoken(time)}.`;
};
const handsDigits: PictureLevel = (random) => {
  const time = at(random.int(1, 12), pick(random, MEDIUM_MINUTES)), hour = dialHour(time), minute = minuteOf(time);
  // Typowe pomyłki: zamienione wskazówki, zła godzina przy „za…” (7:45 jako 8:45), minuty odczytane jako liczba z tarczy (7:45 jako 7:09).
  const readAsNumber = at(hour, minute / 5);
  const wrong = [swapped(time), at(hour % 12 + 1, minute), readAsNumber, at(hour, 60 - minute), at((hour + 10) % 12 + 1, minute)];
  return { prompt: `Który zegar pokazuje godzinę ${dial(time)}?`, options: clockOptions(random, time, shuffle(random, wrong)), answers: [dial(time)], explain: handsWhy(time), explainPicture: explained(time) };
};

const handsMedium: PictureLevel = (random) => random.int(0, 1) === 0 ? handsWords(random) : handsDigits(random);
// Poziom 3: co do minuty, bez wielokrotności 5 (te są na poziomie 2).
const handsExact: PictureLevel = (random) => {
  const minute = random.int(0, 11) * 5 + random.int(1, 4), time = at(random.int(1, 12), minute);
  const wrong = [swapped(time), time + (minute >= 45 || random.int(0, 1) ? 60 : 660), time + (minute < 10 || (minute < 50 && random.int(0, 1)) ? 5 : -5)];
  return { prompt: `Który zegar pokazuje godzinę ${dial(time)}?`, options: clockOptions(random, time, shuffle(random, wrong)), answers: [dial(time)], explain: handsWhy(time), explainPicture: explained(time) };
};

/** Lekcje 7 i 8. */
export const clockLessons: PictureLevels[] = [
  [readDisplay, afternoonDisplay, overTheHour],
  [fullHour, handsMedium, handsExact],
];
