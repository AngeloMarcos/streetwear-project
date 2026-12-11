import type { Metadata } from 'next';
import { FavList } from './FavList';

export const metadata: Metadata = { title: 'Favoritos', robots: { index: false } };

export default function Favoritos() {
  return (
    <section className="favs">
      <h1 className="rua-h2">Favoritos</h1>
      <FavList />
    </section>
  );
}
