'use client';

import { useEffect } from 'react';

/** Movimento do tema Concreto, ligado à rolagem:
 *  - a porta de aço da abertura sobe (--abre vai de 0 a 1);
 *  - a textura de cada parede anda mais devagar que o conteúdo (--desl).
 *  Só mexe em transform, um cálculo por quadro. Com "reduzir movimento" ligado, fica tudo parado. */
export function Rolagem() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const porta = document.querySelector<HTMLElement>('[data-porta]');
    const texturas = [...document.querySelectorAll<HTMLElement>('[data-textura]')];
    let raf = 0;
    const calc = () => {
      raf = 0;
      const vh = window.innerHeight;
      const lidas = texturas.map((t) => (t.parentElement as HTMLElement).getBoundingClientRect());
      if (porta) {
        const r = porta.getBoundingClientRect();
        const curso = Math.max(1, r.height - vh);
        porta.style.setProperty('--abre', String(Math.min(1, Math.max(0, -r.top / curso))));
      }
      lidas.forEach((r, i) => {
        if (r.bottom < -100 || r.top > vh + 100) return;
        // de -1 (parede entrando por baixo) a 1 (saindo por cima)
        const p = Math.min(1, Math.max(-1, 1 - (2 * r.bottom) / (vh + r.height)));
        texturas[i].style.setProperty('--desl', p.toFixed(4));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(calc); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    calc();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
