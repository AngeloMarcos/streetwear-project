'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

/** Trilho de produtos: fila horizontal com setas no computador, arrasto no celular
 *  e uma barra fina mostrando onde você está. O card seguinte aparece cortado, para convidar a arrastar. */
export function Rail({ title, href, linkLabel = 'Ver tudo', className = '', children }: {
  title: string; href?: string; linkLabel?: string; className?: string; children: React.ReactNode;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ start: true, end: false, pos: 0, size: 1 });

  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= max - 2,
      pos: max > 0 ? el.scrollLeft / max : 0,
      size: el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1,
    });
  }, []);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', measure); ro.disconnect(); };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  const fits = state.size >= 1;

  return (
    <section className={`strip sd-rail ${className}`}>
      <div className="strip__head">
        <h3>{title}</h3>
        <div className="sd-rail__tools">
          {href && <Link href={href}>{linkLabel}</Link>}
          {!fits && (
            <div className="sd-rail__arrows">
              <button type="button" aria-label={`Voltar em ${title}`} disabled={state.start} onClick={() => go(-1)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" aria-label={`Avançar em ${title}`} disabled={state.end} onClick={() => go(1)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="strip__row" ref={row}>{children}</div>
      {!fits && (
        <div className="sd-rail__bar" aria-hidden>
          <span style={{ width: `${state.size * 100}%`, transform: `translateX(${(state.pos * (1 - state.size) / state.size) * 100}%)` }} />
        </div>
      )}
    </section>
  );
}
