// Kroki do przeklikiwania: „Dalej” dokłada krok, poprzednie zostają na ekranie bledsze. W lekcjach i rozwiązaniach zadań.
import { useState } from 'react';
import { lessonText } from '../../lib/lesson-text';
import type { InputStep } from '../../generators/input-task';
import type { UwagaKind } from '../../lib/uwaga';
import Uwaga from './Uwaga';

interface Props {
  steps: InputStep[];
  /** numery kroków z błędem ucznia */
  wrong?: Set<number>;
  /** od którego kroku zacząć (wcześniejsze też widać) */
  start?: number;
  /** uwagi pod krokami: pokazują się dopiero, gdy uczeń odkryje wszystkie kroki (Paweł 2026-12-19) */
  notes?: { text: string; kind?: UwagaKind }[];
  paw?: boolean;
}

export default function StepPlayer({ steps, wrong, start = 0, notes = [], paw = false }: Props) {
  const [at, setAt] = useState(start), [all, setAll] = useState(false);
  const last = steps.length - 1, [seen, setSeen] = useState(start >= last);
  const go = (to: number) => { setAll(false); setAt(to); if (to === last) setSeen(true); };
  return <><div className="player">
    <ol className="steps">{steps.slice(0, at + 1).map((step, index) =>
      <li key={index} className={`${wrong?.has(index) ? 'wrong' : ''} ${index < at && !all ? 'past' : ''}`}><div>
        <b>{step.label}</b>{wrong?.has(index) && <span className="stepwrong">Tu jest błąd.</span>}
        {step.line && <p className="math-line" dangerouslySetInnerHTML={{ __html: lessonText(step.line) }} />}
        <span dangerouslySetInnerHTML={{ __html: lessonText(step.text) }} />
        {step.picture && (index === at || all) && <div className="step-picture" dangerouslySetInnerHTML={{ __html: step.picture }} />}
      </div></li>)}
    </ol>
    {last > 0 && <div className="player-nav">
      <button type="button" disabled={at === 0} onClick={() => go(at - 1)}>Wstecz</button>
      <button type="button" className="go" disabled={at === last} onClick={() => go(at + 1)}>Dalej</button>
      <span className="count">Krok {at + 1} z {steps.length}</span>
      {at < last
        ? <button type="button" className="link" onClick={() => { go(last); setAll(true); }}>Pokaż wszystko</button>
        : <button type="button" className="link" onClick={() => go(0)}>Od początku</button>}
    </div>}
  </div>
  {seen && notes.map(({ text, kind }) => <Uwaga key={text} html={lessonText(text)} {...(kind ? { kind } : {})} paw={paw} />)}</>;
}
