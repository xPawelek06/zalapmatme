// Klasy 1–3, dział „Kalendarz i czas”, lekcje 9–11: zadania z wpisywaniem. Zegar to dwa okienka: godzina : minuty.
import { at, clock, dialHour, digital, hourAfter, hourOf, hoursWord, lasting, minuteOf, minutesWord, pad, spoken, timeline } from '../../lib/clock';
import { plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputField, InputGenerator, InputStep, InputTask } from '../input-task';
import { pick } from '../zerowka/picture-task';

type Draft = Omit<InputTask, 'type' | 'seed'>;
type Level = (random: RandomSource) => Draft;
const level = (type: string, make: Level): InputGenerator => (seed) => ({ type, seed, ...make(createRandom(seed)) });
const oneOf = (...levels: Level[]): Level => (random) => pick(random, levels)(random);
const num = (label: string, answer: number, step: number): InputField => ({ kind: 'num', label, answer, step });
const timeFields = (hour: number, minute: number, hourLabel = 'godzina', hourStep = 0, minuteStep = 1): Pick<Draft, 'layout' | 'fields'> => ({ layout: 'division', fields: [num(hourLabel, hour, hourStep), num('minuty', minute, minuteStep)] });
const numbers = (count: number, word: [string, string, string]) => `${count} ${plural(count, ...word)}`;
const inMinutes = (n: number) => minutesWord(n).replace('minuta', 'minutę');
const inHours = (n: number) => hoursWord(n).replace('godzina', 'godzinę');

// ---- 9. Godziny i minuty ----
const DIAL = 'godzina (od 1 do 12)';
function hourStep(time: number): InputStep {
  const hour = dialHour(time), next = hour % 12 + 1, minute = minuteOf(time);
  return { label: 'Odczytaj godzinę z krótkiej wskazówki', text: minute === 0 ? `Krótka wskazówka stoi dokładnie na ${hour}. Godzina to ${hour}.` : `Krótka wskazówka minęła ${hour}, a do ${next} jeszcze nie doszła. Godzina to ${hour}.` };
}
function minuteStep(time: number): InputStep {
  const minute = minuteOf(time), five = Math.floor(minute / 5), rest = minute % 5, label = 'Odczytaj minuty z długiej wskazówki';
  if (minute === 0) return { label, text: 'Długa wskazówka stoi na 12, więc jest równa godzina. Minut jest 0, piszesz 00.' };
  if (rest === 0) return { label, text: `Między sąsiednimi liczbami jest 5 minut. Długa wskazówka stoi na ${five}, więc licz piątkami: ${five} · 5 = ${minute}.` };
  return { label, text: five === 0 ? `Długa wskazówka minęła 12 i stoi ${numbers(rest, ['kreskę', 'kreski', 'kresek'])} dalej. Jedna kreska to 1 minuta, więc minut jest ${minute}.` : `Długa wskazówka minęła ${five}, a ${five} · 5 = ${five * 5}. Stoi jeszcze ${numbers(rest, ['kreskę', 'kreski', 'kresek'])} dalej, więc ${five * 5} + ${rest} = ${minute}.` };
}
const NEAR_FULL = 'Tuż przed pełną godziną krótka wskazówka prawie dotyka następnej liczby. O 7:55 wygląda, jakby stała na 8, ale ósmej jeszcze nie ma.';
const readClock = (time: number, hint: string): Draft => ({ prompt: 'Która jest godzina?', picture: clock(time, { size: 220 }), ...timeFields(dialHour(time), minuteOf(time), DIAL), steps: [hourStep(time), minuteStep(time)], hint });
const fives: Level = (random) => readClock(at(random.int(1, 12), random.int(0, 11) * 5), 'Długa wskazówka na 4 to nie 4 minuty, tylko 20, bo 4 · 5 = 20.');
const anyMinute: Level = (random) => readClock(at(random.int(1, 12), random.int(0, 11) * 5 + random.int(1, 4)), NEAR_FULL);
const fromWords: Level = (random) => {
  const time = at(random.int(1, 12), pick(random, [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55])), minute = minuteOf(time), hour = dialHour(time), next = hour % 12 + 1;
  const before = minute >= 30, missing = 60 - minute;
  return { prompt: `Jest ${spoken(time)}. Zapisz to cyframi.`, ...timeFields(hour, minute, DIAL), steps: [
    { label: 'Znajdź godzinę', text: before ? `${hourAfter(next)[0]!.toUpperCase()}${hourAfter(next).slice(1)} jeszcze nie ma. Trwa godzina wcześniejsza, czyli ${hour}.` : `${hour}:00 już minęła, a ${next}:00 jeszcze nie. Godzina to ${hour}.` },
    { label: 'Policz minuty', text: minute === 30 ? 'Wpół to pół godziny, czyli 30 minut.' : before ? `${minute === 45 ? 'Kwadrans to 15 minut. ' : ''}Do ${next}:00 brakuje ${missing}, a godzina ma 60 minut: 60 − ${missing} = ${minute}.` : `${minute === 15 ? 'Kwadrans to 15 minut. Tyle' : `Tyle`} minęło od ${hour}:00, więc minut jest ${minute}.` },
  ], hint: '„Wpół do ósmej” i „za pięć ósma” to jeszcze godzina 7, bo ósma dopiero będzie.' };
};
const afternoonClock: Level = (random) => {
  const hour = random.int(13, 22), time = at(hour, random.int(0, 11) * 5), part = hour < 18 ? 'po południu' : 'wieczorem';
  return { prompt: `Jest ${part}. Zapisz godzinę tak, jak pokaże ją zegar elektroniczny.`, picture: clock(time, { size: 220 }), ...timeFields(hour, minuteOf(time), 'godzina (od 13 do 23)', 1, 2), steps: [hourStep(time), { label: 'Dodaj 12 do godziny', text: `Jest ${part}, a po dwunastej w południe liczysz dalej: 13, 14, 15. ${hour - 12} + 12 = ${hour}.` }, minuteStep(time)], hint: '12 dodajesz tylko do godziny. Minuty zostają takie same.' };
};

// ---- 10. Upływ czasu ----
const LONG_EVENTS = ['Wycieczka', 'Warsztat', 'Turniej', 'Festyn'];
const EVENTS = ['Film', 'Trening', 'Mecz', 'Koncert', 'Spacer', 'Basen', 'Warsztat'];
const oneEnd = (start: string, jump: string, end: string) => timeline([start, end], [jump]);
const DROP_TENS = 'Godzina ma 60 minut, a nie 100. Dlatego nie odejmujesz godzin tak jak zwykłych liczb.';
const fullHours: Level = oneOf((random) => {
  const start = random.int(7, 17), count = random.int(2, 5), minute = pick(random, [0, 0, 15, 30]), from = at(start, minute), to = at(start + count, minute);
  return { prompt: `${pick(random, LONG_EVENTS)} zaczyna się o ${digital(from)}, a kończy o ${digital(to)}. Ile godzin trwa?`, picture: oneEnd(digital(from), '?', digital(to)), fields: [num('godziny', count, 0)], steps: [{ label: 'Licz pełne godziny', text: `Minuty są takie same, więc liczysz same godziny: od ${start} do ${start + count}. ${start + count} − ${start} = ${count}.` }], hint: 'Licz skoki między godzinami, a nie same godziny. Od 8:00 do 10:00 są 2 skoki, choć wymieniasz trzy liczby: 8, 9, 10.' };
}, (random) => {
  const start = random.int(7, 17), count = random.int(2, 5), minute = random.int(0, 3) * 15, from = at(start, minute);
  return { prompt: `Jest ${digital(from)}. Która godzina będzie za ${inHours(count)}?`, picture: oneEnd(digital(from), `${count} godz.`, '?'), ...timeFields(start + count, minute), steps: [{ label: 'Dodaj godziny', text: `${start} + ${count} = ${start + count}.` }, { label: 'Przepisz minuty', text: `Po pełnych godzinach długa wskazówka wraca na to samo miejsce. Minuty się nie zmieniają: ${pad(minute)}.` }], hint: 'Gdy dodajesz same godziny, minuty zostają takie same.' };
});
const insideHour: Level = oneOf((random) => {
  const hour = random.int(7, 19), a = random.int(0, 8) * 5, b = random.int(a / 5 + 1, 11) * 5, from = at(hour, a), to = at(hour, b);
  return { prompt: `Przerwa trwa od ${digital(from)} do ${digital(to)}. Ile to minut?`, picture: oneEnd(digital(from), '?', digital(to)), fields: [num('minuty', b - a, 0)], steps: [{ label: 'Odejmij minuty', text: `Godzina jest ta sama, więc liczysz tylko minuty: ${b} − ${a} = ${b - a}.` }], hint: DROP_TENS };
}, (random) => {
  const hour = random.int(7, 19), minute = random.int(1, 11) * 5, from = at(hour, minute);
  return { prompt: `Jest ${digital(from)}. Ile minut brakuje do ${hour + 1}:00?`, picture: oneEnd(digital(from), '?', `${hour + 1}:00`), fields: [num('minuty', 60 - minute, 0)], steps: [{ label: 'Dopełnij do 60', text: `Pełna godzina to 60 minut. Minęło już ${minute}, więc brakuje 60 − ${minute} = ${60 - minute}.` }], hint: DROP_TENS };
}, (random) => {
  const hour = random.int(7, 19), minute = random.int(0, 7) * 5, count = random.int(1, 11 - minute / 5) * 5, from = at(hour, minute);
  return { prompt: `Jest ${digital(from)}. Która godzina będzie za ${inMinutes(count)}?`, picture: oneEnd(digital(from), `${count} min`, '?'), ...timeFields(hour, minute + count), steps: [{ label: 'Sprawdź, czy godzina się zmieni', text: `${minute} + ${count} = ${minute + count}. To mniej niż 60, więc dalej trwa godzina ${hour}.` }, { label: 'Zapisz minuty', text: `${minute} + ${count} = ${minute + count}.` }], hint: 'Gdy minut jest 60 albo więcej, zaczyna się następna godzina.' };
});
const storyEnd: Level = (random) => {
  const start = random.int(8, 18), minute = random.int(4, 11) * 5, left = 60 - minute, rest = random.int(1, 9) * 5, length = left + rest, from = at(start, minute), to = from + length;
  return { prompt: `${pick(random, EVENTS)} zaczyna się o ${digital(from)} i trwa ${lasting(length)}. O której się kończy?`, picture: timeline([digital(from), `${start + 1}:00`, '?'], ['', '']), ...timeFields(hourOf(to), minuteOf(to), 'godzina', 0, 2), steps: [
    { label: 'Dojdź do pełnej godziny', text: `Od ${digital(from)} do ${start + 1}:00 mija ${inMinutes(left)}, bo 60 − ${minute} = ${left}.` },
    { label: 'Policz, ile minut zostało', text: `Całość to ${inMinutes(length)}${length >= 60 ? ` (${lasting(length)})` : ''}. Zostaje ${length} − ${left} = ${rest}.` },
    { label: 'Dodaj resztę', text: `${start + 1}:00 i jeszcze ${inMinutes(rest)} to ${digital(to)}.` },
  ], hint: `Nie ma godziny ${start}:${minute + length}. Po 59 minutach zaczyna się następna godzina.` };
};
const storyLength: Level = (random) => {
  const start = random.int(8, 17), minute = random.int(2, 11) * 5, hours = random.int(0, 2), end = random.int(1, 10) * 5, left = 60 - minute, from = at(start, minute), full = start + 1, to = at(full + hours, end), total = to - from;
  return { prompt: `${pick(random, EVENTS)} zaczyna się o ${digital(from)}, a kończy o ${digital(to)}. Ile trwa?`, picture: timeline([digital(from), `${full}:00`, ...(hours ? [`${full + hours}:00`] : []), digital(to)], Array.from({ length: hours ? 3 : 2 }, () => '?')), fields: [num('godziny (może być 0)', Math.floor(total / 60), 1), num('minuty', total % 60, 1)], steps: [
    { label: 'Podziel czas na skoki', text: `Od ${digital(from)} do ${full}:00 mija ${left} minut. ${hours ? `Od ${full}:00 do ${full + hours}:00 ${plural(hours, 'mija', 'mijają', 'mija')} ${hoursWord(hours)}. ` : ''}Od ${full + hours}:00 do ${digital(to)} mija ${end} minut.` },
    { label: 'Dodaj skoki', text: `Minuty: ${left} + ${end} = ${left + end}.${left + end >= 60 ? ` 60 minut to 1 godzina, więc zamień: ${left + end} − 60 = ${left + end - 60}.` : ''} Razem trwa to ${lasting(total)}.` },
  ], hint: 'Gdy trwa krócej niż godzinę, w okienko godzin wpisz 0.' };
};
const storyStart: Level = (random) => {
  const end = random.int(10, 20), minute = random.int(1, 8) * 5, before = random.int(1, 9) * 5, length = minute + before, to = at(end, minute), from = to - length;
  return { prompt: `${pick(random, EVENTS)} trwa ${lasting(length)} i kończy się o ${digital(to)}. O której się zaczyna?`, picture: timeline(['?', `${end}:00`, digital(to)], ['', '']), ...timeFields(hourOf(from), minuteOf(from), 'godzina', 2, 2), steps: [
    { label: 'Cofnij się do pełnej godziny', text: `Od ${digital(to)} cofasz się do ${end}:00. To ${minute} minut.` },
    { label: 'Policz, ile minut zostało', text: `Całość to ${inMinutes(length)}${length >= 60 ? ` (${lasting(length)})` : ''}. Zostaje ${length} − ${minute} = ${before}.` },
    { label: 'Cofnij się o resztę', text: `${before} minut przed ${end}:00 jest ${digital(from)}, bo 60 − ${before} = ${60 - before}.` },
  ], hint: 'Początek jest wcześniej niż koniec, więc cofasz się po osi czasu, w lewo.' };
};

// ---- 11. Jednostki czasu ----
const UNITS_HINT = 'Godzina ma 60 minut, a nie 100. Doba ma 24 godziny, choć na tarczy zegara jest tylko 12 liczb.';
const FACTS: [string, string, number, string][] = [
  ['Ile minut ma godzina?', 'minuty', 60, 'Długa wskazówka obchodzi całą tarczę w 60 minut. To 1 godzina.'],
  ['Ile sekund ma minuta?', 'sekundy', 60, 'Minuta ma 60 sekund. Sekunda trwa mniej więcej tyle, co powiedzenie „dwadzieścia jeden”.'],
  ['Ile minut ma kwadrans?', 'minuty', 15, 'Kwadrans to czwarta część godziny. 4 kwadranse to 60 minut, więc jeden ma 15.'],
  ['Ile minut ma pół godziny?', 'minuty', 30, 'Połowa z 60 to 30.'],
  ['Ile kwadransów ma godzina?', 'kwadranse', 4, 'Kwadrans ma 15 minut. 15 + 15 + 15 + 15 = 60, czyli 4 kwadranse.'],
  ['Ile minut mają 3 kwadranse?', 'minuty', 45, 'Kwadrans ma 15 minut. 15 + 15 + 15 = 45.'],
  ['Ile minut mają 2 kwadranse?', 'minuty', 30, 'Kwadrans ma 15 minut. 15 + 15 = 30.'],
  ['Ile godzin ma doba?', 'godziny', 24, 'Doba to cały dzień i cała noc, razem 24 godziny.'],
  ['Ile godzin ma pół doby?', 'godziny', 12, 'Doba ma 24 godziny, a połowa z 24 to 12.'],
  ['Ile razy w ciągu doby krótka wskazówka obchodzi całą tarczę?', 'razy', 2, 'Jedno okrążenie krótkiej wskazówki to 12 godzin. Doba ma 24 godziny, więc są 2 okrążenia.'],
];
const fact: Level = (random) => { const [prompt, label, answer, text] = pick(random, FACTS); return { prompt, fields: [num(label, answer, 0)], steps: [{ label: 'Przypomnij sobie', text }], hint: UNITS_HINT }; };
const toSmaller: Level = oneOf((random) => {
  const hours = random.int(1, 4), minutes = random.int(0, 11) * 5, adds = Array.from({ length: hours }, () => 60).join(' + ');
  if (hours === 1 && minutes === 0) return { prompt: 'Ile minut to 2 godziny?', fields: [num('minuty', 120, 0)], steps: [{ label: 'Zamień godziny', text: '60 + 60 = 120.' }], hint: UNITS_HINT };
  return { prompt: `Ile minut to ${minutes ? lasting(at(hours, minutes)).replace('godzinę', 'godzina') : hoursWord(hours)}?`, fields: [num('minuty', at(hours, minutes), minutes ? 1 : 0)], steps: [{ label: 'Zamień godziny', text: hours === 1 ? '1 godzina to 60 minut.' : `Każda godzina to 60 minut: ${adds} = ${hours * 60}.` }, ...(minutes ? [{ label: 'Dodaj minuty', text: `${hours * 60} + ${minutes} = ${hours * 60 + minutes}.` }] : [])], hint: UNITS_HINT };
}, (random) => {
  const count = random.int(2, 5);
  return { prompt: `Ile sekund mają ${minutesWord(count)}?`.replace('mają 5', 'ma 5'), fields: [num('sekundy', count * 60, 0)], steps: [{ label: 'Zamień minuty', text: `Każda minuta to 60 sekund: ${Array.from({ length: count }, () => 60).join(' + ')} = ${count * 60}.` }], hint: UNITS_HINT };
}, (random) => {
  const count = random.int(2, 4);
  return { prompt: `Ile godzin mają ${count} doby?`, fields: [num('godziny', count * 24, 0)], steps: [{ label: 'Zamień doby', text: `Każda doba to 24 godziny: ${Array.from({ length: count }, () => 24).join(' + ')} = ${count * 24}.` }], hint: UNITS_HINT };
}, (random) => {
  const count = random.int(5, 8);
  return { prompt: `Ile minut ma ${count} kwadransów?`, fields: [num('minuty', count * 15, 1)], steps: [{ label: 'Zbierz kwadranse w godziny', text: `4 kwadranse to 60 minut.${count === 8 ? ' Masz ich 8, czyli 2 razy po 4.' : ` Zostaje jeszcze ${numbers(count - 4, ['kwadrans', 'kwadranse', 'kwadransów'])}, czyli ${(count - 4) * 15} minut.`}` }, { label: 'Dodaj', text: `60 + ${(count - 4) * 15} = ${count * 15}.` }], hint: UNITS_HINT };
});
const toBigger: Level = (random) => {
  const hours = random.int(1, 3), minutes = random.int(1, 11) * 5, total = at(hours, minutes);
  return { prompt: `Ile to godzin i minut: ${minutesWord(total)}?`, fields: [num('godziny', hours, 0), num('minuty', minutes, 1)], steps: [{ label: 'Wyjmij pełne godziny', text: `Godzina to 60 minut. W ${total} ${plural(hours, 'mieści', 'mieszczą', 'mieści')} się ${hoursWord(hours)}, bo ${hours} · 60 = ${hours * 60}.` }, { label: 'Policz resztę', text: `${total} − ${hours * 60} = ${minutes}.` }], hint: 'Godzina ma 60 minut, a nie 100. Dlatego 100 minut to nie 1 godzina, tylko 1 godzina i 40 minut.' };
};
const compareTimes: Level = (random) => {
  const hours = random.int(1, 3), minutes = random.int(0, 10) * 5, left = at(hours, minutes), right = pick(random, [left, left + 5 * random.int(1, 6), left - 5 * random.int(1, 6), hours * 100 + minutes]), sign = left > right ? '>' : left < right ? '<' : '=';
  const name = `${hours} godz.${minutes ? ` ${minutes} min` : ''}`;
  return { prompt: `Wstaw znak: ${name} □ ${right} min`, fields: [{ kind: 'choice', label: 'znak', options: ['<', '=', '>'], answer: sign, step: 1 }], steps: [{ label: 'Zamień na minuty', text: `${name} to ${hours * 60}${minutes ? ` + ${minutes} = ${left}` : ''} min.` }, { label: 'Porównaj', text: `${left} ${sign} ${right}` }], hint: 'Porównujesz dopiero wtedy, gdy po obu stronach są te same jednostki.' };
};

export const timeLessons: Record<string, InputGenerator> = Object.fromEntries((
  [[9, [fives, oneOf(anyMinute, anyMinute, fromWords), afternoonClock]], [10, [fullHours, insideHour, oneOf(storyEnd, storyLength, storyStart)]], [11, [fact, toSmaller, oneOf(toBigger, compareTimes)]]] as [number, Level[]][]
).flatMap(([lesson, levels]) => levels.map((make, index) => { const type = `klasy13-czas-l${lesson}-${index + 1}`; return [type, level(type, make)]; })));
