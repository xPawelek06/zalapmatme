import { useEffect, useMemo, useState } from 'react';
import { generateInputTask } from '../../generators';
import CheckTask from './CheckTask';

const names = ['łatwy', 'średni', 'trudny'];

interface Props { levels: [string, string, string] }

function randomSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0]! % 999999 + 1;
}

/** Ćwiczenia lekcji z polami do wpisania (makieta docs/mockups/ulamki-lekcja-1.html). */
export default function LessonExercise({ levels }: Props) {
  const [level, setLevel] = useState(0);
  const [seed, setSeed] = useState(1);
  useEffect(() => { setSeed(randomSeed()); }, []);
  const task = useMemo(() => generateInputTask(levels[level]!, seed), [levels, level, seed]);
  return <div className="lesson-exercise">
    <div className="levels" role="group" aria-label="Poziom">
      {levels.map((_, index) => <button key={index} type="button" aria-pressed={level === index}
        onClick={() => { setLevel(index); setSeed(randomSeed()); }}>
        Poziom {index + 1}<small>{names[index]}</small>
      </button>)}
    </div>
    <div className="card task">
      <CheckTask task={task} onNext={() => setSeed(randomSeed())} />
    </div>
  </div>;
}
