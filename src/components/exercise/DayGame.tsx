// Zabawa „Jaki to będzie dzień?” (lekcja Dni tygodnia): uczeń sam, na ekranie. Logika: src/lib/day-game.ts.
import { useEffect, useState, type FormEvent } from 'react';
import { answerOf, DAY_NAMES, drawQuestion, judge, promptOf, type Question, type Verdict } from '../../lib/day-game';
import { createRandom } from '../../lib/random';

const newQuestion = () => drawQuestion(createRandom(Math.floor(Math.random() * 2 ** 32)));

export default function DayGame() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  // Pytanie losujemy dopiero w przeglądarce, żeby strona z serwera i z przeglądarki się nie rozjechały.
  const next = () => { setQuestion(newQuestion()); setVerdict(null); setPicked(null); setTyped(''); };
  useEffect(next, []);

  const answered = verdict !== null && verdict.result !== 'empty';
  const pick = (day: number) => { if (question && !answered) { setPicked(day); setVerdict(judge(question, day)); } };
  const submit = (event: FormEvent) => { event.preventDefault(); if (question && !answered) setVerdict(judge(question, typed)); };
  const answer = question && answered ? (question.kind === 'which' ? answerOf(question) : question.target) : null;

  if (!question) return <div className="day-game" style={{ minHeight: 360 }} />;
  const clickable = question.kind === 'which' && !answered;
  return <div className="day-game">
    <p className="q">{promptOf(question)}</p>
    <ul className="day-tiles" aria-label="Dni tygodnia">{DAY_NAMES.map((name, day) => {
      const isToday = day === question.today, state = day === answer ? 'answer' : day === picked ? 'bad' : isToday ? 'today' : '';
      const inside = <><span>{name}</span>{isToday && <small>dzisiaj</small>}</>;
      return <li key={name}>{question.kind === 'which'
        ? <button type="button" className={`day-tile ${state}`} disabled={!clickable && state === ''} aria-label={isToday ? `${name}, dzisiaj` : name} onClick={() => pick(day)}>{inside}</button>
        : <div className={`day-tile ${state}`}>{inside}</div>}</li>;
    })}</ul>
    {question.kind === 'which' && !answered && <p className="hint">Kliknij dzień na pasku.</p>}
    {question.kind === 'until' && !answered && <form className="day-answer" onSubmit={submit}>
      <label>Za ile dni? <input value={typed} onChange={(event) => setTyped(event.target.value)} inputMode="numeric" pattern="[0-9]*" maxLength={2} autoComplete="off" enterKeyHint="done" /></label>
      <button type="submit" className="primary">Sprawdź</button>
    </form>}
    <div aria-live="polite">
      {verdict && <div className={`explain ${verdict.result}`}><p>{verdict.text}</p></div>}
    </div>
    {answered && <button type="button" className="primary" onClick={next}>Następne pytanie</button>}
  </div>;
}
