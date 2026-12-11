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

function crossCell(value: number, to: number | undefined, mark: 'pairA' | 'pairB', position: 'top' | 'bottom'): ReactNode {
  if (to === undefined) return value;
  return <span className={`cross-cut ${position}`} data-mark={mark}><span>{value}</span><b>{to}</b></span>;
}

function renderCross(node: Extract<VNode, { k: 'cross' }>): ReactNode {
  return <span className="cross-visual">
    <span className="cross-top cross-c1">{crossCell(node.left.n, node.a?.top, 'pairA', 'top')}</span>
    <span className="cross-bottom cross-c1">{crossCell(node.left.d, node.b?.bottom, 'pairB', 'bottom')}</span>
    <span className="cross-dot">·</span>
    <span className="cross-top cross-c3">{crossCell(node.right.n, node.b?.top, 'pairB', 'top')}</span>
    <span className="cross-bottom cross-c3">{crossCell(node.right.d, node.a?.bottom, 'pairA', 'bottom')}</span>
    <svg viewBox="0 0 192 88" aria-hidden="true" preserveAspectRatio="none">
      <line className={node.a ? 'pair-a' : 'pair-none'} x1="62" y1="20" x2="130" y2="68" />
      <line className={node.b ? 'pair-b' : 'pair-none'} x1="130" y1="20" x2="62" y2="68" />
    </svg>
  </span>;
}

function isTall(nodes: VNode[]): boolean {
  return nodes.some((node) => node.k === 'frac' || node.k === 'mixed' || node.k === 'cross' || (node.k === 'pow' && isTall(node.base)) || (node.k === 'box' && isTall(node.result)));
}

function needsParens(base: VNode[]): boolean {
  return base.some((part) => part.k === 'frac' || part.k === 'neg' || part.k === 'op') && !base.some((part) => part.k === 'paren');
}

function renderNode(node: VNode, key: number): ReactNode {
  switch (node.k) {
    case 'int': return <span key={key}>{node.v}</span>;
    case 'frac': return <span key={key}>{renderFraction(node.n, node.d, node)}</span>;
    case 'mixed': return <span className="mixed-number" key={key}><span>{node.w}</span>{renderFraction(node.n, node.d)}</span>;
    case 'op': return <span className="visual-op" key={key}>{node.v}</span>;
    case 'paren': return <span className={`visual-paren ${node.v === '(' ? 'open' : 'close'}`} key={key}>{node.v}</span>;
    case 'pow': {
      const parens = needsParens(node.base);
      const tall = isTall(node.base);
      return <span className={`visual-power${tall ? ' tall' : ''}`} key={key}>{parens && <span className="power-paren">(</span>}{renderNodes(node.base)}{parens && <span className="power-paren">)</span>}<sup>{node.exp}</sup></span>;
    }
    case 'neg': return <span className={`visual-neg${node.body.some((part) => part.k === 'box') ? ' boxed' : ''}`} key={key}><span className="neg-sign">−</span>{renderNodes(node.body)}</span>;
    case 'box': return <span className={`result-box${isTall(node.result) ? ' tall-result' : ''}`} key={key}><span className="box-body">{renderNodes(node.body)}</span><span className="box-result"><span>↓</span><span className="box-result-line">{renderNodes(node.result)}</span></span></span>;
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
      .step-visual{margin:8px 0;padding-top:12px;overflow-x:auto;overflow-y:hidden}.visual-line{display:flex;align-items:center;gap:8px;min-height:60px;width:max-content;min-width:100%;font-size:30px}.compact .visual-line{font-size:22px;min-height:42px}
      .visual-frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;position:relative;margin:0 3px}.fraction-top,.fraction-bottom{position:relative;padding:1px 5px;min-width:24px;text-align:center}.fraction-top{border-bottom:2px solid currentColor}.multiplier{position:absolute;left:100%;top:0;color:var(--color-accent);font-size:.52em;font-style:normal;font-weight:700;white-space:nowrap}.fraction-bottom .multiplier{top:auto;bottom:0}
      .cut-number{position:relative;display:inline-block;padding-right:4px}.cut-number>span{position:relative;color:var(--color-ink)}.cut-number>span:after{position:absolute;content:"";left:-3px;right:-3px;top:50%;border-top:3px solid var(--cut-color);transform:rotate(-30deg)}.cut-number b{position:absolute;left:100%;top:-.65em;color:var(--new-color);font-size:.62em}.cut-number.bottom b{top:.65em}.cut-number[data-mark="cut"]{--cut-color:var(--color-mark-cut);--new-color:var(--color-mark-2)}.cut-number[data-mark="pairA"]{--cut-color:var(--color-mark-1);--new-color:var(--color-mark-1)}.cut-number[data-mark="pairB"]{--cut-color:var(--color-mark-pairB);--new-color:var(--color-mark-pairB)}
      .visual-line>.visual-paren.open{margin-right:-6px}.visual-line>.visual-paren.close{margin-left:-6px}.visual-neg{display:inline-flex;align-items:center}.visual-neg.boxed{align-items:flex-start}.visual-neg.boxed>.neg-sign{line-height:calc(1.15em + 8px)}.mixed-number{display:inline-flex;align-items:center;gap:2px}.visual-op{padding:0 3px}.visual-power{display:inline-flex;align-items:center}.visual-power{line-height:1.1}.visual-power sup{align-self:flex-start;vertical-align:baseline;position:relative;top:-.15em;font-size:.68em;line-height:1;margin-left:1px}.visual-power.tall .power-paren{font-size:2em;font-weight:300;line-height:1}.result-box{display:inline-flex;align-items:center;padding:2px 6px;border:2px solid var(--color-accent);border-radius:var(--radius-s);background:var(--color-accent-soft)}.box-result{position:absolute;top:100%;left:50%;display:flex;flex-direction:column;align-items:center;margin-top:2px;color:var(--color-accent);font-size:.62em;line-height:1.1;transform:translateX(-50%);white-space:nowrap}.box-result>.box-result-line{display:flex;align-items:center;gap:3px}.result-box{position:relative;margin-bottom:1.9em}.result-box.tall-result{margin-bottom:3.1em}.result-box:has(.box-result .result-box){margin-bottom:5.4em}.box-result .box-result{font-size:1em}.result-box{padding-top:6px}.box-result .multiplier{font-size:.8em}.result-box .cross-visual{margin:16px 6px}.result-box .cross-dot{background:var(--color-accent-soft)}.result-box:first-child .box-result{left:0;transform:none;align-items:flex-start}.box-body{white-space:pre}.cross-visual{position:relative;display:inline-grid;grid-template-columns:64px 64px 64px;grid-template-rows:44px 44px;align-items:center;justify-items:center;margin:22px 6px}.cross-top{grid-row:1;align-self:end;width:80%;text-align:center;border-bottom:2px solid currentColor}.cross-bottom{grid-row:2;align-self:start;width:80%;text-align:center}.cross-c1{grid-column:1}.cross-c3{grid-column:3}.cross-dot{grid-column:2;grid-row:1 / 3;z-index:1;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--color-surface)}.cross-visual svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.cross-visual line{stroke-width:2.5;stroke-linecap:round}.cross-visual .pair-a{stroke:var(--color-mark-1)}.cross-visual .pair-b{stroke:var(--color-mark-pairB)}.cross-visual .pair-none{stroke:#9CA3AF;stroke-dasharray:5 5}.cross-cut{position:relative;display:inline-block;margin-right:10px}.cross-cut>span{position:relative}.cross-cut>span:after{position:absolute;content:"";left:-5px;right:-5px;top:50%;border-top:3px solid var(--pair-color);transform:rotate(-35deg)}.cross-cut b{position:absolute;top:-14px;right:-15px;color:var(--pair-color);font-size:.6em}.cross-cut.bottom b{top:auto;bottom:-16px}.cross-cut[data-mark="pairA"]{--pair-color:var(--color-mark-1)}.cross-cut[data-mark="pairB"]{--pair-color:var(--color-mark-pairB)}
      .multiples-list{width:max-content;max-width:100%;margin-bottom:8px;padding:8px 12px;border:1px dashed var(--color-grid);border-radius:var(--radius-s);font-size:16px}.lcm{border-bottom:2px solid var(--color-accent);font-weight:700}
    `}</style>
  </figure>;
}
