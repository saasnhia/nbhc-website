"use client";

import { useEffect, useRef, type ElementType } from "react";

/* LA BRIQUE 4 : LE TITRE QUI SE DÉVOILE PAR LIGNES (DIRECTION_IMMERSIVE_NBHC.md §2, geste 4).
   Chaque ligne monte de sous un masque en 600 ms, avec --ease-out, et 80 ms
   entre deux lignes ; jamais lettre à lettre. Une seule fois, quand le titre
   entre dans la fenêtre (son haut passe sous les 85 % de la hauteur).
   - Sans JavaScript, ou déjà à l'écran au montage : rien n'est caché.
   - Au téléphone : le titre entier entre en opacité et 12 px de montée (§5).
   - En mouvement réduit : rien ne bouge (CSS). */

type Props = {
  lignes: string[];
  as?: ElementType;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
};

export default function TitreLignes({ lignes, as: Balise = "h2", className = "", id, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = el.getBoundingClientRect();
    if (b.top < window.innerHeight * 0.85 && b.bottom > 0) return; // déjà lu : on ne le cache pas
    el.setAttribute("data-tl", "attente");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.setAttribute("data-tl", "vu"); io.disconnect(); }
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Balise ref={ref} id={id} className={`tl ${className}`} style={style}>
      {lignes.map((l, i) => (
        <span key={i} className="tl-ligne"><span className="tl-int" style={{ transitionDelay: `${i * 80}ms` }}>{l}</span>{i < lignes.length - 1 ? " " : ""}</span>
      ))}
    </Balise>
  );
}
