import { orderStep } from './step-visual';

export const mockupExamples = {
  "Prosty": [
    {
      "level": 0,
      "expr": [
        "2 + 3 · (5 − 1)² : 8"
      ],
      "say": "Idziemy po ścieżce od stopnia 1. Na początek liczymy <b>jedno</b> działanie na krok, żeby widzieć każdy ruch. Później można liczyć kilka rzeczy naraz, pokazuje to zakładka „Trudny, szybciej”."
    },
    {
      "level": 1,
      "expr": [
        "2 + 3 · ",
        {
          "h": "(5 − 1)",
          "r": "4"
        },
        "² : 8"
      ],
      "say": "<b>Stopień 1, nawias.</b> Najpierw to, co w nawiasie: 5 − 1 = 4."
    },
    {
      "level": 2,
      "expr": [
        "2 + 3 · ",
        {
          "h": "4²",
          "r": "16"
        },
        " : 8"
      ],
      "say": "<b>Stopień 2, potęga.</b> 4² = 4 · 4 = 16."
    },
    {
      "level": 3,
      "expr": [
        "2 + ",
        {
          "h": "3 · 16",
          "r": "48"
        },
        " : 8"
      ],
      "say": "<b>Stopień 3.</b> Mnożenie i dzielenie są równorzędne, więc liczymy <b>od lewej</b>. Pierwsze jest mnożenie: 3 · 16 = 48."
    },
    {
      "level": 3,
      "expr": [
        "2 + ",
        {
          "h": "48 : 8",
          "r": "6"
        }
      ],
      "say": "<b>Dalej stopień 3.</b> 48 : 8 = 6. Dodawanie czeka, bo jest na stopniu 4."
    },
    {
      "level": 4,
      "expr": [
        {
          "h": "2 + 6",
          "r": "8"
        }
      ],
      "say": "<b>Stopień 4.</b> 2 + 6 = 8."
    },
    {
      "level": 5,
      "expr": [
        "8"
      ],
      "say": "<b>Wynik: 8.</b> Sprawdź się: co wyjdzie, jeśli dodasz 2 + 3 na samym początku? (2 + 3) · 16 : 8 = 10, czyli inny wynik."
    }
  ],
  "Trudny": [
    {
      "level": 0,
      "expr": [
        "40 − (3 + 2 · 4)² : 11 + 6 · (8 − 5)"
      ],
      "say": "Dwa nawiasy, potęga i wszystkie działania. Dalej jedno działanie na krok, po ścieżce. Szybszy sposób jest w zakładce „Trudny, szybciej”."
    },
    {
      "level": 1,
      "expr": [
        "40 − (3 + ",
        {
          "h": "2 · 4",
          "r": "8"
        },
        ")² : 11 + 6 · (8 − 5)"
      ],
      "say": "<b>Stopień 1, nawias.</b> W nawiasie też obowiązuje kolejność: najpierw mnożenie 2 · 4 = 8, dopiero potem dodawanie."
    },
    {
      "level": 1,
      "expr": [
        "40 − ",
        {
          "h": "(3 + 8)",
          "r": "11"
        },
        "² : 11 + 6 · (8 − 5)"
      ],
      "say": "<b>Dalej stopień 1.</b> W nawiasie zostało dodawanie: 3 + 8 = 11."
    },
    {
      "level": 1,
      "expr": [
        "40 − 11² : 11 + 6 · ",
        {
          "h": "(8 − 5)",
          "r": "3"
        }
      ],
      "say": "<b>Drugi nawias.</b> 8 − 5 = 3. Nawiasów już nie ma."
    },
    {
      "level": 2,
      "expr": [
        "40 − ",
        {
          "h": "11²",
          "r": "121"
        },
        " : 11 + 6 · 3"
      ],
      "say": "<b>Stopień 2, potęga.</b> 11² = 11 · 11 = 121."
    },
    {
      "level": 3,
      "expr": [
        "40 − ",
        {
          "h": "121 : 11",
          "r": "11"
        },
        " + 6 · 3"
      ],
      "say": "<b>Stopień 3, od lewej.</b> Pierwsze od lewej jest dzielenie: 121 : 11 = 11."
    },
    {
      "level": 3,
      "expr": [
        "40 − 11 + ",
        {
          "h": "6 · 3",
          "r": "18"
        }
      ],
      "say": "<b>Dalej stopień 3.</b> 6 · 3 = 18."
    },
    {
      "level": 4,
      "expr": [
        {
          "h": "40 − 11",
          "r": "29"
        },
        " + 18"
      ],
      "say": "<b>Stopień 4, od lewej.</b> Najpierw odejmowanie, bo stoi pierwsze: 40 − 11 = 29."
    },
    {
      "level": 4,
      "expr": [
        {
          "h": "29 + 18",
          "r": "47"
        }
      ],
      "say": "<b>Dalej stopień 4.</b> 29 + 18 = 47."
    },
    {
      "level": 5,
      "expr": [
        "47"
      ],
      "say": "<b>Wynik: 47.</b> Dziewięć linijek przepisywania. Da się szybciej: zobacz zakładkę „Trudny, szybciej”."
    }
  ],
  "Trudny, szybciej": [
    {
      "level": 0,
      "expr": [
        "40 − (3 + 2 · 4)² : 11 + 6 · (8 − 5)"
      ],
      "say": "Ten sam przykład. Teraz w jednej linijce liczysz <b>kilka niezależnych części naraz</b>. Niezależne to takie, które nie czekają na swój wynik nawzajem."
    },
    {
      "level": 1,
      "expr": [
        "40 − (3 + ",
        {
          "h": "2 · 4",
          "r": "8"
        },
        ")² : 11 + 6 · ",
        {
          "h": "(8 − 5)",
          "r": "3"
        }
      ],
      "say": "<b>Stopień 1, dwa nawiasy naraz.</b> Drugi nawias nie zależy od pierwszego, więc liczysz oba w tej samej linijce: 2 · 4 = 8 i 8 − 5 = 3."
    },
    {
      "level": 1,
      "expr": [
        "40 − ",
        {
          "h": "(3 + 8)",
          "r": "11"
        },
        "² : 11 + 6 · 3"
      ],
      "say": "<b>Dalej stopień 1.</b> 3 + 8 = 11."
    },
    {
      "level": 2,
      "expr": [
        "40 − ",
        {
          "h": "11²",
          "r": "121"
        },
        " : 11 + 6 · 3"
      ],
      "say": "<b>Stopień 2.</b> 11² = 121."
    },
    {
      "level": 3,
      "expr": [
        "40 − ",
        {
          "h": "121 : 11",
          "r": "11"
        },
        " + ",
        {
          "h": "6 · 3",
          "r": "18"
        }
      ],
      "say": "<b>Stopień 3, dwie części naraz.</b> 121 : 11 i 6 · 3 rozdziela znak +, więc nie wpływają na siebie: 11 i 18."
    },
    {
      "level": 4,
      "expr": [
        {
          "h": "40 − 11",
          "r": "29"
        },
        " + 18"
      ],
      "say": "<b>Stopień 4, od lewej.</b> Tu już nie przyspieszysz: dodawanie i odejmowanie idą po kolei od lewej. 40 − 11 = 29."
    },
    {
      "level": 4,
      "expr": [
        {
          "h": "29 + 18",
          "r": "47"
        }
      ],
      "say": "29 + 18 = 47."
    },
    {
      "level": 5,
      "expr": [
        "47"
      ],
      "say": "<b>Wynik: 47</b>, ten sam, w 7 linijkach zamiast 9. <b>Na co uważać:</b> naraz licz tylko części rozdzielone znakiem + lub −, albo osobne nawiasy. Nie licz naraz dwóch rzeczy, z których jedna czeka na wynik drugiej, np. 3 + 8 przed 2 · 4."
    }
  ]
} as const;

export const examples = Object.fromEntries(Object.entries(mockupExamples).map(([title, steps]) => [
  title,
  steps.map((step) => orderStep(step.level, step.expr, step.say)),
]));
