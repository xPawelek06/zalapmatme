import { describe, expect, it } from 'vitest';

const exerciseSource = Object.values(import.meta.glob('../src/components/exercise/Exercise.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
}))[0] as string;

describe('wzory w ćwiczeniach', () => {
  it('pozwala przewijać szerokie wzory bez pionowego paska', () => {
    expect(exerciseSource).toMatch(/\.math\{[^}]*overflow-x:auto;overflow-y:hidden/);
    expect(exerciseSource).toMatch(/\.math :global\(\.katex-display\)\{[^}]*overflow-x:auto;overflow-y:hidden/);
  });
});
