// Ramka „Na co uważać” z łapką (decyzja Pawła 2026-12-11: „Uważaj” brzmiało za ostro).
// Ten sam wygląd w lekcjach (Uwaga.astro), zadaniach z polami i ćwiczeniach.
const paw = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/logo/lapka.svg`;

export default function Uwaga({ html }: { html: string }) {
  return <div className="uwaga">
    <img src={paw} alt="" width={34} height={34} />
    <b className="uw-lab">Na co<br />uważać</b>
    <div dangerouslySetInnerHTML={{ __html: html }} />
  </div>;
}
