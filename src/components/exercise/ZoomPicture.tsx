// Powiększanie zegarów w ćwiczeniach działu „Kalendarz i czas”. Okno i jego obsługa (data-zoom): KidLesson.astro.

/** Zegar ze wskazówkami w zadaniu tego działu. Inne działy bez zmian, bo nie mają okna powiększenia. */
export const canZoom = (type: string, svg: string | undefined): boolean => type.startsWith('klasy13-czas-') && !!svg?.includes('data-hand');

/** Rysunek zadania. Gdy to zegar, kliknięcie go powiększa, a podpowiedź widać dopiero po najechaniu. */
export function Picture({ html, zoom = false }: { html: string; zoom?: boolean }) {
  if (!zoom) return <div className="picture" dangerouslySetInnerHTML={{ __html: html }} />;
  return <div className="picture zoomable" role="button" tabIndex={0} aria-label="Powiększ zegar" data-zoom>
    <div dangerouslySetInnerHTML={{ __html: html }} /><span className="zoom-hint" aria-hidden="true">Kliknij, żeby powiększyć</span>
  </div>;
}

/** Mała lupa w rogu zegara do wyboru: samo kliknięcie zegara wybiera odpowiedź. */
export const ZoomButton = ({ name }: { name: string }) => <button type="button" className="zoom-mini" aria-label={name} title="Powiększ" data-zoom>
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12.5 12.5L18 18M8 5.5v5M5.5 8h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
</button>;
