// Spis materiału w blokach klas, jak w podstawie programowej. Źródła i zasady: docs/spis-klas.md.
// `lessons` to same tytuły (bez stron). Dział z `topic` ma gotowe ćwiczenia, opisane w topics.ts.

export type BlockId = 'zerowka' | 'klasy-1-3' | 'klasy-4-6' | 'klasy-7-8';
export interface Unit { title: string; topic?: string; lessons: string[] }
export interface Block { id: BlockId; title: string; units: Unit[] }

const REVIEW = 'Powtórzenie';

export const curriculum: Block[] = [
  { id: 'zerowka', title: 'Zerówka', units: [
    { title: 'Liczenie', lessons: ['Przeliczanie w zakresie 6', 'Przeliczanie w zakresie 10', 'Rozkład liczb 5 i 10 na składniki', 'Ile to jest ponad 5', 'Zliczanie piątkami', 'Przeliczanie w zakresie 20'] },
    { title: 'Położenie i kierunki', lessons: ['Strona lewa i prawa', 'Orientacja na kartce papieru', 'Położenie obiektów względem innych obiektów', 'Nad i pod, przed i za'] },
    { title: 'Porównywanie i mierzenie', lessons: ['Większy i mniejszy, więcej i mniej', 'Więcej, mniej, tyle samo', 'Sortowanie według dwóch cech', 'Jak możemy mierzyć długość', 'Cięższy i lżejszy', 'Jak możemy ważyć'] },
    { title: 'Figury', lessons: ['Układanki z kwadracików', 'Koła, kwadraty, prostokąty i trójkąty', 'Układanki z figur geometrycznych', 'Figury przestrzenne', 'Powtarzalne wzory: co będzie dalej?', 'Symetria w przyrodzie'] },
    { title: 'Cyfry i liczby do 10', lessons: ['Cyfry 1, 2 i 3', 'Cyfry 4 i 5', 'Cyfry 6 i 7', 'Liczby porządkowe od 1 do 7', 'Cyfry 8, 9 i 0', 'Liczba 10. Liczby od 0 do 10', 'Liczby porządkowe od 1 do 10', 'Liczby wokół nas'] },
    { title: 'Pierwsze działania', lessons: ['Znak +. Dodawanie w zakresie 10', 'Banknoty i monety. Obliczenia pieniężne', 'Znak −. Odejmowanie przez zabieranie', 'Odejmowanie przez skreślanie', 'Dodawanie i odejmowanie w zakresie 10'] },
    { title: 'Kalendarz i czas', lessons: ['Rano, w południe, wieczorem', 'Wczoraj, dzisiaj, jutro', 'Dni tygodnia', 'Pory roku', 'Miesiące'] },
    { title: 'Gry i spostrzegawczość', lessons: ['Gry planszowe', 'Domino', 'Ćwiczenia na spostrzegawczość i koncentrację'] },
  ] },
  { id: 'klasy-1-3', title: 'Klasy 1–3', units: [
    { title: 'Położenie i kierunki', lessons: ['Wzajemne położenie obiektów', 'Lewa i prawa strona własnego ciała', 'Lewa i prawa strona u innych osób', 'Lewa, prawa, góra, dół na kartce papieru', 'Pion, poziom, skos', 'Obiekty widziane z bliska i z daleka', 'Widok z góry. Plan miasta', 'Strony świata: północ, południe, wschód, zachód'] },
    { title: 'Liczby od 0 do 10', lessons: ['Liczymy do 10', 'Czytanie i pisanie liczb od 0 do 10', 'Liczby porządkowe', 'Więcej, mniej, tyle samo', 'Porównywanie liczb', 'Rozkłady liczb na składniki', 'Klasyfikacja obiektów', REVIEW] },
    { title: 'Dodawanie i odejmowanie do 10', lessons: ['Dodawanie. Suma liczb', 'Przemienność dodawania', 'Odejmowanie. Różnica liczb', 'Związek dodawania i odejmowania', 'Działania z okienkiem, np. 5 + ☐ = 7', 'O 1 więcej, o 2 mniej', REVIEW] },
    { title: 'Liczby do 20 i do 100', lessons: ['Liczymy do 20', 'Czytanie i pisanie liczb do 20', 'Liczymy do 100', 'Czytanie i pisanie liczb do 100', 'Cyfra a liczba. Liczby dwucyfrowe', 'Liczby parzyste i nieparzyste', 'Porównywanie liczb do 100', REVIEW] },
    { title: 'Dodawanie i odejmowanie do 100', lessons: ['Działania typu 12 + 5 i 19 − 5', 'Dodawanie do 20 z przekraczaniem progu', 'Odejmowanie do 20 z przekraczaniem progu', 'Działania typu 30 + 40 i 70 − 40', 'Działania typu 24 + 3 i 38 − 3', 'Działania typu 36 + 10 i 76 − 30', 'Działania typu 26 + 7 i 23 − 7', 'O ile więcej, o ile mniej', 'Dodawanie liczb dwucyfrowych', 'Odejmowanie liczb dwucyfrowych', REVIEW] },
    { title: 'Mnożenie i dzielenie', lessons: ['Wprowadzenie mnożenia', 'Przemienność mnożenia', 'Mnożenie przez 1, 2, 3 i 10', 'Mnożenie przez 4 i 5', 'Mnożenie przez 6 i 7', 'Mnożenie przez 8 i 9', 'Tabliczka mnożenia', 'Dzielenie przez podział', 'Dzielenie przez mieszczenie', 'Związek mnożenia i dzielenia', 'Dzielenie z resztą', 'Przykłady typu 4 · 20 i 5 · 30', 'Mnożenie liczb dwucyfrowych przez jednocyfrowe', 'Dzielenie liczb dwucyfrowych przez jednocyfrowe', REVIEW] },
    { title: 'Liczby do 1000 i większe', lessons: ['Liczby w zakresie 1000', 'Liczby wielocyfrowe', 'Oś liczbowa', 'Porównywanie dużych liczb', 'Liczby porządkowe w zakresie 1000', 'Dodawanie i odejmowanie z przekraczaniem 100', 'Przykłady typu 357 + 8 i 472 − 5', 'Dodawanie i odejmowanie setek i tysięcy', 'Dodawanie i odejmowanie dużych liczb', 'Mnożenie i dzielenie przez 10 i 100', REVIEW] },
    { title: 'Figury geometryczne', lessons: ['Koła, trójkąty, prostokąty i kwadraty', 'Mozaiki z figur', 'Figury z patyczków. Rytmy', 'Wielokąty', 'Kąt prosty', 'Symetria', 'Obwody figur', 'Obwody prostokątów i kwadratów', 'Powiększanie i pomniejszanie figur', REVIEW] },
    { title: 'Mierzenie długości', lessons: ['Wyższy i niższy, dłuższy i krótszy', 'Mierzenie różnymi miarkami', 'Centymetry', 'Milimetry', 'Długość odcinka', 'Metry', 'Kilometry', 'Zamiana jednostek długości', REVIEW] },
    { title: 'Ważenie, pojemność, temperatura', lessons: ['Ile tu wody? Litr', 'Ważenie. Kilogram', 'Dekagram', 'Gram', 'Tona', 'Zamiana jednostek masy', 'Odczytywanie temperatury', REVIEW] },
    { title: 'Kalendarz i czas', lessons: ['Pory dnia', 'Dni tygodnia', 'Miesiące', 'Ile dni mają miesiące? Ile dni ma rok?', 'Zapisujemy daty', 'Znaki rzymskie', 'Zegar elektroniczny', 'Zegar wskazówkowy', 'Godziny i minuty', 'Upływ czasu', 'Jednostki czasu: sekunda, minuta, kwadrans, godzina, doba', REVIEW] },
    { title: 'Pieniądze', lessons: ['Polskie monety i banknoty', 'Proste obliczenia pieniężne', 'Złote i grosze'] },
    { title: 'Zadania tekstowe i łamigłówki', lessons: ['Zadania tekstowe', 'Jak rysunek pomaga rozwiązać zadanie?', 'Zadania nietypowe', 'Zabawy liczbowe', 'Szyfry i kodowanie', 'Szachy', 'Zagadki'] },
  ] },
  { id: 'klasy-4-6', title: 'Klasy 4–6', units: [
    { title: 'Liczby naturalne', lessons: ['System dziesiątkowy', 'Porównywanie liczb naturalnych', 'Oś liczbowa', 'System rzymski', 'Zaokrąglanie liczb', REVIEW] },
    { title: 'Działania w pamięci', lessons: ['Dodawanie i odejmowanie w pamięci', 'O ile więcej, o ile mniej', 'Mnożenie i dzielenie w pamięci', 'Mnożenie i dzielenie przez 10, 100…', 'Ile razy więcej, ile razy mniej', 'Dzielenie z resztą', 'Rachunki pamięciowe na dużych liczbach', 'Kwadraty i sześciany liczb', 'Potęgowanie liczb', 'Szacowanie wyników działań', 'Czytanie tekstów. Analizowanie informacji', 'Zadania tekstowe', REVIEW] },
    { title: 'Kolejność działań', topic: 'kolejnosc-dzialan', lessons: [] },
    { title: 'Działania pisemne', lessons: ['Dodawanie pisemne', 'Odejmowanie pisemne', 'Mnożenie pisemne przez liczby jednocyfrowe', 'Mnożenie przez liczby z zerami na końcu', 'Mnożenie pisemne przez liczby wielocyfrowe', 'Dzielenie pisemne', 'Zadania tekstowe', REVIEW] },
    { title: 'Własności liczb naturalnych', lessons: ['Wielokrotności', 'Dzielniki', 'Cechy podzielności liczb', 'Liczby pierwsze i liczby złożone', 'Rozkład liczby na czynniki pierwsze', 'Obliczanie NWD i NWW', REVIEW] },
    { title: 'Ułamki', topic: 'ulamki', lessons: ['Ułamek jako iloraz', 'Ułamki i liczby mieszane na osi liczbowej', 'Ułamek liczby naturalnej', 'Wyrażenia dwumianowane, np. 2 m 5 cm = 2,05 m', 'Szacowanie wyników działań na ułamkach dziesiętnych', 'Rozwinięcia dziesiętne ułamków zwykłych'] },
    { title: 'Liczby ujemne', lessons: ['Liczby ujemne', 'Porównywanie liczb dodatnich i ujemnych', 'Dodawanie liczb całkowitych', 'Odejmowanie liczb całkowitych', 'Mnożenie i dzielenie liczb całkowitych', 'Ułamki ujemne', REVIEW] },
    { title: 'Procenty', lessons: ['Procenty i ułamki', 'Diagramy procentowe', 'Obliczenia procentowe', REVIEW] },
    { title: 'Proste, kąty, okręgi', lessons: ['Proste, półproste, odcinki', 'Proste prostopadłe i proste równoległe', 'Mierzenie długości', 'Kąty', 'Mierzenie kątów', 'Kąty przyległe, kąty wierzchołkowe. Kąty utworzone przez trzy proste', 'Koła i okręgi', 'Oś symetrii figury', REVIEW] },
    { title: 'Wielokąty', lessons: ['Wielokąty', 'Rodzaje trójkątów', 'Konstruowanie trójkąta o danych bokach', 'Miary kątów w trójkątach', 'Prostokąty i kwadraty', 'Obwody prostokątów i kwadratów', 'Równoległoboki i romby', 'Trapezy', 'Czworokąty: podsumowanie', 'Kąty w czworokątach', REVIEW] },
    { title: 'Pola figur', lessons: ['Co to jest pole figury?', 'Jednostki pola', 'Pole prostokąta i kwadratu', 'Zależności między jednostkami pola', 'Pole równoległoboku', 'Pole rombu', 'Pole trójkąta', 'Pole trapezu', 'Pola wielokątów: podsumowanie', REVIEW] },
    { title: 'Figury przestrzenne', lessons: ['Rozpoznawanie figur przestrzennych', 'Prostopadłościany i sześciany', 'Siatki prostopadłościanów', 'Pole powierzchni prostopadłościanu', 'Jednostki objętości', 'Objętość prostopadłościanu', 'Litry i mililitry', 'Graniastosłupy proste', 'Siatki graniastosłupów prostych', 'Ostrosłupy', REVIEW] },
    { title: 'Liczby na co dzień', lessons: ['Złote i grosze', 'Jednostki długości', 'Jednostki masy', 'Kalendarz', 'Godziny na zegarach', 'Skala', 'Skala na planach i mapach', 'Kalkulator', 'Odczytywanie informacji', 'Odczytywanie danych z wykresów', REVIEW] },
    { title: 'Prędkość, droga, czas', lessons: ['Droga', 'Prędkość', 'Czas', 'Droga, prędkość, czas', REVIEW] },
    { title: 'Wyrażenia algebraiczne i równania', lessons: ['Zapisywanie wyrażeń algebraicznych', 'Obliczanie wartości wyrażeń algebraicznych', 'Upraszczanie wyrażeń algebraicznych', 'Zapisywanie równań', 'Liczba spełniająca równanie', 'Rozwiązywanie równań', 'Zadania tekstowe', REVIEW] },
  ] },
  { id: 'klasy-7-8', title: 'Klasy 7–8', units: [
    { title: 'Liczby i działania', lessons: ['Liczby', 'System rzymski', 'Własności liczb naturalnych', 'Porównywanie liczb', 'Oś liczbowa', 'Rozwinięcia dziesiętne liczb wymiernych', 'Zaokrąglanie liczb', 'Działania na liczbach dodatnich', 'Działania na liczbach dodatnich i ujemnych', 'Wyrażenia arytmetyczne', REVIEW] },
    { title: 'Potęgi i pierwiastki', topic: 'potegi', lessons: ['Potęga o wykładniku naturalnym', 'Iloczyn i iloraz potęg o jednakowych podstawach', 'Potęgowanie potęgi', 'Potęgowanie iloczynu i ilorazu', 'Działania na potęgach', 'Notacja wykładnicza', 'Pierwiastki', 'Działania na pierwiastkach', 'Działania na potęgach i pierwiastkach', REVIEW] },
    { title: 'Procenty', lessons: ['Procenty i ułamki', 'Diagramy procentowe', 'Jaki to procent?', 'Obliczanie procentu danej liczby', 'Podwyżki i obniżki', 'Obliczanie liczby, gdy dany jest jej procent', 'O ile procent więcej, o ile mniej. Punkty procentowe', 'Zmiana o dany procent. Lokaty bankowe', 'VAT i inne podatki', REVIEW] },
    { title: 'Wyrażenia algebraiczne', lessons: ['Do czego służą wyrażenia algebraiczne?', 'Wartości liczbowe wyrażeń algebraicznych', 'Jednomiany', 'Sumy algebraiczne', 'Dodawanie i odejmowanie sum algebraicznych', 'Mnożenie jednomianów przez sumy algebraiczne', 'Mnożenie sum algebraicznych', 'Przekształcenia algebraiczne', REVIEW] },
    { title: 'Równania', lessons: ['Do czego służą równania?', 'Liczby spełniające równania', 'Rozwiązywanie równań', 'Zadania tekstowe', 'Procenty w zadaniach tekstowych', 'Przekształcanie wzorów', REVIEW] },
    { title: 'Proporcje', lessons: ['Proporcje', 'Wielkości wprost proporcjonalne', 'Podział proporcjonalny', REVIEW] },
    { title: 'Figury na płaszczyźnie', lessons: ['Proste i odcinki', 'Kąty', 'Trójkąty', 'Przystawanie trójkątów', 'Czworokąty', 'Wielokąty foremne', 'Pole prostokąta. Jednostki pola', 'Pola wielokątów', 'Dowodzenie w geometrii', REVIEW] },
    { title: 'Twierdzenie Pitagorasa', lessons: ['Twierdzenie Pitagorasa', 'Zastosowania twierdzenia Pitagorasa', 'Przekątna kwadratu. Wysokość trójkąta równobocznego', 'Trójkąty o kątach 90°, 45°, 45° oraz 90°, 60°, 30°', REVIEW] },
    { title: 'Układ współrzędnych', lessons: ['Układ współrzędnych', 'Odcinki w układzie współrzędnych', REVIEW] },
    { title: 'Graniastosłupy i ostrosłupy', lessons: ['Pole powierzchni graniastosłupa', 'Objętość graniastosłupa', 'Odcinki w graniastosłupach', 'Rodzaje ostrosłupów', 'Siatki ostrosłupów. Pole powierzchni', 'Objętość ostrosłupa', 'Odcinki w ostrosłupach', REVIEW] },
    { title: 'Statystyka', lessons: ['Odczytywanie danych statystycznych', 'Czytanie diagramów', 'Odczytywanie wykresów', 'Co to jest średnia?', 'Zbieranie i opracowywanie danych statystycznych', REVIEW] },
    { title: 'Prawdopodobieństwo', lessons: ['Zdarzenia losowe', 'Ile jest możliwości?', 'Obliczanie prawdopodobieństw', REVIEW] },
    { title: 'Symetrie', lessons: ['Symetria względem prostej', 'Oś symetrii figury', 'Symetralna odcinka', 'Dwusieczna kąta', 'Symetria względem punktu', 'Środek symetrii figury', REVIEW] },
    { title: 'Koła i okręgi', lessons: ['Styczna do okręgu', 'Wzajemne położenie dwóch okręgów', 'Liczba π. Długość okręgu', 'Pole koła', REVIEW] },
  ] },
];
