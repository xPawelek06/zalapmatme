// Lekcja 10: uczeń wybiera działanie, wpisuje swoją liczbę i krok po kroku przesuwa przecinek.
import { useState } from 'react';
import { readTyped, shiftSteps } from '../../lib/decimal-steps';
import StepPlayer from './StepPlayer';

const ACTIONS = [true, false].flatMap((times) => [1, 2, 3].map((zeros) => ({ times, zeros, text: `${times ? '·' : ':'} ${10 ** zeros}` })));

export default function ShiftComma() {
  const [action, setAction] = useState(ACTIONS[4]!), [typed, setTyped] = useState('3,5'), value = readTyped(typed);
  return <div className="tryout">
    <label>Liczba (możesz wpisać swoją)<br />
      <input inputMode="decimal" autoComplete="off" value={typed} onChange={(event) => setTyped(event.target.value)} /></label>
    <div className="chips" role="group" aria-label="Działanie">
      {ACTIONS.map((one) => <button type="button" key={one.text} aria-label={`${one.times ? 'razy' : 'podzielić przez'} ${10 ** one.zeros}`} aria-pressed={one === action} onClick={() => setAction(one)}>{one.text}</button>)}
    </div>
    {value ? <StepPlayer key={`${typed} ${action.text}`} steps={shiftSteps(value, action.zeros, action.times)} /> : <p className="note">Wpisz liczbę większą od 0, np. 4,2. Przed przecinkiem i po nim najwyżej 3 cyfry.</p>}
  </div>;
}
