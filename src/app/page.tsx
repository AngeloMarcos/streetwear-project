import { cookies } from 'next/headers';
import { site } from '@/content/site';
import { getBf, getProductsBySlugs, listBestSellers, listBlackFriday, listProducts } from '@/lib/products';
import { Campaign, ProductStrip } from '@/components/Campaign';
import { Countdown } from '@/components/Countdown';
import { EmailForm } from '@/components/Forms';
import { HomeCampanha, HomeColecao, HomeRua } from '@/components/Temas';
import { HomeConcreto } from '@/components/Concreto';
import { temaOf } from '@/lib/tema';
import { CATEGORIES } from '@/lib/config';
import { announcementItems } from '@/lib/announce';

type SP = Promise<{ tema?: string }>;

/** Home em 4 direções: ?tema=a (Rua, padrão) | b (Campanha) | c (Coleção) | d (Concreto). A escolha fica num cookie. */
export default async function Home({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const tema = temaOf(sp.tema ?? (await cookies()).get('sd_tema')?.value);
  const c = site.campaigns;
  const [bf, newIn, deals, best, all] = await Promise.all([
    getBf(),
    listProducts({ tags: { has: 'novo' }, NOT: { tags: { has: 'drop' } } }, 12),
    listBlackFriday(),
    listBestSellers(8),
    listProducts(undefined, 60),
  ]);
  const bfOn = bf.phase !== 'off';
  const live = bf.phase === 'live';
  const cats = Object.entries(CATEGORIES);
  const photo = (k: string, skip: string[] = []) =>
    all.find((p) => p.category === k && p.images.length > 0 && !skip.includes(p.id)) ?? all.find((p) => p.category === k);
  const firstNew = newIn.slice(0, 4).map((p) => p.id);

  const blackFriday = bfOn && (
    <>
      <Campaign
        first
        img={c.blackFriday.img}
        focus={c.blackFriday.focus}
        alt={c.blackFriday.alt}
        kicker={live ? `Valendo até ${bf.endLabel} às 23h59` : `${bf.startLabel} a ${bf.endLabel}`}
        title="Black Friday"
        text={`Até ${bf.maxPercent}% off na loja toda, sem cupom. ${live ? 'O desconto já está no preço.' : 'Os preços caem na sexta à 0h.'}`}
        extra={<div className="camp__clock"><span>{live ? 'Acaba em' : 'Começa em'}</span><Countdown to={live ? bf.end : bf.start} /></div>}
        actions={[{ href: '/black-friday', label: live ? 'Ver as ofertas' : 'Ver a prévia' }]}
      />
      <ProductStrip title={live ? 'Ofertas' : 'Na Black Friday'} href="/black-friday" products={deals.slice(0, 6)} />
    </>
  );

  const news = (
    <section className="t-news">
      <h2>Peça nova chegou? Fica sabendo antes.</h2>
      <EmailForm source="newsletter" placeholder="seu@email.com" button="Assinar" />
    </section>
  );

  if (tema === 'a') {
    const skate = all.find((p) => p.category === 'skate' && p.images.length > 0);
    return (
      <div className="ed-home" data-home-tema="a">
        {blackFriday}
        <HomeRua
          cats={cats}
          products={all}
          hot={best.length >= 4 ? best : newIn}
          duo={[
            { img: c.verao.img, focus: c.verao.focus, alt: c.verao.alt, kicker: 'Coleção nova', title: 'Verão 27', href: '/loja?tag=novo', cta: 'Comprar' },
            { img: c.drop.img, focus: c.drop.focus, alt: c.drop.alt, kicker: 'Básicos', title: 'Pra usar todo dia', href: '/loja?cat=roupas', cta: 'Comprar' },
          ]}
          tabs={[
            { label: 'Mais vendidos', href: '/loja', products: best },
            { label: 'Novidades', href: '/loja?tag=novo', products: newIn },
            { label: 'Roupas', href: '/loja?cat=roupas', products: all.filter((p) => p.category === 'roupas' && p.images.length > 0).slice(0, 10) },
            { label: 'Acessórios', href: '/loja?cat=acessorios', products: all.filter((p) => p.category === 'acessorios' && p.images.length > 0).slice(0, 10) },
          ]}
          styles={site.trends.map((t) => ({ label: t.label, href: t.href, product: all.find((p) => p.slug === t.slug) }))}
          feature={{
            img: c.lookbook.img, focus: c.lookbook.focus, alt: c.lookbook.alt,
            kicker: site.hero.kicker, title: 'Feito pra rua.', text: `${site.hero.text.split('.')[0]}.`,
            href: '/loja?tag=novo', cta: 'Ver a coleção',
            products: newIn.filter((p) => p.images.length > 0).slice(0, 4),
          }}
          brand={['Street Dreams', 'Feito pra rua', 'São Paulo', '011']}
          info={announcementItems(bf, [site.policies.exchangeShort])}
          plates={[
            { kind: 'Rua', name: 'Roupas', href: '/loja?cat=roupas', product: photo('roupas', firstNew) },
            { kind: 'Avenida', name: 'Acessórios', href: '/loja?cat=acessorios', product: photo('acessorios', firstNew) },
            { kind: 'Praça', name: 'Skate', href: '/loja?cat=skate', product: photo('skate', firstNew) },
          ]}
          index={[
            { label: 'Verão 27', href: '/loja?tag=novo', img: c.verao.img, focus: c.verao.focus, alt: c.verao.alt },
            { label: 'Roupas', href: '/loja?cat=roupas', img: c.drop.img, focus: c.drop.focus, alt: c.drop.alt },
            { label: 'Acessórios', href: '/loja?cat=acessorios', img: c.lookbook.img, focus: c.lookbook.focus, alt: c.lookbook.alt },
            ...(skate ? [{ label: 'Skate', href: '/loja?cat=skate', img: skate.images[0], alt: `${skate.name} ${skate.colorName}` }] : []),
            { label: 'Ver tudo', href: '/loja', img: c.blackFriday.img, focus: c.blackFriday.focus, alt: c.blackFriday.alt },
          ]}
        />
      </div>
    );
  }

  if (tema === 'd') {
    // Vitrine da home só com peça a partir do preço mínimo de site.ts (posicionamento da marca)
    const vitrine = all.filter((p) => p.fullPriceCents >= site.concreto.minPriceCents);
    const novas = vitrine.filter((p) => p.tags.includes('novo')).slice(0, 4);
    const usadas = new Set(novas.map((p) => p.id));
    return (
      <div className="ed-home" data-home-tema="d">
        {blackFriday}
        <HomeConcreto
          hero={{ img: site.concreto.hero.img, focus: site.concreto.hero.focus, alt: site.concreto.hero.alt, title: c.verao.title.join(' '), text: site.concreto.hero.text }}
          novas={novas}
          lambes={site.concreto.lambes.map((l) => {
            const pecas = all.filter((p) => (l.type ? p.type === l.type : p.tags.includes('novo') && p.category === 'roupas'));
            return { ...l, fromCents: pecas.length ? Math.min(...pecas.map((p) => p.priceCents)) : 0 };
          }).filter((l) => l.fromCents > 0)}
          cats={cats.filter(([k]) => all.some((p) => p.category === k))}
          loja={vitrine.filter((p) => !usadas.has(p.id)).slice(0, 8)}
          total={all.length}
        />
      </div>
    );
  }

  if (tema === 'c') {
    return (
      <div className="ed-home" data-home-tema="c">
        {blackFriday}
        <HomeColecao
          cols={[
            { img: c.verao.img, focus: c.verao.focus, alt: c.verao.alt, title: site.hero.kicker, href: '/loja?tag=novo', cta: 'Ver a coleção' },
            { img: c.drop.img, focus: c.drop.focus, alt: c.drop.alt, title: 'Básicos', href: '/loja?cat=roupas', cta: 'Ver os básicos' },
          ]}
          styles={site.trends.map((t) => ({ label: t.label, href: t.href, product: all.find((p) => p.slug === t.slug) }))}
          newIn={newIn}
          editorial={{ img: c.lookbook.img, focus: c.lookbook.focus, alt: c.lookbook.alt, title: 'Feito pra rua.', href: '/loja' }}
          best={best}
        />
        {news}
      </div>
    );
  }

  const lookProducts = await getProductsBySlugs(site.look.slugs.slice(0, 3));
  return (
    <div className="ed-home" data-home-tema="b">
      {blackFriday}
      <HomeCampanha
        hero={{ img: c.verao.img, focus: c.verao.focus, alt: c.verao.alt, title: c.verao.title.join(' '), text: c.verao.text }}
        cats={cats.map(([k, label]) => ({ href: `/loja?cat=${k}`, label, product: photo(k, firstNew) }))}
        best={best}
        look={{ img: c.lookbook.img, alt: c.lookbook.alt, title: site.look.title, text: site.look.text, products: lookProducts }}
      />
      {news}
    </div>
  );
}
