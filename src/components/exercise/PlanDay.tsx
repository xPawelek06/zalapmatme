// Zabawa „Ułóż plan dnia” (lekcja Pory dnia, Paweł 2026-12-15): uczeń sam, bez dorosłego.
// Losuje od 5 do 8 zajęć o różnych porach (src/lib/plan-day.ts), uczeń klika je od najwcześniejszego do najpóźniejszego.
import { useState } from 'react';
import { digital } from '../../lib/clock';
import { drawPlan, type PlanItem } from '../../lib/plan-day';
import { createRandom } from '../../lib/random';
import { partOf } from '../../generators/klasy13/kalendarz';

export default function PlanDay() {
  const [items, setItems] = useState<PlanItem[] | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const sorted = items ? [...items].sort((a, b) => a.time - b.time) : [];
  const start = () => { setItems(drawPlan(createRandom(Math.floor(Math.random() * 2 ** 32)))); setOrder([]); setChecked(false); };
  const tap = (index: number) => {
    if (checked) return;
    setOrder((now) => now.includes(index) ? now.filter((i) => i !== index) : [...now, index]);
  };
  const right = (place: number) => items![order[place]!]!.time === sorted[place]!.time;
  const allRight = checked && order.every((_, place) => right(place));

  return <div className="plan-day">
    <p>Kliknij „Wylosuj plan dnia”. Dostaniesz kilka zajęć z godzinami. Klikaj je po kolei, od najwcześniejszego do najpóźniejszego. Pomyłka? Kliknij to samo jeszcze raz, żeby cofnąć.</p>
    <button type="button" className="primary" onClick={start}>{items ? 'Wylosuj nowy plan' : 'Wylosuj plan dnia'}</button>
    {items && <>
      <div className="plan-items">{items.map((item, index) => {
        const place = order.indexOf(index), state = checked && place >= 0 ? (right(place) ? 'ok' : 'bad') : '';
        return <button key={index} type="button" className={`plan-item ${state}`} aria-pressed={place >= 0} onClick={() => tap(index)}>
          <span className="plan-place">{place >= 0 ? place + 1 : ''}</span><b>{digital(item.time)}</b> {item.name}
        </button>;
      })}</div>
      {!checked && order.length === items.length && <button type="button" className="primary" onClick={() => setChecked(true)}>Sprawdź</button>}
      {checked && <div className="explain" aria-live="polite">
        <p><b>{allRight ? 'Brawo, cały plan jest dobrze!' : 'Jeszcze nie. Czerwone są na złym miejscu.'}</b></p>
        <p>Po kolei: {sorted.map((item, i) => `${i + 1}. ${digital(item.time)} ${item.name} (${partOf(item.time)})`).join(', ')}.</p>
        <button type="button" className="secondary" onClick={() => { setOrder([]); setChecked(false); }}>Ułóż jeszcze raz</button>
      </div>}
    </>}
  </div>;
}
