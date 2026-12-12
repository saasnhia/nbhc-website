/* LA MATIÈRE DU SYSTÈME DE RENDU (passe 12, R5 ; §2.A du prompt).
   Une feuille : du blanc (--feuille), une épaisseur (deux tranches de papier,
   en bas à droite, à l'opposé de la lumière), une ombre de contact douce, et
   un ombrage (`.ro-ombrage`) : un voile d'encre plat, sans dégradé, dont la
   scène règle l'opacité d'après la rotation (volume.eclairage : la lumière
   vient d'en haut à gauche, la même dans toutes les scènes). L'ombre et
   l'épaisseur sont dessinées une fois, avec la couche ; seules la
   transformation et l'opacité bougent. */

export function Feuille({ className = "", children, as: Tag = "div", ...rest }: { className?: string; children: React.ReactNode; as?: "div" | "li" } & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={`ro-feuille ${className}`} {...rest}>
      {children}
      <span className="ro-ombrage" aria-hidden="true" />
    </Tag>
  );
}

/* La coche, dessinée ici (aucune icône tirée d'un CDN). */
export function Coche({ className = "ro-coche" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3.2 8.4 6.6 11.6 12.8 4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
