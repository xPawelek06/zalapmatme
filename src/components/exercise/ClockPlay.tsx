// Ruchomy zegar (klasy 1–3). Dwa tryby:
//  • bez game: „Ustaw zegar” na wylosowaną godzinę (lekcje 7–9),
//  • game="later": „Która godzina będzie?” (lekcja Upływ czasu): zegar stoi na godzinie startowej, uczeń ustawia godzinę za jakiś czas.
// Wspólne: przeciąganie wskazówek, przyciski, dwie próby. Po drugim błędzie zegar pokazuje poprawne wskazówki,
// a pod nimi szare wskazówki ucznia (ustawienie z drugiej próby), legendę i wytłumaczenie.
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { at, dayPart, digital, faceBody, hourAngle, hourOf, howToSet, minuteOf, spoken, wrapDay } from '../../lib/clock';
import { answerOf, drawQuestion, explainOf, praiseOf, promptOf, type Question } from '../../lib/clock-game';
import { createRandom } from '../../lib/random';

/** Najkrótsza droga między dwoma kątami albo minutami, np. z 58 na 2 minuty to +4. */
const shortest = (from: number, to: number, full: number) => ((to - from + full * 1.5) % full) - full / 2;
const randomTarget = () => at(Math.floor(Math.random() * 12), Math.floor(Math.random() * 12) * 5);

type Verdict = 'right' | 'again' | 'move' | 'show' | null;
const MESSAGES: Record<NonNullable<Verdict>, string> = {
  right: 'Dobrze!',
  again: 'Jeszcze nie. Spróbuj jeszcze raz. Jeśli się nie uda, pokażę Ci, jak to ustawić.',
  move: 'Najpierw przesuń wskazówki, potem kliknij „Sprawdź”.',
  show: 'Zobacz, jak to ustawić.',
};

interface Task { answer: number; prompt: ReactNode; explain: string; praise: string; question?: Question }
const freeTask = (answer: number): Task => ({ answer, prompt: <>Ustaw zegar: <b>{spoken(answer)}</b></>, explain: howToSet(answer), praise: MESSAGES.right });
const laterTask = (question: Question): Task => ({ answer: answerOf(question), prompt: promptOf(question), explain: explainOf(question), praise: praiseOf(question), question });

/** Ruchomy zegar: długa wskazówka pociąga krótką, tak jak w prawdziwym. */
export default function ClockPlay({ game }: { game?: 'later' }) {
  const [time, setTime] = useState(at(7, 30));
  const [task, setTask] = useState<Task | null>(null);
  const [checked, setChecked] = useState<Verdict>(null);
  // Próba liczy się tylko wtedy, gdy wskazówki ruszyły od poprzedniego „Sprawdź”. Po 2. błędnej pokazujemy odpowiedź.
  const tries = useRef({ wrong: 0, last: -1 });
  const dragged = useRef<'hour' | 'minute' | null>(null);
  const showing = checked === 'show';
  const touched = () => setChecked(null);
  const move = (change: number) => { if (showing) return; setTime((now) => wrapDay(now + change)); touched(); };

  function pointer(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * 240 - 120, y = (event.clientY - box.top) / box.height * 240 - 120;
    return { angle: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, distance: Math.hypot(x, y) };
  }
  function start(event: PointerEvent<SVGSVGElement>) {
    if (showing) return;
    const { angle, distance } = pointer(event);
    // Krótką wskazówkę łapiesz tylko blisko niej, wszędzie indziej ruszasz długą.
    dragged.current = distance < 42 && Math.abs(shortest(hourAngle(time), angle, 360)) < 25 ? 'hour' : 'minute';
    event.currentTarget.setPointerCapture(event.pointerId);
    turn(event);
  }
  function turn(event: PointerEvent<SVGSVGElement>) {
    if (!dragged.current || showing) return;
    const { angle } = pointer(event), hand = dragged.current;
    setTime((now) => wrapDay(now + (hand === 'minute' ? shortest(minuteOf(now), Math.round(angle / 6) % 60, 60) : shortest(now % 720, Math.round(angle / 2.5) * 5 % 720, 720))));
    touched();
  }
  const stop = () => { dragged.current = null; };
  function check() {
    if (task === null) return;
    if (task.answer % 720 === time % 720) { setChecked('right'); return; }
    if (time % 720 === tries.current.last) { setChecked('move'); return; }
    tries.current = { wrong: tries.current.wrong + 1, last: time % 720 };
    setChecked(tries.current.wrong >= 2 ? 'show' : 'again');
  }
  function next() {
    if (game === 'later') {
      const question = drawQuestion(createRandom(Math.floor(Math.random() * 2 ** 32)));
      tries.current = { wrong: 0, last: question.start % 720 };
      setTime(question.start); setTask(laterTask(question));
    } else {
      tries.current = { wrong: 0, last: time % 720 };
      setTask(freeTask(randomTarget()));
    }
    setChecked(null);
  }
  // Pytanie losujemy dopiero w przeglądarce, żeby strona z serwera i z przeglądarki się nie rozjechały.
  useEffect(() => { if (game === 'later') next(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const finished = checked === 'right' || showing;
  const face = faceBody(showing && task ? task.answer : time, { minutes: true, ghost: showing ? time : undefined });
  const label = showing && task ? `poprawny zegar: ${spoken(task.answer)}; szare wskazówki to ustawienie ucznia` : `ruchomy zegar, ${digital(time)}`;
  const idle = task === null;

  return <div className="card clock-play">
    <svg viewBox="-20 -20 240 240" role="img" aria-label={label} className={showing ? 'locked' : undefined} onPointerDown={start} onPointerMove={turn} onPointerUp={stop} onPointerCancel={stop}
      dangerouslySetInnerHTML={{ __html: face }} />
    <div className="clock-side">
      {idle
        ? (game ? <p className="clock-goal">Chwila, losuję godzinę.</p> : <><p className="clock-digits">{digital(time)}</p><p>{spoken(time)}<br /><small>{dayPart(time)}</small></p></>)
        : <p className="clock-goal">{task.prompt}</p>}
      <div className="clock-buttons">
        <button type="button" disabled={showing} onClick={() => move(-60)}>− 1 godz.</button><button type="button" disabled={showing} onClick={() => move(60)}>+ 1 godz.</button>
        <button type="button" disabled={showing} onClick={() => move(-5)}>− 5 min</button><button type="button" disabled={showing} onClick={() => move(5)}>+ 5 min</button>
        <button type="button" disabled={showing} onClick={() => move(-1)}>− 1 min</button><button type="button" disabled={showing} onClick={() => move(1)}>+ 1 min</button>
      </div>
      <div aria-live="polite">{checked && <div className="verdict"><span className={`mark ${checked === 'right' ? 'g' : 'again'}`} aria-hidden="true">{checked === 'right' ? '✓' : '↻'}</span>{checked === 'right' && task ? task.praise : MESSAGES[checked]}</div>}</div>
      <div className="clock-actions">
        {task !== null && !finished && <button type="button" className="primary" onClick={check}>Sprawdź</button>}
        <button type="button" className={idle || finished ? 'primary' : 'secondary'} onClick={next}>{idle ? 'Daj mi godzinę do ustawienia' : showing ? (game ? 'Następne pytanie' : 'Następna godzina') : game ? 'Inne pytanie' : 'Inna godzina'}</button>
        {!game && task !== null && <button type="button" className="secondary" onClick={() => { tries.current = { wrong: 0, last: -1 }; setTask(null); setChecked(null); }}>Koniec zadań</button>}
      </div>
    </div>
    {showing && task && <div className="clock-answer" aria-live="polite">
      <p className="clock-legend"><span className="swatch" aria-hidden="true" />Szare wskazówki to Twoje ustawienie.</p>
      <p>{task.explain}</p>
    </div>}
  </div>;
}
