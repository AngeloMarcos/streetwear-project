import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { ProductCard } from './ProductCard';
import { ProductArt } from './ProductArt';
import { ProductStrip } from './Campaign';

/* As 3 direções do pedido 29 (o Kelvin escolhe uma): mesma loja, mesmo código, só muda a home e o tema.
   A · Drop (Supreme, Corteiz, Palace) · B · Campanha (Kith, Stüssy, Aimé Leon Dore, Nike) · C · Coleção (Kith, Adidas). */


const withPhoto = (list: ProductDTO[]) => [...list.filter((p) => p.images.length > 0), ...list.filter((p) => p.images.length === 0)];

/* ---------------- A · Drop ---------------- */
export function HomeDrop({ products, newCount, cats }: { products: ProductDTO[]; newCount: number; cats: [string, string][] }) {
  return (
    <div className="t-drop">
      <div className="t-drop__bar">
        <Link href="/loja?tag=novo">{newCount} peças novas na loja</Link>
      </div>
      <nav className="t-drop__filters" aria-label="Categorias">
        <Link href="/loja" className="is-active">Tudo</Link>
        {cats.map(([k, label]) => <Link key={k} href={`/loja?cat=${k}`}>{label}</Link>)}
      </nav>
      <div className="t-drop__grid">
        {withPhoto(products).map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}

/* ---------------- B · Campanha ---------------- */
export function HomeCampanha({ hero, cats, best, look }: {
  hero: { img: string; focus: string; alt: string; title: string; text: string };
  cats: { href: string; label: string; product?: ProductDTO }[];
  best: ProductDTO[];
  look: { img: string; alt: string; title: string; text: string; products: ProductDTO[] };
}) {
  return (
    <div className="t-camp">
      <section className="t-camp__hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hero.img} alt={hero.alt} style={{ objectPosition: hero.focus }} fetchPriority="high" />
        <div className="t-camp__caption">
          <h1>{hero.title}</h1>
          <p>{hero.text}</p>
          <Link href="/loja?tag=novo">Ver coleção</Link>
        </div>
      </section>

      <section className="t-camp__cats" aria-label="Categorias">
        {cats.filter((c) => c.product).map((c) => (
          <Link key={c.href} href={c.href} className="t-camp__cat">
            <ProductArt product={c.product!} />
            <span>{c.label}</span>
          </Link>
        ))}
      </section>

      {best.length > 0 && <ProductStrip title="Mais vendidos" href="/loja" products={best} />}

      {look.products.length > 0 && (
        <section className="t-camp__look">
          <div className="t-camp__look-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={look.img} alt={look.alt} loading="lazy" />
          </div>
          <div className="t-camp__look-body">
            <h2>{look.title}</h2>
            <p>{look.text}</p>
            <div className="t-camp__look-grid">
              {look.products.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/* ---------------- C · Coleção ---------------- */
export function HomeColecao({ cols, styles, newIn, editorial, best }: {
  cols: { img: string; focus: string; alt: string; title: string; href: string; cta: string }[];
  styles: { label: string; href: string; product?: ProductDTO }[];
  newIn: ProductDTO[];
  editorial: { img: string; focus: string; alt: string; title: string; href: string };
  best: ProductDTO[];
}) {
  return (
    <div className="t-col">
      <section className="t-col__split">
        {cols.map((c, i) => (
          <Link key={c.href} href={c.href} className="t-col__half">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.img} alt={c.alt} style={{ objectPosition: c.focus }} fetchPriority={i === 0 ? 'high' : 'auto'} />
            <span className="t-col__half-body">
              {i === 0 ? <h1>{c.title}</h1> : <h2>{c.title}</h2>}
              <span className="t-col__cta">{c.cta}</span>
            </span>
          </Link>
        ))}
      </section>

      <nav className="t-col__styles" aria-label="Compre por estilo">
        {styles.map((s) => (
          <Link key={s.href} href={s.href} className="t-col__style">
            <span className="t-col__style-img">{s.product && <ProductArt product={s.product} />}</span>
            <span>{s.label}</span>
          </Link>
        ))}
      </nav>

      <section className="t-col__block">
        <header className="t-col__head"><h2>Novidades</h2><Link href="/loja?tag=novo">Ver tudo</Link></header>
        <div className="t-col__grid">{newIn.slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <Link href={editorial.href} className="t-col__editorial">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={editorial.img} alt={editorial.alt} style={{ objectPosition: editorial.focus }} loading="lazy" />
        <span>{editorial.title}</span>
      </Link>

      {best.length > 0 && (
        <section className="t-col__block">
          <header className="t-col__head"><h2>Mais vendidos</h2><Link href="/loja">Ver tudo</Link></header>
          <div className="t-col__grid">{best.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </section>
      )}
    </div>
  );
}
