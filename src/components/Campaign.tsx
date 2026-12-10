import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { ProductCard } from './ProductCard';
import { Rail } from './Rail';

type Action = { href: string; label: string };

/** Campanha em tela cheia (Kith / Noah / Aimé Leon Dore): foto, título pequeno no canto e botões finos.
 *  `extra` fica no canto direito (ex.: contagem regressiva). */
export function Campaign({ img, alt, focus = 'center', kicker, title, text, actions = [], extra, first = false, tone = 'dark' }: {
  img: string; alt: string; focus?: string; kicker?: string; title: string; text?: string;
  actions?: Action[]; extra?: React.ReactNode; first?: boolean; tone?: 'dark' | 'light';
}) {
  return (
    <section className={`camp ${first ? 'camp--first' : ''} camp--${tone}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="camp__img" src={img} alt={alt} style={{ objectPosition: focus }} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'auto'} />
      <div className="camp__body">
        <div className="camp__copy">
          {kicker && <p className="camp__kicker">{kicker}</p>}
          <h2 className="camp__title">{title}</h2>
          {text && <p className="camp__text">{text}</p>}
        </div>
        {(actions.length > 0 || extra) && (
          <div className="camp__side">
            {extra}
            <div className="camp__actions">
              {actions.map((a) => <Link key={a.href} href={a.href} className="camp__btn">{a.label}</Link>)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Trilho de peças: carrossel com setas no computador e arrasto no celular */
export function ProductStrip({ title, href, products }: { title: string; href: string; products: ProductDTO[] }) {
  if (!products.length) return null;
  return (
    <Rail title={title} href={href}>
      {products.map((p) => <ProductCard key={p.id} p={p} />)}
    </Rail>
  );
}

/** Abertura da home: foto de campanha, título grande na letra da marca e dois botões */
export function Hero({ img, alt, focus = 'center', kicker, title, text, primary, secondary }: {
  img: string; alt: string; focus?: string; kicker?: string; title: string[]; text?: string;
  primary: Action; secondary?: Action;
}) {
  return (
    <section className="hero-sd">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-sd__img" src={img} alt={alt} style={{ objectPosition: focus }} loading="eager" fetchPriority="high" />
      <div className="hero-sd__body">
        {kicker && <p className="hero-sd__kicker">{kicker}</p>}
        <h1 className="hero-sd__title">{title.map((l) => <span key={l}>{l}</span>)}</h1>
        {text && <p className="hero-sd__text">{text}</p>}
        <div className="hero-sd__actions">
          <Link href={primary.href} className="hero-sd__btn hero-sd__btn--solid">{primary.label}</Link>
          {secondary && <Link href={secondary.href} className="hero-sd__btn">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}

/** Faixa correndo com as condições da loja (só o que vale de verdade, montado a partir do .env) */
export function Marquee({ items }: { items: string[] }) {
  if (!items.length) return null;
  const group = (hidden: boolean) => (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {items.map((t, i) => <span key={i}>{t}</span>)}
    </div>
  );
  return (
    <div className="marquee" role="region" aria-label="Condições da loja">
      <div className="marquee__track">{group(false)}{group(true)}</div>
    </div>
  );
}
