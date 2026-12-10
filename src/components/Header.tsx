'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '@/lib/config';
import { money } from '@/lib/pricing';
import type { ProductDTO } from '@/lib/products';
import { useCart } from './CartProvider';
import { ProductArt } from './ProductArt';
import { site } from '@/content/site';
import { TEMAS, temaOf, type Tema } from '@/lib/tema';

const CAT_KEYS = Object.keys(CATEGORIES);

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={`logo ${footer ? 'logo--footer' : ''}`} aria-label={`${site.fullName}: início`}>
      <span className="logo__word">{site.name}</span>
    </Link>
  );
}

/** Busca com resultados enquanto digita */
function SearchBar({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [results, setResults] = useState<ProductDTO[] | null>(null);

  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) { setResults(null); return; }
    const ctrl = new AbortController();
    const id = setTimeout(async () => {
      try {
        const r = await fetch(`/api/produtos?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
        if (r.ok) setResults((await r.json()).products);
      } catch { /* digitou de novo */ }
    }, 220);
    return () => { clearTimeout(id); ctrl.abort(); };
  }, [q]);

  return (
    <div className="search-wrap">
      <form className="search" role="search" onSubmit={(e) => {
        e.preventDefault();
        if (q.trim()) router.push(`/loja?q=${encodeURIComponent(q.trim())}`);
      }}>
        <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar camiseta, moletom, boné…" aria-label="Buscar produtos" autoComplete="off" />
        <button type="button" className="icon-btn" aria-label="Fechar busca" onClick={onClose}>✕</button>
      </form>
      {results && (
        <div className="search-results">
          {results.length === 0 ? (
            <p className="muted">Nada encontrado para “{q.trim()}”. Tenta “moletom”, “boné” ou uma cor.</p>
          ) : (
            <>
              <div className="search-results__grid">
                {results.map((p) => (
                  <Link key={p.id} href={`/produto/${p.slug}`} className="search-hit">
                    <span className="search-hit__img"><ProductArt product={p} /></span>
                    <span><b>{p.name}</b><span className="muted small">{p.colorName}</span><span className={p.offPercent ? 'price--bf' : ''}>{money(p.priceCents)}</span></span>
                  </Link>
                ))}
              </div>
              <Link className="link-arrow" href={`/loja?q=${encodeURIComponent(q.trim())}`}>Ver todos os resultados →</Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function Header({ blackFriday = false }: { blackFriday?: boolean }) {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [bump, setBump] = useState(false);
  const pathname = usePathname();
  const params = useSearchParams();
  const current = pathname + (params.toString() ? `?${params}` : '');
  const prevCount = useRef(count);

  const prevPage = useRef(current);
  useEffect(() => {
    setMenu(false); setSearch(false); setOpen(false);
    prevPage.current = current;
  }, [current, setOpen]);
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; }, [menu]);
  useEffect(() => {
    if (count > prevCount.current) { setBump(true); setTimeout(() => setBump(false), 400); }
    prevCount.current = count;
  }, [count]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); setSearch(false); setOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  // Direção do pedido 29: ?tema=a|b|c troca a loja e fica guardada num cookie
  const [tema, setTema] = useState<Tema>('b');
  const [picker, setPicker] = useState(false);
  useEffect(() => {
    const fromUrl = params.get('tema');
    const fromCookie = document.cookie.match(/(?:^|; )sd_tema=([abc])/)?.[1];
    const t = temaOf(fromUrl ?? fromCookie);
    if (fromUrl) document.cookie = `sd_tema=${t}; path=/; max-age=2592000; samesite=lax`;
    document.documentElement.dataset.tema = t;
    setTema(t);
    setPicker(Boolean(fromUrl ?? fromCookie));
  }, [params]);
  const isHome = pathname === '/';

  const tab = menu ? 0 : -1;
  const navLink = (href: string, label: string, cls = '') => (
    <Link href={href} className={`${cls} ${current === href ? 'is-active' : ''}`}>{label}</Link>
  );

  return (
    <>
      {/* Cabeçalho branco fixo no topo (referência: Nike): marca à esquerda, categorias no meio, busca e sacola à direita */}
      <header className={`sd-head ${isHome ? 'sd-head--home' : ''}`}>
        <Logo />
        <nav className="sd-head__nav" aria-label="Principal">
          {navLink('/loja?tag=novo', 'Novidades')}
          {CAT_KEYS.map((cat) => <span key={cat}>{navLink(`/loja?cat=${cat}`, CATEGORIES[cat])}</span>)}
          {site.sections.drop && navLink('/drop', 'Drop')}
          {site.sections.lookbook && navLink('/lookbook', 'Lookbook')}
          {site.sections.collab && navLink('/collabs', 'Collabs')}
          {blackFriday && navLink('/black-friday', 'Black Friday', 'sd-head__bf')}
        </nav>
        <div className="sd-head__tools">
          <button className="sd-head__search" aria-label="Buscar" onClick={() => setSearch(!search)}>
            <svg viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <span>Buscar</span>
          </button>
          <button className="sd-head__icon" aria-label={`Abrir sacola (${count} itens)`} onClick={() => setOpen(true)}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6.5a3 3 0 016 0V8" /></svg>
            {count > 0 && <span className={`sd-head__count ${bump ? 'bump' : ''}`}>{count}</span>}
          </button>
          <button className="sd-head__icon sd-head__menu" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <svg viewBox="0 0 24 24" aria-hidden>{menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </header>

      {picker && (
        <nav className="tema-pick" aria-label="Direção do visual">
          <span>Direção</span>
          {(Object.keys(TEMAS) as Tema[]).map((t) => (
            <a key={t} href={`/?tema=${t}`} className={tema === t ? 'is-active' : ''}>{t.toUpperCase()} · {TEMAS[t]}</a>
          ))}
        </nav>
      )}

      {search && <SearchBar onClose={() => setSearch(false)} />}

      {/* Menu do celular: gaveta branca com os links grandes */}
      <aside className={`sd-drawer ${menu ? 'is-open' : ''}`} aria-hidden={!menu}>
        <nav>
          {blackFriday && <Link href="/black-friday" tabIndex={tab}>Black Friday</Link>}
          <Link href="/loja?tag=novo" tabIndex={tab}>Novidades</Link>
          {CAT_KEYS.map((cat) => <Link key={cat} href={`/loja?cat=${cat}`} tabIndex={tab}>{CATEGORIES[cat]}</Link>)}
          <Link href="/loja" tabIndex={tab}>Ver tudo</Link>
          {site.sections.drop && <Link href="/drop" tabIndex={tab}>Drop da semana</Link>}
          {site.sections.lookbook && <Link href="/lookbook" tabIndex={tab}>Lookbook</Link>}
          {site.sections.collab && <Link href="/collabs" tabIndex={tab}>Collabs</Link>}
          {site.sections.sobre && <Link href="/sobre" tabIndex={tab}>Sobre</Link>}
        </nav>
        <div className="sd-drawer__foot">
          <button type="button" tabIndex={tab} onClick={() => { setMenu(false); setSearch(true); }}>Buscar</button>
          <Link href="/ajuda" tabIndex={tab}>Ajuda, trocas e envio</Link>
          <a href={site.social.whatsapp} target="_blank" rel="noopener" tabIndex={tab}>Falar no WhatsApp</a>
        </div>
      </aside>
    </>
  );
}
