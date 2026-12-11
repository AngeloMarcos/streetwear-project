/** Remonta a cada navegação: dá a entrada suave da página (transição entre páginas) */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="rua-page">{children}</div>;
}
