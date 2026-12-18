// Ruchomy zegar (klasy 1–3), ten sam zegar i obsługa w każdej lekcji, różni się losowanie i polecenie (kind):
//  • words: „Ustaw zegar: wpół do ósmej” (Zegar wskazówkowy),
//  • digits: „Ustaw zegar: 15:20” (Godziny i minuty),
//  • later: „Która godzina będzie?” (Upływ czasu): zegar stoi na godzinie startowej, uczeń ustawia godzinę za jakiś czas,
//  • mixed: losowo któryś z trzech (Powtórzenie).
// Wspólne: przeciąganie wskazówek, przyciski, dwie próby. Po drugim błędzie zegar pokazuje poprawne wskazówki,
// a pod nimi szare wskazówki ucznia (ustawienie z drugiej próby), legendę i wytłumaczenie.
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { dayPart, digital, faceBody, hourAngle, howToSet, howToSetDigits, minuteOf, spoken, at, wrapDay } from '../../lib/clock';
import { answerOf, drawDigits, drawQuestion, drawWords, explainOf, praiseOf, promptOf, type Question } from '../../lib/clock-game';
import { createRandom, type RandomSource } from '../../lib/random';

/** Najkrótsza droga między dwoma kątami albo minutami, np. z 58 na 2 minuty to +4. */
const shortest = (from: number, to: number, full: number) => ((to - from + full * 1.5) % full) - full / 2;
/** Losowanie z Math.random (godzina do ustawienia zmienia się przy każdym kliknięciu). */
const live: RandomSource = { next: Math.random, int: (min, max) => min + Math.floor(Math.random() * (max - min + 1)) };
export type ClockKind = 'words' | 'digits' | 'later' | 'mixed';

type Verdict = 'right' | 'again' | 'move' | 'show' | null;
const MESSAGES: Record<NonNullable<Verdict>, string> = {
  right: 'Dobrze!',
  again: 'Jeszcze nie. Spróbuj jeszcze raz. Jeśli się nie uda, pokażę Ci, jak to ustawić.',
  move: 'Najpierw przesuń wskazówki, potem kliknij „Sprawdź”.',
  show: 'Zobacz, jak to ustawić.',
};

interface Task { answer: number; prompt: ReactNode; explain: string; praise: string; question?: Question }
const wordsTask = (answer: number): Task => ({ answer, prompt: <>Ustaw zegar: <b>{spoken(answer)}</b></>, explain: howToSet(answer), praise: MESSAGES.right });
const digitsTask = (answer: number): Task => ({ answer, prompt: <>Ustaw zegar: <b>{digital(answer)}</b></>, explain: howToSetDigits(answer), praise: MESSAGES.right });
const laterTask = (question: Question): Task => ({ answer: answerOf(question), prompt: promptOf(question), explain: explainOf(question), praise: praiseOf(question), question });

/** Ruchomy zegar: długa wskazówka pociąga krótką, tak jak w prawdziwym. */
export default function ClockPlay({ kind }: { kind: ClockKind }) {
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
    const chosen = kind === 'mixed' ? (['words', 'digits', 'later'] as const)[live.int(0, 2)]! : kind;
    if (chosen === 'later') {
      const question = drawQuestion(createRandom(Math.floor(Math.random() * 2 ** 32)));
      tries.current = { wrong: 0, last: question.start % 720 };
      setTime(question.start); setTask(laterTask(question));
    } else {
      tries.current = { wrong: 0, last: time % 720 };
      setTask(chosen === 'digits' ? digitsTask(drawDigits(live)) : wordsTask(drawWords(live)));
    }
    setChecked(null);
  }
  // Pytanie losujemy dopiero w przeglądarce, żeby strona z serwera i z przeglądarki się nie rozjechały.
  useEffect(() => { if (kind === 'later') next(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const finished = checked === 'right' || showing;
  const face = faceBody(showing && task ? task.answer : time, { minutes: true, ghost: showing ? time : undefined });
  const label = showing && task ? `poprawny zegar: ${spoken(task.answer)}; szare wskazówki to ustawienie ucznia` : `ruchomy zegar, ${digital(time)}`;
  const idle = task === null;
  const noun = kind === 'later' ? { next: 'e pytanie', other: 'e pytanie' } : kind === 'mixed' ? { next: 'e zadanie', other: 'e zadanie' } : { next: 'a godzina', other: 'a godzina' };

  return <div className="card clock-play">
    <svg viewBox="-20 -20 240 240" role="img" aria-label={label} className={showing ? 'locked' : undefined} onPointerDown={start} onPointerMove={turn} onPointerUp={stop} onPointerCancel={stop}
      dangerouslySetInnerHTML={{ __html: face }} />
    <div className="clock-side">
      {idle
        ? (kind === 'later' ? <p className="clock-goal">Chwila, losuję godzinę.</p> : <><p className="clock-digits">{digital(time)}</p><p>{spoken(time)}<br /><small>{dayPart(time)}</small></p></>)
        : <p className="clock-goal">{task.prompt}</p>}
      <div className="clock-buttons">
        <button type="button" disabled={showing} onClick={() => move(-60)}>− 1 godz.</button><button type="button" disabled={showing} onClick={() => move(60)}>+ 1 godz.</button>
        <button type="button" disabled={showing} onClick={() => move(-5)}>− 5 min</button><button type="button" disabled={showing} onClick={() => move(5)}>+ 5 min</button>
        <button type="button" disabled={showing} onClick={() => move(-1)}>− 1 min</button><button type="button" disabled={showing} onClick={() => move(1)}>+ 1 min</button>
      </div>
      <div aria-live="polite">{checked && <div className="verdict"><span className={`mark ${checked === 'right' ? 'g' : 'again'}`} aria-hidden="true">{checked === 'right' ? '✓' : '↻'}</span>{checked === 'right' && task ? task.praise : MESSAGES[checked]}</div>}</div>
      <div className="clock-actions">
        {task !== null && !finished && <button type="button" className="primary" onClick={check}>Sprawdź</button>}
        <button type="button" className={idle || finished ? 'primary' : 'secondary'} onClick={next}>{idle ? 'Daj mi godzinę do ustawienia' : showing ? `Następn${noun.next}` : `Inn${noun.other}`}</button>
        {kind !== 'later' && task !== null && <button type="button" className="secondary" onClick={() => { tries.current = { wrong: 0, last: -1 }; setTask(null); setChecked(null); }}>Koniec zadań</button>}
      </div>
    </div>
    {showing && task && <div className="clock-answer" aria-live="polite">
      <p className="clock-legend"><span className="swatch good" aria-hidden="true" />Kolorowe wskazówki to poprawna odpowiedź.</p>
      <p className="clock-legend"><span className="swatch" aria-hidden="true" />Szare wskazówki to Twoje ustawienie.</p>
      <p>{task.explain}</p>
    </div>}
  </div>;
}
