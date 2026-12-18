// Treść lekcji „Zerówki”. Zasady: docs/content.md, „Blok: Zerówka”.
// blocks czyta dziecku dorosły, play i careful są dla dorosłego.
import { arrow, balance, boxes, coins, dice, digit, domino, dominoChain, frame, rows, season, seesaw, shape, sky, solid, sticks, pattern, writing, tiles, itemById, type Cell } from '../lib/kid-pictures';
import { bus, cake, lineUp, plate } from '../generators/zerowka/cyfry';
import { twoGroups, takeAway } from '../generators/zerowka/dzialania';
import { butterfly, drawParts, joinPicture } from '../generators/zerowka/figury';
import { board } from '../generators/zerowka/gry';
import { week, year, SEASONS } from '../generators/zerowka/kalendarz';
import { box, childFromBehind, cornersPicture, gridPicture, line5, queue, shelf, sides, table } from '../generators/zerowka/polozenie';
import { measured, shifted, sortTable, twoRows } from '../generators/zerowka/porownywanie';
import { repeat } from '../generators/zerowka/picture-task';

interface Figure { svg: string; caption?: string }
export interface KidBlock { title: string; text: string; pics: Figure[];
  /** grid: obrazki w równych rzędach po 3 (na telefonie po 2) */
  layout?: 'grid' }
export interface KidContent { blocks: KidBlock[];
  /** zabawa bez ekranu (dla dorosłego); pomijana, gdy jest game */
  play?: string; careful?: string;
  /** zabawa na ekranie dla ucznia, który uczy się sam (klasy 1–3) */
  game?: 'plan-dnia' | 'jaki-dzien' | 'ktora-godzina';
  /** ruchomy zegar pod wyjaśnieniem (klasy 1–3): godzina słowami, cyframi albo wszystkie rodzaje zadań */
  clock?: 'words' | 'digits' | 'mixed' }

const fig = (svg: string, caption?: string): Figure => ({ svg, caption });
const block = (title: string, text: string, ...pics: Figure[]): KidBlock => ({ title, text, pics });
const items = (...ids: string[]) => ids.map(itemById);
const numbered = (id: string, n: number) => rows(repeat(id, n), { numbers: true });
const writeBlock = (digits: number[], extra = '') => block('Jak pisać', `Zacznij od zielonej kropki z jedynką i jedź palcem po linii w stronę strzałki.${extra}`, ...digits.map((n) => fig(writing(n))));
const digitsBlock = (digits: number[], id: string) => block('Jak wyglądają', 'Cyfra to znak, którym zapisujesz liczbę. Popatrz, która cyfra pasuje do ilu rzeczy.', ...digits.flatMap((n) => [fig(digit(n, { size: 90 })), fig(plate(id, n, 0.6))]));
const MIRROR = 'Dzieci w tym wieku często piszą cyfry odwrócone jak w lustrze. To normalne i zwykle samo mija. Pokaż dobrą cyfrę i obrysujcie ją razem palcem, bez poprawiania każdej pomyłki.';

const MIRRORED: Cell[] = [[1, 0], [2, 0], [0, 1], [2, 1], [1, 2], [2, 2], [2, 3]];

export const kidContent: Record<string, KidContent> = {
  // ---- Liczenie ----
  'zerowka-liczenie/do-6': {
    blocks: [
      block('Licz po kolei', 'Dotykaj rzeczy palcem i za każdym razem mów następną liczbę. Ostatnia liczba mówi, ile jest razem. Tutaj jest 5 jabłek.', fig(numbered('apple', 5))),
      block('Rozrzucone rzeczy', 'Kiedy rzeczy leżą byle jak, odsuwaj na bok te, które już są policzone. Niczego nie policzysz dwa razy.', fig(numbered('star', 4))),
    ],
    play: 'Przy nakrywaniu do stołu poproś: „Przynieś 4 łyżki”. Potem policzcie je razem, dotykając każdej.',
    careful: 'Po policzeniu zapytaj: „To ile ich jest?”. Jeśli dziecko liczy wszystko od nowa, jeszcze nie wie, że ostatnia liczba mówi, ile jest razem. Wtedy powiedz za nie: „Jeden, dwa, trzy. Są trzy”.',
  },
  'zerowka-liczenie/do-10': {
    blocks: [
      block('Rząd po rzędzie', 'Policz najpierw górny rząd do końca, a potem przejdź do dolnego. Tutaj jest 8 rybek.', fig(numbered('fish', 8))),
      block('Tylko jeden rodzaj', 'Czasem na obrazku są różne rzeczy, a liczysz tylko jedne. Tutaj są 3 piłki. Gruszek nie liczysz.', fig(rows(['ball', 'pear', 'ball', 'pear', 'ball']))),
    ],
    play: 'Wysypcie na stół do 10 klocków. Dziecko liczy je raz od lewej, a raz od prawej. Za każdym razem wychodzi tyle samo.',
  },
  'zerowka-liczenie/skladniki-5-i-10': {
    blocks: [
      block('Ile brakuje do 5', 'W rzędzie jest 5 pól. Trzy mają kropkę, a dwa są puste. 3 i 2 to razem 5.', fig(frame(3, 5))),
      block('Ile brakuje do 10', 'W dwóch rzędach jest 10 pól. Siedem ma kropkę, a trzy są puste. 7 i 3 to razem 10.', fig(frame(7, 10))),
    ],
    play: 'Pokaż na palcach jednej ręki 2. Dziecko mówi, ile palców jest schowanych. Potem to samo z dwiema rękami i dziesięcioma palcami.',
  },
  'zerowka-liczenie/ponad-5': {
    blocks: [
      block('Pełna piątka i reszta', 'W górnym rzędzie jest 5 kropek. Nie musisz ich liczyć za każdym razem. Na dole są jeszcze 2, więc razem jest 7.', fig(frame(7, 10, 'violet', { from: 5, color: 'orange' }))),
      block('Licz dalej od pięciu', 'Powiedz „pięć” i licz dalej tylko to, co jest na dole: sześć, siedem, osiem, dziewięć.', fig(frame(9, 10, 'violet', { from: 5, color: 'orange' }))),
    ],
    play: 'Pokaż całą jedną rękę i kilka palców drugiej. Dziecko mówi, ile palców widzi, bez liczenia pierwszej ręki.',
  },
  'zerowka-liczenie/piatkami': {
    blocks: [
      block('Pęczki po 5', 'W każdym pęczku jest 5 patyczków. Zamiast liczyć po jednym, licz od razu całe pęczki: 5, 10, 15.', fig(sticks(3, 0))),
      block('Pęczki i pojedyncze', 'Najpierw policz pęczki: 5, 10. Potem dolicz pojedyncze patyczki: 11, 12.', fig(sticks(2, 2))),
    ],
    play: 'Liczcie palce całej rodziny, po jednej ręce naraz: 5, 10, 15, 20.',
  },
  'zerowka-liczenie/do-20': {
    blocks: [
      block('Dziesięć i jeszcze kilka', 'Dwa pełne rzędy to 10. Pod nimi są jeszcze 3 kropki. Liczysz dalej: 11, 12, 13.', fig(frame(13, 20, 'violet', { from: 10, color: 'orange' }))),
      block('Liczby po kolei', 'Po liczbie 10 idą: jedenaście, dwanaście, trzynaście, czternaście, piętnaście, szesnaście, siedemnaście, osiemnaście, dziewiętnaście, dwadzieścia.', fig(boxes([11, 12, 13, 14, 15])), fig(boxes([16, 17, 18, 19, 20]))),
    ],
    play: 'Liczcie na głos schody. Kiedy dojdziecie do końca, zapytaj, ile ich było.',
  },

  // ---- Położenie ----
  'zerowka-polozenie/lewa-i-prawa': {
    blocks: [
      block('Lewa i prawa strona', 'Podnieś lewą rękę. Po tej stronie jest lewa strona obrazka. Tutaj po lewej jest kot, a po prawej pies.', fig(sides('cat', 'dog'))),
      block('Strzałki', 'Szpic strzałki pokazuje, w którą stronę iść.', fig(arrow('left'), 'w lewo'), fig(arrow('right'), 'w prawo')),
      block('Lewa ręka', 'To dziecko stoi do ciebie plecami, więc jego lewa ręka jest po tej samej stronie co twoja. Trzyma w niej balon.', fig(childFromBehind('left', 'balloon', '#DC2626'))),
    ],
    play: 'Zawiążcie na lewej ręce kolorową gumkę i bawcie się w polecenia: „Podnieś lewą rękę”, „Tupnij prawą nogą”.',
    careful: 'Stań obok dziecka, a nie naprzeciwko. Gdy stoicie twarzą do siebie, twoja lewa ręka jest po jego prawej stronie.',
  },
  'zerowka-polozenie/kartka': {
    blocks: [
      block('Rogi kartki', 'Kartka ma cztery rogi. Kot jest w lewym górnym rogu, pies w prawym górnym, jabłko w lewym dolnym, a gwiazdka w prawym dolnym.', fig(cornersPicture(['cat', 'dog', 'apple', 'star']))),
      block('Chodzenie po kratkach', 'Zacznij od fioletowego pola. Idź jedno pole w prawo, a potem jedno pole w dół. Trafisz na zielone pole.', fig(gridPicture(items('apple', 'cat', 'ball', 'fish', 'star', 'dog', 'car', 'leaf', 'pear'), 0, 4))),
    ],
    play: 'Dyktuj, a dziecko rysuje: „Narysuj słońce w prawym górnym rogu. Na dole narysuj trawę”.',
    careful: '„Góra” kartki leżącej na stole to brzeg dalej od dziecka. Na początek powieś kartkę na ścianie, żeby góra była naprawdę wyżej.',
  },
  'zerowka-polozenie/polozenie-obiektow': {
    blocks: [
      block('Na, pod, obok', 'Miś może być w różnych miejscach przy tym samym stole.', fig(table('bear', 'na stole'), 'na stole'), fig(table('bear', 'pod stołem'), 'pod stołem'), fig(table('bear', 'obok stołu'), 'obok stołu')),
      block('W, przed, za', 'Kiedy miś stoi przed pudełkiem, zasłania kawałek pudełka. Kiedy stoi za pudełkiem, pudełko zasłania kawałek misia.', fig(box('bear', 'w pudełku'), 'w pudełku'), fig(box('bear', 'przed pudełkiem'), 'przed pudełkiem'), fig(box('bear', 'za pudełkiem'), 'za pudełkiem')),
      block('Między', 'Jabłko jest między kotem a psem. Z jednej strony ma kota, a z drugiej psa.', fig(line5(items('cat', 'apple', 'dog')))),
    ],
    play: 'Schowaj maskotkę, a dziecko szuka jej według wskazówek: „Jest pod czymś”, „Jest obok lampy”. Potem zamiana.',
  },
  'zerowka-polozenie/nad-pod-przed-za': {
    blocks: [
      block('Nad i pod', '„Nad” znaczy wyżej, a „pod” znaczy niżej. Piłka jest nad gwiazdką i pod kotem.', fig(shelf(items('cat', 'ball', 'star')))),
      block('Przed i za', 'Zwierzęta idą do domu. Początek kolejki jest tam, gdzie dom. Kot idzie przed psem, a żaba idzie za psem.', fig(queue(items('frog', 'dog', 'cat'), true))),
    ],
    play: 'Ustawcie maskotki w kolejkę do sklepu. Pytaj: „Kto stoi przed misiem?”, „Kto stoi za królikiem?”. Potem odwróćcie kolejkę w drugą stronę.',
    careful: 'W kolejce „przed” zależy od tego, dokąd idą zwierzęta. Najpierw zapytaj: „Gdzie jest dom?”.',
  },

  // ---- Porównywanie ----
  'zerowka-porownywanie/wiekszy-mniejszy': {
    blocks: [
      block('Większy i mniejszy', 'Większa rzecz zajmuje więcej miejsca.', fig(rows(['ball'], { size: 100 }), 'większa'), fig(rows(['ball'], { size: 46 }), 'mniejsza')),
      block('Więcej i mniej', '„Więcej” mówi o tym, ile jest rzeczy, a nie jakie są duże. Małych piłek jest 5, a dużych są 2. Małych jest więcej.', fig(rows(repeat('ball', 5), { size: 28 }), '5'), fig(rows(repeat('ball', 2), { size: 70 }), '2')),
    ],
    play: 'Połóż 3 duże i 5 małych łyżek. Zapytaj: „Których jest więcej?”. Policzcie razem.',
  },
  'zerowka-porownywanie/tyle-samo': {
    blocks: [
      block('Łącz w pary', 'Połącz każdą rzecz z góry z jedną rzeczą z dołu. Jeśli nic nie zostaje bez pary, jest tyle samo.', fig(twoRows(itemById('rabbit'), 4, itemById('leaf'), 4, [56, 56], true), 'tyle samo')),
      block('Ktoś bez pary', 'Jeden królik nie ma listka. Królików jest więcej, a listków mniej.', fig(twoRows(itemById('rabbit'), 4, itemById('leaf'), 3, [56, 56], true))),
    ],
    play: 'Ułóżcie dwa równe rzędy po 5 monet. Potem rozsuń jeden rząd i zapytaj: „A teraz gdzie jest więcej?”.',
    careful: 'Wiele dzieci mówi, że w dłuższym rzędzie jest więcej, nawet gdy widziały, że monety tylko się rozsunęły. To się zmienia z wiekiem, u wielu dzieci około 6 lat. Nie tłumacz na siłę, tylko połączcie rzędy w pary.',
  },
  'zerowka-porownywanie/dwie-cechy': {
    blocks: [
      block('Kolor i kształt', 'Najpierw patrz na kolor, potem na kształt. To są niebieskie koła: zgadza się i kolor, i kształt.', fig(shape('circle', 'blue')), fig(shape('circle', 'blue'))),
      block('Tabelka', 'W jednym rzędzie wszystko ma ten sam kolor. W jednej kolumnie wszystko ma ten sam kształt.', fig(sortTable(['#DC2626', '#2563EB'], ['circle', 'square', 'triangle']))),
    ],
    play: 'Poproś: „Przynieś klocek, który jest czerwony i długi”. Potem dziecko wymyśla zagadkę dla ciebie.',
  },
  'zerowka-porownywanie/dlugosc': {
    blocks: [
      block('Mierzenie klockami', 'Układaj klocki jeden przy drugim, bez przerw, od początku do końca ołówka. Ten ołówek ma długość 5 klocków.', fig(measured(5, 'blue', true))),
      block('Skąd zaczynasz', 'Czerwony ołówek kończy się dalej, ale zaczyna się też dalej. Policz kratki: niebieski ma 6, a czerwony 5. Dłuższy jest niebieski.', fig(shifted([0, 6, 'blue'], [4, 5, 'red']))),
    ],
    play: 'Zmierzcie stół łyżkami ułożonymi jedna za drugą, a potem dłuższymi drewnianymi. Drewnianych wyjdzie mniej, choć stół jest ten sam.',
    careful: 'Przy mierzeniu łatwo zostawić przerwy między klockami albo zacząć nie od brzegu. Wtedy wynik wychodzi zły.',
  },
  'zerowka-porownywanie/ciezszy-lzejszy': {
    blocks: [
      block('Huśtawka', 'Cięższa strona idzie w dół, a lżejsza w górę. Tutaj cięższe jest jabłko, bo jest niżej.', fig(seesaw('apple', 'ball', -1))),
      block('Tyle samo', 'Kiedy huśtawka stoi równo, po obu stronach jest tak samo ciężko.', fig(seesaw('pear', 'apple', 0))),
    ],
    play: 'Zróbcie wagę z wieszaka na ubrania i dwóch torebek. Wkładajcie do nich różne rzeczy i zgadujcie, która torebka pójdzie w dół.',
    careful: 'Duża rzecz nie zawsze jest cięższa. Dajcie do porównania duży balon i małą puszkę.',
  },
  'zerowka-porownywanie/wazenie': {
    blocks: [
      block('Waga i klocki', 'Dokładaj klocki, aż waga stanie równo. Gruszka waży tyle, co 4 klocki.', fig(balance('pear', 4))),
      block('Co jest cięższe', 'Jabłko waży 6 klocków, a gruszka 4 klocki. Jabłko jest cięższe, bo trzeba było położyć więcej klocków.', fig(balance('apple', 6)), fig(balance('pear', 4))),
    ],
    play: 'Przy gotowaniu pokaż dziecku wagę kuchenną. Kładźcie po jednym jabłku i patrzcie, jak liczba rośnie.',
  },

  // ---- Figury ----
  'zerowka-figury/kwadraciki': {
    blocks: [
      block('Figura z kwadracików', 'Ta figura jest ułożona z 5 jednakowych kwadracików. Licz je rząd po rzędzie.', fig(tiles([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], 'violet', 44))),
      block('Pasująca część', 'Policz puste kratki i popatrz, jak są ułożone. Pomarańczowa część ma ten sam kształt, więc pasuje.', fig(tiles([[0, 0], [1, 0], [2, 0], [0, 1]], 'blue', 44, { cols: 3, rowCount: 2, ghost: [[1, 1], [2, 1]] })), fig(tiles([[0, 0], [1, 0]], 'orange', 44))),
    ],
    play: 'Ułóżcie z klocków prostokąt, zabierz z niego kilka klocków, a dziecko niech uzupełni dziurę.',
  },
  'zerowka-figury/figury-plaskie': {
    blocks: [
      block('Cztery figury', 'Trójkąt ma 3 boki i 3 rogi. Kwadrat i prostokąt mają po 4 boki i 4 rogi, a w kwadracie wszystkie boki są równe. Koło nie ma rogów.', fig(shape('triangle', 'green'), 'trójkąt'), fig(shape('square', 'red'), 'kwadrat'), fig(shape('rect', 'blue'), 'prostokąt'), fig(shape('circle', 'orange'), 'koło')),
      block('Obrócone figury', 'To wszystko są trójkąty. Policz boki: każdy ma trzy.', fig(shape('triangle', 'green', { turn: 30 })), fig(shape('triangle', 'violet', { variant: 1, turn: 75 })), fig(shape('triangle', 'red', { variant: 2, turn: 340 }))),
    ],
    play: 'Szukajcie figur w domu: okno, talerz, kafelek, znak drogowy. Kto znajdzie więcej prostokątów?',
    careful: 'Kwadrat też jest prostokątem, tylko takim, który ma wszystkie boki równe. Gdy dziecko powie na kwadrat „prostokąt”, ma rację. W zadaniach nie ma takich podchwytliwych pytań.',
  },
  'zerowka-figury/ukladanki': {
    blocks: [
      block('Obrazek z figur', 'Ten domek jest z dwóch kwadratów, jednego trójkąta i jednego prostokąta.', fig(drawParts([{ kind: 'square', x: 30, y: 80, w: 100, h: 100, color: 'yellow' }, { kind: 'triangle', x: 16, y: 18, w: 128, h: 62, color: 'red' }, { kind: 'rect', x: 40, y: 124, w: 26, h: 56, color: 'orange' }, { kind: 'square', x: 88, y: 98, w: 28, h: 28, color: 'blue' }], 160))),
      block('Z części powstaje nowa figura', 'Zsuń dwa trójkąty najdłuższymi bokami. Powstaje kwadrat.', fig(joinPicture(0, ['red', 'blue'], 0)), fig(joinPicture(0, ['red', 'blue'], 0, 0))),
    ],
    play: 'Wytnijcie z papieru kilka trójkątów, kwadratów i kół. Ułóżcie z nich rakietę, rybę albo robota.',
  },
  'zerowka-figury/figury-przestrzenne': {
    blocks: [
      block('Bryły', 'Koło narysujesz na kartce, a kulę możesz wziąć do ręki. Figury, które można wziąć do ręki, to bryły.', fig(solid('sphere', 'red'), 'kula'), fig(solid('cube', 'blue'), 'sześcian'), fig(solid('cuboid', 'green'), 'prostopadłościan'), fig(solid('cylinder', 'violet'), 'walec'), fig(solid('cone', 'orange'), 'stożek')),
      block('Co się toczy', 'Kula toczy się w każdą stronę. Walec i stożek toczą się, kiedy położysz je na boku. Sześcian i prostopadłościan mają same płaskie ściany, więc się nie toczą.', fig(solid('sphere', 'red')), fig(solid('cylinder', 'violet'))),
    ],
    play: 'Zbierzcie piłkę, puszkę, pudełko i kostkę do gry. Zgadujcie, co się potoczy po pochylonej desce, a potem sprawdźcie.',
  },
  'zerowka-figury/wzory': {
    blocks: [
      block('Kawałek, który się powtarza', 'Mów na głos: jabłko, gruszka, jabłko, gruszka. Powtarza się kawałek „jabłko, gruszka”, więc dalej będzie jabłko.', fig(rows(['apple', 'pear', 'apple', 'pear'], { perRow: 4 }))),
      block('Dłuższy kawałek', 'Tu powtarza się „kwiatek, kwiatek, listek”. Po listku znowu jest kwiatek.', fig(rows(['flower', 'flower', 'leaf', 'flower', 'flower', 'leaf'], { perRow: 6, size: 44 }))),
    ],
    play: 'Ułóżcie wzór ze sztućców: łyżka, widelec, łyżka, widelec. Albo wyklaszczcie: klaśnij, tupnij, klaśnij, tupnij.',
  },
  'zerowka-figury/symetria': {
    blocks: [
      block('Dwie takie same połowy', 'Motyl ma po obu stronach takie same skrzydła, jak odbicie w lustrze. Mówimy, że jest symetryczny.', fig(butterfly([0, 2, 3], [0, 2, 3], 'orange'))),
      block('Składanie na pół', 'Złóż kartkę wzdłuż czerwonej linii. Kolorowe pola z jednej strony trafią dokładnie na pola z drugiej strony.', fig(pattern([...MIRRORED, ...MIRRORED.map(([x, y]): Cell => [5 - x, y])], 6, 4, 'violet', { axis: true, size: 34 }))),
    ],
    play: 'Namalujcie farbą kropki na jednej połowie kartki, złóżcie ją na pół i rozłóżcie. Powstanie motyl.',
  },

  // ---- Cyfry ----
  'zerowka-cyfry/cyfry-1-2-3': { blocks: [digitsBlock([1, 2, 3], 'apple'), writeBlock([1, 2, 3])], play: 'Piszcie cyfry palcem na tacy z kaszą albo mąką. Pomyłkę wystarczy wyrównać ręką.', careful: MIRROR },
  'zerowka-cyfry/cyfry-4-5': { blocks: [digitsBlock([4, 5], 'fish'), writeBlock([4, 5], ' Kiedy dojdziesz do końca, zacznij drugi ruch od kropki z dwójką.')], play: 'Schowaj pod kubkiem 4 albo 5 klocków. Dziecko liczy je i pisze cyfrę na karteczce.', careful: MIRROR },
  'zerowka-cyfry/cyfry-6-7': { blocks: [digitsBlock([6, 7], 'star'), writeBlock([6, 7], ' Siódemka ma jeszcze drugi ruch, małą kreskę od kropki z dwójką.')], play: 'Szukajcie szóstek i siódemek na tablicach rejestracyjnych podczas spaceru.', careful: MIRROR },
  'zerowka-cyfry/porzadkowe-do-7': {
    blocks: [
      block('Które miejsce', 'Licz od chorągiewki: pierwsze, drugie, trzecie, czwarte, piąte. Kot jest na trzecim miejscu.', fig(lineUp(items('dog', 'ball', 'cat', 'apple', 'fish'), false, true))),
      block('Skąd liczysz', 'Teraz chorągiewka stoi po prawej stronie, więc liczysz od prawej. Pies jest na piątym miejscu, choć nikt się nie przesunął.', fig(lineUp(items('dog', 'ball', 'cat', 'apple', 'fish'), true, true))),
    ],
    play: 'Zróbcie wyścig samochodzików. Dziecko mówi, który dojechał pierwszy, drugi i trzeci.',
    careful: '„Trzy” i „trzeci” to co innego. Trzy koty to cały rząd kotów, a trzeci kot to tylko jeden z nich.',
  },
  'zerowka-cyfry/cyfry-8-9-0': {
    blocks: [digitsBlock([8, 9], 'cube'), block('Zero', 'Na talerzu nie ma nic. Piszesz wtedy 0 i czytasz „zero”.', fig(digit(0, { size: 90 })), fig(plate('cube', 0, 0.6))), writeBlock([8, 9, 0])],
    play: 'Odliczajcie do startu rakiety: 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, start!',
    careful: `Szóstka i dziewiątka łatwo się mylą, bo to ten sam kształt odwrócony do góry nogami. Szóstka ma brzuszek na dole, a dziewiątka na górze. ${MIRROR}`,
  },
  'zerowka-cyfry/liczba-10': {
    blocks: [
      block('Dziesięć', 'Tyle masz palców u obu rąk. Liczbę 10 zapisujesz dwiema cyframi: 1 i 0.', fig(frame(10, 10))),
      block('Liczby po kolei', 'Następna liczba jest o jeden większa, a poprzednia o jeden mniejsza. Po 6 jest 7, a przed 6 jest 5.', fig(boxes([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], { width: 42, size: 22, mark: 6 }))),
    ],
    play: 'Napiszcie liczby od 0 do 10 na kartkach i pomieszajcie je. Dziecko układa je po kolei. Potem schowaj jedną i niech zgadnie, której brakuje.',
  },
  'zerowka-cyfry/porzadkowe-do-10': {
    blocks: [
      block('Dłuższy rząd', 'Po siódmym miejscu jest ósme, dziewiąte i dziesiąte. Na dziesiątym miejscu jest samochód.', fig(lineUp(items('cat', 'dog', 'bear', 'frog', 'pig', 'duck', 'mouse', 'ball', 'star', 'car'), false, true))),
      block('Najpierw szukaj początku', 'Zanim zaczniesz liczyć, popatrz, gdzie stoi chorągiewka. Tam jest pierwsze miejsce.', fig(lineUp(items('apple', 'leaf', 'fish', 'lion'), true, true))),
    ],
    play: 'Ustawcie 10 zabawek w rzędzie. Dajcie polecenie: „Przynieś ósmą”. Za drugim razem liczcie od drugiego końca.',
  },
  'zerowka-cyfry/liczby-wokol-nas': {
    blocks: [
      block('Liczba jako numer', 'Numer na autobusie mówi, którym autobusem jedziesz. Nie mówi, ile jest autobusów.', fig(bus(7, 170))),
      block('Liczba mówi, ile', 'Na torcie jest 6 świeczek, więc ktoś kończy 6 lat.', fig(cake(6, 170))),
    ],
    play: 'Na spacerze szukajcie liczb: na domach, autobusach, w sklepie i na zegarze. Rozmawiajcie, po co tam są.',
  },

  // ---- Działania ----
  'zerowka-dzialania/dodawanie': {
    blocks: [
      block('Znak plus', 'Są 3 jabłka i jeszcze 2 jabłka. Razem jest 5. Zapisujesz to tak: 3 + 2 = 5. Znak = czytasz „równa się”.', fig(twoGroups('apple', 3, 2))),
      block('Licz dalej', 'Nie musisz liczyć wszystkiego od początku. Powiedz „cztery” i licz dalej: pięć, sześć, siedem. 4 + 3 = 7.', fig(twoGroups('star', 4, 3))),
    ],
    play: 'Rzucajcie dwiema kostkami i dodawajcie oczka. Na początek wybierzcie rzuty, w których razem wychodzi najwyżej 10.',
  },
  'zerowka-dzialania/pieniadze': {
    blocks: [
      block('Monety i banknoty', 'Liczba na monecie mówi, ile jest warta. Monety są okrągłe, a banknoty prostokątne.', fig(coins([1, 2, 5])), fig(coins([10, 20]))),
      block('Licz złotówki', 'Tu są 3 monety, ale złotówek jest więcej. Licz od największej: 5, 7, 8. Razem 8 zł.', fig(coins([5, 2, 1]))),
    ],
    play: 'Bawcie się w sklep. Naklejcie na zabawki ceny do 10 zł i płaćcie prawdziwymi monetami.',
    careful: 'Dzieci często liczą monety, a nie złotówki. Zamień razem z dzieckiem monetę 5 zł na pięć monet po 1 zł, żeby było widać, że to tyle samo. Rysunki na tej stronie są uproszczone, więc pokaż też prawdziwe pieniądze.',
  },
  'zerowka-dzialania/zabieranie': {
    blocks: [
      block('Znak minus', 'Było 6 piłek. Ktoś zabrał 2. Zostały 4. Zapisujesz to tak: 6 − 2 = 4.', fig(takeAway('ball', 6, 2))),
      block('Kiedy odejmujesz', 'Odejmujesz, kiedy czegoś ubywa: oddajesz, gubisz albo zjadasz. Na końcu liczysz to, co zostało.', fig(takeAway('pear', 5, 3))),
    ],
    play: 'Przy podwieczorku: „Masz 5 winogron. Zjedz 2. Ile zostało?”. Potem zapiszcie to razem na kartce.',
  },
  'zerowka-dzialania/skreslanie': {
    blocks: [
      block('Skreślaj zamiast zabierać', 'Na obrazku nie da się niczego zabrać, więc skreślasz. Było 7 klocków, 3 są skreślone, zostały 4. 7 − 3 = 4.', fig(rows(repeat('cube', 7), { crossed: 3 }))),
    ],
    play: 'Narysujcie 8 kółek. Rzućcie kostką i skreślcie tyle kółek, ile wypadło oczek. Ile zostało?',
    careful: 'Pierwsza liczba w odejmowaniu to wszystkie rzeczy razem ze skreślonymi. Niektóre dzieci liczą tylko te bez skreślenia i piszą 4 − 3.',
  },
  'zerowka-dzialania/dodawanie-odejmowanie': {
    blocks: [
      block('Kiedy plus, a kiedy minus', 'Kiedy rzeczy przybywa, dodajesz. Kiedy ubywa, odejmujesz.', fig(twoGroups('balloon', 4, 2), '4 + 2 = 6'), fig(takeAway('balloon', 6, 2), '6 − 2 = 4')),
      block('Sprawdzanie', 'Popatrz na obrazki wyżej. Do 4 dokładasz 2 i masz 6. Kiedy potem zabierzesz te 2, znowu masz 4.', fig(boxes([4, '+', 2, '=', 6])), fig(boxes([6, '−', 2, '=', 4]))),
    ],
    play: 'Opowiadaj krótkie historyjki: „W autobusie jechało 5 osób. 2 wysiadły”. Dziecko pokazuje palcami plus albo minus i mówi wynik.',
  },

  // ---- Kalendarz ----
  'zerowka-kalendarz/pory-dnia': {
    blocks: [
      block('Jeden dzień', 'Rano wstajesz i jesz śniadanie. W południe słońce jest najwyżej. Wieczorem słońce zachodzi i jesz kolację. W nocy śpisz.', fig(sky('rano'), 'rano'), fig(sky('w południe'), 'w południe'), fig(sky('wieczorem'), 'wieczorem'), fig(sky('w nocy'), 'w nocy')),
    ],
    play: 'Przed snem opowiedzcie sobie dzień po kolei: co było rano, co w południe, a co wieczorem.',
  },
  'zerowka-kalendarz/wczoraj-dzisiaj-jutro': {
    blocks: [
      block('Trzy dni obok siebie', 'Wczoraj to dzień, który już był. Dzisiaj trwa teraz. Jutro będzie po nocy. Jeśli dzisiaj jest środa, to wczoraj był wtorek, a jutro będzie czwartek.', fig(boxes(['wtorek', 'środa', 'czwartek'], { width: 112, size: 18, mark: 1 }))),
    ],
    play: 'Codziennie przy śniadaniu: „Jaki dzień jest dzisiaj? Jaki był wczoraj? Co robimy jutro?”.',
    careful: 'Dzieci mówią czasem „wczoraj” o wszystkim, co już było, nawet tydzień temu. Dopowiedz wtedy spokojnie: „To było w sobotę, kilka dni temu”.',
  },
  'zerowka-kalendarz/dni-tygodnia': {
    blocks: [
      block('Siedem dni', 'Tydzień zaczyna się w poniedziałek i ma 7 dni. Sobota i niedziela to weekend. Po niedzieli znowu jest poniedziałek.', fig(week())),
    ],
    play: 'Narysujcie 7 okienek i w każdym jedną rzecz, która dzieje się tego dnia, na przykład basen we wtorek. Codziennie przesuwajcie na nich spinacz.',
  },
  'zerowka-kalendarz/pory-roku': {
    blocks: [
      block('Cztery pory roku', 'Wiosną drzewa kwitną. Latem jest najcieplej. Jesienią spadają liście. Zimą drzewa nie mają liści i może padać śnieg. Po zimie znowu przychodzi wiosna.', ...SEASONS.map((name) => fig(season(name), name))),
    ],
    play: 'Wybierzcie jedno drzewo w okolicy i róbcie mu zdjęcie raz w miesiącu. Po roku ułóżcie zdjęcia po kolei.',
  },
  'zerowka-kalendarz/miesiace': {
    blocks: [
      block('Dwanaście miesięcy', 'Rok ma 12 miesięcy. Zaczyna się w styczniu, a kończy w grudniu. Po grudniu zaczyna się nowy rok i znowu jest styczeń.', fig(year())),
    ],
    play: 'Zaznaczcie w kalendarzu urodziny całej rodziny. Policzcie, ile miesięcy zostało do najbliższych.',
    careful: 'Nazw jest dużo, więc nie trzeba umieć wszystkich od razu. Zacznijcie od miesiąca urodzin dziecka i miesięcy tuż obok.',
  },

  // ---- Gry ----
  'zerowka-gry/planszowki': {
    blocks: [
      block('Kostka', 'Kropki na kostce to oczka. Po pewnym czasie poznasz liczbę oczek od razu, bez liczenia.', fig(dice([1, 2, 3], 64)), fig(dice([4, 5, 6], 64))),
      block('Pionek', 'Pionek stoi na polu 3, a na kostce wypadło 4. Pola, na którym stoisz, nie liczysz. Idziesz: 4, 5, 6, 7.', fig(board(3, 12, 7)), fig(dice([4], 64))),
    ],
    play: 'Zagrajcie w dowolną grę z kostką i pionkami. Dziecko samo liczy oczka i przesuwa pionek.',
    careful: 'Dzieci często liczą „jeden” na polu, na którym pionek już stoi. Wtedy pionek zatrzymuje się o jedno pole za wcześnie.',
  },
  'zerowka-gry/domino': {
    blocks: [
      block('Dwie połówki', 'Kostka domina ma dwie połówki z oczkami. Pusta połówka znaczy 0. Na tej kostce jest 3 i 2, razem 5.', fig(domino(3, 2, 80))),
      block('Dokładanie', 'Obok siebie muszą leżeć takie same połówki. Tutaj 4 leży obok 4, a 1 obok 1.', fig(dominoChain([[2, 4], [4, 1], [1, 3]], 46))),
    ],
    play: 'Zagrajcie w domino na podłodze. Przy każdym ruchu dziecko mówi, ile oczek do siebie pasuje.',
  },
  'zerowka-gry/spostrzegawczosc': {
    blocks: [
      block('Patrz po kolei', 'Nie skacz wzrokiem po całym obrazku. Zacznij od lewej i sprawdzaj jeden po drugim. Tutaj trzeci obrazek jest inny.', fig(rows(['duck', 'duck', 'frog', 'duck', 'duck']))),
    ],
    play: 'Połóż na stole 6 rzeczy. Dziecko zamyka oczy, a ty chowasz jedną. Czego brakuje?',
  },
};
