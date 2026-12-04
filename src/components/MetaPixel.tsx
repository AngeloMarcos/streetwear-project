'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { commerce, track, type PixelItem } from '@/lib/pixel';

/** Carrega o Pixel da Meta e manda um PageView a cada troca de página (o site navega sem recarregar). */
export function MetaPixel({ id }: { id: string }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const first = useRef(true);
  useEffect(() => {
    // o primeiro PageView sai junto com o init, no script abaixo
    if (first.current) { first.current = false; return; }
    track('PageView');
  }, [pathname, params]);
  if (!/^\d{5,20}$/.test(id)) return null; // ID do Pixel é só número
  return (
    <Script id="meta-pixel" strategy="afterInteractive">{`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${id}');fbq('track','PageView');`}</Script>
  );
}

/** ViewContent na página do produto */
export function TrackViewContent({ id, priceCents, name }: { id: string; priceCents: number; name: string }) {
  const sent = useRef('');
  useEffect(() => {
    if (sent.current === id) return; // uma vez por produto (o React pode rodar o efeito 2x)
    sent.current = id;
    track('ViewContent', { ...commerce([{ id, qty: 1, priceCents }]), content_name: name });
  }, [id, priceCents, name]);
  return null;
}

/** Purchase na página do pedido pago. Só uma vez por pedido (o eventID evita contar duas vezes). */
export function TrackPurchase({ orderId, items, totalCents }: { orderId: string; items: PixelItem[]; totalCents: number }) {
  useEffect(() => {
    const key = `sd-purchase-${orderId}`;
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch { /* modo anônimo: segue */ }
    track('Purchase', commerce(items, totalCents), { eventID: `purchase-${orderId}` });
  }, [orderId, items, totalCents]);
  return null;
}
