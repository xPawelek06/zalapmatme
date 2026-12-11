export type Op = '+' | '−' | '·' | ':';
export type Mark = 'cut' | 'pairA' | 'pairB';

export interface Cut {
  to: number;
  mark: Mark;
}

export interface CrossPair {
  by: number;
  top: number;
  bottom: number;
}

export type VNode =
  | { k: 'int'; v: number }
  | { k: 'frac'; n: number; d: number; mul?: number; cutN?: Cut; cutD?: Cut }
  | { k: 'mixed'; w: number; n: number; d: number }
  | { k: 'op'; v: Op }
  | { k: 'paren'; v: '(' | ')' }
  | { k: 'pow'; base: VNode[]; exp: number }
  | { k: 'neg'; body: VNode[] }
  | { k: 'box'; body: VNode[]; result: VNode[] }
  | { k: 'cross'; left: { n: number; d: number }; right: { n: number; d: number }; a: CrossPair | null; b: CrossPair | null };

export interface MultiplesList {
  d1: number;
  m1: number[];
  d2: number;
  m2: number[];
  lcm: number;
}

export interface StepVisual {
  line: VNode[];
  list?: MultiplesList;
  stage: number;
}

/** Zamienia każdą ramkę (także zagnieżdżoną w potędze albo minusie) na jej treść („body”) albo wynik („result”). */
export function resolveBoxes(nodes: VNode[], use: 'body' | 'result'): VNode[] {
  return nodes.flatMap((node): VNode[] => {
    if (node.k === 'box') return resolveBoxes(node[use], use);
    if (node.k === 'pow') return [{ ...node, base: resolveBoxes(node.base, use) }];
    if (node.k === 'neg') return [{ ...node, body: resolveBoxes(node.body, use) }];
    return [node];
  });
}
