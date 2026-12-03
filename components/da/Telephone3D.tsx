"use client";

import { useEffect, useRef } from "react";

/* VLOGYZ EN VOLUME (plan 3D, étendu le 03/12/2026).
   Le téléphone est DESSINÉ (type c) ; son écran montre les vrais rendus du
   moteur de sous-titres de Vlogyz, sur une phrase inventée et un fond neutre :
   aucune image filmée, aucun visage. À chaque étape lue, l'écran passe au style
   suivant et l'objet tourne d'un quart (on voit sa tranche). Sous 900 px ou en
   mouvement réduit : le téléphone de face, fixe, sur le dernier style. */

type Ecran = { src: string; alt: string };

export default function Telephone3D({ ecrans, legende, children }: { ecrans: Ecran[]; legende: string; children: React.ReactNode }) {
  const racine = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = racine.current, sc = scene.current;
    if (!r || !sc) return;
    const corps = sc.querySelector<HTMLElement>(".t3-corps");
    const vues = Array.from(sc.querySelectorAll<HTMLElement>(".t3-ecran img"));
    if (!corps || vues.length === 0) return;
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const n = vues.length;
    const poser = () => {
      raf = 0;
      const b = r.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - window.innerHeight)));
      const x = p * n;
      const i = Math.min(n - 1, Math.floor(x));
      const f = x - i; // avancée dans l'étape, de 0 à 1
      // Chaque étape : de trois quarts gauche à trois quarts droite, en passant par la face.
      const ry = -26 + 52 * f;
      const rx = 6 - 4 * Math.sin(f * Math.PI);
      corps.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      vues.forEach((v, k) => { v.style.opacity = k === i ? "1" : "0"; });
    };
    const demander = () => { if (!raf) raf = requestAnimationFrame(poser); };
    const brancher = () => {
      if (mq.matches) {
        window.addEventListener("scroll", demander, { passive: true });
        sc.setAttribute("data-anime", "");
        poser();
      } else {
        window.removeEventListener("scroll", demander);
        sc.removeAttribute("data-anime");
        corps.removeAttribute("style");
        vues.forEach((v) => v.removeAttribute("style"));
      }
    };
    brancher();
    mq.addEventListener("change", brancher);
    return () => {
      mq.removeEventListener("change", brancher);
      window.removeEventListener("scroll", demander);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={racine} className="d3 t3">
      <figure className="d3-figure" style={{ margin: 0 }}>
        <div ref={scene} className="t3-scene">
          <div className="t3-corps">
            <div className="t3-face">
              <div className="t3-ecran">
                {ecrans.map((e) => (
                  <img key={e.src} src={e.src} width={600} height={1067} alt={e.alt} loading="lazy" decoding="async" />
                ))}
              </div>
            </div>
            <div className="t3-dos" />
            <div className="t3-tranche t3-gauche" />
            <div className="t3-tranche t3-droite" />
          </div>
        </div>
        <figcaption className="t-legende" style={{ marginTop: 10 }}>{legende}</figcaption>
      </figure>
      {children}
    </div>
  );
}
