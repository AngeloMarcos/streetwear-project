'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Efeitos da loja:
 *  - seções e peças entram ao aparecer na tela (uma vez só, com atraso em cascata);
 *  - o vídeo da abertura rola mais devagar que a página (parallax);
 *  - o cabeçalho some ao descer e volta ao subir.
 *  Com "reduzir movimento" ligado, nada disso roda. */
export function Fx() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.add('fx-off'); return; }
    root.classList.add('fx-on');

    const SEL = '.fx, .rua-grid > *, .strip__row > *, .rua-plates__grid > *, .rua-feature__grid > *, .styles__grid > *';
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('fx-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const watch = (el: HTMLElement) => {
      if (el.dataset.fx) return;
      el.dataset.fx = '1';
      const sib = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      if (!el.classList.contains('fx')) el.style.setProperty('--d', `${(sib % 6) * 60}ms`);
      io.observe(el);
    };
    document.querySelectorAll<HTMLElement>(SEL).forEach(watch);
    // peças que aparecem depois (aba do carrossel, filtro da loja, favoritos) também entram
    const mo = new MutationObserver(() => document.querySelectorAll<HTMLElement>(SEL).forEach(watch));
    mo.observe(document.getElementById('conteudo') ?? document.body, { childList: true, subtree: true });

    const hero = document.querySelector<HTMLElement>('.rua-index');
    let last = window.scrollY, raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (hero) hero.style.setProperty('--sy', String(Math.min(y, window.innerHeight)));
        root.classList.toggle('head-up', y > 160 && y > last);
        last = y;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); mo.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); root.classList.remove('head-up'); };
  }, [path]);
  return null;
}
