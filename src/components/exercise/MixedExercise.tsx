import { useEffect, useMemo, useState } from 'react';
import { generateInputTask } from '../../generators';
import { generatePictureTask } from '../../generators/zerowka';
import type { LevelRef } from '../../data/topics';
import CheckTask from './CheckTask';
import PictureTaskView from './PictureTaskView';

const names = ['łatwy', 'średni', 'trudny'];
const randomSeed = () => crypto.getRandomValues(new Uint32Array(1))[0]! % 999999 + 1;

/**
 * Ćwiczenia lekcji, w której poziomy mają różne rodzaje zadań: na jednym klika się odpowiedź (`picture`),
 * na innym wpisuje (`input`). Wygląd poziomów jak w LessonExercise i PictureExercise.
 */
export default function MixedExercise({ levels }: { levels: [LevelRef, LevelRef, LevelRef] }) {
  const [level, setLevel] = useState(0);
  const [seed, setSeed] = useState(1);
  useEffect(() => { setSeed(randomSeed()); }, []);
  const { type, kind } = levels[level]!;
  const next = () => setSeed(randomSeed());
  const task = useMemo(() => kind === 'input' ? generateInputTask(type, seed) : generatePictureTask(type, seed), [type, kind, seed]);
  return <div className="lesson-exercise">
    <div className="levels" role="group" aria-label="Poziom">
      {levels.map((_, index) => <button key={index} type="button" aria-pressed={level === index}
        onClick={() => { setLevel(index); setSeed(randomSeed()); }}>
        Poziom {index + 1}<small>{names[index]}</small>
      </button>)}
    </div>
    <div className="card task">
      {'fields' in task ? <CheckTask task={task} onNext={next} /> : <PictureTaskView task={task} onNext={next} />}
    </div>
  </div>;
}
