'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export type IndexItem = { label: string; href: string; img: string; focus?: string; alt: string };

/** Abertura em índice: vídeo de campanha em loop atrás e a lista de links empilhada.
 *  Passar o mouse (ou focar) num link põe a foto daquele link por cima do vídeo; ao sair, o vídeo volta.
 *  Com "reduzir movimento" ligado, o vídeo não toca e fica a primeira imagem. */
export function IndexHero({ items, video, poster }: { items: IndexItem[]; video?: string; poster?: string }) {
  const [on, setOn] = useState(-1);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); v.removeAttribute('autoplay'); return; }
    v.play().catch(() => { /* navegador bloqueou: fica o pôster */ });
  }, []);
  return (
    <section className="rua-index" onMouseLeave={() => setOn(-1)}>
      <div className="rua-index__media">
        {video && <video ref={vid} className="rua-index__video" src={video} poster={poster} muted loop playsInline autoPlay preload="auto" aria-hidden />}
        {items.map((it, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={it.href} src={it.img} alt={i === on ? it.alt : ''} aria-hidden={i !== on}
            className={i === on || (!video && on === -1 && i === 0) ? 'is-on' : ''} style={{ objectPosition: it.focus ?? 'center' }}
            loading="lazy" />
        ))}
        <span className="rua-grain" aria-hidden />
      </div>

      {/* Adesivos colados na abertura (personalidade da marca) */}
      <div className="rua-stickers" aria-hidden>
        <span className="rua-sticker rua-sticker--tape">Street Dreams</span>
        <span className="rua-sticker rua-sticker--round"><b>011</b><small>São Paulo</small></span>
        <span className="rua-sticker rua-sticker--plate"><small>Rua</small>Feito pra rua</span>
      </div>

      <nav className="rua-index__list" aria-label="Destaques">
        {items.map((it, i) => (
          <Link key={it.href} href={it.href} className={i === on ? 'is-on' : ''} style={{ ['--i' as string]: i }}
            onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onBlur={() => setOn(-1)}>{it.label}</Link>
        ))}
      </nav>
    </section>
  );
}
