import { useState } from 'react';
import { checkFields, fieldParts, unreadable, partNames, type FieldResult, type InputField, type InputTask } from '../../generators/input-task';
import Uwaga from './Uwaga';
import { canZoom, Picture } from './ZoomPicture';
import { markText } from '../../lib/marks';
import { usesPaw } from '../../lib/uwaga';
import StepPlayer from './StepPlayer';

interface Props {
  task: InputTask;
  /** w ćwiczeniach: „Inne zadanie” i „Następne zadanie” */
  onNext?: () => void;
}

type Verdict = { kind: 'empty' } | { kind: 'note'; text: string } | { kind: 'form' } | { kind: 'partForm' } | { kind: 'partly' } | { kind: 'all' } | { kind: 'none' } | { kind: 'some'; good: number; total: number };
type Solution = 'none' | 'errors' | 'full';

/** Każde „Sprawdź” ustawia widok kroków od nowa: część dobrze → kroki z błędem, inaczej bez kroków. */
export function solutionAfterCheck(verdict: Verdict): Solution {
  return verdict.kind === 'some' ? 'errors' : 'none';
}

export function verdictFor(results: boolean[]): Verdict {
  const good = results.filter(Boolean).length;
  if (good === results.length) return { kind: 'all' };
  if (good === 0) return { kind: 'none' };
  return { kind: 'some', good, total: results.length };
}

/** Dobra wartość w innej postaci (np. 6/8 zamiast 3/4) to nie „wszystko źle”. */
export function verdictForFields(results: FieldResult[]): Verdict {
  // Typowa pomyłka z własnym komunikatem (np. brak + 12), gdy reszta pól jest dobra.
  const noted = results.filter((result) => result.note);
  if (new Set(noted.map(({ note }) => note)).size === 1 && results.every((result) => result.ok || result.note)) return { kind: 'note', text: noted[0]!.note! };
  // Same przypadkowe znaki: podpowiedź, jak pisać.
  const strange = results.find((result) => result.unreadable);
  if (strange && results.every((result) => !result.ok)) return { kind: 'note', text: strange.unreadable! };
  const form = results.some((result) => result.sameValue);
  if (form && results.every((result) => result.ok || result.sameValue)) return { kind: 'form' };
  const verdict = verdictFor(results.map((result) => result.ok));
  if (verdict.kind !== 'none') return verdict;
  if (form) return { kind: 'partForm' };
  return results.some(isPartlyRight) ? { kind: 'partly' } : verdict;
}

/** Ułamek z jednym dobrym okienkiem, np. dobry licznik i zły mianownik. */
function isPartlyRight(result: FieldResult): boolean {
  return !result.ok && !result.sameValue && result.parts.some(Boolean);
}

/** Które okienko jest dobre, a które złe: „Licznik dobrze, mianownik źle.” */
export function partsNote(result: FieldResult, field: InputField): string | null {
  if (!isPartlyRight(result)) return null;
  const names = partNames(field);
  const text = result.parts.map((ok, index) => `${names[index]} ${ok ? 'dobrze' : 'źle'}`).join(', ');
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}

/** single: zadanie ma jedno okienko, więc „Źle” zamiast „Wszystko źle”. */
export function VerdictView({ verdict, single = false }: { verdict: Verdict; single?: boolean }) {
  const bad = (text: string) => <div className="verdict"><span className="mark r">✗</span>{text}</div>;
  switch (verdict.kind) {
    case 'empty': return <p className="note">Najpierw wpisz odpowiedź w pola.</p>;
    case 'note': return bad(verdict.text);
    case 'all': return <div className="verdict"><span className="mark g">✓</span>Dobrze!</div>;
    case 'form': return bad('Wartość jest dobra, ale zapis nie jest taki, jak w poleceniu. Popraw go i kliknij „Sprawdź”.');
    case 'partForm': return bad('Jeszcze nie. Część odpowiedzi ma dobrą wartość, ale zły zapis. Popraw i kliknij „Sprawdź” albo zobacz rozwiązanie.');
    case 'partly': return bad('Jeszcze nie, ale część jest dobra. Popraw czerwone okienka i kliknij „Sprawdź” albo zobacz rozwiązanie.');
    case 'none': return bad(`${single ? 'Źle' : 'Wszystko źle'}. Popraw i kliknij „Sprawdź” albo zobacz rozwiązanie.`);
    case 'some': return bad(`${verdict.good} z ${verdict.total} dobrze. Zobacz, gdzie jest błąd:`);
  }
}

/** Znaki porównania czytane przez czytnik ekranu. */
const SIGN_NAMES: Record<string, string> = { '<': 'mniejsze', '=': 'równe', '>': 'większe' };

const Rich = ({ text, as: Tag = 'span', className }: { text: string; as?: 'span' | 'p' | 'div'; className?: string }) =>
  <Tag className={className} dangerouslySetInnerHTML={{ __html: markText(text) }} />;

/** Klawiatura na telefonie. Cyfrowa na iPhonie nie ma minusa, dlatego przy liczbach ujemnych jest zwykła. */
function keyboard(field: InputField, part: number): 'text' | 'decimal' | 'numeric' {
  if (field.kind === 'text' || field.kind === 'expr' || field.kind === 'int' || (field.kind === 'sci' && part === 1)) return 'text';
  return field.kind === 'dec' || field.kind === 'sci' ? 'decimal' : 'numeric';
}

interface State {
  /** zadanie, którego dotyczą odpowiedzi i wyniki poniżej */
  task: InputTask;
  values: string[][];
  results: FieldResult[] | null;
  /** pola, których odpowiedzi brakuje (checkFields) */
  missing: Set<number>;
  verdict: Verdict | null;
  solution: Solution;
}

function freshState(task: InputTask): State {
  const values = task.fields.map((field) => Array.from({ length: fieldParts(field) }, () => ''));
  return { task, values, results: null, missing: new Set(), verdict: null, solution: 'none' };
}

export default function CheckTask({ task, onNext }: Props) {
  const [saved, setSaved] = useState<State>(() => freshState(task));
  // Nowe zadanie zaczyna od zera już przy pierwszym rysowaniu. Wyniki poprzedniego mają inną liczbę pól
  // i narysowanie nowego zadania razem z nimi kończyło się błędem, po którym ćwiczenie znikało.
  const current = (state: State) => state.task === task ? state : freshState(task);
  const { values, results, missing, verdict, solution } = current(saved);
  const update = (change: Partial<State>) => setSaved((old) => ({ ...current(old), ...change }));

  function setValue(fieldIndex: number, part: number, value: string) {
    setSaved((old) => {
      const state = current(old);
      return { ...state, values: state.values.map((row, index) => index === fieldIndex ? row.map((cell, k) => k === part ? value : cell) : row) };
    });
  }

  function check() {
    if (values.every((row) => row.every((cell) => cell.trim() === ''))) {
      update({ verdict: { kind: 'empty' }, results: null, solution: 'none' });
      return;
    }
    const { results: next, missing: lacking } = checkFields(task, values);
    for (const [index, result] of next.entries()) {
      const note = result.ok || result.note ? null : unreadable(task, index, values[index]?.[0] ?? '');
      if (note) next[index] = { ...result, unreadable: note };
    }
    const verdictNow = verdictForFields(next);
    update({ results: next, missing: lacking, verdict: verdictNow, solution: solutionAfterCheck(verdictNow) });
  }

  const wrongSteps = new Set(task.fields.filter((_, index) => results && missing.has(index)).map((field) => field.step));
  const showHint = task.hintField === undefined || (results !== null && missing.has(task.hintField));
  const typo = results?.some((result) => result.missingDiacritics) && verdict?.kind !== 'none';

  const input = (fieldIndex: number, part: number, label: string, wide = false) => {
    const state = results?.[fieldIndex]?.parts[part];
    const field = task.fields[fieldIndex]!;
    return <input
      className={`${wide ? 'wide' : ''} ${state === undefined ? '' : state ? 'ok' : 'bad'}`}
      inputMode={keyboard(field, part)}
      autoComplete="off"
      {...(field.kind === 'expr' ? { autoCapitalize: 'none', autoCorrect: 'off', spellCheck: false } : {})}
      aria-label={label}
      value={values[fieldIndex]?.[part] ?? ''}
      onChange={(event) => setValue(fieldIndex, part, event.target.value)}
      onKeyDown={(event) => { if (event.key === 'Enter') check(); }}
    />;
  };

  const mark = (fieldIndex: number) => {
    const result = results?.[fieldIndex];
    if (!result) return null;
    return <span className={`mark ${result.ok ? 'g' : 'r'}`} aria-label={result.ok ? 'dobrze' : 'źle'}>{result.ok ? '✓' : '✗'}</span>;
  };

  const fieldView = (field: InputField, index: number) => <div className="field" key={index}>
    <Rich className="field-label" text={field.label.replace(/(\d+)\/(\d+)/g, '{{$1/$2}}')} />
    <span className="in">
      {field.kind === 'frac'
        ? <span className="frin">{input(index, 0, `${field.label}, licznik`)}<span className="line" />{input(index, 1, `${field.label}, mianownik`)}</span>
        : field.kind === 'mixed'
          ? <span className="mxin">{input(index, 0, `${field.label}, część całkowita`)}<span className="frin">{input(index, 1, `${field.label}, licznik`)}<span className="line" />{input(index, 2, `${field.label}, mianownik`)}</span></span>
          : field.kind === 'power'
            ? <span className="pwin">{input(index, 0, `${field.label}, podstawa`)}<span className="exp">{input(index, 1, `${field.label}, wykładnik`)}</span></span>
          : field.kind === 'root'
            ? <span className="rtin">{input(index, 0, `${field.label}, liczba przed pierwiastkiem`)}<span className="sign">{field.cube ? '∛' : '√'}</span>{input(index, 1, `${field.label}, liczba pod pierwiastkiem`)}</span>
          : field.kind === 'sci'
            ? <span className="pwin sci">{input(index, 0, `${field.label}, pierwsza liczba`)}<span className="ten">· 10</span><span className="exp">{input(index, 1, `${field.label}, wykładnik`)}</span></span>
          : field.kind === 'choice'
            ? <span className={`choice ${results?.[index] ? (results[index]!.ok ? 'okc' : 'badc') : ''}`} role="group" aria-label={field.label}>
                {field.options.map((option) => <button type="button" key={option} aria-label={SIGN_NAMES[option]} aria-pressed={values[index]?.[0] === option} onClick={() => setValue(index, 0, option)}>{option}</button>)}
              </span>
            : input(index, 0, field.label, field.kind === 'text' || (field.kind === 'expr' && !field.short))}
      {mark(index)}
    </span>
    {results?.[index]?.sameValue && results.length > 1 && <span className="field-note">Dobra wartość, popraw zapis.</span>}
    {results?.[index]?.unreadable && results.length > 1 && verdict?.kind !== 'note' && <span className="field-note">{results[index]!.unreadable}</span>}
    {results?.[index] && partsNote(results[index]!, field) && <span className="field-note">{partsNote(results[index]!, field)}</span>}
  </div>;

  return <div className="check-task">
    {onNext && <button type="button" className="other" onClick={onNext}>Inne zadanie</button>}
    <Rich as="p" className="q" text={solution !== 'none' && task.markedPrompt ? task.markedPrompt : task.prompt} />
    {task.picture && <Picture html={task.picture} zoom={canZoom(task.type, task.picture)} />}
    {task.layout === 'division'
      ? <div className="fields division">{fieldView(task.fields[0]!, 0)}<span className="divsign">:</span>{fieldView(task.fields[1]!, 1)}</div>
      : <div className={`fields ${task.layout === 'compare' ? 'cmp' : ''}`}>{task.fields.map(fieldView)}</div>}
    {task.fields.some((field) => field.kind === 'mixed' && field.maybeWhole) && <p className="note">Gdy wynik nie ma całości, zostaw pierwsze okienko puste.</p>}
    {task.anyOrder && <p className="note">Kolejność wpisywania wyrazów nie ma znaczenia.</p>}
    {task.fields.some((field) => field.kind === 'root') && <p className="note">Gdy przed pierwiastkiem nie ma liczby, zostaw pierwsze okienko puste.</p>}
    <div aria-live="polite">
      {verdict && <VerdictView verdict={verdict} single={task.fields.length === 1 && fieldParts(task.fields[0]!) === 1} />}
      {typo && <p className="note">Uznane. Pamiętaj o polskich literach: {task.fields.filter((f) => f.kind === 'text').map((f) => f.answer).join(' ')}.</p>}
      {solution !== 'none' && <>
        {task.steps.some(({ line }) => line)
          ? <StepPlayer key={`${task.seed} ${solution} ${[...wrongSteps]}`} steps={task.steps} paw={usesPaw(task.type)} notes={showHint ? [{ text: task.hint }] : []} {...(solution === 'errors' ? { wrong: wrongSteps, start: Math.min(...wrongSteps) } : {})} />
          : <ol className="steps">{task.steps.map((step, index) => {
          const wrong = solution === 'errors' && wrongSteps.has(index);
          return <li key={index} className={wrong ? 'wrong' : ''}><div>
            <b>{step.label}</b>{wrong && <span className="stepwrong">Tu jest błąd.</span>}<Rich text={step.text} />
          </div></li>;
        })}</ol>}
        {showHint && !task.steps.some(({ line }) => line) && <Uwaga html={markText(task.hint)} paw={usesPaw(task.type)} />}
      </>}
    </div>
    <div className="actions">
      <button type="button" className="primary" onClick={check}>Sprawdź</button>
      <button type="button" className="secondary" onClick={() => update({ solution: 'full' })}>Sprawdź rozwiązanie</button>
      {onNext && verdict?.kind === 'all' && <button type="button" className="secondary" onClick={onNext}>Następne zadanie</button>}
    </div>
  </div>;
}
