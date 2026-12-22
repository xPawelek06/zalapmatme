// Lekcja 4: „Przez co dzielić”. Uczeń wybiera dzielnik, wpisuje swoją liczbę i przechodzi regułę krok po kroku.
import { useState } from 'react';
import { DIVISORS, divisibilitySteps, EXAMPLE_NUMBERS, RULES } from '../../lib/divisibility';
import StepPlayer from './StepPlayer';

export default function Divisibility() {
  const [divisor, setDivisor] = useState(2), [typed, setTyped] = useState(String(EXAMPLE_NUMBERS[2]));
  const number = /^\d{2,4}$/.test(typed.trim()) ? Number(typed) : 0, valid = number >= 10;
  return <div className="tryout">
    <b>Przez co chcesz podzielić?</b>
    <div className="chips" role="group" aria-label="Dzielnik">
      {DIVISORS.map((d) => <button type="button" key={d} aria-pressed={d === divisor} onClick={() => { setDivisor(d); setTyped(String(EXAMPLE_NUMBERS[d])); }}>{d}</button>)}
    </div>
    <p>Liczba dzieli się przez <b>{divisor}</b>, gdy {RULES[divisor]}.</p>
    <label>Sprawdzana liczba (możesz wpisać swoją)<br />
      <input inputMode="numeric" autoComplete="off" value={typed} onChange={(event) => setTyped(event.target.value)} /></label>
    {valid ? <StepPlayer key={`${divisor}-${number}`} steps={divisibilitySteps(number, divisor)} /> : <p className="note">Wpisz liczbę od 10 do 9999.</p>}
  </div>;
}
