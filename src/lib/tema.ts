// As 3 direções do pedido 29: A · Drop, B · Campanha (padrão), C · Coleção
export type Tema = 'a' | 'b' | 'c';
export const TEMAS: Record<Tema, string> = { a: 'Drop', b: 'Campanha', c: 'Coleção' };
export const temaOf = (v?: string | null): Tema => (v === 'a' || v === 'c' ? v : 'b');
