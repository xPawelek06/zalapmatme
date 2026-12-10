import type { ReactNode } from 'react';
import type { Cut, StepVisual as StepVisualData, VNode } from '../../generators/visual';

interface Props {
  visual: StepVisualData;
  compact?: boolean;
}

function renderCut(value: number, cut: Cut | undefined, position: 'top' | 'bottom'): ReactNode {
  if (!cut) return value;
  return <span className={`cut-number ${position}`} data-mark={cut.mark}>
    <span>{value}</span><b>{cut.to}</b>
  </span>;
}

function renderFraction(numerator: number, denominator: number, node?: Extract<VNode, { k: 'frac' }>, color?: string): ReactNode {
  return <span className="visual-frac" data-color={color}>
    <span className="fraction-top">{renderCut(numerator, node?.cutN, 'top')}{node?.mul && <i className="multiplier">·{node.mul}</i>}</span>
    <span className="fraction-bottom">{renderCut(denominator, node?.cutD, 'bottom')}{node?.mul && <i className="multiplier">·{node.mul}</i>}</span>
  </span>;
}

function renderCross(node: Extract<VNode, { k: 'cross' }>): ReactNode {
  const leftN = node.a?.top ?? node.left.n;
  const rightD = node.a?.bottom ?? node.right.d;
  const rightN = node.b?.top ?? node.right.n;
  const leftD = node.b?.bottom ?? node.left.d;

  return <span className="cross-visual">
    <span className="cross-frac" data-color="pairA">{renderFraction(node.left.n, node.left.d, { k: 'frac', n: node.left.n, d: node.left.d, cutN: node.a ? { to: leftN, mark: 'pairA' } : undefined, cutD: node.b ? { to: leftD, mark: 'pairB' } : undefined })}</span>
    <span className="cross-dot">·</span>
    <span className="cross-frac" data-color="pairB">{renderFraction(node.right.n, node.right.d, { k: 'frac', n: node.right.n, d: node.right.d, cutN: node.b ? { to: rightN, mark: 'pairB' } : undefined, cutD: node.a ? { to: rightD, mark: 'pairA' } : undefined })}</span>
    <svg viewBox="0 0 160 100" aria-hidden="true" preserveAspectRatio="none">
      <line className={node.a ? 'pair-a' : 'pair-none'} x1="48" y1="20" x2="112" y2="80" />
      <line className={node.b ? 'pair-b' : 'pair-none'} x1="112" y1="20" x2="48" y2="80" />
    </svg>
  </span>;
}

function renderNode(node: VNode, key: number): ReactNode {
  switch (node.k) {
    case 'int': return <span key={key}>{node.v}</span>;
    case 'frac': return <span key={key}>{renderFraction(node.n, node.d, node)}</span>;
    case 'mixed': return <span className="mixed-number" key={key}><span>{node.w}</span>{renderFraction(node.n, node.d)}</span>;
    case 'op': return <span className="visual-op" key={key}>{node.v}</span>;
    case 'paren': return <span key={key}>{node.v}</span>;
    case 'pow': return <span className="visual-power" key={key}>{node.base.some((part) => part.k === 'frac' || part.k === 'neg' || part.k === 'op') && <span>(</span>}{renderNodes(node.base)}{node.base.some((part) => part.k === 'frac' || part.k === 'neg' || part.k === 'op') && <span>)</span>}<sup>{node.exp}</sup></span>;
    case 'neg': return <span key={key}>−{renderNodes(node.body)}</span>;
    case 'box': return <span className="result-box" key={key}><span className="box-body">{renderNodes(node.body)}</span><span className="box-result"><span>↓</span>{renderNodes(node.result)}</span></span>;
    case 'cross': return <span key={key}>{renderCross(node)}</span>;
  }
}

function renderNodes(nodes: VNode[]): ReactNode[] {
  return nodes.map((node, index) => renderNode(node, index));
}

export default function StepVisual({ visual, compact = false }: Props) {
  return <figure className={`step-visual${compact ? ' compact' : ''}`}>
    {visual.list && <div className="multiples-list">
      <div>Wielokrotności {visual.list.d1}: {visual.list.m1.map((value, index) => <span className={value === visual.list!.lcm ? 'lcm' : ''} key={`${value}-${index}`}>{index > 0 ? ', ' : ''}{value}</span>)}</div>
      <div>Wielokrotności {visual.list.d2}: {visual.list.m2.map((value, index) => <span className={value === visual.list!.lcm ? 'lcm' : ''} key={`${value}-${index}`}>{index > 0 ? ', ' : ''}{value}</span>)}</div>
      <b>NWW({visual.list.d1}, {visual.list.d2}) = <span className="lcm">{visual.list.lcm}</span></b>
    </div>}
    <div className="visual-line">{renderNodes(visual.line)}</div>
    <style>{`
      .step-visual{margin:8px 0;overflow-x:auto;overflow-y:hidden}.visual-line{display:flex;align-items:center;gap:8px;min-height:60px;width:max-content;min-width:100%;font-size:30px}.compact .visual-line{font-size:22px;min-height:42px}
      .visual-frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;position:relative;margin:0 3px}.fraction-top,.fraction-bottom{position:relative;padding:1px 5px;min-width:24px;text-align:center}.fraction-top{border-bottom:2px solid currentColor}.multiplier{position:absolute;left:100%;top:0;color:var(--color-accent);font-size:.52em;font-style:normal;font-weight:700;white-space:nowrap}.fraction-bottom .multiplier{top:auto;bottom:0}
      .cut-number{position:relative;display:inline-block;padding-right:4px}.cut-number>span{position:relative;color:var(--color-ink)}.cut-number>span:after{position:absolute;content:"";left:-3px;right:-3px;top:50%;border-top:3px solid var(--cut-color);transform:rotate(-30deg)}.cut-number b{position:absolute;left:100%;top:-.65em;color:var(--new-color);font-size:.62em}.cut-number.bottom b{top:.65em}.cut-number[data-mark="cut"]{--cut-color:var(--color-mark-cut);--new-color:var(--color-mark-2)}.cut-number[data-mark="pairA"]{--cut-color:var(--color-mark-1);--new-color:var(--color-mark-1)}.cut-number[data-mark="pairB"]{--cut-color:var(--color-mark-pairB);--new-color:var(--color-mark-pairB)}
      .mixed-number{display:inline-flex;align-items:center;gap:2px}.visual-op{padding:0 3px}.visual-power{display:inline-flex;align-items:flex-start}.visual-power sup{font-size:.6em}.result-box{display:inline-flex;align-items:center;padding:2px 6px;border:2px solid var(--color-accent);border-radius:var(--radius-s);background:var(--color-accent-soft)}.box-result{position:absolute;top:100%;left:50%;display:grid;justify-items:center;color:var(--color-accent);font-size:.58em;transform:translateX(-50%);white-space:nowrap}.result-box{position:relative;margin-bottom:1.6em}.box-body{white-space:pre}.cross-visual{position:relative;display:inline-flex;align-items:center;gap:8px;padding:4px 10px}.cross-dot{z-index:1;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--color-surface)}.cross-visual svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.cross-visual line{stroke-width:3}.cross-visual .pair-a{stroke:var(--color-mark-1)}.cross-visual .pair-b{stroke:var(--color-mark-pairB)}.cross-visual .pair-none{stroke:#9CA3AF;stroke-dasharray:5 5}.cross-frac[data-color="pairA"]{color:var(--color-mark-1)}.cross-frac[data-color="pairB"]{color:var(--color-mark-pairB)}
      .multiples-list{width:max-content;max-width:100%;margin-bottom:8px;padding:8px 12px;border:1px dashed var(--color-grid);border-radius:var(--radius-s);font-size:16px}.lcm{border-bottom:2px solid var(--color-accent);font-weight:700}
    `}</style>
  </figure>;
}
