'use client';

import { useCallback, useEffect, useState } from 'react';

/** Favoritos (como o coração da Nike e da Adidas), guardados só no aparelho do cliente:
 *  sem conta e sem servidor. Cada favorito guarda o mínimo para montar a página /favoritos. */
export type Fav = { slug: string; name: string; colorName: string; priceCents: number; image: string };

const KEY = 'sd.favs';
const EVT = 'sd-favs';

const read = (): Fav[] => {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
};

export function useFavs() {
  const [favs, setFavs] = useState<Fav[]>([]);
  useEffect(() => {
    const sync = () => setFavs(read());
    sync();
    window.addEventListener(EVT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(EVT, sync); window.removeEventListener('storage', sync); };
  }, []);
  const toggle = useCallback((f: Fav) => {
    const cur = read();
    const next = cur.some((x) => x.slug === f.slug) ? cur.filter((x) => x.slug !== f.slug) : [f, ...cur].slice(0, 60);
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVT));
  }, []);
  const has = useCallback((slug: string) => favs.some((x) => x.slug === slug), [favs]);
  return { favs, toggle, has };
}
