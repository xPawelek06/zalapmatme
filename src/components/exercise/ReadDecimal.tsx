// Lekcja 6: uczeń wybiera przykład albo wpisuje swoją liczbę i krok po kroku czyta ułamek dziesiętny.
import { useState } from 'react';
import { readingSteps, readTyped } from '../../lib/decimal-steps';
import StepPlayer from './StepPlayer';

const EXAMPLES = ['0,7', '0,25', '0,03', '0,125', '2,4', '1,02'];

export default function ReadDecimal() {
  const [typed, setTyped] = useState('0,25'), value = readTyped(typed);
  const valid = value !== null && value.places > 0 && value.units % 10 ** value.places !== 0;
  return <div className="tryout">
    <div className="chips" role="group" aria-label="Przykłady">
      {EXAMPLES.map((text) => <button type="button" key={text} aria-pressed={text === typed} onClick={() => setTyped(text)}>{text}</button>)}
    </div>
    <label>Liczba do przeczytania (możesz wpisać swoją)<br />
      <input inputMode="decimal" autoComplete="off" value={typed} onChange={(event) => setTyped(event.target.value)} /></label>
    {valid ? <StepPlayer key={typed} steps={readingSteps(value)} /> : <p className="note">Wpisz liczbę z przecinkiem, np. 3,25. Przed przecinkiem i po nim najwyżej 3 cyfry, a po przecinku nie same zera.</p>}
  </div>;
}
