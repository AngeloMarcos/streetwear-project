// As 3 direções do pedido 29: A · Rua (Supreme/Palace, padrão desde 10/12), B · Campanha, C · Coleção
export type Tema = 'a' | 'b' | 'c';
export const TEMAS: Record<Tema, string> = { a: 'Rua', b: 'Campanha', c: 'Coleção' };
export const temaOf = (v?: string | null): Tema => (v === 'b' || v === 'c' ? v : 'a');
