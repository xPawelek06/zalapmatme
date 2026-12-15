// Zabawa „Ułóż plan dnia” (lekcja Pory dnia, Paweł 2026-12-15): uczeń sam, bez dorosłego.
// Losuje 5 zajęć o różnych porach, uczeń klika je od najwcześniejszego do najpóźniejszego.
import { useState } from 'react';
import { at, digital } from '../../lib/clock';
import { partOf } from '../../generators/klasy13/kalendarz';

const ACTIVITIES: [string, number, number][] = [
  ['śniadanie', at(6, 30), at(8)], ['wyjście do szkoły', at(7, 15), at(8)], ['lekcja WF', at(8), at(12, 30)], ['drugie śniadanie', at(10), at(11, 30)],
  ['obiad', at(13), at(15, 30)], ['trening piłki', at(15), at(18)], ['angielski', at(14), at(18)], ['odrabianie lekcji', at(15), at(18, 30)],
  ['spacer z psem', at(16), at(20)], ['kolacja', at(18), at(19, 30)], ['kąpiel', at(19), at(20, 30)], ['czytanie przed snem', at(20), at(21, 30)],
  ['wizyta u babci', at(10), at(18)], ['zakupy z mamą', at(10), at(19)],
];
const rnd = (from: number, to: number) => from + Math.floor(Math.random() * (to - from + 1));

function draw() {
  for (;;) {
    const chosen = [...ACTIVITIES].sort(() => Math.random() - 0.5).slice(0, 5);
    const items = chosen.map(([name, from, to]) => ({ name, time: from + rnd(0, Math.floor((to - from) / 5)) * 5 }));
    if (new Set(items.map((i) => i.time)).size === 5) return items;
  }
}

export default function PlanDay() {
  const [items, setItems] = useState<{ name: string; time: number }[] | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const sorted = items ? [...items].sort((a, b) => a.time - b.time) : [];
  const start = () => { setItems(draw()); setOrder([]); setChecked(false); };
  const tap = (index: number) => {
    if (checked) return;
    setOrder((now) => now.includes(index) ? now.filter((i) => i !== index) : [...now, index]);
  };
  const right = (place: number) => items![order[place]!]!.time === sorted[place]!.time;
  const allRight = checked && order.every((_, place) => right(place));

  return <div className="plan-day">
    <p>Kliknij „Wylosuj plan dnia”. Dostaniesz 5 zajęć z godzinami. Klikaj je po kolei, od najwcześniejszego do najpóźniejszego. Pomyłka? Kliknij to samo jeszcze raz, żeby cofnąć.</p>
    <button type="button" className="primary" onClick={start}>{items ? 'Wylosuj nowy plan' : 'Wylosuj plan dnia'}</button>
    {items && <>
      <div className="plan-items">{items.map((item, index) => {
        const place = order.indexOf(index), state = checked && place >= 0 ? (right(place) ? 'ok' : 'bad') : '';
        return <button key={index} type="button" className={`plan-item ${state}`} aria-pressed={place >= 0} onClick={() => tap(index)}>
          <span className="plan-place">{place >= 0 ? place + 1 : ''}</span><b>{digital(item.time)}</b> {item.name}
        </button>;
      })}</div>
      {!checked && order.length === 5 && <button type="button" className="primary" onClick={() => setChecked(true)}>Sprawdź</button>}
      {checked && <div className="explain" aria-live="polite">
        <p><b>{allRight ? 'Brawo, cały plan jest dobrze!' : 'Jeszcze nie. Czerwone są na złym miejscu.'}</b></p>
        <p>Po kolei: {sorted.map((item, i) => `${i + 1}. ${digital(item.time)} ${item.name} (${partOf(item.time)})`).join(', ')}.</p>
        <button type="button" className="secondary" onClick={() => { setOrder([]); setChecked(false); }}>Ułóż jeszcze raz</button>
      </div>}
    </>}
  </div>;
}
