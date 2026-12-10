import Link from 'next/link';
import type { ProductDTO } from '@/lib/products';
import { ProductCard } from './ProductCard';
import { Rail } from './Rail';
import { ProductArt } from './ProductArt';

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
  // Referência Nike: foto de campanha inteira, e o título grande centralizado logo abaixo dela
  return (
    <section className="sd-hero">
      <Link href={primary.href} className="sd-hero__media" tabIndex={-1} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" style={{ objectPosition: focus }} loading="eager" fetchPriority="high" />
      </Link>
      <div className="sd-hero__body">
        {kicker && <p className="sd-hero__kicker">{kicker}</p>}
        <h1 className="sd-hero__title">{title.join(' ')}</h1>
        {text && <p className="sd-hero__text">{text}</p>}
        <div className="sd-hero__actions">
          <Link href={primary.href} className="sd-btn">{primary.label}</Link>
          {secondary && <Link href={secondary.href} className="sd-btn">{secondary.label}</Link>}
        </div>
      </div>
      <span className="sr-only">{alt}</span>
    </section>
  );
}

/** Blocos de categoria (referência Nike "Compre por categoria"): foto grande e o nome com botão embaixo */
export function CategoryTiles({ items }: { items: { href: string; label: string; img?: string; product?: ProductDTO }[] }) {
  const list = items.filter((i) => i.img || i.product);
  if (!list.length) return null;
  return (
    <section className="sd-cats" aria-labelledby="sd-cats-title">
      <h2 id="sd-cats-title" className="sd-section-title">Compre por categoria</h2>
      <div className={`sd-cats__grid sd-cats__grid--${list.length}`}>
        {list.map((i) => (
          <Link key={i.href} href={i.href} className="sd-cat">
            <span className="sd-cat__img">
              {i.product ? <ProductArt product={i.product} /> : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={i.img} alt="" loading="lazy" />
              )}
            </span>
            <span className="sd-cat__label"><span className="sd-btn sd-btn--light">{i.label}</span></span>
          </Link>
        ))}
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
