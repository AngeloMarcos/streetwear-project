import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { money } from '@/lib/pricing';
import { site } from '@/content/site';
import { ProductCard } from './ProductCard';
import { EmailForm } from './Forms';
import { Rolagem } from './Rolagem';

/* D · Concreto (26/12): simples e de rua, no padrão de preço da marca (peças de R$ 200 para cima).
   Cada trecho da página é um material da rua, e ele muda conforme a rolagem:
   porta de aço (sobe e abre a loja) → asfalto → muro de concreto com lambes → papel rasgado → asfalto.
   Texturas em /public/textura. O movimento fica todo em Rolagem.tsx. */

type Material = 'asfalto' | 'concreto' | 'papel';

/** Trecho da página com um material de fundo. A textura anda mais devagar que o conteúdo. */
export function Parede({ de, className = '', children, ...rest }: { de: Material; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={`sdc-parede sdc-parede--${de} ${className}`} {...rest}>
      <span className="sdc-parede__tex" data-textura aria-hidden />
      <div className="sdc-parede__in">{children}</div>
    </section>
  );
}

export function HomeConcreto({ hero, novas, lambes, cats, loja, total }: {
  hero: { img: string; focus: string; alt: string; title: string; text: string };
  novas: ProductDTO[];
  lambes: { title: string; href: string; img: string; focus: string; alt: string; fromCents: number }[];
  cats: [string, string][];
  loja: ProductDTO[];
  total: number;
}) {
  return (
    <div className="sdc">
      {/* primeira visita por ?tema=d: aplica o tema antes de pintar a página */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.tema='d'" }} />
      <Rolagem />

      <section className="sdc-porta" data-porta>
        <div className="sdc-porta__palco">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="sdc-porta__foto" src={hero.img} alt={hero.alt} style={{ objectPosition: hero.focus }} fetchPriority="high" />
          <div className="sdc-porta__aco" aria-hidden>
            <span className="sdc-porta__nome">{site.name.split(' ').map((w) => <b key={w}>{w}</b>)}</span>
          </div>
          <div className="sdc-porta__txt">
            <h1>{hero.title}</h1>
            <p>{hero.text}</p>
            <Link href="/loja?tag=novo" className="sdc-btn">Ver a coleção</Link>
          </div>
        </div>
      </section>

      {novas.length > 0 && (
        <Parede de="asfalto" aria-labelledby="sdc-novas">
          <header className="sdc-topo"><h2 id="sdc-novas">Chegou agora</h2><Link href="/loja?tag=novo">Ver novidades</Link></header>
          <div className="sdc-grade">{novas.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          <span className="sdc-faixa" aria-hidden />
        </Parede>
      )}

      <Parede de="concreto" aria-label="Coleções e categorias">
        <div className="sdc-lambes">
          {lambes.map((l) => (
            <Link key={l.href} href={l.href} className="sdc-lambe fx">
              <span className="sdc-lambe__papel">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.img} alt={l.alt} style={{ objectPosition: l.focus }} loading="lazy" />
                <b>{l.title}</b>
                <small>{l.fromCents >= site.concreto.minPriceCents ? `A partir de ${money(l.fromCents)}` : 'Coleção nova'}</small>
              </span>
            </Link>
          ))}
        </div>
        <nav className="sdc-muro" aria-label="Categorias">
          {cats.map(([k, label]) => <Link key={k} href={`/loja?cat=${k}`}>{label}</Link>)}
        </nav>
      </Parede>

      {loja.length > 0 && (
        <Parede de="papel" aria-labelledby="sdc-loja">
          <header className="sdc-topo"><h2 id="sdc-loja">Na loja</h2><Link href="/loja">Ver todas as {total} peças</Link></header>
          <div className="sdc-grade">{loja.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </Parede>
      )}

      {cats.some(([k]) => k === 'skate') && (
        <Parede de="asfalto" className="sdc-skate" aria-labelledby="sdc-skate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.concreto.skate.img} alt={site.concreto.skate.alt} loading="lazy" />
          <div className="sdc-skate__txt">
            <h2 id="sdc-skate">{site.concreto.skate.title}</h2>
            <p>{site.concreto.skate.text}</p>
            <Link href="/loja?cat=skate" className="sdc-btn">Ver skate</Link>
          </div>
        </Parede>
      )}

      <Parede de="asfalto" className="sdc-lista" aria-labelledby="sdc-lista">
        <h2 id="sdc-lista">Peça nova chegou? Fica sabendo antes.</h2>
        <EmailForm source="newsletter" placeholder="seu@email.com" button="Entrar na lista" className="sdc-form" />
      </Parede>
    </div>
  );
}
