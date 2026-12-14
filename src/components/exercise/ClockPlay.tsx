import { useRef, useState, type PointerEvent } from 'react';
import { at, digital, faceBody, hourAngle, hourOf, minuteOf, spoken, wrapDay } from '../../lib/clock';

/** Najkrótsza droga między dwoma kątami albo minutami, np. z 58 na 2 minuty to +4. */
const shortest = (from: number, to: number, full: number) => ((to - from + full * 1.5) % full) - full / 2;
const randomTarget = () => at(Math.floor(Math.random() * 12), Math.floor(Math.random() * 12) * 5);

/** Ruchomy zegar: długa wskazówka pociąga krótką, tak jak w prawdziwym. */
export default function ClockPlay() {
  const [time, setTime] = useState(at(7, 30));
  const [target, setTarget] = useState<number | null>(null);
  const [checked, setChecked] = useState<'right' | 'wrong' | null>(null);
  const dragged = useRef<'hour' | 'minute' | null>(null);
  const move = (change: number) => { setTime((now) => wrapDay(now + change)); setChecked(null); };

  function pointer(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * 240 - 120, y = (event.clientY - box.top) / box.height * 240 - 120;
    return { angle: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, distance: Math.hypot(x, y) };
  }
  function start(event: PointerEvent<SVGSVGElement>) {
    const { angle, distance } = pointer(event);
    // Krótką wskazówkę łapiesz tylko blisko niej, wszędzie indziej ruszasz długą.
    dragged.current = distance < 42 && Math.abs(shortest(hourAngle(time), angle, 360)) < 25 ? 'hour' : 'minute';
    event.currentTarget.setPointerCapture(event.pointerId);
    turn(event);
  }
  function turn(event: PointerEvent<SVGSVGElement>) {
    if (!dragged.current) return;
    const { angle } = pointer(event), hand = dragged.current;
    setTime((now) => wrapDay(now + (hand === 'minute' ? shortest(minuteOf(now), Math.round(angle / 6) % 60, 60) : shortest(now % 720, Math.round(angle / 2.5) * 5 % 720, 720))));
    setChecked(null);
  }
  const stop = () => { dragged.current = null; };
  const check = () => setChecked(target !== null && target % 720 === time % 720 ? 'right' : 'wrong');
  const next = () => { setTarget(randomTarget()); setChecked(null); };
  const hour = hourOf(time), part = hour < 5 || hour >= 22 ? 'noc' : hour < 12 ? 'przed południem' : hour < 18 ? 'po południu' : 'wieczór';

  return <div className="card clock-play">
    <svg viewBox="-20 -20 240 240" role="img" aria-label={`ruchomy zegar, ${digital(time)}`} onPointerDown={start} onPointerMove={turn} onPointerUp={stop} onPointerCancel={stop}
      dangerouslySetInnerHTML={{ __html: faceBody(time, { minutes: true }) }} />
    <div className="clock-side">
      {target === null
        ? <><p className="clock-digits">{digital(time)}</p><p>{spoken(time)}<br /><small>{part}</small></p></>
        : <p className="clock-goal">Ustaw zegar: <b>{spoken(target)}</b></p>}
      <div className="clock-buttons">
        <button type="button" onClick={() => move(-60)}>− 1 godz.</button><button type="button" onClick={() => move(60)}>+ 1 godz.</button>
        <button type="button" onClick={() => move(-5)}>− 5 min</button><button type="button" onClick={() => move(5)}>+ 5 min</button>
        <button type="button" onClick={() => move(-1)}>− 1 min</button><button type="button" onClick={() => move(1)}>+ 1 min</button>
      </div>
      <div aria-live="polite">{checked && <div className="verdict"><span className={`mark ${checked === 'right' ? 'g' : 'again'}`} aria-hidden="true">{checked === 'right' ? '✓' : '↻'}</span>{checked === 'right' ? 'Dobrze!' : 'Jeszcze nie. Spróbuj jeszcze raz.'}</div>}</div>
      <div className="clock-actions">
        {target !== null && checked !== 'right' && <button type="button" className="primary" onClick={check}>Sprawdź</button>}
        <button type="button" className={target === null || checked === 'right' ? 'primary' : 'secondary'} onClick={next}>{target === null ? 'Daj mi godzinę do ustawienia' : 'Inna godzina'}</button>
        {target !== null && <button type="button" className="secondary" onClick={() => { setTarget(null); setChecked(null); }}>Koniec zadań</button>}
      </div>
    </div>
  </div>;
}
