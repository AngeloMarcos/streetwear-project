import { site } from '@/content/site';
import { getBf, getUpcomingDrop, listBestSellers, listBlackFriday, listProducts } from '@/lib/products';
import { Campaign, CategoryTiles, Hero, Marquee, ProductStrip } from '@/components/Campaign';
import { Countdown } from '@/components/Countdown';
import { EmailForm } from '@/components/Forms';
import { CATEGORIES, shopConfig } from '@/lib/config';
import { announcementItems } from '@/lib/announce';
import { money } from '@/lib/pricing';

/** Home editorial: campanha em tela cheia e faixas de peças. Drop, collab e lookbook só aparecem se ligados em site.sections. */
export default async function Home() {
  const c = site.campaigns;
  const on = site.sections;
  const [bf, newIn, deals, drop, collab, best, all] = await Promise.all([
    getBf(),
    listProducts({ tags: { has: 'novo' }, NOT: { tags: { has: 'drop' } } }, 10),
    listBlackFriday(),
    on.drop ? getUpcomingDrop() : Promise.resolve(null),
    on.collab ? listProducts({ tags: { has: 'collab' } }, 6) : Promise.resolve([]),
    listBestSellers(6),
    listProducts(undefined, 60),
  ]);
  const bfOn = bf.phase !== 'off';
  const live = bf.phase === 'live';
  // "Chegou agora" e "Loja" mostravam as mesmas peças: a grade da loja pula as que já apareceram em cima
  const shown = new Set([...newIn, ...best].map((p) => p.id));
  const rest = all.filter((p) => !shown.has(p.id));

  return (
    <div className="ed-home">
      {bfOn && (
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
      )}

      {bfOn ? (
        <Campaign
          img={c.verao.img}
          focus={c.verao.focus}
          alt={c.verao.alt}
          kicker={c.verao.kicker}
          title={c.verao.title.join(' ')}
          text={c.verao.text}
          actions={[{ href: '/loja?tag=novo', label: 'Ver novidades' }, { href: '/loja', label: 'Ver tudo' }]}
        />
      ) : (
        <Hero
          img={c.verao.img}
          focus={c.verao.focus}
          alt={c.verao.alt}
          kicker={c.verao.kicker}
          title={c.verao.title}
          text={c.verao.text}
          primary={{ href: '/loja?tag=novo', label: 'Ver novidades' }}
          secondary={{ href: '/loja', label: 'Ver tudo' }}
        />
      )}
      <Marquee items={announcementItems(bf, [site.policies.exchangeShort])} />
      {newIn.length > 0 && <ProductStrip title="Chegou agora" href="/loja?tag=novo" products={newIn} />}
      {/* Uma peça com foto de cada categoria ilustra o bloco (troca sozinho quando o Kelvin subir fotos novas) */}
      <CategoryTiles items={Object.entries(CATEGORIES).map(([k, label]) => ({
        href: `/loja?cat=${k}`, label,
        product: all.find((p) => p.category === k && p.images.length > 0 && !newIn.slice(0, 4).some((n) => n.id === p.id))
          ?? all.find((p) => p.category === k && p.images.length > 0) ?? all.find((p) => p.category === k),
      }))} />

      {on.drop && (
        <Campaign
          img={c.drop.img}
          focus={c.drop.focus}
          alt={c.drop.alt}
          kicker={drop ? `Próximo drop · ${drop.at.toLocaleString('pt-BR', { weekday: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })}` : c.drop.kicker}
          title={site.dropName}
          text={c.drop.text}
          extra={drop ? <div className="camp__clock"><span>Libera em</span><Countdown to={drop.at.toISOString()} /></div> : undefined}
          actions={[{ href: '/drop', label: drop ? 'Ver a prévia' : 'Ver o drop' }]}
        />
      )}

      {on.collab && (
        <>
          <Campaign
            img={c.collab.img}
            focus={c.collab.focus}
            alt={c.collab.alt}
            kicker={site.collab.kicker}
            title={`${site.collab.title[0]} × ${site.collab.title[1]}`}
            text={site.collab.text}
            actions={[{ href: '/collabs', label: 'Comprar a collab' }, ...(on.blog ? [{ href: '/blog/bastidores-collab-estudio-x', label: 'Bastidores' }] : [])]}
          />
          <ProductStrip title="A collab" href="/collabs" products={collab} />
        </>
      )}

      {on.lookbook && (
        <Campaign
          img={c.lookbook.img}
          focus={c.lookbook.focus}
          alt={c.lookbook.alt}
          kicker={c.lookbook.kicker}
          title={c.lookbook.title}
          text={c.lookbook.text}
          actions={[{ href: '/lookbook', label: 'Ver o lookbook' }]}
        />
      )}
      {best.length > 0 && <ProductStrip title="Mais vendidos" href="/loja" products={best} />}

      {/* O resto da loja em trilhos por categoria (antes era uma terceira grade igual às de cima) */}
      {Object.entries(CATEGORIES).map(([k, label]) => (
        <ProductStrip key={k} title={label} href={`/loja?cat=${k}`} products={rest.filter((p) => p.category === k)} />
      ))}

      {/* Condições da loja: só o que vale de verdade (vem do .env e de site.policies) */}
      <section className="ed-values" aria-label="Como comprar">
        <h2 className="ed-values__title">Como comprar</h2>
        <div><span>01</span><b>{shopConfig.pixDiscountPercent}% off no Pix</b><p>Aprovação na hora, com o desconto já no total.</p></div>
        <div><span>02</span><b>Até {shopConfig.maxInstallments}x sem juros</b><p>No cartão, pelo Mercado Pago.</p></div>
        <div><span>03</span><b>Frete grátis acima de {money(shopConfig.freeShippingCents)}</b><p>{site.policies.shippingShort}.</p></div>
        <div><span>04</span><b>Atendimento no WhatsApp</b><p>{site.policies.exchangeShort}.</p></div>
      </section>

      <section className="ed-news">
        <div>
          <span className="ed-news__kicker">Lista Street Dreams</span>
          <h2 className="ed-news__title">Peça nova chegou?<br />Fica sabendo antes.</h2>
          <p>Aviso de novidades e promoções por e-mail. Sem spam.</p>
        </div>
        <EmailForm source="newsletter" placeholder="seu@email.com" button="Assinar" />
      </section>
    </div>
  );
}
