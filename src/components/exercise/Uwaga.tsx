// Ramka „Na co uważać” z łapką (decyzja Pawła 2026-12-11: „Uważaj” brzmiało za ostro)
// albo „Zwróć uwagę” z żarówką przy zwykłym spostrzeżeniu (Paweł 2026-12-12).
// Ten sam wygląd w lekcjach (Uwaga.astro), zadaniach z polami i ćwiczeniach.
import { uwagaKind, UWAGA_LABEL, type UwagaKind } from '../../lib/uwaga';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export default function Uwaga({ html, kind, paw = false }: { html: string; kind?: UwagaKind; paw?: boolean }) {
  const sort = kind ?? uwagaKind(html), [top, bottom] = UWAGA_LABEL[sort];
  return <div className={`uwaga ${sort}${paw ? ' paw' : ''}`}>
    <img src={`${base}/logo/${sort === 'zwroc' && !paw ? 'zarowka' : 'lapka'}.svg`} alt="" width={34} height={34} />
    <b className="uw-lab">{top}<br />{bottom}</b>
    <div dangerouslySetInnerHTML={{ __html: html }} />
  </div>;
}
