import { useState } from 'react';
import { canZoom, Picture, ZoomButton } from './ZoomPicture';
import { checkChoice, type PictureTask, type Result } from '../../generators/zerowka/picture-task';

interface State { task: PictureTask; chosen: string[]; wrong: string[]; result: Result | 'empty' | null; explained: boolean }
/** Działanie („2 + 4 = 6”) nie łamie się w połowie wiersza. */
const keepTogether = (text: string) => text.replace(/ ([+−=]) /g, '\u00a0$1\u00a0');
const fresh = (task: PictureTask): State => ({ task, chosen: [], wrong: [], result: null, explained: false });

const MESSAGES = {
  right: 'Dobrze!', wrong: 'Jeszcze nie. Spróbuj jeszcze raz.', missing: 'To, co zaznaczone, pasuje. Poszukaj jeszcze.',
  extra: 'Coś tu nie pasuje. Popraw i sprawdź jeszcze raz.', empty: 'Najpierw zaznacz obrazki.',
} as const;

/** Zadanie dla zerówki: klikanie obrazków i liczb, bez pisania. */
export default function PictureTaskView({ task, onNext }: { task: PictureTask; onNext: () => void }) {
  const [saved, setSaved] = useState<State>(() => fresh(task));
  // Nowe zadanie zaczyna od zera już przy pierwszym rysowaniu, tak samo jak w CheckTask.
  const state = saved.task === task ? saved : fresh(task);
  const update = (change: Partial<State>) => setSaved({ ...state, ...change });
  const done = state.result === 'right';

  function choose(id: string) {
    if (done) return;
    if (task.many) {
      const chosen = state.chosen.includes(id) ? state.chosen.filter((other) => other !== id) : [...state.chosen, id];
      update({ chosen, wrong: [], result: null });
      return;
    }
    const result = checkChoice(task, [id]);
    update({ chosen: [id], result, wrong: result === 'right' ? [] : [...new Set([...state.wrong, id])] });
  }

  function check() {
    if (state.chosen.length === 0) { update({ result: 'empty' }); return; }
    update({ result: checkChoice(task, state.chosen), wrong: state.chosen.filter((id) => !task.answers.includes(id)) });
  }

  const look = (id: string) => done && task.answers.includes(id) ? 'ok' : state.wrong.includes(id) ? 'bad' : '';

  return <div className="check-task picture-task" data-type={task.type}>
    <button type="button" className="other" onClick={onNext}>Inne zadanie</button>
    <p className="q">{keepTogether(task.prompt)}</p>
    {task.picture && <Picture html={task.picture} zoom={canZoom(task.type, task.picture)} />}
    <div className={`answers${task.stacked ? ' stacked' : ''}${task.compact ? ' compact' : ''}`} role="group" aria-label="Odpowiedzi">
      {task.options.map((option, index) => {
        const answer = <button type="button" key={option.id} data-option={option.id} className={look(option.id)} aria-label={option.label}
        aria-pressed={state.chosen.includes(option.id)} onClick={() => choose(option.id)}>
        {option.svg ? <span dangerouslySetInnerHTML={{ __html: option.svg }} /> : option.label}
        {option.caption && <span className="caption">{option.label}</span>}
      </button>;
        return canZoom(task.type, option.svg) ? <div className="zoom-option" key={option.id}>{answer}<ZoomButton name={`Powiększ zegar ${index + 1}`} /></div> : answer;
      })}
    </div>
    <div aria-live="polite">
      {state.result && (state.result === 'empty' ? <p className="note">{MESSAGES.empty}</p>
        : <div className="verdict"><span className={`mark ${done ? 'g' : 'again'}`} aria-hidden="true">{done ? '✓' : '↻'}</span>{MESSAGES[state.result]}</div>)}
      {state.explained && <div className="explain"><p>{keepTogether(task.explain)}</p>{task.explainPicture && <Picture html={task.explainPicture} zoom={canZoom(task.type, task.explainPicture)} />}</div>}
    </div>
    <div className="actions">
      {task.many && !done && <button type="button" className="primary" onClick={check}>Sprawdź</button>}
      {done && <button type="button" className="primary" onClick={onNext}>Następne zadanie</button>}
      <button type="button" className="secondary" onClick={() => update({ explained: true })}>Pokaż, jak</button>
    </div>
  </div>;
}
