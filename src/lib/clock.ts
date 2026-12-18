// Zegary i słowa do godzin (dział „Kalendarz i czas”, klasy 1–3).
// Czas to liczba minut od północy: 7:30 = 450. Wskazówki mają data-hand i kąt, testy czytają godzinę z rysunku.
import { plural } from './fraction-words';
import { INK, svg, text } from './kid-pictures';

const DAY = 1440, HALF_DAY = 720;
export const HOUR_COLOR = '#C2410C', MINUTE_COLOR = '#6D28D9';
/** Szary dla „wskazówek ucznia” pod poprawnymi: wyraźny, ale inny niż pomarańczowy i fioletowy. */
export const GHOST_COLOR = '#8C93A3';
/** Liczby 1–12 na tarczy: ciemniejsze i mocniejsze, a w tekście lekcji (znacznik [4|tarcza]) wyglądają tak samo (kids.css). */
export const DIAL_COLOR = '#0B1220';

export const at = (hour: number, minute = 0): number => hour * 60 + minute;
export const wrapDay = (time: number): number => ((time % DAY) + DAY) % DAY;
export const hourOf = (time: number): number => Math.floor(wrapDay(time) / 60);
export const minuteOf = (time: number): number => wrapDay(time) % 60;
/** Godzina na tarczy: 1–12. */
export const dialHour = (time: number): number => hourOf(time) % 12 || 12;
export const pad = (value: number): string => String(value).padStart(2, '0');
/** 7:05, 15:40 */
export const digital = (time: number): string => `${hourOf(time)}:${pad(minuteOf(time))}`;
/** Zapis z tarczy, bez rozróżnienia przed i po południu: 15:40 → 3:40. */
export const dial = (time: number): string => `${dialHour(time)}:${pad(minuteOf(time))}`;

export const hourAngle = (time: number): number => (wrapDay(time) % HALF_DAY) / 2;
export const minuteAngle = (time: number): number => minuteOf(time) * 6;

export interface FaceOptions { size?: number; hands?: 'both' | 'hour' | 'minute' | 'none'; minutes?: boolean; label?: string;
  /** godzina ustawiona przez ucznia: szare wskazówki pod poprawnymi (data-ghost, nie data-hand, żeby testy czytały tylko poprawne) */
  ghost?: number }

/** Wnętrze zegara w polu 200 × 200, używane też przez ruchomy zegar. */
export function faceBody(time: number, { hands = 'both', minutes = false, ghost }: FaceOptions = {}): string {
  const tick = (i: number) => `<path d="M100 ${i % 5 ? 13 : 12}V${i % 5 ? 17 : 21}" stroke="${INK}" stroke-width="${i % 5 ? 1.2 : 3}" transform="rotate(${i * 6} 100 100)"/>`;
  const spot = (i: number, radius: number) => { const angle = i * Math.PI / 6; return [100 + radius * Math.sin(angle), 100 - radius * Math.cos(angle)].map((v) => Math.round(v * 10) / 10) as [number, number]; };
  // Długa wskazówka kończy się tuż przed liczbą, żeby jej nie zasłaniać.
  const hand = (name: 'hour' | 'minute', angle: number, length: number, width: number, color: string) =>
    `<path data-hand="${name}" data-angle="${angle}" d="M100 112V${100 - length}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" transform="rotate(${angle} 100 100)"/>`;
  // Szare wskazówki są węższe, więc poprawna, która leży dokładnie na nich, zasłania je całkiem.
  const shadow = (name: 'hour' | 'minute', angle: number, length: number, width: number) =>
    `<path data-ghost="${name}" data-angle="${angle}" d="M100 112V${100 - length}" stroke="${GHOST_COLOR}" stroke-width="${width}" stroke-linecap="round" transform="rotate(${angle} 100 100)"/>`;
  return [
    `<circle cx="100" cy="100" r="92" fill="#fff" stroke="${INK}" stroke-width="5"/>`,
    Array.from({ length: 60 }, (_, i) => tick(i)).join(''),
    Array.from({ length: 12 }, (_, i) => text(i + 1, ...spot(i + 1, 66), 21, { color: DIAL_COLOR, extra: ` data-dial="${i + 1}" stroke="${DIAL_COLOR}" stroke-width="0.5"` })).join(''),
    minutes ? Array.from({ length: 12 }, (_, i) => text((i + 1) * 5 % 60, ...spot(i + 1, 110), 12, { color: MINUTE_COLOR })).join('') : '',
    ghost === undefined ? '' : shadow('hour', hourAngle(ghost), 32, 7) + shadow('minute', minuteAngle(ghost), 53, 3.5),
    hands === 'both' || hands === 'hour' ? hand('hour', hourAngle(time), 32, 9, HOUR_COLOR) : '',
    hands === 'both' || hands === 'minute' ? hand('minute', minuteAngle(time), 53, 5, MINUTE_COLOR) : '',
    `<circle cx="100" cy="100" r="6" fill="${INK}"/>`,
  ].join('');
}

/** Zegar wskazówkowy. minutes: na zewnątrz tarczy fioletowe liczby minut (5, 10, 15…). */
export function clock(time: number, options: FaceOptions = {}): string {
  const { size = 180, minutes, label = 'zegar wskazówkowy' } = options, box = minutes ? '-20 -20 240 240' : '0 0 200 200';
  return `<svg class="kid-picture" width="${size}" height="${size}" viewBox="${box}" role="img" aria-label="${label}">${faceBody(time, options)}</svg>`;
}

/** Zegar elektroniczny. */
export const display = (time: number, width = 150): string =>
  `<svg class="kid-picture" width="${width}" height="${width * 0.48}" viewBox="0 0 150 72" role="img" aria-label="zegar elektroniczny" data-display="${digital(time)}"><rect x="3" y="3" width="144" height="66" rx="12" fill="${INK}"/>${text(digital(time), 75, 38, 42, { color: '#86EFAC', family: 'Consolas, Menlo, monospace' })}</svg>`;

/** Oś czasu: podpisane punkty w równych odstępach i skoki między nimi. */
export function timeline(points: string[], jumps: string[]): string {
  const left = 34, right = 310, gap = (right - left) / (points.length - 1), x = (i: number) => left + gap * i;
  return svg(344, 108, [
    `<path d="M${left} 66H${right}" stroke="${INK}" stroke-width="4"/>`,
    ...jumps.map((jump, i) => `<path d="M${x(i) + 3} 56Q${x(i) + gap / 2} 22 ${x(i + 1) - 3} 56" fill="none" stroke="#15803D" stroke-width="3"/>${text(jump, x(i) + gap / 2, 20, 15, { color: '#15803D' })}`),
    ...points.map((point, i) => `<circle cx="${x(i)}" cy="66" r="7" fill="${MINUTE_COLOR}"/>${text(point, x(i), 91, 17)}`),
  ].join(''), 'oś czasu');
}

// ---- słowa ----
const HOURS = ['dwunasta', 'pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma', 'dziewiąta', 'dziesiąta', 'jedenasta', 'dwunasta', 'trzynasta', 'czternasta', 'piętnasta', 'szesnasta', 'siedemnasta', 'osiemnasta', 'dziewiętnasta', 'dwudziesta', 'dwudziesta pierwsza', 'dwudziesta druga', 'dwudziesta trzecia'];
/** Siódma → siódmej, trzecia → trzeciej, druga → drugiej. */
const genitive = (words: string): string => words.split(' ').map((word) => word.replace(/ga$/, 'giej').replace(/cia$/, 'ciej').replace(/a$/, 'ej')).join(' ');
export const hourName = (hour: number): string => HOURS[hour]!;
export const hourAfter = (hour: number): string => genitive(HOURS[hour]!);

const UNITS = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć', 'jedenaście', 'dwanaście', 'trzynaście', 'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście', 'dziewiętnaście'];
const TENS = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt'];
export const numberWords = (n: number): string => n < 20 ? UNITS[n]! : `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${UNITS[n % 10]}` : ''}`;

/** Jak na dworcu: „siódma trzydzieści”, „piętnasta zero pięć”. Północ (0:00–0:59) pomijamy w zadaniach. */
export function official(time: number): string {
  const minute = minuteOf(time), hour = hourName(hourOf(time));
  return minute === 0 ? hour : `${hour} ${minute < 10 ? 'zero ' : ''}${numberWords(minute)}`;
}
/** Jak w domu: „wpół do ósmej”, „kwadrans po siódmej”, „za dziesięć ósma”. */
export function spoken(time: number): string {
  const minute = minuteOf(time), hour = dialHour(time), next = hour % 12 + 1;
  if (minute === 0) return hourName(hour);
  if (minute === 15) return `kwadrans po ${hourAfter(hour)}`;
  if (minute === 30) return `wpół do ${hourAfter(next)}`;
  if (minute === 45) return `za kwadrans ${hourName(next)}`;
  return minute < 30 ? `${numberWords(minute)} po ${hourAfter(hour)}` : `za ${numberWords(60 - minute)} ${hourName(next)}`;
}

const capital = (words: string): string => `${words[0]!.toUpperCase()}${words.slice(1)}`;
/** Wyjaśnienie, jak ustawić zegar na daną godzinę: gdzie stoi długa, a gdzie krótka wskazówka i dlaczego. */
export function howToSet(time: number): string {
  const minute = minuteOf(time), hour = dialHour(time), next = hour % 12 + 1;
  const head = `${capital(spoken(time))} to ${dial(time)}.`, long = minute / 5 || 12;
  if (minute === 0) return `${head} Długa wskazówka stoi na 12, a krótka prosto na ${hour}.`;
  if (minute === 30) return `${head} Długa wskazówka stoi na 6, bo minęło pół godziny. Krótka jest w połowie drogi między ${hour} i ${next}.`;
  if (minute < 30) {
    const passed = minute === 15 ? 'bo minęło 15 minut' : `bo od 12 do ${long} mija ${minute} minut`;
    const short = minute <= 10 ? `tuż za ${hour}` : `już za ${hour}, ale jeszcze nie doszła do ${next}`;
    return `${head} Długa wskazówka stoi na ${long}, ${passed}. Krótka jest ${short}.`;
  }
  const left = 60 - minute, missing = left === 15 ? 'kwadransa' : `${left} minut`;
  const short = minute < 45 ? `już za połową drogi między ${hour} i ${next}` : `już blisko ${next}, ale jeszcze do niej nie doszła`;
  return `${head} Do ${hourAfter(next)} brakuje ${missing}, więc długa wskazówka stoi na ${long}. Krótka jest ${short}.`;
}

export const minutesWord = (n: number): string => `${n} ${plural(n, 'minuta', 'minuty', 'minut')}`;
export const hoursWord = (n: number): string => `${n} ${plural(n, 'godzina', 'godziny', 'godzin')}`;
/** Biernik: „trwa 1 godzinę 20 minut”. */
export function lasting(minutes: number): string {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return [h && `${h} ${plural(h, 'godzinę', 'godziny', 'godzin')}`, m && `${m} ${plural(m, 'minutę', 'minuty', 'minut')}`].filter(Boolean).join(' i ');
}

/** Napis pod ruchomym zegarem. Równo 12:00 to południe, równo 0:00 to północ. */
export function dayPart(time: number): string {
  const hour = hourOf(time);
  if (wrapDay(time) === at(12)) return 'południe';
  if (wrapDay(time) === 0) return 'północ';
  return hour < 5 || hour >= 22 ? 'noc' : hour < 12 ? 'przed południem' : hour < 18 ? 'po południu' : 'wieczór';
}

/**
 * Wyjaśnienie, jak ustawić zegar na godzinę zapisaną cyframi (np. 15:20, 10:23, 12:07).
 * Po 12:59 najpierw odejmujemy 12, dla 12:xx nic się nie odejmuje. Minuty: piątki i małe kreski.
 */
export function howToSetDigits(time: number): string {
  const hour = hourOf(time), minute = minuteOf(time), shown = dialHour(time), next = shown % 12 + 1;
  const subtract = hour >= 13 ? `${digital(time)} to ${hour < 18 ? 'po południu' : 'wieczorem'}. Odejmij 12: ${hour} − 12 = ${hour - 12}, więc na tarczy ustawiasz ${dial(time)}. ` : '';
  const five = Math.floor(minute / 5), rest = minute % 5;
  const lines = plural(rest, 'kreska', 'kreski', 'kresek');
  const long = minute === 0 ? 'Długa wskazówka stoi na 12, bo jest równa godzina.'
    : rest === 0 ? `Długa wskazówka stoi na ${five}, bo ${five} · 5 = ${minute}.`
      : five === 0 ? `Długa wskazówka jest ${rest} ${lines} za 12, więc minut jest ${minute}.`
        : `Długa wskazówka jest ${rest} ${lines} za ${five}, bo ${five * 5} + ${rest} = ${minute}.`;
  const short = minute === 0 ? `Krótka stoi prosto na ${shown}.` : `Krótka jest już za ${shown}, ale jeszcze nie doszła do ${next}.`;
  return `${subtract}${long} ${short}`;
}
