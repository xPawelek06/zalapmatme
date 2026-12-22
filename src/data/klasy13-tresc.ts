// Treść lekcji działu „Kalendarz i czas” (klasy 1–3). Zasady: docs/content.md, „Dział: Kalendarz i czas (klasy 1–3)”.
// blocks i careful czyta uczeń (careful pisane do ucznia, Paweł 2026-12-15), play jest dla dorosłego.
// game zamiast play: zabawa na ekranie dla ucznia, który uczy się sam.
import { at, clock, display, spoken, timeline } from '../lib/clock';
import { knuckles } from '../lib/dates';
import { boxes, INK, sky, svg, type Tone } from '../lib/kid-pictures';
import { DAYS, week, year } from '../generators/zerowka/kalendarz';
import { DAY_PARTS } from '../generators/klasy13/kalendarz';
import { photo } from '../lib/day-photos';
import type { KidBlock, KidContent } from './zerowka-tresc';

type Figure = KidBlock['pics'][number];
const SHORT_DAYS = ['pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.', 'ndz.'];
/** Siedem dni skrótami w jednej linii; tones: numer dnia → kolor pola. */
const dayStrip = (tones: Record<number, Tone>) => boxes(SHORT_DAYS, { width: 44, size: 16, tones });
const left = (value: string, x: number, y: number, size: number, color: string) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" style="text-anchor:start" dominant-baseline="central" fill="${color}" font-family="var(--font-heading)">${value}</text>`;
/** Każdy skrót razem z pełną nazwą, w dwóch kolumnach. */
const abbreviations = () => svg(344, 4 * 44 + 4, SHORT_DAYS.map((short, i) => {
  const x = 4 + (i % 2) * 170, y = 4 + Math.floor(i / 2) * 44;
  return `<g data-short="${short}"><rect x="${x}" y="${y}" width="164" height="38" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>${left(short, x + 12, y + 20, 17, '#6D28D9')}${left(DAYS[i]!, x + 62, y + 20, 15, INK)}</g>`;
}).join(''), 'skróty dni tygodnia');
const fig = (svg: string, caption?: string): Figure => ({ svg, caption });
const block = (title: string, text: string, ...pics: Figure[]): KidBlock => ({ title, text, pics });
const gridBlock = (title: string, text: string, ...pics: Figure[]): KidBlock => ({ title, text, pics, layout: 'grid' });
const face = (hour: number, minute = 0) => fig(clock(at(hour, minute), { size: 190, minutes: true }), `${hour}:${String(minute).padStart(2, '0')}, ${spoken(at(hour, minute))}`);

const lessons: Record<string, KidContent> = {
  'pory-dnia': {
    blocks: [
      gridBlock('Dzień po kolei', 'Rano wstajesz. Przed południem jesteś w szkole. W południe, o 12:00, jest środek dnia. Po południu wracasz ze szkoły. Wieczorem jesz kolację. W nocy śpisz. Pod obrazkami są godziny każdej pory dnia.', ...DAY_PARTS.map(({ name, from, to }) => fig(photo(name), name === 'południe' ? 'południe\n12:00' : `${name}\n${from}–${to}`))),
      block('Doba', 'Doba to cały dzień i cała noc razem. Ma 24 godziny. Nowa doba zaczyna się o północy, czyli w środku nocy. Wtedy zegar elektroniczny pokazuje 0:00.', fig(display(at(0)), 'północ'), fig(display(at(12)), 'południe')),
      block('Co jest wcześniej?', 'Najpierw porównaj godziny. Trening o 9:45 jest wcześniej niż basen o 10:15, bo 9 to mniej niż 10.', fig(display(at(9, 45)), 'trening, wcześniej'), fig(display(at(10, 15)), 'basen, później')),
      block('Ta sama godzina', 'Gdy godziny są takie same, porównaj minuty. Obiad o 13:20 i spacer o 13:45 są w tej samej godzinie, 13. Minut 20 jest mniej niż 45, więc obiad jest wcześniej.', fig(display(at(13, 20)), 'obiad, wcześniej'), fig(display(at(13, 45)), 'spacer, później')),
    ],
    game: 'plan-dnia',
    careful: 'Nie porównuj samych minut. 45 to więcej niż 15, ale 9:45 jest wcześniej niż 10:15. Najpierw spójrz na godziny: dziewiąta jest przed dziesiątą.',
  },
  'dni-tygodnia': {
    blocks: [
      block('Siedem dni', 'Tydzień ma 7 dni i zaczyna się w poniedziałek. Sobota i niedziela to weekend. Po niedzieli znowu jest poniedziałek.', fig(week())),
      block('Skróty dni', 'Skrót to krótszy zapis słowa. Zamiast „poniedziałek” możesz napisać „pon.”. Tak zapisujesz dni w kalendarzu i w planie lekcji.', fig(abbreviations())),
      block('Przedwczoraj i pojutrze', 'Wczoraj to 1 dzień temu, a przedwczoraj to 2 dni temu. Jutro to za 1 dzień, a pojutrze to za 2 dni. Jeśli dzisiaj jest [środa|fiolet], to przedwczoraj był [poniedziałek|zielony], a pojutrze będzie [piątek|niebieski].', fig(dayStrip({ 0: 'zielony', 2: 'fiolet', 4: 'niebieski' }))),
      block('Za 10 dni', 'Co 7 dni wypada ten sam dzień tygodnia. Dzisiaj jest [wtorek|fiolet] i pytasz, co będzie za 10 dni. Liczba 10 to 7 i jeszcze 3. Po 7 dniach znowu jest [wtorek|fiolet]. Licz jeszcze 3 dni: środa, czwartek, [piątek|zielony]. Za 10 dni będzie [piątek|zielony].', fig(dayStrip({ 1: 'fiolet', 4: 'zielony' }))),
    ],
    game: 'jaki-dzien',
    careful: 'Przy liczeniu „za 3 dni” nie licz dzisiaj. Pierwszy dzień to jutro.',
  },
  'miesiace': {
    blocks: [
      block('Dwanaście miesięcy', 'Rok ma 12 miesięcy. Każdy ma swój numer: styczeń to 1, a grudzień to 12. Numery przydadzą się do zapisywania dat.', fig(year())),
      block('Za kilka miesięcy', 'Teraz jest listopad i pytasz, co będzie za 3 miesiące. Licz od miesiąca po listopadzie: grudzień, styczeń, luty. Po grudniu zaczyna się nowy rok, więc licz dalej od stycznia. Za 3 miesiące będzie luty.', fig(boxes(['lis', 'gru', 'sty', 'lut'], { width: 72, size: 19, mark: 3 }))),
    ],
    play: 'Powiedz numer, a dziecko mówi nazwę miesiąca. Potem zamiana. Zacznijcie od miesięcy urodzin osób z rodziny.',
  },
  'ile-dni': {
    blocks: [
      block('Policz na kostkach dłoni', 'Zaciśnij dłoń w pięść i licz miesiące po kolei: kostka, dołek, kostka, dołek. Miesiąc na kostce ma 31 dni. Miesiąc w dołku ma 30 dni. Po lipcu zacznij od nowa od pierwszej kostki, więc sierpień też ma 31 dni.', fig(knuckles())),
      block('Luty jest wyjątkiem', 'Luty wypada w dołku, ale nie ma 30 dni. W zwykłym roku ma 28 dni, a w roku przestępnym 29.', fig(knuckles({ mark: 1 }))),
      block('Ile dni ma rok?', 'Zwykły rok ma 365 dni. Rok przestępny ma 366 dni, bo luty jest wtedy dłuższy o 1 dzień. Najbliższe lata przestępne to 2028, 2032 i 2036.', fig(boxes([2025, 2026, 2027, 2028], { width: 76, size: 22, mark: 3 }), 'rok 2028 jest przestępny')),
    ],
    play: 'Mów nazwę miesiąca, a dziecko pokazuje go na swojej pięści i mówi, ile ma dni. Potem sprawdźcie w kalendarzu.',
    careful: 'Lipiec i sierpień mają po 31 dni, choć stoją obok siebie. Przy liczeniu na jednej dłoni lipiec jest na ostatniej kostce, a sierpień zaczyna od nowa na pierwszej.',
  },
  'daty': {
    blocks: [
      block('Dzień, miesiąc, rok', 'Datę 5 maja 2026 możesz zapisać cyframi: 5.05.2026. Najpierw piszesz dzień, potem numer miesiąca, na końcu rok. Maj jest piątym miesiącem, więc piszesz 05. Między liczbami stawiasz kropki.', fig(boxes([5, '05', 2026], { width: 96, size: 28, mark: 1 }), 'dzień, miesiąc, rok')),
      block('Która data jest wcześniej?', 'Najpierw porównaj lata, potem miesiące, a na końcu dni. Data 20.03.2026 jest wcześniej niż 4.09.2026. Dzień 20 to więcej niż 4, ale marzec jest przed wrześniem.', fig(year({ mark: 2 }))),
      block('Za kilka dni', 'Jest 29 kwietnia i pytasz, co będzie za 3 dni. Kwiecień ma 30 dni, więc do jego końca zostaje 1 dzień. Pozostałe 2 dni są już w maju. Będzie 2 maja.', fig(timeline(['29.04', '30.04', '2.05'], ['1 dzień', '2 dni']))),
    ],
    play: 'Zapiszcie cyframi daty urodzin całej rodziny. Kto urodził się najwcześniej w roku, a kto najpóźniej?',
    careful: 'Łatwo zamienić dzień z miesiącem. 3.11 to 3 listopada, a 11.03 to 11 marca.',
  },
  'znaki-rzymskie': {
    blocks: [
      block('Trzy znaki', 'I to 1, V to 5, a X to 10. Z tych znaków ułożysz wszystkie liczby do 20 i jeszcze większe.', fig(boxes(['I', 'V', 'X'], { width: 80, size: 34 }), '1, 5 i 10')),
      block('Mniejszy znak po prawej: dodaj', 'VI to 5 i 1, czyli 6. VIII to 5 i 3, czyli 8. XII to 10 i 2, czyli 12.', fig(boxes(['VI', 'VIII', 'XII'], { width: 92, size: 28 }), '6, 8 i 12')),
      block('I przed V albo X: odejmij', 'IV to o 1 mniej niż 5, czyli 4. IX to o 1 mniej niż 10, czyli 9. Tak piszesz, bo ten sam znak I stawiasz obok siebie najwyżej 3 razy.', fig(boxes(['IV', 'IX'], { width: 92, size: 30 }), '4 i 9')),
      block('Miesiąc w dacie', 'Numer miesiąca możesz zapisać znakami rzymskimi. 5 maja 2026 to 5 V 2026. Wtedy nie stawiasz kropek.', fig(boxes([5, 'V', 2026], { width: 96, size: 28, mark: 1 }), 'dzień, miesiąc, rok')),
    ],
    play: 'Ułóżcie liczby rzymskie od 1 do 12 z patyczków albo kredek. Poszukajcie znaków rzymskich na starych zegarach i budynkach.',
    careful: 'IV i VI wyglądają podobnie. Sprawdź, po której stronie stoi I: przed V to 4, za V to 6.',
  },
  'zegar-elektroniczny': {
    blocks: [
      block('Godzina i minuty', 'Przed dwukropkiem stoi godzina, a za nim minuty. 7:30 czytasz: siódma trzydzieści. 7:05 czytasz: siódma zero pięć.', fig(display(at(7, 30)), 'siódma trzydzieści'), fig(display(at(7, 5)), 'siódma zero pięć')),
      block('Po dwunastej licz dalej', 'Po 12:59 zegar elektroniczny pokazuje 13:00, potem 14:00 i tak dalej. Żeby dowiedzieć się, która to godzina po południu, odejmij 12. 15 − 12 = 3, więc 15:00 to trzecia po południu.', fig(display(at(15)), 'trzecia po południu'), fig(display(at(20)), 'ósma wieczorem')),
      block('Co jest po 9:59?', 'Godzina ma 60 minut. Gdy minie 59 minut i jeszcze jedna, zaczyna się następna godzina. Dlatego po 9:59 jest 10:00, a nie 9:60.', fig(display(at(9, 59))), fig(display(at(10)), 'minutę później')),
    ],
    play: 'Zgadujcie, która godzina jest na zegarze piekarnika, telefonu i w samochodzie. Po południu mówcie ją na dwa sposoby: piętnasta i trzecia po południu.',
    careful: 'Nie czytaj 15:00 jako piątej, choć w liczbie 15 widać 5. Odejmujesz 12, a nie 10, więc to trzecia po południu.',
  },
  'zegar-wskazowkowy': {
    clock: 'words',
    blocks: [
      block('Dwie wskazówki', 'Krótka wskazówka pokazuje godzinę. Długa pokazuje minuty. Gdy długa stoi na [12|tarcza], jest równa godzina.', face(3), face(8)),
      block('Wpół do', 'Gdy długa wskazówka stoi na [6|tarcza], minęło pół godziny. Krótka jest wtedy w połowie drogi między dwiema liczbami. O 7:30 siódma już była, a do ósmej brakuje pół godziny. Dlatego mówisz: wpół do ósmej.', face(7, 30)),
      block('Kwadrans', 'Kwadrans to 15 minut, czyli czwarta część godziny. Gdy długa wskazówka stoi na [3|tarcza], minął kwadrans. O 4:15 mówisz: kwadrans po czwartej. Gdy stoi na [9|tarcza], do pełnej godziny brakuje kwadransa. O 4:45 mówisz: za kwadrans piąta, bo do piątej brakuje 15 minut.', face(4, 15), face(4, 45)),
      block('Co do minuty', 'Między liczbami są małe kreski. Jedna kreska to 1 minuta, a od liczby do liczby jest 5 minut. O 2:12 długa wskazówka minęła [2|tarcza], czyli 10 minut, i stoi 2 kreski dalej. 10 + 2 = 12.', face(2, 12)),
    ],
    careful: 'Wpół do ósmej to 7:30, a nie 8:30. Zapytaj siebie: „Czy ósma już była?”. Jeśli nie, na zegarze jest jeszcze siódma.',
  },
  'godziny-i-minuty': {
    clock: 'digits',
    blocks: [
      block('Minuty licz piątkami', 'Od jednej liczby do następnej długa wskazówka idzie 5 minut. Gdy stoi na [1|tarcza], minęło 5 minut. Na [2|tarcza] to 10 minut, na [3|tarcza] to 15 minut i tak dalej. Fioletowe liczby dookoła zegara to minuty.', face(10, 20)),
      block('Małe kreski', 'Jedna mała kreska to 1 minuta. Tutaj długa wskazówka minęła [4|tarcza], czyli 20 minut, i stoi o 3 kreski dalej od [4|tarcza]. 20 + 3 = 23, więc jest 10:23.', face(10, 23)),
      block('Najpierw krótka wskazówka', 'Krótka wskazówka powoli przesuwa się do następnej liczby. Godzina to liczba, którą już minęła. O 7:50 krótka jest blisko [8|tarcza], ale ósmej jeszcze nie ma.', face(7, 50)),
      block('Po południu dodaj 12', 'Zegar wskazówkowy wygląda tak samo rano i po południu. Gdy jest rano, nic nie dodajesz: 3:20 zostaje 3:20. Gdy jest po południu, do godziny dodaj 12. 3:20 po południu to 15:20, bo 3 + 12 = 15. Do 12 nie dodajesz: 20 minut po dwunastej w dzień to 12:20.', fig(clock(at(3, 20), { size: 190, minutes: true })), fig(display(at(15, 20)), 'po południu')),
    ],
    careful: 'Zacznij od krótkiej wskazówki, bo to ona pokazuje godzinę. O 3:20 krótka minęła [3|tarcza], a długa stoi na [4|tarcza]. Gdy je pomylisz, przeczytasz 4:15 zamiast 3:20.',
  },
  'uplyw-czasu': {
    blocks: [
      block('Skoki po osi czasu', 'Film zaczyna się o 16:40 i trwa 45 minut. O której się kończy? Skocz najpierw do pełnej godziny. Od 16:40 do 17:00 mija 20 minut. Zostaje 25 minut, bo 45 − 20 = 25 minut. Film kończy się o 17:25.', fig(timeline(['16:40', '17:00', '17:25'], ['20 min', '25 min']))),
      block('Ile to trwa?', 'Trening zaczyna się o 15:30, a kończy o 17:10. Skacz: 30 minut do 16:00, potem 1 godzina do 17:00 i jeszcze 10 minut. Razem to 1 godzina i 40 minut.', fig(timeline(['15:30', '16:00', '17:00', '17:10'], ['30 min', '1 godz.', '10 min']))),
      block('Kiedy trzeba zacząć?', 'Obiad ma być o 14:15, a gotuje się 35 minut. Cofaj się po osi. 15 minut wcześniej jest 14:00. Zostaje 20 minut, bo 35 − 15 = 20 minut. Cofnij się jeszcze o 20 minut. Zaczynasz o 13:40.', fig(timeline(['13:40', '14:00', '14:15'], ['20 min', '15 min']))),
    ],
    game: 'ktora-godzina',
    careful: 'Nie dodawaj czasu jak zwykłych liczb, bo wyjdzie 16:85. Godzina ma 60 minut, więc po 16:59 jest 17:00. Skok do pełnej godziny chroni przed tym błędem.',
  },
  'jednostki-czasu': {
    blocks: [
      block('Od sekundy do doby', 'Minuta ma 60 sekund. Godzina ma 60 minut. Doba ma 24 godziny. Kwadrans to 15 minut, a pół godziny to 30 minut.', fig(boxes(['15 min', '15 min', '15 min', '15 min'], { width: 80, size: 18 }), '4 kwadranse to 1 godzina')),
      block('Godziny na minuty', 'Ile minut to 2 godziny i 10 minut? Każda godzina to 60 minut. 60 + 60 = 120, a potem 120 + 10 = 130. To 130 minut.', fig(boxes([60, 60, 10], { width: 84, size: 24 }), 'razem 130 minut')),
      block('Minuty na godziny', 'Ile to godzin i minut: 85 minut? Wyjmij pełną godzinę: 85 − 60 = 25. To 1 godzina i 25 minut.', fig(boxes([60, 25], { width: 84, size: 24 }), '1 godzina i 25 minut')),
    ],
    play: 'Zgadujcie z zamkniętymi oczami, kiedy minie minuta. Jedna osoba pilnuje zegarka. Sprawdźcie też, ile sekund trwa mycie zębów.',
    careful: 'Godzina ma 60 minut, a nie 100. Dlatego 130 minut to 2 godziny i 10 minut, a nie 1 godzina i 30 minut.',
  },
  'powtorzenie': {
    clock: 'mixed',
    blocks: [
      block('Kalendarz w skrócie', 'Tydzień ma 7 dni. Rok ma 12 miesięcy i 365 dni, a przestępny 366. Na kostkach dłoni są miesiące z 31 dniami. Datę piszesz w kolejności: dzień, miesiąc, rok.', fig(knuckles())),
      block('Zegar w skrócie', 'Krótka wskazówka to godziny, a długa to minuty. Wpół do ósmej to 7:30. Godzina ma 60 minut, kwadrans 15 minut, a doba 24 godziny. Po południu do godziny na tarczy dodaj 12.', face(7, 30), fig(display(at(19, 30)), 'wieczorem')),
    ],
    play: 'Niech dziecko zostanie nauczycielem i wytłumaczy Ci, skąd wiadomo, że jest wpół do ósmej. Zadawaj mu dużo pytań „dlaczego”.',
  },
};

export const timeContent: Record<string, KidContent> = Object.fromEntries(Object.entries(lessons).map(([slug, content]) => [`kalendarz-i-czas/${slug}`, content]));
