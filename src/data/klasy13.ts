// Dział „Kalendarz i czas” (klasy 1–3). Treść stron: klasy13-tresc.ts, zadania: src/generators/klasy13/.
import type { Lesson, Topic } from './topics';

type Row = [slug: string, title: string, description: string, kind?: 'input'];

const rows: Row[] = [
  ['pory-dnia', 'Pory dnia', 'rano, południe, popołudnie, wieczór, noc i plan dnia'],
  ['dni-tygodnia', 'Dni tygodnia', 'przedwczoraj, pojutrze, za 10 dni'],
  ['miesiace', 'Miesiące', 'kolejność i numery miesięcy'],
  ['ile-dni', 'Ile dni mają miesiące? Ile dni ma rok?', 'sposób z kostkami dłoni, rok przestępny'],
  ['daty', 'Zapisujemy daty', '5 maja 2026 to 5.05.2026'],
  ['znaki-rzymskie', 'Znaki rzymskie', 'I, V, X i data z miesiącem rzymskim'],
  ['zegar-elektroniczny', 'Zegar elektroniczny', 'godziny od 13 do 23 i co jest po 9:59'],
  ['zegar-wskazowkowy', 'Zegar wskazówkowy', 'wskaż zegar: pełne godziny, kwadranse, wpół do i co do minuty'],
  ['godziny-i-minuty', 'Godziny i minuty', 'zapisz cyframi godzinę z zegara i z tekstu, też po południu', 'input'],
  ['uplyw-czasu', 'Upływ czasu', 'ile trwa, kiedy się kończy, zadania z treścią', 'input'],
  ['jednostki-czasu', 'Jednostki czasu: sekunda, minuta, kwadrans, godzina, doba', 'zamiana i porównywanie', 'input'],
  ['powtorzenie', 'Powtórzenie', 'zadania wymieszane ze wszystkich lekcji'],
];

const lessons = rows.map(([slug, title, description, kind], index): Lesson => {
  const type = `klasy13-czas-l${index + 1}`, levels: [string, string, string] = [`${type}-1`, `${type}-2`, `${type}-3`];
  return { number: index + 1, slug, title, description, ready: true, ...(kind === 'input' ? { inputLevels: levels } : { pictureLevels: levels }) };
});

export const timeTopic: Topic = { slug: 'kalendarz-i-czas', title: 'Kalendarz i czas', grades: '1–3', section: 'Kalendarz i czas', order: 1, description: '12 lekcji: dni, miesiące, daty i zegar ze wskazówkami', lessons };
