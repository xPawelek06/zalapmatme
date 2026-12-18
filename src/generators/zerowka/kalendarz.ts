// Zerówka, dział „Kalendarz i czas”. Opis poziomów: docs/content.md, „Blok: Zerówka”.
import { INK, season, sky, svg, text, type DayPart, type Season } from '../../lib/kid-pictures';
import type { RandomSource } from '../../lib/random';
import { numberOptions, pick, range, sample, shuffle, textOptions, type PictureDraft, type PictureLevels } from './picture-task';

// ---- 1. Pory dnia ----
const PARTS: DayPart[] = ['rano', 'w południe', 'wieczorem', 'w nocy'];
const partOption = (part: DayPart) => ({ id: part, label: part, svg: sky(part), caption: true as const });
const skyOptions = PARTS.map(partOption);
/** Tylko czynności, które mają jedną oczywistą porę. */
const HABITS: [string, DayPart, string][] = [
  ['Kiedy budzisz się i wstajesz z łóżka?', 'rano', 'Wstajesz rano, kiedy zaczyna się dzień.'], ['Kiedy jesz śniadanie?', 'rano', 'Śniadanie to pierwszy posiłek dnia, więc jesz je rano.'], ['Kiedy wschodzi słońce?', 'rano', 'Słońce wschodzi rano i wtedy robi się jasno.'],
  ['Kiedy wychodzisz do przedszkola albo do zerówki?', 'rano', 'Do zerówki wychodzisz rano, po śniadaniu.'], ['Kiedy słońce jest najwyżej na niebie?', 'w południe', 'Najwyżej na niebie słońce jest w południe, w środku dnia.'], ['Kiedy zegar wybija dwunastą w środku dnia?', 'w południe', 'Dwunasta w środku dnia to południe.'],
  ['Kiedy zachodzi słońce?', 'wieczorem', 'Słońce zachodzi wieczorem i wtedy robi się ciemno.'], ['Kiedy jesz kolację?', 'wieczorem', 'Kolacja to ostatni posiłek dnia, więc jesz ją wieczorem.'], ['Kiedy zakładasz piżamę i szykujesz się do snu?', 'wieczorem', 'Do snu szykujesz się wieczorem.'],
  ['Kiedy na dworze jest ciemno i prawie wszyscy śpią?', 'w nocy', 'Prawie wszyscy śpią w nocy.'], ['Kiedy widać najwięcej gwiazd?', 'w nocy', 'Gwiazdy widać najlepiej w nocy, kiedy jest ciemno.'],
];
const habit = (random: RandomSource): PictureDraft => { const [prompt, part, explain] = pick(random, HABITS); return { prompt, options: shuffle(random, skyOptions), answers: [part], explain }; };
const NOUNS: Record<DayPart, string> = { rano: 'ranek', 'w południe': 'południe', wieczorem: 'wieczór', 'w nocy': 'noc' };
const LOCATIVE: Record<DayPart, string> = { rano: 'ranku', 'w południe': 'południu', wieczorem: 'wieczorze', 'w nocy': 'nocy' };
const INSTR: Record<DayPart, string> = { rano: 'rankiem', 'w południe': 'południem', wieczorem: 'wieczorem', 'w nocy': 'nocą' };
const strip = (parts: (DayPart | null)[]) => `<div class="kid-strip">${parts.map((part) => (part ? sky(part, 84) : svg(84, 84, `<rect x="2" y="2" width="80" height="80" rx="9" fill="#EDE9FE" stroke="#6D28D9" stroke-width="3" stroke-dasharray="7 6"/>${text('?', 42, 43, 40, { color: '#6D28D9' })}`, 'znak zapytania'))).join('')}</div>`;
const nextPart = (random: RandomSource): PictureDraft => {
  if (random.int(0, 1) === 0) {
    const start = random.int(0, 3), shown = range(start, start + 3).map((i) => PARTS[i % 4]!), at = random.int(1, 3), answer = shown[at]!;
    return { prompt: 'Pory dnia idą po kolei. Czego brakuje?', picture: strip(shown.map((part, i) => (i === at ? null : part))), options: shuffle(random, skyOptions), answers: [answer], explain: `Kolejność to ${shown.map((part) => NOUNS[part]).join(', ')}.`, explainPicture: strip(shown) };
  }
  const after = random.int(0, 1) === 0, at = random.int(0, 3), answer = PARTS[(at + (after ? 1 : 3)) % 4]!, from = PARTS[at]!;
  return { prompt: after ? `Jaka pora dnia jest zaraz po ${LOCATIVE[from]}?` : `Jaka pora dnia jest zaraz przed ${INSTR[from]}?`, options: shuffle(random, PARTS.filter((part) => part !== from).map(partOption)), answers: [answer], explain: `Kolejność to ranek, południe, wieczór, noc, a potem znowu ranek. Zaraz ${after ? `po ${LOCATIVE[from]}` : `przed ${INSTR[from]}`} jest ${NOUNS[answer]}.` };
};
/** Trzy czynności w oczywistej kolejności. */
const STORIES: [string, string, string][] = [
  ['wstaję z łóżka', 'jem obiad', 'idę spać'], ['jem śniadanie', 'jem obiad', 'jem kolację'], ['nalewam wodę do wanny', 'kąpię się', 'wycieram się ręcznikiem'], ['wkładam skarpetki', 'wkładam buty', 'wychodzę na dwór'],
  ['sieję nasionko', 'roślinka kiełkuje', 'zakwita kwiatek'], ['biorę szczoteczkę', 'myję zęby', 'płuczę buzię'], ['kupuję bilet', 'wsiadam do autobusu', 'wysiadam z autobusu'], ['otwieram książkę', 'czytam bajkę', 'zamykam książkę'],
];
const firstLast = (random: RandomSource): PictureDraft => {
  const tale = pick(random, STORIES), first = random.int(0, 1) === 0, answer = tale[first ? 0 : 2];
  return { prompt: `Co dzieje się ${first ? 'najpierw' : 'na końcu'}?`, options: shuffle(random, textOptions([...tale])), answers: [answer], explain: `Najpierw: ${tale[0]}. Potem: ${tale[1]}. Na końcu: ${tale[2]}.` };
};

// ---- 2 i 3. Dni tygodnia ----
export const DAYS = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela'];
const DAYS_LOC = ['poniedziałku', 'wtorku', 'środzie', 'czwartku', 'piątku', 'sobocie', 'niedzieli'];
const DAYS_INSTR = ['poniedziałkiem', 'wtorkiem', 'środą', 'czwartkiem', 'piątkiem', 'sobotą', 'niedzielą'];
/**
 * Tydzień w dwóch układach: na szerokim ekranie 4 dni na górze i 3 na dole, na telefonie 3 + 3 + 1,
 * żeby napisy zostały czytelne (CSS w kids.css pokazuje jeden z nich).
 */
export function week(options: { hide?: number; today?: number; answer?: number } = {}): string {
  const layout = (columns: number) => {
    const rowCount = Math.ceil(DAYS.length / columns);
    return svg(columns * 114 + 5, rowCount * 57 + 5, DAYS.map((day, i) => {
      const x = 4 + (i % columns) * 114, y = 4 + Math.floor(i / columns) * 57, hidden = options.hide === i, strong = hidden || options.today === i || options.answer === i;
      const paint = options.answer === i ? ['#DCFCE7', '#15803D'] : strong ? ['#EDE9FE', '#6D28D9'] : ['#fff', INK];
      return `<g${hidden ? '' : ` data-day="${day}"`}${options.today === i ? ' data-today="1"' : ''}><rect x="${x}" y="${y}" width="110" height="50" rx="8" fill="${paint[0]}" stroke="${paint[1]}" stroke-width="${strong ? 4 : 2}"/>${text(hidden ? '?' : day, x + 55, y + 26, hidden ? 28 : 16, { color: strong ? paint[1] : INK })}</g>`;
    }).join(''), 'dni tygodnia po kolei');
  };
  return `<div class="week"><div class="week-wide">${layout(4)}</div><div class="week-narrow">${layout(3)}</div></div>`;
}
const dayOptions = (random: RandomSource, answer: number, ...near: number[]) => {
  const wrong = [...new Set([...near.map((d) => (d + 7) % 7), ...shuffle(random, range(0, 6))])].filter((d) => d !== answer).slice(0, 3);
  return shuffle(random, textOptions([answer, ...wrong].map((d) => DAYS[d]!)));
};
const is = (d: number) => `${DAYS[d]}`;
const yesterdayTomorrow = (withPicture: boolean) => (random: RandomSource): PictureDraft => {
  const today = random.int(0, 6), tomorrow = random.int(0, 1) === 0, answer = (today + (tomorrow ? 1 : 6)) % 7;
  return { prompt: `Dzisiaj jest ${is(today)}. Jaki dzień ${tomorrow ? 'będzie jutro' : 'był wczoraj'}?`, picture: withPicture ? week({ today }) : undefined, options: dayOptions(random, answer, today + 1, today - 1, today), answers: [DAYS[answer]!], explain: `${tomorrow ? 'Jutro to następny dzień' : 'Wczoraj to poprzedni dzień'}. ${tomorrow ? `Po ${DAYS_LOC[today]}` : `Przed ${DAYS_INSTR[today]}`} jest ${is(answer)}.`, explainPicture: week({ today, answer }) };
};
const backToToday = (random: RandomSource): PictureDraft => {
  const today = random.int(0, 6), tomorrow = random.int(0, 1) === 0, known = (today + (tomorrow ? 1 : 6)) % 7, adjective = [2, 5, 6].includes(known) ? 'była' : 'był';
  return { prompt: `${tomorrow ? `Jutro będzie ${is(known)}` : `Wczoraj ${adjective} ${is(known)}`}. Jaki dzień jest dzisiaj?`, options: dayOptions(random, today, known, known + (tomorrow ? 1 : 6)), answers: [DAYS[today]!], explain: `Dzisiaj jest o jeden dzień ${tomorrow ? 'wcześniej niż jutro' : 'później niż wczoraj'}. ${tomorrow ? `Przed ${DAYS_INSTR[known]}` : `Po ${DAYS_LOC[known]}`} jest ${is(today)}.`, explainPicture: week({ answer: today }) };
};
const missingDay = (random: RandomSource): PictureDraft => {
  const at = random.int(0, 6);
  return { prompt: 'Którego dnia tygodnia brakuje?', picture: week({ hide: at }), options: dayOptions(random, at), answers: [DAYS[at]!], explain: `Dni tygodnia po kolei: ${DAYS.join(', ')}.`, explainPicture: week({ answer: at }) };
};
const dayAfter = (random: RandomSource): PictureDraft => {
  const at = random.int(0, 6), after = random.int(0, 1) === 0, answer = (at + (after ? 1 : 6)) % 7;
  return { prompt: after ? `Jaki dzień jest zaraz po ${DAYS_LOC[at]}?` : `Jaki dzień jest zaraz przed ${DAYS_INSTR[at]}?`, options: dayOptions(random, answer, at + 1, at - 1), answers: [DAYS[answer]!], explain: `${answer === 0 && after ? 'Po niedzieli tydzień zaczyna się od nowa. ' : answer === 6 && !after ? 'Przed poniedziałkiem kończy się poprzedni tydzień. ' : ''}${after ? `Zaraz po ${DAYS_LOC[at]}` : `Zaraz przed ${DAYS_INSTR[at]}`} jest ${is(answer)}.`, explainPicture: week({ answer }) };
};
const ORDER = ['pierwszy', 'drugi', 'trzeci', 'czwarty', 'piąty', 'szósty', 'siódmy'];
const dayOrder = (random: RandomSource): PictureDraft => {
  const form = random.int(0, 2), at = random.int(0, 6);
  if (form === 0) return { prompt: `Który dzień tygodnia jest ${ORDER[at]}? Zacznij liczyć od poniedziałku.`, options: dayOptions(random, at, at + 1, at - 1), answers: [DAYS[at]!], explain: `Licz dni na palcach: ${DAYS.slice(0, at + 1).join(', ')}. To jest ${ORDER[at]} dzień.`, explainPicture: week({ answer: at }) };
  if (form === 1) return { prompt: `Którym dniem tygodnia jest ${DAYS[at]}? Zacznij liczyć od poniedziałku.`, options: numberOptions(random, at + 1, 1, 7).map(({ id }) => ({ id, label: ORDER[Number(id) - 1]! })), answers: [String(at + 1)], explain: `Licz dni na palcach: ${DAYS.slice(0, at + 1).join(', ')}. To jest ${ORDER[at]} dzień.`, explainPicture: week({ answer: at }) };
  const free = random.int(0, 1) === 0, two = sample(random, range(0, 4), 2), days = shuffle(random, [5, 6, ...two]);
  return { prompt: free ? 'Wskaż dni weekendu.' : 'Wskaż dni, które nie są weekendem.', many: true, options: textOptions(days.map((d) => DAYS[d]!)), answers: days.filter((d) => (d >= 5) === free).map((d) => DAYS[d]!), explain: 'Weekend to sobota i niedziela, dwa ostatnie dni tygodnia.', explainPicture: week() };
};

// ---- 4. Pory roku ----
export const SEASONS: Season[] = ['wiosna', 'lato', 'jesień', 'zima'];
const SEASON_LOC: Record<Season, string> = { wiosna: 'wiośnie', lato: 'lecie', 'jesień': 'jesieni', zima: 'zimie' };
const SEASON_INSTR: Record<Season, string> = { wiosna: 'wiosną', lato: 'latem', 'jesień': 'jesienią', zima: 'zimą' };
const seasonOptions = (random: RandomSource) => shuffle(random, SEASONS).map((name) => ({ id: name, label: name, svg: season(name), caption: true as const }));
const seasonFromTree = (random: RandomSource): PictureDraft => {
  const name = pick(random, SEASONS), why = { wiosna: 'Drzewo ma kwiaty i młode, jasne listki', lato: 'Drzewo ma ciemnozielone liście i dojrzałe owoce', 'jesień': 'Liście są pomarańczowe i spadają na ziemię', zima: 'Drzewo nie ma liści, a na dworze pada śnieg' }[name];
  return { prompt: 'Jaka to pora roku?', picture: season(name, random.int(17, 22) * 10), options: shuffle(random, textOptions(SEASONS)), answers: [name], explain: `${why}. To ${name}.` };
};
const SIGNS: [string, Season, string][] = [
  ['Kiedy lepisz bałwana?', 'zima', 'Śnieg pada zimą.'], ['Kiedy zbierasz kasztany i żołędzie?', 'jesień', 'Kasztany i żołędzie spadają z drzew jesienią.'], ['Kiedy zaczynają się długie wakacje od szkoły?', 'lato', 'Wakacje są latem.'], ['Kiedy kwitną krokusy i przylatują bociany?', 'wiosna', 'Wiosną przyroda się budzi.'],
  ['Kiedy liście zmieniają kolor i spadają z drzew?', 'jesień', 'Liście spadają jesienią.'], ['Kiedy jeździsz na sankach?', 'zima', 'Na sankach jeździsz zimą, po śniegu.'], ['Kiedy jest najcieplej i kąpiesz się w jeziorze?', 'lato', 'Najcieplej jest latem.'], ['Kiedy na gałązkach pojawiają się pierwsze pąki?', 'wiosna', 'Pierwsze pąki pojawiają się wiosną.'],
];
const seasonSigns = (random: RandomSource): PictureDraft => { const [prompt, name, explain] = pick(random, SIGNS); return { prompt, options: seasonOptions(random), answers: [name], explain }; };
const seasonOrder = (random: RandomSource): PictureDraft => {
  const at = random.int(0, 3), after = random.int(0, 1) === 0, from = SEASONS[at]!, answer = SEASONS[(at + (after ? 1 : 3)) % 4]!;
  return { prompt: after ? `Jaka pora roku jest zaraz po ${SEASON_LOC[from]}?` : `Jaka pora roku jest zaraz przed ${SEASON_INSTR[from]}?`, options: seasonOptions(random).filter(({ id }) => id !== from), answers: [answer], explain: `Kolejność to wiosna, lato, jesień, zima, a potem znowu wiosna. ${after ? `Po ${SEASON_LOC[from]}` : `Przed ${SEASON_INSTR[from]}`} jest ${answer}.`, explainPicture: `<div class="kid-strip">${SEASONS.map((name) => season(name, 84)).join('')}</div>` };
};

// ---- 5. Miesiące ----
export const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const MONTHS_LOC = ['styczniu', 'lutym', 'marcu', 'kwietniu', 'maju', 'czerwcu', 'lipcu', 'sierpniu', 'wrześniu', 'październiku', 'listopadzie', 'grudniu'];
const MONTHS_INSTR = ['styczniem', 'lutym', 'marcem', 'kwietniem', 'majem', 'czerwcem', 'lipcem', 'sierpniem', 'wrześniem', 'październikiem', 'listopadem', 'grudniem'];
export function year(options: { mark?: number; hide?: number } = {}): string {
  return svg(344, 232, MONTHS.map((month, i) => {
    const x = 4 + (i % 3) * 113, y = 4 + Math.floor(i / 3) * 57, hidden = options.hide === i, strong = hidden || options.mark === i;
    return `<g${hidden ? '' : ` data-month="${month}"`}><rect x="${x}" y="${y}" width="110" height="50" rx="8" fill="${strong ? '#EDE9FE' : '#fff'}" stroke="${strong ? '#6D28D9' : INK}" stroke-width="${strong ? 4 : 2}"/>${text(i + 1, x + 14, y + 13, 12, { color: '#5B6170' })}${text(hidden ? '?' : month, x + 56, y + 29, hidden ? 26 : 15, { color: strong ? '#6D28D9' : INK })}</g>`;
  }).join(''), 'miesiące po kolei');
}
const monthOptions = (random: RandomSource, answer: number, ...near: number[]) => {
  const wrong = [...new Set([...near.map((m) => (m + 12) % 12), ...shuffle(random, range(0, 11))])].filter((m) => m !== answer).slice(0, 3);
  return shuffle(random, textOptions([answer, ...wrong].map((m) => MONTHS[m]!)));
};
const missingMonth = (random: RandomSource): PictureDraft => {
  const at = random.int(0, 11);
  return { prompt: 'Którego miesiąca brakuje?', picture: year({ hide: at }), options: monthOptions(random, at), answers: [MONTHS[at]!], explain: `${at === 0 ? 'Rok zaczyna się od stycznia' : `Po ${MONTHS_LOC[at - 1]} jest ${MONTHS[at]}`}.`, explainPicture: year({ mark: at }) };
};
const monthAfter = (random: RandomSource): PictureDraft => {
  const at = random.int(0, 11), after = random.int(0, 1) === 0, answer = (at + (after ? 1 : 11)) % 12;
  return { prompt: after ? `Jaki miesiąc jest zaraz po ${MONTHS_LOC[at]}?` : `Jaki miesiąc jest zaraz przed ${MONTHS_INSTR[at]}?`, options: monthOptions(random, answer, at + 1, at - 1), answers: [MONTHS[answer]!], explain: `${after && answer === 0 ? 'Po grudniu zaczyna się nowy rok. ' : !after && answer === 11 ? 'Przed styczniem kończy się stary rok. ' : ''}${after ? `Zaraz po ${MONTHS_LOC[at]}` : `Zaraz przed ${MONTHS_INSTR[at]}`} jest ${MONTHS[answer]}.`, explainPicture: year({ mark: answer }) };
};
const FACTS: [string, number, string][] = [
  ['W którym miesiącu jest Wigilia?', 11, 'Wigilia jest 24 grudnia.'], ['W którym miesiącu zaczyna się rok szkolny?', 8, 'Rok szkolny zaczyna się we wrześniu.'], ['W którym miesiącu jest Dzień Dziecka?', 5, 'Dzień Dziecka jest 1 czerwca.'], ['W którym miesiącu zaczyna się nowy rok?', 0, 'Nowy rok zaczyna się 1 stycznia.'], ['Który miesiąc jest ostatni w roku?', 11, 'Ostatni, dwunasty miesiąc to grudzień.'], ['Który miesiąc jest najkrótszy?', 1, 'Najkrótszy jest luty. Ma 28 albo 29 dni.'],
];
/** Bez marca, czerwca, września i grudnia, bo w nich pora roku się zmienia. */
const MIDDLE: [number, Season][] = [[0, 'zima'], [1, 'zima'], [3, 'wiosna'], [4, 'wiosna'], [6, 'lato'], [7, 'lato'], [9, 'jesień'], [10, 'jesień']];
const monthFacts = (random: RandomSource): PictureDraft => {
  if (random.int(0, 1) === 0) { const [prompt, at, explain] = pick(random, FACTS); return { prompt, options: monthOptions(random, at), answers: [MONTHS[at]!], explain, explainPicture: year({ mark: at }) }; }
  const [at, name] = pick(random, MIDDLE);
  return { prompt: `Jaka pora roku jest w ${MONTHS_LOC[at]}?`, options: seasonOptions(random), answers: [name], explain: `W ${MONTHS_LOC[at]} jest ${name}.`, explainPicture: year({ mark: at }) };
};

export const kalendarz: PictureLevels[] = [
  [habit, nextPart, firstLast],
  [yesterdayTomorrow(true), yesterdayTomorrow(false), backToToday],
  [missingDay, dayAfter, dayOrder],
  [seasonFromTree, seasonSigns, seasonOrder],
  [missingMonth, monthAfter, monthFacts],
];
