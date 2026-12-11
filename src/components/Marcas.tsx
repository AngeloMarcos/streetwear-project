'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ProductDTO } from '@/lib/products';
import { ProductCard } from './ProductCard';
import { ProductArt } from './ProductArt';
import { Rail } from './Rail';
import { EmailForm } from './Forms';

/** Duas campanhas lado a lado (Nike): foto inteira, texto embaixo à esquerda e botão branco "Comprar" */
export function DuoTiles({ items }: { items: { img: string; focus?: string; alt: string; kicker: string; title: string; href: string; cta: string }[] }) {
  return (
    <section className="duo fx" aria-label="Campanhas">
      {items.map((t) => (
        <Link key={t.href + t.title} href={t.href} className="duo__tile">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.img} alt={t.alt} style={{ objectPosition: t.focus ?? 'center' }} loading="lazy" />
          <span className="duo__txt">
            <small>{t.kicker}</small>
            <b>{t.title}</b>
            <span className="sd-pill">{t.cta}</span>
          </span>
        </Link>
      ))}
    </section>
  );
}

/** Carrossel com abas (Adidas): a mesma fila troca entre listas sem sair da página */
export function TabRail({ title, tabs }: { title: string; tabs: { label: string; href: string; products: ProductDTO[] }[] }) {
  const list = tabs.filter((t) => t.products.length >= 2);
  const [on, setOn] = useState(0);
  if (!list.length) return null;
  const cur = list[Math.min(on, list.length - 1)];
  return (
    <div className="tabrail">
      <Rail key={cur.label} title={title} href={cur.href} linkLabel={`Ver tudo em ${cur.label}`} sub={
        <div className="tabrail__tabs" role="tablist" aria-label={title}>
          {list.map((t, i) => (
            <button key={t.label} role="tab" aria-selected={i === on} className={i === on ? 'is-on' : ''} onClick={() => setOn(i)}>{t.label}</button>
          ))}
        </div>
      }>
        {cur.products.map((p) => <ProductCard key={p.id} p={p} />)}
      </Rail>
    </div>
  );
}

/** Compre por estilo (Nike "Compre por esporte"): 3 quadros com a peça e o nome num botão branco */
export function StyleTiles({ title, items }: { title: string; items: { label: string; href: string; product?: ProductDTO }[] }) {
  const show = items.filter((i) => i.product);
  if (show.length < 3) return null;
  return (
    <section className="styles fx" aria-labelledby="styles-t">
      <h2 id="styles-t" className="rua-h2">{title}</h2>
      <div className="styles__grid">
        {show.slice(0, 3).map((i) => (
          <Link key={i.href} href={i.href} className="styles__tile">
            <span className="styles__img"><ProductArt product={i.product!} /></span>
            <span className="sd-pill">{i.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Faixa de cadastro (Adidas "entre para o clube"): fundo preto, fita amarela e o formulário de e-mail */
export function ClubBand() {
  return (
    <section className="club fx" aria-labelledby="club-t">
      <div className="club__in">
        <span className="rua-sticker rua-sticker--tape club__tape">Lista Street Dreams</span>
        <h2 id="club-t" className="club__title">Peça nova chegou? Fica sabendo antes.</h2>
        <p>Aviso de novidades e promoções por e-mail. Sem spam, e dá para sair quando quiser.</p>
        <EmailForm source="newsletter" placeholder="seu@email.com" button="Entrar na lista" className="club__form" />
      </div>
    </section>
  );
}
