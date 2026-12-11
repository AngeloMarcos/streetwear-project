'use client';

import Link from 'next/link';
import { useFavs } from '@/lib/favs';
import { money } from '@/lib/pricing';

export function FavList() {
  const { favs, toggle } = useFavs();
  if (!favs.length) {
    return (
      <div className="favs__empty">
        <p>Nenhum favorito ainda. Toque no coração de uma peça para guardar aqui e voltar depois.</p>
        <Link href="/loja" className="btn">Ver a loja</Link>
      </div>
    );
  }
  return (
    <div className="rua-grid favs__grid">
      {favs.map((f) => (
        <article key={f.slug} className="card sd-card favs__card">
          <Link href={`/produto/${f.slug}`} className="card__img card__img--single" aria-label={`${f.name} ${f.colorName}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {f.image ? <span className="art"><img src={f.image} alt="" loading="lazy" /></span> : <span className="art" />}
          </Link>
          <button type="button" className="fav is-on" aria-label={`Tirar ${f.name} dos favoritos`} onClick={() => toggle(f)}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.8 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.4 0 5.6 3.3 4.4 6.7-1.7 4.7-9.2 9.3-9.2 9.3z" /></svg>
          </button>
          <div className="sd-card__info">
            <Link href={`/produto/${f.slug}`} className="sd-card__name">{f.name}</Link>
            <p className="sd-card__meta">{f.colorName}</p>
            <p className="sd-card__price"><b>{money(f.priceCents)}</b></p>
          </div>
        </article>
      ))}
    </div>
  );
}
