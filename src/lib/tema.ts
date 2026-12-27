// Direções de visual: A · Rua (Supreme/Palace, padrão desde 10/12), B · Campanha, C · Coleção,
// D · Vitrine (27/12, referência High Company: fundo branco, peça recortada, foto grande ao lado)
export type Tema = 'a' | 'b' | 'c' | 'd';
export const TEMAS: Record<Tema, string> = { a: 'Rua', b: 'Campanha', c: 'Coleção', d: 'Vitrine' };
export const temaOf = (v?: string | null): Tema => (v === 'b' || v === 'c' || v === 'd' ? v : 'a');
