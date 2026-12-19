import { useEffect, useMemo, useRef, useState } from 'react';
import { generateInputTask, taskPools } from '../../generators';
import { taskQueue } from '../../lib/task-queue';
import CheckTask from './CheckTask';

const names = ['łatwy', 'średni', 'trudny'];

interface Props { levels: [string, string, string] }

const random = (): number => crypto.getRandomValues(new Uint32Array(1))[0]!;

/** Ćwiczenia lekcji z polami do wpisania (makieta docs/mockups/ulamki-lekcja-1.html). */
export default function LessonExercise({ levels }: Props) {
  const [level, setLevel] = useState(0);
  const [seed, setSeed] = useState(1);
  const queues = useRef<Record<string, () => number>>({});
  /** Następny numer zadania. Typy z pulą (taskPools) nie powtarzają się, dopóki pula się nie skończy. */
  const nextSeed = (type: string): number => {
    const size = taskPools[type];
    return size ? (queues.current[type] ??= taskQueue(size, random))() : random() % 999999 + 1;
  };
  useEffect(() => { setSeed(nextSeed(levels[0])); }, []);
  const task = useMemo(() => generateInputTask(levels[level]!, seed), [levels, level, seed]);
  return <div className="lesson-exercise">
    <div className="levels" role="group" aria-label="Poziom">
      {levels.map((_, index) => <button key={index} type="button" aria-pressed={level === index}
        onClick={() => { setLevel(index); setSeed(nextSeed(levels[index]!)); }}>
        Poziom {index + 1}<small>{names[index]}</small>
      </button>)}
    </div>
    <div className="card task" data-seed={seed}>
      <CheckTask task={task} onNext={() => setSeed(nextSeed(levels[level]!))} />
    </div>
  </div>;
}
