// Lekcje sprawdzone przez Pawła są otwarte dla każdego. Pozostałe mają dopisek „w trakcie sprawdzania” i otwiera je hasło.
// Po sprawdzeniu lekcji dopisz jej adres („dział/lekcja”, a przy dziale bez lekcji sam „dział”).
export const reviewed = new Set([
  'kolejnosc-dzialan',
  'ulamki/czym-jest-ulamek',
  'ulamki/wlasciwe-niewlasciwe-mieszane',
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
export const PASSWORD_HASH = 'c6b91477569dc6b451f2e9746c005dcb1792f3856772c7b85d8794775870ce8b';
export const UNLOCK_KEY = 'zalapmatme-dostep';
