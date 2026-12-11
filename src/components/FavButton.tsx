'use client';

import type { ProductDTO } from '@/lib/products';
import { useFavs } from '@/lib/favs';

/** Coração de favoritar: no card (redondo, sobre a foto) e na página do produto (botão largo) */
export function FavButton({ p, wide = false }: { p: ProductDTO; wide?: boolean }) {
  const { has, toggle } = useFavs();
  const on = has(p.slug);
  const label = on ? `Tirar ${p.name} dos favoritos` : `Favoritar ${p.name}`;
  return (
    <button
      type="button"
      className={`fav ${wide ? 'fav--wide' : ''} ${on ? 'is-on' : ''}`}
      aria-pressed={on}
      aria-label={wide ? undefined : label}
      onClick={(e) => {
        e.preventDefault(); e.stopPropagation();
        toggle({ slug: p.slug, name: p.name, colorName: p.colorName, priceCents: p.priceCents, image: p.images[0] ?? '' });
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden><path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.8 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.4 0 5.6 3.3 4.4 6.7-1.7 4.7-9.2 9.3-9.2 9.3z" /></svg>
      {wide && <span>{on ? 'Nos favoritos' : 'Favoritar'}</span>}
    </button>
  );
}
