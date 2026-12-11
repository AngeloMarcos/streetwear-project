import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { ProductArt } from './ProductArt';

/** Duas faixas de fita cruzando a tela e correndo em sentidos opostos:
 *  a amarela com a marca, a preta com as condições reais da loja. */
export function TapeBands({ brand, info }: { brand: string[]; info: string[] }) {
  const row = (words: string[]) => [...words, ...words, ...words];
  return (
    <section className="rua-tapes" aria-label="Condições da loja">
      <div className="rua-tape rua-tape--yellow" aria-hidden>
        <div className="rua-tape__run">{[0, 1].map((g) => <span key={g}>{row(brand).map((w, i) => <b key={i}>{w}</b>)}</span>)}</div>
      </div>
      <div className="rua-tape rua-tape--black">
        <div className="rua-tape__run">
          <span>{row(info).map((w, i) => <b key={i}>{w}</b>)}</span>
          <span aria-hidden>{row(info).map((w, i) => <b key={i}>{w}</b>)}</span>
        </div>
      </div>
    </section>
  );
}

/** Categorias com placa de rua de São Paulo (azul, borda branca) sobre a peça recortada */
export function StreetPlates({ items }: { items: { kind: string; name: string; href: string; product?: ProductDTO }[] }) {
  return (
    <section className="rua-plates" aria-labelledby="rua-plates-t">
      <h2 id="rua-plates-t" className="rua-h2">Compre por categoria</h2>
      <div className="rua-plates__grid">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="rua-plate-card">
            <span className="rua-plate-card__img">{it.product && <ProductArt product={it.product} />}</span>
            <span className="rua-plate"><small>{it.kind}</small><b>{it.name}</b></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
