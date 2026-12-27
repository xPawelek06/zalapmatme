// Lekcje sprawdzone przez Pawła są otwarte dla każdego. Pozostałe mają dopisek „w trakcie sprawdzania” i otwiera je hasło.
// Po sprawdzeniu lekcji dopisz jej adres („dział/lekcja”, a przy dziale bez lekcji sam „dział”).
export const reviewed = new Set([
  'kolejnosc-dzialan',
  'ulamki/czym-jest-ulamek',
  'ulamki/wlasciwe-niewlasciwe-mieszane',
  'ulamki/rozszerzanie',
  'ulamki/skracanie',
  'ulamki/porownywanie',
  'wyrazenia/od-wzorkow-do-wzorow',
  'wyrazenia/suma-algebraiczna',
  'wyrazenia/opuszczanie-nawiasow',
  'wyrazenia/porzadkowanie-wyrazow',
  'kalendarz-i-czas/pory-dnia',
  'kalendarz-i-czas/dni-tygodnia',
  'kalendarz-i-czas/zegar-wskazowkowy',
  'kalendarz-i-czas/godziny-i-minuty',
]);

export const isReviewed = (topic: string, lesson?: string): boolean => reviewed.has(lesson ? `${topic}/${lesson}` : topic);

/** Skrót SHA-256 hasła (małe litery, bez spacji na końcach). Zasłona dla uczniów, nie zabezpieczenie: strona i repo są publiczne. */
export const PASSWORD_HASH = '5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5';
export const UNLOCK_KEY = 'zalapmatme-dostep';
