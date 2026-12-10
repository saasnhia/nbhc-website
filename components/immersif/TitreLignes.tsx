"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ElementType } from "react";

/* LA BRIQUE 4 : LE TITRE QUI SE DÉVOILE PAR LIGNES (DIRECTION_IMMERSIVE_NBHC.md §2, geste 4 ;
   passe 11, §2.K).
   Chaque ligne, telle qu'elle tombe à l'écran, monte de sous un masque en 600 ms
   avec --ease-out (cubic-bezier(0.23, 1, 0.32, 1), la courbe d'entrée des skills
   d'Emil Kowalski), 55 ms entre deux lignes ; jamais lettre à lettre. Une seule
   fois, quand le titre entre dans la fenêtre (son haut passe sous les 85 % de la
   hauteur).
   - Les lignes sont mesurées dans la page (passe 11) : la passe 10 ne masquait que
     les lignes écrites dans les messages, si bien qu'un titre qui passait sur deux
     lignes montait d'un bloc. Les mots sont rangés par leur hauteur, avant la
     première peinture ; une fois la montée finie, le titre redevient un texte
     courant (un redimensionnement le recoupe normalement).
   - Sans JavaScript, ou déjà à l'écran au montage : rien n'est caché.
   - Au téléphone : le titre entier entre en opacité et 12 px de montée (§5, CSS).
   - En mouvement réduit : rien ne bouge (CSS). */

type Props = {
  lignes: string[];
  as?: ElementType;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
};

const PAS = 55; // ms entre deux lignes
const DUREE = 600;

/* Les mots d'une ligne ; un mot d'une ou deux lettres reste collé au suivant (espace insécable),
   pour qu'il ne finisse pas seul une ligne (« À » au téléphone, relecture de finition). Le texte ne change pas. */
function mots(l: string): string[] {
  const out: string[] = [];
  for (const m of l.split(" ")) {
    const prec = out[out.length - 1];
    if (prec !== undefined && prec.split("\u00A0").pop()!.length <= 2 && /^[\p{L}]+$/u.test(prec.split("\u00A0").pop()!)) out[out.length - 1] = prec + "\u00A0" + m;
    else out.push(m);
  }
  return out;
}
const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function TitreLignes({ lignes, as: Balise = "h2", className = "", id, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [vues, setVues] = useState<string[] | null>(null); // les lignes mesurées, pendant la montée

  useLayout(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = el.getBoundingClientRect();
    if (b.top < window.innerHeight * 0.96 && b.bottom > 0) return; // déjà lu : on ne le cache pas
    // Les lignes telles qu'elles tombent : les mots rangés par leur hauteur.
    const groupes: string[][] = [];
    let haut = -Infinity;
    el.querySelectorAll<HTMLElement>(".tl-mot").forEach((m) => {
      const y = m.offsetTop;
      if (Math.abs(y - haut) > 2) { groupes.push([]); haut = y; }
      groupes[groupes.length - 1].push((m.textContent ?? "").trim());
    });
    if (groupes.length) setVues(groupes.map((g) => g.join(" ")));
    el.setAttribute("data-tl", "attente");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getAttribute("data-tl") !== "attente") return;
    let fin = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.setAttribute("data-tl", "vu");
      io.disconnect();
      fin = window.setTimeout(() => setVues(null), DUREE + PAS * 8 + 100);
    }, { rootMargin: "0px 0px -4% 0px" }); // passe 11 : -15 % laissait des blocs sans titre pendant un défilement rapide (juges clients)
    io.observe(el);
    return () => { io.disconnect(); window.clearTimeout(fin); };
  }, [vues]);

  return (
    <Balise ref={ref} id={id} className={`tl ${className}`} style={style}>
      {vues
        ? vues.map((l, i) => (
            <span key={i} className="tl-ligne"><span className="tl-int" style={{ transitionDelay: `${i * PAS}ms` }}>{l}</span>{i < vues.length - 1 ? " " : ""}</span>
          ))
        : lignes.map((l, i) => (
            <span key={i} className="tl-ligne">
              <span className="tl-int">
                {mots(l).map((m, j, ms) => <span key={j} className="tl-mot">{m}{j < ms.length - 1 ? " " : ""}</span>)}
              </span>
              {i < lignes.length - 1 ? " " : ""}
            </span>
          ))}
    </Balise>
  );
}
