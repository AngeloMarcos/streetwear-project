import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { ProductCard } from './ProductCard';

/* D · Concreto (27/12): simples e direto. Foto, peças, três fotos com link, mais peças.
   A única textura é o concreto claro no fundo da página (sd-concreto.css). */
export function HomeConcreto({ hero, tipos, novas, fotos, loja, total }: {
  hero: { img: string; focus: string; alt: string; title: string };
  tipos: { href: string; label: string }[];
  novas: ProductDTO[];
  fotos: { title: string; href: string; img: string; focus: string; alt: string }[];
  loja: ProductDTO[];
  total: number;
}) {
  return (
    <div className="sdc">
      {/* primeira visita por ?tema=d: aplica o tema antes de pintar a página */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.tema='d'" }} />

      <section className="sdc-capa">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hero.img} alt={hero.alt} style={{ objectPosition: hero.focus }} fetchPriority="high" />
        <div className="sdc-capa__txt">
          <h1>{hero.title}</h1>
          <Link href="/loja" className="sdc-btn">Comprar</Link>
        </div>
      </section>

      <nav className="sdc-tipos" aria-label="Tipos de peça">
        {tipos.map((t) => <Link key={t.href} href={t.href}>{t.label}</Link>)}
      </nav>

      {novas.length > 0 && (
        <section className="sdc-sec" aria-labelledby="sdc-novas">
          <header className="sdc-topo"><h2 id="sdc-novas">Novidades</h2><Link href="/loja?tag=novo">Ver todas</Link></header>
          <div className="sdc-grade">{novas.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </section>
      )}

      {fotos.length > 0 && (
        <section className="sdc-sec sdc-fotos" aria-label="Coleções">
          {fotos.map((f) => (
            <Link key={f.href} href={f.href}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.img} alt={f.alt} style={{ objectPosition: f.focus }} loading="lazy" />
              <span>{f.title}</span>
            </Link>
          ))}
        </section>
      )}

      {loja.length > 0 && (
        <section className="sdc-sec" aria-labelledby="sdc-loja">
          <header className="sdc-topo"><h2 id="sdc-loja">Mais peças</h2></header>
          <div className="sdc-grade">{loja.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          <Link href="/loja" className="sdc-btn sdc-btn--preto">Ver todas as {total} peças</Link>
        </section>
      )}
    </div>
  );
}
