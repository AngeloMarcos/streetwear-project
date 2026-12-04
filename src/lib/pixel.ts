// Pixel da Meta (Facebook/Instagram Ads). Só funciona quando META_PIXEL_ID está no .env:
// sem ele, o script não carrega e estas funções não fazem nada.
type Fbq = (...args: unknown[]) => void;
declare global {
  interface Window { fbq?: Fbq }
}

export type PixelItem = { id: string; qty: number; priceCents: number };

const reais = (cents: number) => Math.round(cents) / 100;

/** Dispara um evento padrão da Meta (ViewContent, AddToCart, InitiateCheckout, Purchase...) */
export function track(event: string, params?: Record<string, unknown>, opts?: { eventID?: string }) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  if (opts?.eventID) window.fbq('track', event, params ?? {}, { eventID: opts.eventID });
  else window.fbq('track', event, params ?? {});
}

/** Parâmetros no formato que a Meta espera para catálogo/vendas */
export function commerce(items: PixelItem[], valueCents?: number) {
  const value = valueCents ?? items.reduce((s, i) => s + i.priceCents * i.qty, 0);
  return {
    content_type: 'product',
    content_ids: items.map((i) => i.id),
    contents: items.map((i) => ({ id: i.id, quantity: i.qty, item_price: reais(i.priceCents) })),
    num_items: items.reduce((s, i) => s + i.qty, 0),
    value: reais(value),
    currency: 'BRL',
  };
}
