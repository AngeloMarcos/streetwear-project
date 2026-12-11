import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { ProductArt } from './ProductArt';

/** Duas faixas de fita cruzando a tela e correndo em sentidos opostos:
 *  a amarela com a marca, a preta com as condições reais da loja. */
export function TapeBands({ brand, info }: { brand: string[]; info: string[] }) {
  const row = (words: string[]) => [...words, ...words, ...words];
  return (
    <section className="rua-tapes fx" aria-label="Condições da loja">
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
    <section className="rua-plates fx" aria-labelledby="rua-plates-t">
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

/** Destaque da coleção (referência Nike "Em destaque"): foto grande de campanha e, ao lado, 4 peças recortadas */
export function Feature({ img, alt, focus, kicker, title, text, href, cta, products }: {
  img: string; alt: string; focus?: string; kicker: string; title: string; text: string; href: string; cta: string; products: ProductDTO[];
}) {
  return (
    <section className="rua-feature fx">
      <Link href={href} className="rua-feature__media" tabIndex={-1} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" style={{ objectPosition: focus ?? 'center' }} loading="lazy" />
        <span className="rua-sticker rua-sticker--tape rua-feature__tape">{kicker}</span>
      </Link>
      <div className="rua-feature__body">
        <h2 className="rua-feature__title">{title}</h2>
        <p>{text}</p>
        <div className="rua-feature__grid">
          {products.slice(0, 4).map((p) => (
            <Link key={p.id} href={`/produto/${p.slug}`} className="rua-feature__item">
              <span className="rua-feature__img"><ProductArt product={p} /></span>
              <span className="rua-feature__name">{p.name}</span>
            </Link>
          ))}
        </div>
        <Link href={href} className="btn rua-feature__cta">{cta}</Link>
        <span className="sr-only">{alt}</span>
      </div>
    </section>
  );
}
