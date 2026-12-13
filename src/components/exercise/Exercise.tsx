import katex from 'katex';
import { useEffect, useState } from 'react';
import { answerToLatex } from '../../lib/answers';
import { generateTask, type Task } from '../../generators';
import StepVisual from './StepVisual';
import { resolveBoxes } from '../../generators/visual';

const names = ['łatwy', 'średni', 'trudny'];

interface Props {
  levels: [string, string, string];
}

function renderMath(source: string): string {
  return katex.renderToString(source, { throwOnError: false, output: 'htmlAndMathml' });
}

function taskFromUrl(levels: string[]): { type: string; seed: number } | null {
  const value = new URLSearchParams(window.location.search).get('z');
  const match = value?.match(/^([a-z0-9-]+)\.(\d{1,6})$/);
  if (!match) return null;
  const seed = Number(match[2]);
  return levels.includes(match[1]) && seed >= 1 && seed <= 999999 ? { type: match[1], seed } : null;
}

export default function Exercise({ levels }: Props) {
  const [level, setLevel] = useState(0);
  const [task, setTask] = useState<Task | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [solution, setSolution] = useState(false);
  const [methodIndex, setMethodIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [showAllSteps, setShowAllSteps] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const shared = taskFromUrl(levels);
    if (!shared) return;
    setLevel(levels.indexOf(shared.type));
    setTask(generateTask(shared.type, shared.seed));
  }, [levels]);

  function drawNext() {
    const seed = crypto.getRandomValues(new Uint32Array(1))[0] % 999999 + 1;
    const nextTask = generateTask(levels[level], seed);
    const url = new URL(window.location.href);
    url.searchParams.set('z', `${nextTask.type}.${seed}`);
    window.history.replaceState(null, '', url);
    setTask(nextTask);
    setRevealed(false);
    setSolution(false);
    setMethodIndex(0);
    setStepIndex(0);
    setShowAllSteps(false);
    setCopied(false);
  }

  function chooseLevel(index: number) {
    setLevel(index);
    setTask(null);
    setRevealed(false);
    setSolution(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('z');
    window.history.replaceState(null, '', url);
  }

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
  }

  const method = task?.methods[methodIndex];
  const history = (() => {
    if (!method) return [];
    const seen = new Set<string>();
    const states = method.steps.slice(0, stepIndex).flatMap((step) => {
      if (!step.visual) return [];
      const line = resolveBoxes(step.visual.line, 'result');
      const key = JSON.stringify(line);
      if (seen.has(key)) return [];
      seen.add(key);
      return [{ visual: { ...step.visual, line }, key }];
    });
    const currentLine = method.steps[stepIndex]?.visual?.line;
    const current = currentLine && resolveBoxes(currentLine, 'body');
    if (current && states.at(-1)?.key === JSON.stringify(current)) states.pop();
    return states;
  })();

  return <div className="exercise">
    <div className="levels" role="group" aria-label="Poziom">
      {levels.map((_, index) => <button key={index} type="button" aria-pressed={level === index} onClick={() => chooseLevel(index)}>
        Poziom {index + 1}<small>{names[index]}</small>
      </button>)}
    </div>
    {!task && <>
      <p className="empty">Wybierz poziom i wylosuj zadanie. Rozwiąż je na kartce, potem sprawdź wynik.</p>
      <button className="primary" type="button" onClick={drawNext}>Losuj zadanie</button>
    </>}
    {task && <>
      <article className="task-card">
        <div className="task-header"><p className="meta">Zadanie · poziom {level + 1}</p>
          <button className="other-task" type="button" onClick={drawNext}>Inne zadanie</button>
        </div>
        <p>{task.promptText}</p>
        <div className="math" dangerouslySetInnerHTML={{ __html: renderMath(task.promptLatex) }} />
      </article>
      {!revealed && <button className="primary" type="button" onClick={() => setRevealed(true)}>Pokaż wynik</button>}
      <div aria-live="polite">
        {revealed && <>
          <p className="result">Wynik: <strong dangerouslySetInnerHTML={{ __html: renderMath(answerToLatex(task.answer)) }} /></p>
      <div className="actions">
            {!solution && <button className="primary" type="button" onClick={() => setSolution(true)}>Pokaż rozwiązanie</button>}
            {!solution && <button className="secondary" type="button" onClick={drawNext}>Następne zadanie</button>}
          </div>
        </>}
        {solution && method && <section className="solution" aria-live="polite">
          {task.methods.length > 1 && <div className="tabs" role="tablist" aria-label="Sposób rozwiązania">
            {task.methods.map((item, index) => <button role="tab" aria-selected={methodIndex === index} key={item.name} onClick={() => { setMethodIndex(index); setStepIndex(0); }}>{item.name}</button>)}
          </div>}
          {!showAllSteps && <div className="step-viewer" aria-live="polite">
            {history.map(({ visual, key }) => <div className="step-history" key={key}>= <StepVisual visual={visual} compact /></div>)}
            {method.steps[stepIndex] && <article className="current-step">
              <strong>Krok {stepIndex + 1}. {method.steps[stepIndex].label}</strong>
              {method.steps[stepIndex].visual && method.steps[stepIndex].visual!.stage >= 1 && method.steps[stepIndex].visual!.stage <= 6 && <span className="stage-badge">Stopień {method.steps[stepIndex].visual!.stage}</span>}
              <p>{method.steps[stepIndex].text}</p>
              {method.steps[stepIndex].visual && <StepVisual visual={method.steps[stepIndex].visual!} />}
              <p className="step-count">Krok {stepIndex + 1} z {method.steps.length}</p>
            </article>}
            <div className="step-controls">
              <button className="secondary" type="button" disabled={stepIndex === 0} onClick={() => setStepIndex((index) => index - 1)}>Wstecz</button>
              {stepIndex < method.steps.length - 1
                ? <button className="primary" type="button" onClick={() => setStepIndex((index) => index + 1)}>Dalej</button>
                : <button className="primary" type="button" onClick={drawNext}>Następne zadanie</button>}
            </div>
          </div>}
          <button className="show-all" type="button" onClick={() => setShowAllSteps((shown) => !shown)}>{showAllSteps ? 'Pokaż kroki po kolei' : 'Pokaż wszystkie kroki naraz'}</button>
          {showAllSteps && <ol>{method.steps.map((step, index) => <li key={`${step.label}-${index}`}>
            <strong>Krok {index + 1}. {step.label}</strong><p>{step.text}</p>
            {step.visual && <StepVisual visual={step.visual} />}
          </li>)}</ol>}
          {task.hint && <p className="hint"><img src={`${import.meta.env.BASE_URL.replace(/\/$/, '')}/logo/lapka.svg`} alt="" /><strong className="uw-lab">Na co<br />uważać</strong><span>{task.hint}</span></p>}
        </section>}
      </div>
      <button className="copy" type="button" onClick={copyLink}>{copied ? 'Skopiowano' : 'Skopiuj link do tego zadania'}</button>
    </>}
    <style>{`
      .exercise{display:grid;gap:var(--space-4)} .levels{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--color-grid);border-radius:var(--radius-s);overflow:hidden}
      :where(.exercise) button{font:inherit;cursor:pointer;min-height:44px;border:0;color:var(--color-ink);background:var(--color-surface)} .levels button+button{border-left:1px solid var(--color-grid)}
      .levels button[aria-pressed=true],.tabs button[aria-selected=true]{color:var(--color-accent);font-weight:700} :where(.exercise) small{display:block;color:var(--color-ink-muted);font-size:15px}
      .primary,.secondary{padding:var(--space-3) var(--space-4);border:1px solid var(--color-grid);border-radius:var(--radius-s)} .primary{background:var(--color-accent);color:var(--color-accent-ink);font-weight:700;min-height:48px}
      .empty,.meta{color:var(--color-ink-muted)} .task-card{background:var(--color-surface);border:1px solid var(--color-grid);border-radius:var(--radius-m);padding:var(--space-5)} .task-card p{margin:0 0 var(--space-2)} .meta{font-size:15px}
      .task-header{display:flex;align-items:start;justify-content:space-between;gap:var(--space-3)}.other-task{min-height:32px;padding:0;background:transparent;color:var(--color-ink-muted);font-size:15px;text-decoration:underline}
      .math{font-size:30px;overflow-x:auto;overflow-y:hidden}.math .katex-display{overflow-x:auto;overflow-y:hidden}.result{font-size:22px}.actions{display:flex;gap:var(--space-3);flex-wrap:wrap}.solution{background:var(--color-surface);border:1px solid var(--color-grid);border-radius:var(--radius-m);padding:var(--space-5)}
      .step-history{margin:0;color:var(--color-ink-muted);font-size:20px}.current-step{border-left:4px solid var(--color-accent);padding:var(--space-3) var(--space-4);background:var(--color-paper)}.current-step p{margin:var(--space-2) 0}.stage-badge{display:inline-block;margin-left:var(--space-2);padding:0 var(--space-2);border-radius:var(--radius-s);background:var(--color-accent-soft);color:var(--color-ink-muted);font-size:14px}.step-count{text-align:right;color:var(--color-ink-muted);font-size:15px}.step-controls{display:flex;justify-content:space-between;gap:var(--space-3);margin-top:var(--space-3)}.show-all{justify-self:start;padding:0;background:transparent;text-decoration:underline;color:var(--color-ink-muted)}
      :where(.exercise) ol{padding-left:var(--space-5)} :where(.exercise) li{padding:0 0 var(--space-4);border-bottom:1px solid var(--color-grid);margin-bottom:var(--space-4)} :where(.exercise) li p{margin:var(--space-2) 0}.hint{display:flex;align-items:center;gap:var(--space-3);background:var(--color-accent-soft);padding:var(--space-3);border-radius:var(--radius-s)}.hint img{width:34px;height:34px;flex:none}.hint .uw-lab{flex:none;padding-right:12px;border-right:2px solid #C4B5FD;line-height:1.2}@media (max-width:640px){.hint{flex-wrap:wrap}.hint>span{flex-basis:100%}.hint .uw-lab{border-right:0}}
      .tabs{display:flex;gap:var(--space-2);flex-wrap:wrap}.tabs button{padding:var(--space-2);border-bottom:2px solid var(--color-grid)}.copy{justify-self:start;background:transparent;color:var(--color-ink-muted);text-decoration:underline}
      @media(max-width:640px){.primary{width:100%}.task-card{padding:var(--space-4)}}
    `}</style>
  </div>;
}
