import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { ProductCard } from './ProductCard';

/* D · Vitrine (27/12, referência High Company): fundo branco, peças recortadas de um lado e uma
   foto grande do outro, trocando de lado a cada bloco. Os blocos ficam em site.ts (vitrine). */
export function HomeVitrine({ blocos }: {
  blocos: { title: string; href: string; img: string; focus: string; alt: string; pecas: ProductDTO[] }[];
}) {
  return (
    <div className="vit">
      {/* primeira visita por ?tema=d: aplica o tema antes de pintar a página */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.tema='d'" }} />
      <h1 className="vit__h1">Street Dreams</h1>
      {blocos.map((b, i) => (
        <section key={b.title} className="vit-bloco" aria-label={b.title}>
          <Link href={b.href} className="vit-foto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.img} alt={b.alt} style={{ objectPosition: b.focus }} {...(i === 0 ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })} />
            <h2>{b.title}</h2>
          </Link>
          <div className="vit-pecas">{b.pecas.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </section>
      ))}
      <Link href="/loja" className="vit-tudo">Ver tudo</Link>
    </div>
  );
}
