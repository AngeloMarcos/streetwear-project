'use client';

import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { money, pixPrice } from '@/lib/pricing';
import { TYPES } from '@/lib/config';
import { ProductArt } from './ProductArt';
import { useCart } from './CartProvider';
import { FavButton } from './FavButton';

/** Card no estilo das referências (Nike): foto grande em fundo cinza-claro e, embaixo,
 *  o aviso em verde (Novo, Últimas peças), o nome, o tipo e a cor, e o preço. */
export function ProductCard({ p }: { p: ProductDTO }) {
  const { add, config } = useCart();
  const available = p.sizes.filter((s) => s.available).length;
  const soldOut = available === 0;
  const flag = p.offPercent > 0 ? `${p.offPercent}% off` : soldOut ? 'Esgotado' : p.tags.includes('novo') ? 'Novo' : available < p.sizes.length ? 'Últimas peças' : '';
  const kind = TYPES[p.type]?.label;
  return (
    <article className={`card sd-card ${soldOut ? 'is-out' : ''}`}>
      <Link href={`/produto/${p.slug}`} className={`card__img ${p.images.length > 1 ? '' : 'card__img--single'}`} aria-label={`${p.name} ${p.colorName}`}>
        <ProductArt product={p} />
        <ProductArt product={p} view={1} />
      </Link>
      <FavButton p={p} />
      {!soldOut && (
        <div className="quick-add" aria-label="Adicionar rápido">
          {p.sizes.map((s) => (
            <button key={s.id} disabled={!s.available} onClick={() => add(p, s.id)}>{s.size}</button>
          ))}
        </div>
      )}
      <div className="sd-card__info">
        {flag && <p className={`sd-card__flag ${p.offPercent > 0 || soldOut ? 'is-alert' : ''}`}>{flag}</p>}
        <Link href={`/produto/${p.slug}`} className="sd-card__name">{p.name}</Link>
        <p className="sd-card__meta">{kind ? `${kind} · ` : ''}{p.colorName}</p>
        <p className="sd-card__price">
          {p.offPercent > 0 && <s>{money(p.fullPriceCents)}</s>}
          <b>{money(p.priceCents)}</b>
          <span>{money(pixPrice(p.priceCents, config))} no Pix</span>
        </p>
      </div>
    </article>
  );
}
