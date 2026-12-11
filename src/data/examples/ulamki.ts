import { fractionStep } from './step-visual';

export const mockupExamples = {
  "Ten sam mianownik": [
    {
      "lv": 0,
      "html": "<span class=\"fr\"><span>3</span><span>7</span></span> + <span class=\"fr\"><span>2</span><span>7</span></span>",
      "say": "Mianowniki są takie same. Takie ułamki to kawałki tej samej wielkości, więc liczysz tylko kawałki, czyli liczniki."
    },
    {
      "lv": 5,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>3</span><span>7</span></span> + <span class=\"fr\"><span>2</span><span>7</span></span><span class=\"res\"><span class=\"fr\"><span>5</span><span>7</span></span></span></span>",
      "say": "<b>Stopień 5.</b> 3 + 2 = 5. Mianownik 7 zostaje, bo kawałki dalej są siódmymi częściami."
    },
    {
      "lv": 6,
      "html": "<span class=\"fr\"><span>5</span><span>7</span></span>",
      "say": "<b>Wynik: 5/7.</b> 5 i 7 nie mają wspólnego dzielnika, więc nie skrócisz. Licznik mniejszy od mianownika, więc całości nie ma."
    }
  ],
  "Różne mianowniki": [
    {
      "lv": 0,
      "html": "<span class=\"fr\"><span>5</span><span>6</span></span> + <span class=\"fr\"><span>3</span><span>4</span></span>",
      "say": "Mianowniki są różne: szóste i czwarte części to kawałki innej wielkości. Najpierw trzeba je pociąć na równe kawałki."
    },
    {
      "lv": 5,
      "html": "<span class=\"fr\"><span>5</span><span>6</span></span> + <span class=\"fr\"><span>3</span><span>4</span></span>",
      "box": "Wielokrotności 6: 6, <span class='hit'>12</span>, 18<br>Wielokrotności 4: 4, 8, <span class='hit'>12</span>, 16<br>NWW(6, 4) = 12",
      "say": "<b>Stopień 5, wspólny mianownik.</b> NWW to najmniejsza liczba, która dzieli się przez oba mianowniki. Wypisz wielokrotności i znajdź pierwszą wspólną: 12."
    },
    {
      "lv": 5,
      "html": "<span class=\"fr\"><span>5<i class=\"ann m\">·2</i></span><span>6<i class=\"ann m\">·2</i></span></span>&nbsp;&nbsp; + <span class=\"fr\"><span>3<i class=\"ann m\">·3</i></span><span>4<i class=\"ann m\">·3</i></span></span>&nbsp;&nbsp; = <span class=\"fr\"><span>10</span><span>12</span></span> + <span class=\"fr\"><span>9</span><span>12</span></span>",
      "say": "<b>Rozszerz.</b> 12 : 6 = 2, więc pierwszy ułamek mnożysz przez 2. 12 : 4 = 3, więc drugi przez 3. Licznik i mianownik przez tę samą liczbę, więc wartość się nie zmienia."
    },
    {
      "lv": 5,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>10</span><span>12</span></span> + <span class=\"fr\"><span>9</span><span>12</span></span><span class=\"res\"><span class=\"fr\"><span>19</span><span>12</span></span></span></span>",
      "say": "<b>Dodaj liczniki.</b> 10 + 9 = 19. Mianownik 12 zostaje."
    },
    {
      "lv": 6,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>19</span><span>12</span></span><span class=\"res\"><span class=\"mix\">1<span class=\"fr\"><span>7</span><span>12</span></span></span></span></span>",
      "say": "<b>Stopień 6, wyłącz całości.</b> W 19 mieści się 12 jeden raz, zostaje 7. Czyli 1 cała i 7/12."
    },
    {
      "lv": 7,
      "html": "<span class=\"mix\">1<span class=\"fr\"><span>7</span><span>12</span></span></span>",
      "say": "<b>Wynik: 1 7/12.</b>"
    }
  ],
  "Mnożenie": [
    {
      "lv": 0,
      "html": "<span class=\"fr\"><span>2</span><span>3</span></span> · <span class=\"fr\"><span>3</span><span>4</span></span>",
      "say": "Mnożysz licznik przez licznik i mianownik przez mianownik. Zanim pomnożysz, sprawdź skracanie na krzyż: wyjdą mniejsze liczby."
    },
    {
      "lv": 4,
      "html": "<span class=\"kx\">\n    <span class=\"t c1\"><span class=\"sl\" style=\"--c:#6D28D9\">2<i class=\"ann nw2\">1</i></span></span><span class=\"b c1\"><span class=\"sl\" style=\"--c:#C2410C\">3<i class=\"ann nw2\">1</i></span></span><span class=\"dot\">·</span>\n    <span class=\"t c3\"><span class=\"sl\" style=\"--c:#C2410C\">3<i class=\"ann nw2\">1</i></span></span><span class=\"b c3\"><span class=\"sl\" style=\"--c:#6D28D9\">4<i class=\"ann nw2\">2</i></span></span>\n    <svg class=\"ann\" viewBox=\"0 0 192 88\" preserveAspectRatio=\"none\"><line x1=\"62\" y1=\"20\" x2=\"130\" y2=\"68\" stroke=\"#6D28D9\" stroke-width=\"2.5\"  stroke-linecap=\"round\"/><line x1=\"130\" y1=\"20\" x2=\"62\" y2=\"68\" stroke=\"#C2410C\" stroke-width=\"2.5\"  stroke-linecap=\"round\"/></svg></span>",
      "say": "<b>Stopień 4, na krzyż.</b> Łączysz licznik jednego ułamka z mianownikiem drugiego, po przekątnej. <span class='pa'>2 i 4</span> dzielisz przez 2: zostaje 1 i 2. <span class='pb'>3 i 3</span> dzielisz przez 3: zostaje 1 i 1."
    },
    {
      "lv": 4,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>1</span><span>1</span></span> · <span class=\"fr\"><span>1</span><span>2</span></span><span class=\"res\"><span class=\"fr\"><span>1</span><span>2</span></span></span></span>",
      "say": "<b>Pomnóż.</b> 1 · 1 = 1 w liczniku, 1 · 2 = 2 w mianowniku."
    },
    {
      "lv": 6,
      "html": "<span class=\"fr\"><span>1</span><span>2</span></span>",
      "say": "<b>Wynik: 1/2.</b> Już skrócone, bo skracałeś przed mnożeniem. Bez skracania wyszłoby 6/12 i trzeba by skracać na końcu."
    }
  ],
  "Dzielenie": [
    {
      "lv": 0,
      "html": "<span class=\"fr\"><span>2</span><span>5</span></span> : <span class=\"fr\"><span>4</span><span>15</span></span>",
      "say": "Dzielenie przez ułamek to mnożenie przez jego odwrotność. Odwrotność to ten sam ułamek odwrócony do góry nogami."
    },
    {
      "lv": 3,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>2</span><span>5</span></span> : <span class=\"fr\"><span>4</span><span>15</span></span><span class=\"res\"><span class=\"fr\"><span>2</span><span>5</span></span> · <span class=\"fr\"><span>15</span><span>4</span></span></span></span>",
      "say": "<b>Stopień 3.</b> Pierwszy ułamek zostaje, dzielenie zmieniasz na mnożenie, drugi ułamek odwracasz: 4/15 → 15/4."
    },
    {
      "lv": 4,
      "html": "<span class=\"kx\">\n    <span class=\"t c1\"><span class=\"sl\" style=\"--c:#6D28D9\">2<i class=\"ann nw2\">1</i></span></span><span class=\"b c1\"><span class=\"sl\" style=\"--c:#C2410C\">5<i class=\"ann nw2\">1</i></span></span><span class=\"dot\">·</span>\n    <span class=\"t c3\"><span class=\"sl\" style=\"--c:#C2410C\">15<i class=\"ann nw2\">3</i></span></span><span class=\"b c3\"><span class=\"sl\" style=\"--c:#6D28D9\">4<i class=\"ann nw2\">2</i></span></span>\n    <svg class=\"ann\" viewBox=\"0 0 192 88\" preserveAspectRatio=\"none\"><line x1=\"62\" y1=\"20\" x2=\"130\" y2=\"68\" stroke=\"#6D28D9\" stroke-width=\"2.5\"  stroke-linecap=\"round\"/><line x1=\"130\" y1=\"20\" x2=\"62\" y2=\"68\" stroke=\"#C2410C\" stroke-width=\"2.5\"  stroke-linecap=\"round\"/></svg></span>",
      "say": "<b>Stopień 4, na krzyż.</b> <span class='pa'>2 i 4</span> dzielisz przez 2: 1 i 2. <span class='pb'>15 i 5</span> dzielisz przez 5: 3 i 1."
    },
    {
      "lv": 4,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>1</span><span>1</span></span> · <span class=\"fr\"><span>3</span><span>2</span></span><span class=\"res\"><span class=\"fr\"><span>3</span><span>2</span></span></span></span>",
      "say": "<b>Pomnóż.</b> 1 · 3 = 3, 1 · 2 = 2."
    },
    {
      "lv": 6,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>3</span><span>2</span></span><span class=\"res\"><span class=\"mix\">1<span class=\"fr\"><span>1</span><span>2</span></span></span></span></span>",
      "say": "<b>Stopień 6.</b> W 3 mieści się 2 jeden raz, zostaje 1."
    },
    {
      "lv": 7,
      "html": "<span class=\"mix\">1<span class=\"fr\"><span>1</span><span>2</span></span></span>",
      "say": "<b>Wynik: 1 1/2.</b> Sprawdź się: ile razy 4/15 mieści się w 2/5? Prawie półtora raza, zgadza się."
    }
  ],
  "Liczby mieszane": [
    {
      "lv": 0,
      "html": "<span class=\"mix\">2<span class=\"fr\"><span>1</span><span>4</span></span></span> · <span class=\"fr\"><span>2</span><span>5</span></span> + <span class=\"fr\"><span>3</span><span>10</span></span>",
      "say": "Liczba mieszana, mnożenie i dodawanie. Idziesz po ścieżce: najpierw zamiana, potem mnożenie, na końcu dodawanie."
    },
    {
      "lv": 1,
      "html": "<span class=\"hl\"><span class=\"mix\">2<span class=\"fr\"><span>1</span><span>4</span></span></span><span class=\"res\"><span class=\"fr\"><span>9</span><span>4</span></span></span></span> · <span class=\"fr\"><span>2</span><span>5</span></span> + <span class=\"fr\"><span>3</span><span>10</span></span>",
      "say": "<b>Stopień 1.</b> 2 całe to 8 czwartych (2 · 4 = 8), plus 1 czwarta: 8 + 1 = 9. Czyli 9/4."
    },
    {
      "lv": 4,
      "html": "<span class=\"kx\">\n    <span class=\"t c1\">9</span><span class=\"b c1\"><span class=\"sl\" style=\"--c:#C2410C\">4<i class=\"ann nw2\">2</i></span></span><span class=\"dot\">·</span>\n    <span class=\"t c3\"><span class=\"sl\" style=\"--c:#C2410C\">2<i class=\"ann nw2\">1</i></span></span><span class=\"b c3\">5</span>\n    <svg class=\"ann\" viewBox=\"0 0 192 88\" preserveAspectRatio=\"none\"><line x1=\"62\" y1=\"20\" x2=\"130\" y2=\"68\" stroke=\"#9CA3AF\" stroke-width=\"2.5\" stroke-dasharray=\"5 5\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"20\" x2=\"62\" y2=\"68\" stroke=\"#C2410C\" stroke-width=\"2.5\"  stroke-linecap=\"round\"/></svg></span> + <span class=\"fr\"><span>3</span><span>10</span></span>",
      "say": "<b>Stopień 4, na krzyż.</b> <span class='pb'>2 i 4</span> dzielisz przez 2: 1 i 2. 9 i 5 nie mają wspólnego dzielnika, więc ta przekątna jest przerywana i nic nie skreślasz."
    },
    {
      "lv": 4,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>9</span><span>2</span></span> · <span class=\"fr\"><span>1</span><span>5</span></span><span class=\"res\"><span class=\"fr\"><span>9</span><span>10</span></span></span></span> + <span class=\"fr\"><span>3</span><span>10</span></span>",
      "say": "<b>Pomnóż.</b> 9 · 1 = 9, 2 · 5 = 10."
    },
    {
      "lv": 5,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>9</span><span>10</span></span> + <span class=\"fr\"><span>3</span><span>10</span></span><span class=\"res\"><span class=\"fr\"><span>12</span><span>10</span></span></span></span>",
      "say": "<b>Stopień 5.</b> Mianowniki już równe: 9 + 3 = 12."
    },
    {
      "lv": 6,
      "html": "<span class=\"fr\"><span><span class=\"sl\" style=\"--c:#B91C1C;--n:#15803D\">12<i class=\"ann nw2\">6</i></span></span><span><span class=\"sl\" style=\"--c:#B91C1C;--n:#15803D\">10<i class=\"ann nw2\">5</i></span></span></span> = <span class=\"fr\"><span>6</span><span>5</span></span> = <span class=\"mix\">1<span class=\"fr\"><span>1</span><span>5</span></span></span>",
      "say": "<b>Stopień 6.</b> 12 i 10 dzielisz przez 2: 6/5. W 6 mieści się 5 jeden raz, zostaje 1."
    },
    {
      "lv": 7,
      "html": "<span class=\"mix\">1<span class=\"fr\"><span>1</span><span>5</span></span></span>",
      "say": "<b>Wynik: 1 1/5.</b>"
    }
  ],
  "Długie działanie": [
    {
      "lv": 0,
      "html": "<span class=\"pow\">(<span class=\"fr\"><span>2</span><span>3</span></span>)<sup>2</sup></span> · <span class=\"fr\"><span>9</span><span>8</span></span> + <span class=\"mix\">1<span class=\"fr\"><span>1</span><span>4</span></span></span> − <span class=\"fr\"><span>1</span><span>6</span></span>",
      "say": "Cztery liczby: potęga, mnożenie, liczba mieszana, dodawanie i odejmowanie. Ścieżka mówi, co po kolei."
    },
    {
      "lv": 1,
      "html": "<span class=\"pow\">(<span class=\"fr\"><span>2</span><span>3</span></span>)<sup>2</sup></span> · <span class=\"fr\"><span>9</span><span>8</span></span> + <span class=\"hl\"><span class=\"mix\">1<span class=\"fr\"><span>1</span><span>4</span></span></span><span class=\"res\"><span class=\"fr\"><span>5</span><span>4</span></span></span></span> − <span class=\"fr\"><span>1</span><span>6</span></span>",
      "say": "<b>Stopień 1.</b> 1 · 4 + 1 = 5, czyli 5/4."
    },
    {
      "lv": 2,
      "html": "<span class=\"hl\"><span class=\"pow\">(<span class=\"fr\"><span>2</span><span>3</span></span>)<sup>2</sup></span><span class=\"res\"><span class=\"fr\"><span>4</span><span>9</span></span></span></span> · <span class=\"fr\"><span>9</span><span>8</span></span> + <span class=\"fr\"><span>5</span><span>4</span></span> − <span class=\"fr\"><span>1</span><span>6</span></span>",
      "say": "<b>Stopień 2.</b> Do potęgi podnosisz licznik i mianownik: 2² = 4, 3² = 9."
    },
    {
      "lv": 4,
      "html": "<span class=\"kx\">\n    <span class=\"t c1\"><span class=\"sl\" style=\"--c:#6D28D9\">4<i class=\"ann nw2\">1</i></span></span><span class=\"b c1\"><span class=\"sl\" style=\"--c:#C2410C\">9<i class=\"ann nw2\">1</i></span></span><span class=\"dot\">·</span>\n    <span class=\"t c3\"><span class=\"sl\" style=\"--c:#C2410C\">9<i class=\"ann nw2\">1</i></span></span><span class=\"b c3\"><span class=\"sl\" style=\"--c:#6D28D9\">8<i class=\"ann nw2\">2</i></span></span>\n    <svg class=\"ann\" viewBox=\"0 0 192 88\" preserveAspectRatio=\"none\"><line x1=\"62\" y1=\"20\" x2=\"130\" y2=\"68\" stroke=\"#6D28D9\" stroke-width=\"2.5\"  stroke-linecap=\"round\"/><line x1=\"130\" y1=\"20\" x2=\"62\" y2=\"68\" stroke=\"#C2410C\" stroke-width=\"2.5\"  stroke-linecap=\"round\"/></svg></span> + <span class=\"fr\"><span>5</span><span>4</span></span> − <span class=\"fr\"><span>1</span><span>6</span></span>",
      "say": "<b>Stopień 4, na krzyż.</b> <span class='pa'>4 i 8</span> dzielisz przez 4: 1 i 2. <span class='pb'>9 i 9</span> dzielisz przez 9: 1 i 1."
    },
    {
      "lv": 4,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>1</span><span>1</span></span> · <span class=\"fr\"><span>1</span><span>2</span></span><span class=\"res\"><span class=\"fr\"><span>1</span><span>2</span></span></span></span> + <span class=\"fr\"><span>5</span><span>4</span></span> − <span class=\"fr\"><span>1</span><span>6</span></span>",
      "say": "<b>Pomnóż.</b> 1 · 1 = 1, 1 · 2 = 2."
    },
    {
      "lv": 5,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>1<i class=\"ann m\">·2</i></span><span>2<i class=\"ann m\">·2</i></span></span>&nbsp;&nbsp; + <span class=\"fr\"><span>5</span><span>4</span></span><span class=\"res\"><span class=\"fr\"><span>7</span><span>4</span></span></span></span> − <span class=\"fr\"><span>1</span><span>6</span></span>",
      "say": "<b>Stopień 5, od lewej.</b> Najpierw dodawanie. NWW(2, 4) = 4, więc 1/2 rozszerzasz przez 2: 2/4. Potem 2 + 5 = 7."
    },
    {
      "lv": 5,
      "html": "<span class=\"fr\"><span>7<i class=\"ann m\">·3</i></span><span>4<i class=\"ann m\">·3</i></span></span>&nbsp;&nbsp; − <span class=\"fr\"><span>1<i class=\"ann m\">·2</i></span><span>6<i class=\"ann m\">·2</i></span></span>&nbsp;&nbsp; = <span class=\"hl\"><span class=\"fr\"><span>21</span><span>12</span></span> − <span class=\"fr\"><span>2</span><span>12</span></span><span class=\"res\"><span class=\"fr\"><span>19</span><span>12</span></span></span></span>",
      "box": "Wielokrotności 4: 4, 8, <span class='hit'>12</span><br>Wielokrotności 6: 6, <span class='hit'>12</span><br>NWW(4, 6) = 12",
      "say": "<b>Dalej stopień 5.</b> NWW(4, 6) = 12. 12 : 4 = 3, 12 : 6 = 2. Potem 21 − 2 = 19."
    },
    {
      "lv": 6,
      "html": "<span class=\"hl\"><span class=\"fr\"><span>19</span><span>12</span></span><span class=\"res\"><span class=\"mix\">1<span class=\"fr\"><span>7</span><span>12</span></span></span></span></span>",
      "say": "<b>Stopień 6.</b> W 19 mieści się 12 jeden raz, zostaje 7."
    },
    {
      "lv": 7,
      "html": "<span class=\"mix\">1<span class=\"fr\"><span>7</span><span>12</span></span></span>",
      "say": "<b>Wynik: 1 7/12.</b>"
    }
  ]
} as const;

export const examples = Object.fromEntries(Object.entries(mockupExamples).map(([title, steps]) => [
  title,
  steps.map((step) => fractionStep(step.lv, step.html, step.say, 'box' in step ? step.box : undefined)),
]));
