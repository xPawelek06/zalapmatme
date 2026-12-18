// Sceny pór dnia (klasy 1–3): ten sam krajobraz o sześciu porach, rysowany w kodzie jako SVG.
// Zmienia się niebo, słońce albo księżyc, długość i kierunek cieni, światło i okna. Bez obrysów, tylko miękkie przejścia.
// Zdjęcia z Canvy czekają (HAS_PHOTO w day-photos.ts), do tego czasu dziecko widzi te sceny.

export type ScenePart = 'ranek' | 'przedpołudnie' | 'południe' | 'popołudnie' | 'wieczór' | 'noc';

interface Look {
  sky: [string, string, string];
  /** słońce: środek, promień, kolor tarczy i poświaty */
  sun?: { x: number; y: number; r: number; color: string; glow: string };
  far: string; near: string; meadow: [string, string]; path: string;
  wall: string; roof: string; door: string; glass: [string, string]; lit: [boolean, boolean];
  crown: string; crownLight: string; trunk: string;
  /** przesunięcie cienia w poziomie: dodatnie w prawo, ujemne w lewo */
  shade: number; shadeOpacity: number;
  cloud: string; cloudOpacity: number;
  haze?: boolean; stars?: boolean; moon?: boolean; flowers?: boolean;
  tint?: [string, number];
}

const LOOKS: Record<ScenePart, Look> = {
  ranek: {
    sky: ['#8FC3EE', '#F7D3B4', '#FFE7B8'], sun: { x: 34, y: 72, r: 11, color: '#FFE9A0', glow: '#FFD27A' },
    far: '#A8C6A6', near: '#8FBC84', meadow: ['#93C873', '#6FAE58'], path: '#D9C79B',
    wall: '#F3E3C8', roof: '#B9573F', door: '#7A4A32', glass: ['#BFD9EE', '#8DB6D8'], lit: [false, false],
    crown: '#4F9B4B', crownLight: '#6DB35F', trunk: '#7A5538', shade: 34, shadeOpacity: 0.2,
    cloud: '#FFF1E0', cloudOpacity: 0.85, haze: true, flowers: true, tint: ['#FFB27A', 0.07],
  },
  'przedpołudnie': {
    sky: ['#5DAEEF', '#9DD2F6', '#D5ECFB'], sun: { x: 58, y: 38, r: 11, color: '#FFF6C2', glow: '#FFE98A' },
    far: '#8CC27E', near: '#74B462', meadow: ['#7CCB5C', '#5CAE45'], path: '#E2D2A8',
    wall: '#F6EBD6', roof: '#C25A42', door: '#7A4A32', glass: ['#CFE6F7', '#9CC6E6'], lit: [false, false],
    crown: '#3F9244', crownLight: '#63B35A', trunk: '#7A5538', shade: 18, shadeOpacity: 0.22,
    cloud: '#FFFFFF', cloudOpacity: 0.95, flowers: true,
  },
  'południe': {
    sky: ['#3F9BEA', '#86C6F5', '#C4E4FA'], sun: { x: 100, y: 24, r: 11, color: '#FFFBD6', glow: '#FFF0A0' },
    far: '#82BC74', near: '#6BAE5A', meadow: ['#76C657', '#56A940'], path: '#E6D7AE',
    wall: '#FBF1DE', roof: '#C65C44', door: '#7A4A32', glass: ['#D8ECFA', '#A3CBE9'], lit: [false, false],
    crown: '#388B3E', crownLight: '#5FB056', trunk: '#7A5538', shade: 3, shadeOpacity: 0.26,
    cloud: '#FFFFFF', cloudOpacity: 1, flowers: true,
  },
  'popołudnie': {
    sky: ['#5BA9E8', '#A7D2EE', '#F3E5C6'], sun: { x: 142, y: 42, r: 11, color: '#FFE48A', glow: '#FFD060' },
    far: '#8DB772', near: '#79AA5B', meadow: ['#86BF55', '#62A340'], path: '#E0CC9C',
    wall: '#F8E8CB', roof: '#BE5A3E', door: '#7A4A32', glass: ['#E8E2C8', '#B6CDDF'], lit: [false, false],
    crown: '#3E8A40', crownLight: '#62A852', trunk: '#76522F', shade: -26, shadeOpacity: 0.22,
    cloud: '#FFF6E4', cloudOpacity: 0.95, flowers: true, tint: ['#FFB347', 0.09],
  },
  'wieczór': {
    sky: ['#4F5AA3', '#E27C8B', '#FFB067'], sun: { x: 140, y: 80, r: 12, color: '#FFD08A', glow: '#FF9A5C' },
    far: '#6B5B8C', near: '#524B78', meadow: ['#4B7A4C', '#365F40'], path: '#8E7F77',
    wall: '#E6C9B3', roof: '#8F4540', door: '#4F3228', glass: ['#FFE08A', '#FFB84D'], lit: [true, true],
    crown: '#2F5B3A', crownLight: '#42774A', trunk: '#50362A', shade: -38, shadeOpacity: 0.28,
    cloud: '#FF9E8E', cloudOpacity: 0.8, tint: ['#FF7A50', 0.1],
  },
  noc: {
    sky: ['#070B26', '#17205A', '#2E3C7E'], moon: true, stars: true,
    far: '#1B2350', near: '#141B40', meadow: ['#1B3A3C', '#122B32'], path: '#2A3B4A',
    wall: '#3A4068', roof: '#1D2145', door: '#171B38', glass: ['#26305F', '#1E2750'], lit: [false, true],
    crown: '#173628', crownLight: '#204636', trunk: '#241C2E', shade: 0, shadeOpacity: 0,
    cloud: '#3A4A86', cloudOpacity: 0.55,
  },
};

let counter = 0;

const cloud = (x: number, y: number, scale: number, fill: string, opacity: number) =>
  `<g transform="translate(${x} ${y}) scale(${scale})" fill="${fill}" opacity="${opacity}"><ellipse cx="0" cy="0" rx="16" ry="6"/><ellipse cx="-8" cy="-4" rx="9" ry="7"/><ellipse cx="6" cy="-6" rx="11" ry="8"/></g>`;

/** Gwiazdy: stałe miejsca na niebie, różna wielkość i blask. */
const STARS: [number, number, number, number][] = [[14, 14, 1.2, 1], [38, 30, 0.9, 0.7], [76, 12, 1.1, 0.9], [96, 34, 0.8, 0.6], [122, 16, 1.3, 1], [150, 28, 0.9, 0.7], [176, 12, 1.2, 0.9], [188, 40, 0.8, 0.6], [24, 52, 0.8, 0.6], [64, 48, 1, 0.8], [112, 50, 0.8, 0.6], [140, 56, 1.1, 0.9], [182, 64, 0.9, 0.7], [8, 36, 0.7, 0.5]];

/** Scena pory dnia, proporcje 4:3. Każde wywołanie ma własne numery gradientów, więc na jednej stronie może być ich wiele. */
export function scene(part: ScenePart, width = 200): string {
  const look = LOOKS[part], n = `ds${++counter}`, id = (name: string) => `${n}-${name}`, url = (name: string) => `url(#${id(name)})`;
  const dx = look.shade, night = part === 'noc';
  const defs = [
    `<linearGradient id="${id('sky')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${look.sky[0]}"/><stop offset="0.55" stop-color="${look.sky[1]}"/><stop offset="1" stop-color="${look.sky[2]}"/></linearGradient>`,
    `<linearGradient id="${id('meadow')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${look.meadow[0]}"/><stop offset="1" stop-color="${look.meadow[1]}"/></linearGradient>`,
    `<linearGradient id="${id('glass')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${look.glass[0]}"/><stop offset="1" stop-color="${look.glass[1]}"/></linearGradient>`,
    `<linearGradient id="${id('haze')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.55" stop-color="#fff" stop-opacity="0.6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
    `<radialGradient id="${id('glow')}"><stop offset="0" stop-color="${look.sun?.glow ?? '#FFF6C8'}" stop-opacity="0.75"/><stop offset="1" stop-color="${look.sun?.glow ?? '#FFF6C8'}" stop-opacity="0"/></radialGradient>`,
    `<radialGradient id="${id('window')}"><stop offset="0" stop-color="#FFE9A0" stop-opacity="0.8"/><stop offset="1" stop-color="#FFC857" stop-opacity="0"/></radialGradient>`,
    `<clipPath id="${id('clip')}"><rect width="200" height="150" rx="12"/></clipPath>`,
    night ? `<mask id="${id('moon')}"><rect width="200" height="150" fill="#fff"/><circle cx="58" cy="32" r="11" fill="#000"/></mask>` : '',
  ].join('');

  const sun = look.sun ? `<circle cx="${look.sun.x}" cy="${look.sun.y}" r="${look.sun.r * 3.4}" fill="${url('glow')}"/><circle cx="${look.sun.x}" cy="${look.sun.y}" r="${look.sun.r}" fill="${look.sun.color}"/>` : '';
  const moon = look.moon ? `<circle cx="50" cy="34" r="30" fill="${url('glow')}" opacity="0.3"/><circle cx="50" cy="34" r="14" fill="#FFF3C4" mask="${url('moon')}"/>` : '';
  const stars = look.stars ? STARS.map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${o}"/>`).join('') : '';
  const clouds = part === 'noc' ? cloud(150, 40, 0.9, look.cloud, look.cloudOpacity) : [
    cloud(part === 'ranek' ? 118 : part === 'południe' ? 40 : 28, part === 'wieczór' ? 34 : 26, part === 'południe' ? 1.1 : 0.9, look.cloud, look.cloudOpacity),
    cloud(part === 'przedpołudnie' ? 150 : part === 'popołudnie' ? 70 : 160, part === 'wieczór' ? 52 : 44, 0.75, look.cloud, look.cloudOpacity),
    part === 'południe' ? cloud(168, 22, 0.8, look.cloud, look.cloudOpacity) : '',
  ].join('');

  const hills = `<path d="M0 90C25 74 55 72 85 84S140 70 200 80V150H0Z" fill="${look.far}"/><path d="M0 98C30 86 70 92 110 90S170 84 200 92V150H0Z" fill="${look.near}"/>`;
  const haze = look.haze ? `<rect x="0" y="80" width="200" height="26" fill="${url('haze')}"/><rect x="0" y="94" width="200" height="14" fill="${url('haze')}" opacity="0.7"/>` : '';
  const meadow = `<path d="M0 104C40 98 90 106 130 101S180 98 200 102V150H0Z" fill="${url('meadow')}"/><path d="M88 114H98C100 126 120 138 142 150H100C92 134 90 124 88 114Z" fill="${look.path}" opacity="${night ? 0.5 : 0.8}"/>`;
  const flowers = look.flowers ? [[24, 128, '#F6D44C'], [48, 136, '#fff'], [150, 126, '#F59FB5'], [176, 138, '#F6D44C'], [124, 142, '#fff'], [14, 112, '#F59FB5']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="${c}"/>`).join('') : '';

  // Cienie leżą na trawie. Dłuższy cień to niższe słońce, kierunek jest przeciwny do słońca.
  const shadow = look.shadeOpacity ? `<g fill="#10301A" opacity="${look.shadeOpacity}"><path d="M70 114H116L${116 + dx} ${114 + Math.min(6, Math.abs(dx) / 5 + 2)}H${70 + dx}Z"/><ellipse cx="${170 + dx * 0.7}" cy="119" rx="${11 + Math.abs(dx) * 0.45}" ry="3.4"/></g>` : '';

  const pane = (x: number, lit: boolean) => `${lit ? `<circle cx="${x + 4.5}" cy="97.5" r="11" fill="${url('window')}"/>` : ''}<rect x="${x}" y="93" width="9" height="9" rx="1.2" fill="${lit ? '#FFD66B' : url('glass')}"/><rect x="${x + 4.2}" y="93" width="0.7" height="9" fill="${night ? '#0E1230' : '#fff'}" opacity="0.7"/><rect x="${x}" y="97.3" width="9" height="0.7" fill="${night ? '#0E1230' : '#fff'}" opacity="0.7"/>`;
  const house = `<rect x="70" y="86" width="46" height="28" fill="${look.wall}"/><rect x="70" y="86" width="46" height="4" fill="#000" opacity="0.1"/><rect x="104" y="66" width="7" height="16" fill="${look.wall}"/><rect x="104" y="66" width="7" height="2.5" fill="#000" opacity="0.18"/>`
    + `<path d="M63 89 93 61l30 28Z" fill="${look.roof}"/><path d="M93 61l30 28H93Z" fill="#000" opacity="0.1"/>`
    + `<rect x="88" y="99" width="10" height="15" rx="1.2" fill="${look.door}"/><circle cx="95.5" cy="107" r="0.9" fill="${night ? '#6B7094' : '#E9C46A'}"/>`
    + pane(75, look.lit[0]) + pane(102, look.lit[1]);
  const tree = `<path d="M166 120C167 108 167 100 166.5 92H173.5C173 100 173 108 174 120Z" fill="${look.trunk}"/><circle cx="170" cy="76" r="15" fill="${look.crown}"/><circle cx="159" cy="84" r="11" fill="${look.crown}"/><circle cx="182" cy="84" r="11" fill="${look.crown}"/><circle cx="170" cy="66" r="10" fill="${look.crown}"/>`
    + `<circle cx="166" cy="72" r="9" fill="${look.crownLight}" opacity="0.75"/><circle cx="158" cy="82" r="6" fill="${look.crownLight}" opacity="0.6"/><circle cx="169" cy="64" r="6" fill="${look.crownLight}" opacity="0.6"/>`;
  const tint = look.tint ? `<rect width="200" height="150" fill="${look.tint[0]}" opacity="${look.tint[1]}"/>` : '';

  const height = Math.round(width * 0.75);
  return `<svg class="kid-picture day-scene" width="${width}" height="${height}" viewBox="0 0 200 150" role="img" aria-label="${part}"><defs>${defs}</defs><g clip-path="${url('clip')}"><rect width="200" height="150" fill="${url('sky')}"/>${stars}${moon}${sun}${clouds}${hills}${haze}${meadow}${flowers}${shadow}${house}${tree}${tint}</g></svg>`;
}
