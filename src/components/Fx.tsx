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

    const targets = document.querySelectorAll<HTMLElement>('.fx, .rua-grid > *, .strip__row > *, .rua-plates__grid > *, .rua-feature__grid > *');
    targets.forEach((el) => {
      const sib = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      if (!el.classList.contains('fx')) el.style.setProperty('--d', `${(sib % 6) * 60}ms`);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('fx-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((el) => io.observe(el));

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
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); root.classList.remove('head-up'); };
  }, [path]);
  return null;
}
