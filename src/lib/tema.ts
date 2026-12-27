// Direções de visual: A · Rua (Supreme/Palace, padrão desde 10/12), B · Campanha, C · Coleção,
// D · Concreto (26/12, referência Class: simples, de rua, com texturas na rolagem)
export type Tema = 'a' | 'b' | 'c' | 'd';
export const TEMAS: Record<Tema, string> = { a: 'Rua', b: 'Campanha', c: 'Coleção', d: 'Concreto' };
export const temaOf = (v?: string | null): Tema => (v === 'b' || v === 'c' || v === 'd' ? v : 'a');
