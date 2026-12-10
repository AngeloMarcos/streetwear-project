'use client';

import { useEffect, useRef, useState } from 'react';

/** Galeria da página de produto: miniaturas na lateral e foto grande no computador;
 *  no celular, arrasta com o dedo, com contador e bolinhas. A primeira foto deve ser sempre a peça. */
export function Gallery({ slides, thumbs, name }: { slides: React.ReactNode[]; thumbs: React.ReactNode[]; name: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = slides.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setActive(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const to = Math.max(0, Math.min(n - 1, i));
    el.scrollTo({ left: to * el.clientWidth, behavior: 'smooth' });
    setActive(to);
  };

  return (
    <div className={`gal ${n > 1 ? '' : 'gal--single'}`} aria-roledescription="galeria" aria-label={`Fotos de ${name}`}>
      {n > 1 && (
        <div className="gal__thumbs">
          {thumbs.map((t, i) => (
            <button key={i} type="button" className={`gal__thumb ${i === active ? 'is-active' : ''}`}
              aria-label={`Ver foto ${i + 1} de ${n}`} aria-current={i === active || undefined}
              onMouseEnter={() => go(i)} onFocus={() => go(i)} onClick={() => go(i)}>
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="gal__main">
        <div className="gal__track" ref={track} tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'ArrowRight') go(active + 1); if (e.key === 'ArrowLeft') go(active - 1); }}>
          {slides.map((s, i) => (
            <div key={i} className="gal__slide" aria-label={`Foto ${i + 1} de ${n}`} aria-hidden={i !== active || undefined}>{s}</div>
          ))}
        </div>
        {n > 1 && (
          <>
            <span className="gal__count">{active + 1} / {n}</span>
            <div className="gal__nav">
              <button type="button" aria-label="Foto anterior" disabled={active === 0} onClick={() => go(active - 1)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" aria-label="Próxima foto" disabled={active === n - 1} onClick={() => go(active + 1)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </>
        )}
      </div>
      {n > 1 && <div className="gal__dots" aria-hidden>{slides.map((_, i) => <span key={i} className={i === active ? 'is-active' : ''} />)}</div>}
    </div>
  );
}
