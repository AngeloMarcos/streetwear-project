import { site } from '@/content/site';
import { shopConfig } from './config';
import { money } from './pricing';

type Bf = { phase: string; maxPercent: number; startLabel: string; endLabel: string };

/** Condições da loja para as faixas de aviso. Tudo vem do .env e de site.ts:
 *  nunca prometer o que a loja não cumpre. */
export function announcementItems(bf: Bf, extra: string[] = []) {
  const base = [
    `Frete grátis acima de ${money(shopConfig.freeShippingCents).replace(/,00$/, '')}`,
    `${shopConfig.pixDiscountPercent}% off no Pix`,
    `Até ${shopConfig.maxInstallments}x sem juros`,
    ...extra,
    ...site.announcements,
  ];
  if (bf.phase === 'live') return [`Black Friday · até ${bf.maxPercent}% off`, `Só até ${bf.endLabel}`, ...base];
  if (bf.phase === 'teaser') return [`Black Friday ${bf.startLabel} · até ${bf.maxPercent}% off`, ...base];
  return base;
}
