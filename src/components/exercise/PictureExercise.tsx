import { useEffect, useMemo, useState } from 'react';
import { generatePictureTask } from '../../generators/zerowka';
import PictureTaskView from './PictureTaskView';

const names = ['łatwy', 'średni', 'trudny'];
const randomSeed = () => crypto.getRandomValues(new Uint32Array(1))[0]! % 999999 + 1;

/** Ćwiczenia lekcji zerówki. Wygląd poziomów jak w LessonExercise. */
export default function PictureExercise({ levels }: { levels: [string, string, string] }) {
  const [level, setLevel] = useState(0);
  const [seed, setSeed] = useState(1);
  useEffect(() => { setSeed(randomSeed()); }, []);
  const task = useMemo(() => generatePictureTask(levels[level]!, seed), [levels, level, seed]);
  return <div className="lesson-exercise">
    <div className="levels" role="group" aria-label="Poziom">
      {levels.map((_, index) => <button key={index} type="button" aria-pressed={level === index}
        onClick={() => { setLevel(index); setSeed(randomSeed()); }}>Poziom {index + 1}<small>{names[index]}</small></button>)}
    </div>
    <div className="card task"><PictureTaskView task={task} onNext={() => setSeed(randomSeed())} /></div>
  </div>;
}
