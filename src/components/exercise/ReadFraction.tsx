// Lekcja 1: uczeń zmienia licznik i mianownik, a pod spodem widzi, jak czytać ułamek i z której reguły to wynika.
import { useState } from 'react';
import { denominatorForm, denominatorReason, denominatorWord, fractionWords, numeratorWords, SUPPORTED_DENOMINATORS } from '../../lib/fraction-words';
import { markText } from '../../lib/marks';

const RULES: [string, string, (n: number) => boolean][] = [
  ['Licznik 1', 'ósma, setna', (n) => n === 1],
  ['Licznik 2, 3 albo 4', 'ósme, setne', (n) => n >= 2 && n <= 4],
  ['Licznik od 5 do 21', 'ósmych, setnych', (n) => n >= 5 && n <= 21],
  ['Licznik od 22 do 99', 'patrzysz na ostatnią cyfrę: 2, 3, 4 to setne, każda inna to setnych', (n) => n >= 22],
];
const EXAMPLES: [number, number][] = [[1, 8], [3, 8], [5, 8], [12, 100], [22, 100], [25, 100]];
const Rich = ({ text }: { text: string }) => <span dangerouslySetInnerHTML={{ __html: markText(text) }} />;

export default function ReadFraction() {
  const [[n, d], setFraction] = useState<[number, number]>([5, 8]);
  const place = SUPPORTED_DENOMINATORS.indexOf(d), top = Math.min(d, 99);
  const setDenominator = (at: number) => { const next = SUPPORTED_DENOMINATORS[at]!; setFraction([Math.min(n, next, 99), next]); };
  return <div className="tryout">
    <div className="chips" role="group" aria-label="Przykłady">
      {EXAMPLES.map(([a, b]) => <button type="button" key={`${a}/${b}`} aria-label={`${a} przez ${b}`} aria-pressed={a === n && b === d} onClick={() => setFraction([a, b])}><Rich text={`{{${a}/${b}}}`} /></button>)}
    </div>
    <div className="reader">
      <span className="big"><Rich text={`{{*${n}/${d}}}`} /></span>
      <div className="steppers">
        <div className="stepper"><span>licznik</span>
          <button type="button" aria-label="mniejszy licznik" disabled={n === 1} onClick={() => setFraction([n - 1, d])}>−</button>
          <button type="button" aria-label="większy licznik" disabled={n >= top} onClick={() => setFraction([n + 1, d])}>+</button></div>
        <div className="stepper"><span>mianownik</span>
          <button type="button" aria-label="mniejszy mianownik" disabled={place === 0} onClick={() => setDenominator(place - 1)}>−</button>
          <button type="button" aria-label="większy mianownik" disabled={place === SUPPORTED_DENOMINATORS.length - 1} onClick={() => setDenominator(place + 1)}>+</button></div>
      </div>
    </div>
    <div aria-live="polite">
      <p>Licznik <Rich text={`[k1|${n}]`} /> czytasz: <b>{numeratorWords(n)}</b>. Mianownik <Rich text={`[k2|${d}]`} /> czytasz: <b>{denominatorWord(d, denominatorForm(n))}</b>.</p>
      <p>{denominatorReason(n, d)}</p>
      <p className="said">{fractionWords(n, d)}</p>
    </div>
    <ul className="rules-list">{RULES.map(([when, say, fits]) => <li key={when} className={fits(n) ? 'on' : ''}><b>{when}:</b> {say}</li>)}</ul>
  </div>;
}
