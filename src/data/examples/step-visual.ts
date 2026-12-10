import type { MultiplesList, StepVisual, VNode } from '../../generators/visual';

type Fragment = string | ElementNode;
interface ElementNode { tag: string; attributes: Record<string, string>; children: Fragment[] }
export interface MockupStep { visual: StepVisual; say: string; box?: string }

export function orderStep(level: number, parts: readonly (string | { h: string; r: string })[], say: string): MockupStep {
  const line: VNode[] = [];
  for (const part of parts) {
    if (typeof part !== 'string') {
      line.push({ k: 'box', body: parseMathText(part.h), result: parseMathText(part.r) });
      continue;
    }
    appendMathText(line, part);
  }
  return { visual: { line, stage: level === 5 ? 99 : level }, say };
}

export function fractionStep(level: number, html: string, say: string, box?: string): MockupStep {
  const visual: StepVisual = { line: parseHtmlMath(html), stage: level === 7 ? 99 : level };
  const list = box ? parseList(box) : undefined;
  if (list) visual.list = list;
  return { visual, say, ...(box ? { box } : {}) };
}

function parseMathText(source: string): VNode[] {
  const nodes: VNode[] = [];
  appendMathText(nodes, source);
  return nodes;
}

function appendMathText(nodes: VNode[], source: string): void {
  const tokens = source.match(/\d+|²|³|[()+−:·]/g) ?? [];
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]!;
    if ((token === '²' || token === '³') && nodes.length) {
      let base: VNode[];
      const last = nodes.at(-1);
      if (last?.k === 'paren' && last.v === ')') {
        let depth = 0, openIndex = -1;
        for (let cursor = nodes.length - 1; cursor >= 0; cursor--) {
          const current = nodes[cursor];
          if (current?.k === 'paren' && current.v === ')') depth++;
          if (current?.k === 'paren' && current.v === '(') depth--;
          if (depth === 0) { openIndex = cursor; break; }
        }
        base = openIndex >= 0 ? nodes.splice(openIndex) : [nodes.pop()!];
        if (base[0]?.k === 'paren' && base[0].v === '(') base.shift();
        const baseEnd = base.at(-1);
        if (baseEnd?.k === 'paren' && baseEnd.v === ')') base.pop();
      } else base = [nodes.pop()!];
      nodes.push({ k: 'pow', base, exp: token === '²' ? 2 : 3 });
    } else if (token === '(' || token === ')') nodes.push({ k: 'paren', v: token });
    else if (token === '+' || token === '−' || token === ':' || token === '·') nodes.push({ k: 'op', v: token });
    else nodes.push({ k: 'int', v: Number(token) });
  }
}

function parseHtmlMath(source: string): VNode[] {
  const fragments = parseFragment(source);
  const parts: Fragment[][] = [[]];
  for (const fragment of fragments) {
    if (typeof fragment === 'string' && decode(fragment).includes('=')) {
      const sections = decode(fragment).split('=');
      parts.at(-1)!.push(sections[0]!);
      for (let index = 1; index < sections.length; index++) parts.push([sections[index]!]);
    } else parts.at(-1)!.push(fragment);
  }
  if (parts.length > 1) {
    return [{
      k: 'box',
      body: parseChildren(parts[0]!),
      result: parseChildren(parts.at(-1)!),
    }];
  }
  return parseChildren(fragments);
}

function convertElement(element: ElementNode): VNode[] {
  const classes = classNames(element);
  if (classes.includes('ann') || classes.includes('res')) return [];
  if (classes.includes('fr')) {
    const top = element.children.find((child) => typeof child !== 'string' && !classNames(child).includes('ann'));
    const bottom = element.children.filter((child) => typeof child !== 'string' && !classNames(child).includes('ann'))[1];
    if (!top || !bottom || typeof top === 'string' || typeof bottom === 'string') return [];
    const numerator = numberFrom(top), denominator = numberFrom(bottom);
    const multiplier = multiplierFrom(top) ?? multiplierFrom(bottom);
    return [{ k: 'frac', n: numerator.value, d: denominator.value, ...(multiplier ? { mul: multiplier } : {}), ...(numerator.cut ? { cutN: numerator.cut } : {}), ...(denominator.cut ? { cutD: denominator.cut } : {}) }];
  }
  if (classes.includes('mix')) {
    const fraction = element.children.find((child) => typeof child !== 'string' && classNames(child).includes('fr'));
    if (!fraction || typeof fraction === 'string') return [];
    const whole = Number(element.children.filter((child): child is string => typeof child === 'string').join('').trim());
    const part = convertElement(fraction)[0];
    return part?.k === 'frac' ? [{ k: 'mixed', w: whole, n: part.n, d: part.d }] : [];
  }
  if (classes.includes('pow')) {
    const exponentNode = element.children.find((child): child is ElementNode => typeof child !== 'string' && child.tag === 'sup');
    const exponent = exponentNode ? Number(textContent(exponentNode)) : 2;
    const base = element.children.filter((child) => typeof child === 'string' ? !/[()]/.test(child) : child.tag !== 'sup').flatMap((child) => typeof child === 'string' ? parseMathText(decode(child)) : convertElement(child));
    return [{ k: 'pow', base, exp: exponent }];
  }
  if (classes.includes('hl')) {
    const result = element.children.find((child) => typeof child !== 'string' && classNames(child).includes('res'));
    const body = element.children.filter((child) => child !== result).flatMap(asNodes);
    return [{ k: 'box', body, result: result && typeof result !== 'string' ? parseChildren(result.children) : [] }];
  }
  if (classes.includes('kx')) return [crossNode(element)];
  if (classes.includes('sl')) return [numberFrom(element).value ? { k: 'int', v: numberFrom(element).value } : { k: 'int', v: 0 }];
  return parseChildren(element.children);
}

function crossNode(element: ElementNode): VNode {
  const topLeft = findClass(element, 't c1'), bottomLeft = findClass(element, 'b c1');
  const topRight = findClass(element, 't c3'), bottomRight = findClass(element, 'b c3');
  const aTop = topLeft ? numberFrom(topLeft) : { value: 1 };
  const aBottom = bottomRight ? numberFrom(bottomRight) : { value: 1 };
  const bTop = topRight ? numberFrom(topRight) : { value: 1 };
  const bBottom = bottomLeft ? numberFrom(bottomLeft) : { value: 1 };
  const leftN = aTop.value, leftD = bBottom.value, rightN = bTop.value, rightD = aBottom.value;
  const aBy = aTop.cut?.to && aBottom.cut?.to ? leftN / aTop.cut.to : 1;
  const bBy = bTop.cut?.to && bBottom.cut?.to ? rightN / bTop.cut.to : 1;
  return {
    k: 'cross', left: { n: leftN, d: leftD }, right: { n: rightN, d: rightD },
    a: aBy > 1 ? { by: aBy, top: aTop.cut!.to, bottom: rightD / aBy } : null,
    b: bBy > 1 ? { by: bBy, top: bTop.cut!.to, bottom: leftD / bBy } : null,
  };
}

function numberFrom(element: ElementNode): { value: number; cut?: { to: number; mark: 'cut' } } {
  const struck = element.children.find((child) => typeof child !== 'string' && classNames(child).includes('sl'));
  const source = struck && typeof struck !== 'string' ? struck : element;
  const annotation = findClass(source, 'nw2');
  const raw = plainText(source).trim();
  return { value: Number(raw), ...(annotation ? { cut: { to: Number(textContent(annotation)), mark: 'cut' as const } } : {}) };
}

function multiplierFrom(element: ElementNode): number | undefined {
  const annotation = element.children.find((child) => typeof child !== 'string' && classNames(child).includes('m'));
  if (!annotation || typeof annotation === 'string') return undefined;
  return Number(textContent(annotation).replace('·', '')) || undefined;
}

function parseChildren(children: Fragment[]): VNode[] { return children.flatMap(asNodes); }
function asNodes(fragment: Fragment): VNode[] { return typeof fragment === 'string' ? parseMathText(decode(fragment)) : convertElement(fragment); }

function parseList(source: string): MultiplesList | undefined {
  const lcm = source.match(/NWW\((\d+),\s*(\d+)\)\s*=\s*(\d+)/);
  if (!lcm) return undefined;
  const rows = source.split(/<br\s*\/?\s*>/i).map((row) => row.match(/(\d+):([\s\S]*)/)).filter((row) => row !== null);
  if (rows.length < 2) return undefined;
  const values = (row: string) => [...row.matchAll(/\d+/g)].map((item) => Number(item[0]));
  const lcmValue = Number(lcm[3]);
  const throughLcm = (items: number[]) => {
    const index = items.indexOf(lcmValue);
    return index >= 0 ? items.slice(0, index + 1) : items;
  };
  return { d1: Number(rows[0]![1]), m1: throughLcm(values(rows[0]![2]!)), d2: Number(rows[1]![1]), m2: throughLcm(values(rows[1]![2]!)), lcm: lcmValue };
}

function parseFragment(source: string): Fragment[] {
  const root: ElementNode = { tag: 'root', attributes: {}, children: [] };
  const stack = [root];
  for (const token of source.match(/<[^>]*>|[^<]+/g) ?? []) {
    if (!token.startsWith('<')) { stack.at(-1)!.children.push(token); continue; }
    if (/^<\//.test(token)) { if (stack.length > 1) stack.pop(); continue; }
    const tag = token.match(/^<\s*([\w-]+)/)?.[1];
    if (!tag) continue;
    const attributes: Record<string, string> = {};
    for (const attribute of token.matchAll(/([\w-]+)\s*=\s*["']([^"']*)["']/g)) attributes[attribute[1]!] = attribute[2]!;
    const node: ElementNode = { tag: tag.toLowerCase(), attributes, children: [] };
    stack.at(-1)!.children.push(node);
    if (!/\/\s*>$/.test(token) && !['br', 'img', 'line', 'meta'].includes(node.tag)) stack.push(node);
  }
  return root.children;
}

function classNames(element: ElementNode): string[] { return (element.attributes.class ?? '').split(/\s+/).filter(Boolean); }
function findClass(element: ElementNode, names: string): ElementNode | undefined {
  if (names.split(' ').every((name) => classNames(element).includes(name))) return element;
  for (const child of element.children) if (typeof child !== 'string') { const found = findClass(child, names); if (found) return found; }
  return undefined;
}
function textContent(element: ElementNode): string { return element.children.map((child) => typeof child === 'string' ? decode(child) : textContent(child)).join(''); }
function plainText(element: ElementNode): string { return element.children.filter((child) => typeof child === 'string' || (typeof child !== 'string' && !classNames(child).includes('ann'))).map((child) => typeof child === 'string' ? decode(child) : plainText(child)).join(''); }
function decode(text: string): string { return text.replaceAll('&nbsp;', ' ').replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>'); }
