// Działy „Zerówki”: lista lekcji. Treść stron: zerowka-tresc.ts, zadania: src/generators/zerowka/.
import type { Lesson, Topic } from './topics';

type Row = [slug: string, title: string, description: string];

function unit(id: string, title: string, order: number, description: string, rows: Row[]): Topic {
  const lessons = rows.map(([slug, name, about], index): Lesson => {
    const type = `zerowka-${id}-l${index + 1}`;
    return { number: index + 1, slug, title: name, description: about, ready: true, pictureLevels: [`${type}-1`, `${type}-2`, `${type}-3`] };
  });
  return { slug: `zerowka-${id}`, title, grades: 'Zerówka', section: title, order, description, lessons };
}

export const kidTopics: Topic[] = [
  unit('liczenie', 'Liczenie', 1, '6 lekcji: ile jest rzeczy, do 20', [
    ['do-6', 'Przeliczanie w zakresie 6', 'ile jest rzeczy w rzędzie i rozrzuconych'],
    ['do-10', 'Przeliczanie w zakresie 10', 'liczenie większych grup'],
    ['skladniki-5-i-10', 'Rozkład liczb 5 i 10 na składniki', 'ile brakuje do 5 i do 10'],
    ['ponad-5', 'Ile to jest ponad 5', '6 to 5 i 1, 7 to 5 i 2'],
    ['piatkami', 'Zliczanie piątkami', '5, 10, 15, 20'],
    ['do-20', 'Przeliczanie w zakresie 20', 'dziesięć i jeszcze kilka'],
  ]),
  unit('polozenie', 'Położenie i kierunki', 2, '4 lekcje: lewo, prawo, nad, pod, przed, za', [
    ['lewa-i-prawa', 'Strona lewa i prawa', 'lewa i prawa ręka, strzałki'],
    ['kartka', 'Orientacja na kartce papieru', 'góra, dół, rogi kartki, kratki'],
    ['polozenie-obiektow', 'Położenie obiektów względem innych obiektów', 'na, w, obok, między'],
    ['nad-pod-przed-za', 'Nad i pod, przed i za', 'półki i kolejka'],
  ]),
  unit('porownywanie', 'Porównywanie i mierzenie', 3, '6 lekcji: więcej, mniej, dłuższy, cięższy', [
    ['wiekszy-mniejszy', 'Większy i mniejszy, więcej i mniej', 'wielkość i liczba to co innego'],
    ['tyle-samo', 'Więcej, mniej, tyle samo', 'łączenie w pary'],
    ['dwie-cechy', 'Sortowanie według dwóch cech', 'kolor i kształt naraz'],
    ['dlugosc', 'Jak możemy mierzyć długość', 'mierzenie klockami'],
    ['ciezszy-lzejszy', 'Cięższy i lżejszy', 'huśtawka'],
    ['wazenie', 'Jak możemy ważyć', 'waga i klocki'],
  ]),
  unit('figury', 'Figury', 4, '6 lekcji: koło, kwadrat, kula, wzory', [
    ['kwadraciki', 'Układanki z kwadracików', 'ile kwadracików, która część pasuje'],
    ['figury-plaskie', 'Koła, kwadraty, prostokąty i trójkąty', 'boki i rogi'],
    ['ukladanki', 'Układanki z figur geometrycznych', 'domek, zamek i łódka z figur'],
    ['figury-przestrzenne', 'Figury przestrzenne', 'kula, sześcian, walec, stożek'],
    ['wzory', 'Powtarzalne wzory: co będzie dalej?', 'kawałek, który się powtarza'],
    ['symetria', 'Symetria w przyrodzie', 'dwie takie same połowy'],
  ]),
  unit('cyfry', 'Cyfry i liczby do 10', 5, '8 lekcji: cyfry od 0 do 9 i liczba 10', [
    ['cyfry-1-2-3', 'Cyfry 1, 2 i 3', 'jak wyglądają i jak je pisać'],
    ['cyfry-4-5', 'Cyfry 4 i 5', 'jak wyglądają i jak je pisać'],
    ['cyfry-6-7', 'Cyfry 6 i 7', 'jak wyglądają i jak je pisać'],
    ['porzadkowe-do-7', 'Liczby porządkowe od 1 do 7', 'pierwszy, drugi, trzeci'],
    ['cyfry-8-9-0', 'Cyfry 8, 9 i 0', 'jak wyglądają i co znaczy zero'],
    ['liczba-10', 'Liczba 10. Liczby od 0 do 10', 'kolejność liczb, o jeden więcej i mniej'],
    ['porzadkowe-do-10', 'Liczby porządkowe od 1 do 10', 'które miejsce w dłuższym rzędzie'],
    ['liczby-wokol-nas', 'Liczby wokół nas', 'autobus, tort, numer domu'],
  ]),
  unit('dzialania', 'Pierwsze działania', 6, '5 lekcji: dodawanie i odejmowanie do 10, pieniądze', [
    ['dodawanie', 'Znak +. Dodawanie w zakresie 10', 'dokładanie i liczenie razem'],
    ['pieniadze', 'Banknoty i monety. Obliczenia pieniężne', 'ile to złotych, czym zapłacić'],
    ['zabieranie', 'Znak −. Odejmowanie przez zabieranie', 'ile zostaje'],
    ['skreslanie', 'Odejmowanie przez skreślanie', 'odejmowanie na obrazku'],
    ['dodawanie-odejmowanie', 'Dodawanie i odejmowanie w zakresie 10', 'kiedy +, a kiedy −'],
  ]),
  unit('kalendarz', 'Kalendarz i czas', 7, '5 lekcji: pory dnia, dni, pory roku, miesiące', [
    ['pory-dnia', 'Rano, w południe, wieczorem', 'co robimy o której porze'],
    ['wczoraj-dzisiaj-jutro', 'Wczoraj, dzisiaj, jutro', 'dzień przed i dzień po'],
    ['dni-tygodnia', 'Dni tygodnia', 'kolejność siedmiu dni'],
    ['pory-roku', 'Pory roku', 'wiosna, lato, jesień, zima'],
    ['miesiace', 'Miesiące', 'kolejność dwunastu miesięcy'],
  ]),
  unit('gry', 'Gry i spostrzegawczość', 8, '3 lekcje: planszówki, domino, znajdź różnicę', [
    ['planszowki', 'Gry planszowe', 'kostka i pionek'],
    ['domino', 'Domino', 'dopasowywanie połówek'],
    ['spostrzegawczosc', 'Ćwiczenia na spostrzegawczość i koncentrację', 'co tu nie pasuje, czego brakuje'],
  ]),
];
