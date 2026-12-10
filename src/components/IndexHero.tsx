'use client';

import Link from 'next/link';
import { useState } from 'react';

export type IndexItem = { label: string; href: string; img: string; focus?: string; alt: string };

/** Abertura em índice (padrão Palace): uma foto grande e a lista de links empilhada.
 *  Passar o mouse (ou focar) num link troca a foto; no celular, a lista fica embaixo da foto. */
export function IndexHero({ items }: { items: IndexItem[] }) {
  const [on, setOn] = useState(0);
  return (
    <section className="rua-index">
      <div className="rua-index__media">
        {items.map((it, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={it.href} src={it.img} alt={i === on ? it.alt : ''} aria-hidden={i !== on}
            className={i === on ? 'is-on' : ''} style={{ objectPosition: it.focus ?? 'center' }}
            loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} />
        ))}
      </div>
      <nav className="rua-index__list" aria-label="Destaques">
        {items.map((it, i) => (
          <Link key={it.href} href={it.href} className={i === on ? 'is-on' : ''}
            onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>{it.label}</Link>
        ))}
      </nav>
    </section>
  );
}
