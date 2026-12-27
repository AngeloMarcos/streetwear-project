import { Fx } from '@/components/Fx';
import type { Metadata, Viewport } from 'next';
import { Archivo, Geist, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { Suspense } from 'react';
import './globals.css';
import './verao27.css';
import './bf27.css';
import './home.css';
import './editorial.css';
import './focus.css';
import './sd-premium.css';
import './sd-loja.css';
import './sd-temas.css';
import './sd-rua.css';
import './sd-concreto.css';
import { CartProvider } from '@/components/CartProvider';
import { CartDrawer } from '@/components/CartDrawer';
import { Header, Logo } from '@/components/Header';
import { SignupPopup, WhatsAppButton } from '@/components/Extras';
import { SiteChrome } from '@/components/SiteChrome';
import { shopConfig, siteUrl } from '@/lib/config';
import { site } from '@/content/site';
import { getBf, listProducts } from '@/lib/products';
import { MetaPixel } from '@/components/MetaPixel';
import { announcementItems } from '@/lib/announce';
import { temaOf } from '@/lib/tema';

// Todas as páginas leem estoque/preço do banco a cada acesso
export const dynamic = 'force-dynamic';

// Archivo larga (expanded) nos títulos, Geist no texto
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], style: ['normal', 'italic'], variable: '--font-archivo' });
const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
// serifa dos títulos de campanha (Kith)
const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-serif' });
const mono = JetBrains_Mono({ weight: '500', subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: site.fullName, template: `%s — ${site.fullName}` },
  description: site.tagline,
  openGraph: { siteName: site.fullName, locale: 'pt_BR', type: 'website' },
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%232b3bff'/%3E%3Ctext x='16' y='22' text-anchor='middle' font-family='Arial Black,sans-serif' font-size='14' fill='%23fff'%3ESD%3C/text%3E%3C/svg%3E" },
};
export const viewport: Viewport = { themeColor: '#ffffff' };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // O tema Concreto já sai pronto do servidor, para a página não piscar em branco antes do JavaScript
  const concreto = temaOf((await cookies()).get('sd_tema')?.value) === 'd';
  const [bf, catalog] = await Promise.all([getBf(), listProducts(undefined, 200)]);
  // Tipos que têm peça na loja, para o menu grande do cabeçalho (nunca mostrar link que dá em página vazia)
  const menuTypes = [...new Set(catalog.map((p) => p.type))];
  // Faixa do topo montada a partir do .env (nunca prometer o que a loja não cumpre)
  const list = announcementItems(bf).map((a) => a.toUpperCase());
  const ann = [...list, ...list];
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${geist.variable} ${serif.variable} ${mono.variable}`} data-tema={concreto ? 'd' : undefined} suppressHydrationWarning>
      <body>
        <CartProvider config={shopConfig}>
          <SiteChrome focus={
            <header className="co-top">
              <Logo />
              <span className="co-top__secure">Compra segura</span>
            </header>
          }>
          <div className={`announce ${bf.phase === 'live' ? 'announce--bf' : ''}`} aria-label="Avisos">
            <div className="announce__track">{ann.map((a, i) => <span key={i}>{a}</span>)}</div>
          </div>
          <Suspense fallback={<header className="sd-head" />}>
            <Header blackFriday={bf.phase !== 'off'} menuTypes={menuTypes} />
            <Fx />
          </Suspense>
          </SiteChrome>
          <main id="conteudo">{children}</main>
          <SiteChrome focus={
            <footer className="co-foot">
              <Link href="/ajuda#trocas">Trocas e devoluções</Link>
              <Link href="/ajuda#envio">Envio e prazos</Link>
              <Link href="/privacidade">Privacidade</Link>
              <Link href="/termos">Termos de uso</Link>
              <a href={site.social.whatsapp} target="_blank" rel="noopener">Ajuda no WhatsApp</a>
            </footer>
          }>
          <footer className="footer">
            <div className="footer__grid">
              <div>
                <Logo footer />
                <p className="muted">{site.tagline}</p>
              </div>
              <div>
                <h4>Loja</h4>
                <Link href="/loja?tag=novo">Novidades</Link><Link href="/loja?cat=roupas">Roupas</Link>
                <Link href="/loja?cat=acessorios">Acessórios</Link><Link href="/loja?cat=skate">Skate</Link>
                {site.sections.collab && <Link href="/collabs">Collabs</Link>}
                {site.sections.drop && <Link href="/drop">Drop da semana</Link>}
              </div>
              {(site.sections.sobre || site.sections.blog || site.sections.lookbook) && (
                <div>
                  <h4>{site.name}</h4>
                  {site.sections.sobre && <Link href="/sobre">Sobre</Link>}
                  {site.sections.blog && <Link href="/blog">Blog</Link>}
                  {site.sections.lookbook && <Link href="/lookbook">Lookbook</Link>}
                </div>
              )}
              <div>
                <h4>Ajuda</h4>
                <Link href="/ajuda#trocas">Trocas e devoluções</Link><Link href="/ajuda#envio">Envio e prazos</Link>
                <Link href="/ajuda#medidas">Tabela de medidas</Link><a href={site.social.whatsapp} target="_blank" rel="noopener">Fale com a gente</a>
              </div>
              <div>
                <h4>Pagamento</h4>
                <div className="pay-badges"><span>PIX</span><span>VISA</span><span>MASTER</span><span>ELO</span><span>BOLETO</span></div>
                <p className="muted small">{shopConfig.pixDiscountPercent}% off no Pix · até {shopConfig.maxInstallments}x sem juros no cartão</p>
              </div>
            </div>
            <div className="footer__bottom">
              <span>
                © {new Date().getFullYear()} {site.company.legalName || site.fullName}
                {site.company.cnpj && ` · CNPJ ${site.company.cnpj}`}
                {site.company.address && ` · ${site.company.address}`}
              </span>
              <span><Link href="/privacidade">Privacidade</Link> · <Link href="/termos">Termos de uso</Link></span>
              {(site.social.instagram || site.social.tiktok) && (
                <span>
                  {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a>}
                  {site.social.instagram && site.social.tiktok && ' · '}
                  {site.social.tiktok && <a href={site.social.tiktok} target="_blank" rel="noopener">TikTok</a>}
                </span>
              )}
            </div>
            <div className="footer__mark" aria-hidden>{site.name}</div>
          </footer>
          </SiteChrome>
          {process.env.META_PIXEL_ID && <Suspense fallback={null}><MetaPixel id={process.env.META_PIXEL_ID.trim()} /></Suspense>}
          <CartDrawer />
          <WhatsAppButton href={site.social.whatsapp} />
          <SiteChrome><SignupPopup blackFriday={bf.phase === 'teaser'} maxPercent={bf.maxPercent} /></SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
