// Kilka przykładów tej samej umiejętności: uczeń wybiera liczbę i przeklikuje jej kroki.
import { useState } from 'react';
import type { InputStep } from '../../generators/input-task';
import { lessonText } from '../../lib/lesson-text';
import StepPlayer from './StepPlayer';

interface Props { label: string; examples: { name: string; aria: string; steps: InputStep[] }[] }

export default function PickExample({ label, examples }: Props) {
  const [at, setAt] = useState(0);
  return <div className="tryout">
    <b>{label}</b>
    <div className="chips" role="group" aria-label={label}>
      {examples.map(({ name, aria }, index) => <button type="button" key={name} aria-label={aria} aria-pressed={index === at} onClick={() => setAt(index)} dangerouslySetInnerHTML={{ __html: lessonText(name) }} />)}
    </div>
    <StepPlayer key={at} steps={examples[at]!.steps} />
  </div>;
}
