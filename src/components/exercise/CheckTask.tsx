import { useEffect, useMemo, useState } from 'react';
import { checkField, fieldParts, type FieldResult, type InputField, type InputTask } from '../../generators/input-task';
import Uwaga from './Uwaga';
import { richText } from '../../lib/fraction-pictures';

interface Props {
  task: InputTask;
  /** w ćwiczeniach: „Inne zadanie” i „Następne zadanie” */
  onNext?: () => void;
}

type Verdict = { kind: 'empty' } | { kind: 'form' } | { kind: 'all' } | { kind: 'none' } | { kind: 'some'; good: number; total: number };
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

/** Znaki porównania czytane przez czytnik ekranu. */
const SIGN_NAMES: Record<string, string> = { '<': 'mniejsze', '=': 'równe', '>': 'większe' };

const Rich = ({ text, as: Tag = 'span', className }: { text: string; as?: 'span' | 'p' | 'div'; className?: string }) =>
  <Tag className={className} dangerouslySetInnerHTML={{ __html: richText(text) }} />;

export default function CheckTask({ task, onNext }: Props) {
  const empty = useMemo(() => task.fields.map((field) => Array.from({ length: fieldParts(field) }, () => '')), [task]);
  const [values, setValues] = useState<string[][]>(empty);
  const [results, setResults] = useState<FieldResult[] | null>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [solution, setSolution] = useState<Solution>('none');

  useEffect(() => { setValues(empty); setResults(null); setVerdict(null); setSolution('none'); }, [empty]);

  function setValue(fieldIndex: number, part: number, value: string) {
    setValues((old) => old.map((row, index) => index === fieldIndex ? row.map((cell, k) => k === part ? value : cell) : row));
  }

  function check() {
    if (values.every((row) => row.every((cell) => cell.trim() === ''))) {
      setVerdict({ kind: 'empty' }); setResults(null); setSolution('none'); return;
    }
    const next = task.fields.map((field, index) => checkField(field, values[index] ?? []));
    // Dobra wartość w innej postaci (np. 6/8 zamiast 3/4) to nie „wszystko źle”.
    const onlyForm = next.some((result) => !result.ok) && next.every((result) => result.ok || result.sameValue);
    const verdictNow: Verdict = onlyForm ? { kind: 'form' } : verdictFor(next.map((result) => result.ok));
    setResults(next);
    setVerdict(verdictNow);
    setSolution(solutionAfterCheck(verdictNow));
  }

  const wrongSteps = new Set(task.fields.filter((_, index) => results && !results[index]!.ok).map((field) => field.step));
  const typo = results?.some((result) => result.missingDiacritics) && verdict?.kind !== 'none';

  const input = (fieldIndex: number, part: number, label: string, wide = false) => {
    const state = results?.[fieldIndex]?.parts[part];
    const field = task.fields[fieldIndex]!;
    return <input
      className={`${wide ? 'wide' : ''} ${state === undefined ? '' : state ? 'ok' : 'bad'}`}
      inputMode={field.kind === 'text' ? 'text' : field.kind === 'dec' ? 'decimal' : 'numeric'}
      autoComplete="off"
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
    <span className="field-label">{field.label}</span>
    <span className="in">
      {field.kind === 'frac'
        ? <span className="frin">{input(index, 0, `${field.label}, licznik`)}<span className="line" />{input(index, 1, `${field.label}, mianownik`)}</span>
        : field.kind === 'mixed'
          ? <span className="mxin">{input(index, 0, `${field.label}, część całkowita`)}<span className="frin">{input(index, 1, `${field.label}, licznik`)}<span className="line" />{input(index, 2, `${field.label}, mianownik`)}</span></span>
          : field.kind === 'choice'
            ? <span className={`choice ${results?.[index] ? (results[index]!.ok ? 'okc' : 'badc') : ''}`} role="group" aria-label={field.label}>
                {field.options.map((option) => <button type="button" key={option} aria-label={SIGN_NAMES[option]} aria-pressed={values[index]?.[0] === option} onClick={() => setValue(index, 0, option)}>{option}</button>)}
              </span>
            : input(index, 0, field.label, field.kind === 'text')}
      {mark(index)}
    </span>
  </div>;

  return <div className="check-task">
    {onNext && <button type="button" className="other" onClick={onNext}>Inne zadanie</button>}
    <Rich as="p" className="q" text={task.prompt} />
    {task.picture && <div className="picture" dangerouslySetInnerHTML={{ __html: task.picture }} />}
    {task.layout === 'division'
      ? <div className="fields division">{fieldView(task.fields[0]!, 0)}<span className="divsign">:</span>{fieldView(task.fields[1]!, 1)}</div>
      : <div className="fields">{task.fields.map(fieldView)}</div>}
    <div aria-live="polite">
      {verdict?.kind === 'empty' && <p className="note">Najpierw wpisz odpowiedź w pola.</p>}
      {verdict?.kind === 'all' && <div className="verdict"><span className="mark g">✓</span>Dobrze!</div>}
      {verdict?.kind === 'form' && <div className="verdict"><span className="mark r">✗</span>Wartość jest dobra, ale zapis nie jest taki, jak w poleceniu. Popraw go i kliknij „Sprawdź”.</div>}
      {verdict?.kind === 'none' && <div className="verdict"><span className="mark r">✗</span>Wszystko źle. Popraw i kliknij „Sprawdź” albo zobacz rozwiązanie.</div>}
      {verdict?.kind === 'some' && <div className="verdict"><span className="mark r">✗</span>{verdict.good} z {verdict.total} dobrze. Zobacz, gdzie jest błąd:</div>}
      {typo && <p className="note">Uznane. Pamiętaj o polskich literach: {task.fields.filter((f) => f.kind === 'text').map((f) => f.answer).join(' ')}.</p>}
      {solution !== 'none' && <>
        <ol className="steps">{task.steps.map((step, index) => {
          const wrong = solution === 'errors' && wrongSteps.has(index);
          return <li key={index} className={wrong ? 'wrong' : ''}><div>
            <b>{step.label}</b>{wrong && <span className="stepwrong">Tu jest błąd.</span>}<Rich text={step.text} />
          </div></li>;
        })}</ol>
        <Uwaga html={richText(task.hint)} />
      </>}
    </div>
    <div className="actions">
      <button type="button" className="primary" onClick={check}>Sprawdź</button>
      <button type="button" className="secondary" onClick={() => setSolution('full')}>Sprawdź rozwiązanie</button>
      {onNext && verdict?.kind === 'all' && <button type="button" className="secondary" onClick={onNext}>Następne zadanie</button>}
    </div>
  </div>;
}
