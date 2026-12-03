/* LE MOTEUR DU VOLUME (plan 3D, 03/12/2026 ; lumière, ombre et épaisseur : H3).
   Partagé par le devis (Devis3D), le guide et le projet de l'agence (Pages3D).
   CSS 3D seulement : le script ne pose que des transformations et des
   opacités (aucun repeint), un rAF par défilement. */

export type Camera = {
  p: number;   // position dans le récit, de 0 à 1
  rx: number; ry: number; rz: number; // rotation de la « caméra », en degrés
  s: number;   // échelle (1 = la feuille entière dans le cadre)
  fx: number; fy: number; // point visé sur la feuille (fractions)
};

// La feuille est mise en page à K fois sa taille et réduite par l'échelle :
// les gros plans restent nets (une couche agrandie serait floue).
export const K = 2.5;

export const doux = (t: number) => t * t * (3 - 2 * t);

export function etat<T extends { p: number }>(p: number, cles: T[]): T {
  if (p <= cles[0].p) return cles[0];
  for (let i = 1; i < cles.length; i++) {
    const b = cles[i];
    if (p <= b.p) {
      const a = cles[i - 1];
      const t = doux((p - a.p) / (b.p - a.p));
      const o = { ...b };
      (Object.keys(b) as (keyof T)[]).forEach((k) => {
        (o[k] as number) = (a[k] as number) + ((b[k] as number) - (a[k] as number)) * t;
      });
      return o;
    }
  }
  return cles[cles.length - 1];
}

export function cadrer(camera: HTMLElement, feuille: HTMLElement, ratio: number, e: Camera) {
  const fh = feuille.offsetHeight;
  const fw = fh / ratio;
  const k = e.s / K;
  const tx = (0.5 - e.fx) * fw * k, ty = (0.5 - e.fy) * fh * k;
  camera.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${k.toFixed(4)}) rotateX(${e.rx.toFixed(2)}deg) rotateY(${e.ry.toFixed(2)}deg) rotateZ(${e.rz.toFixed(2)}deg)`;
  return { tx, ty, k, fw, fh };
}

/* La lumière vient du haut à gauche, devant : du côté clair du fond.
   n = normale de la face, après la rotation (rx, ry) ; L = la lumière. */
const L = (() => { const v = [-0.45, 0.5, 0.74]; const m = Math.hypot(...v); return v.map((x) => x / m); })();
const H = (() => { const v = [L[0], L[1], L[2] + 1]; const m = Math.hypot(...v); return v.map((x) => x / m); })();
const rad = Math.PI / 180;

export function eclairage(rx: number, ry: number) {
  const nx = Math.sin(ry * rad) * Math.cos(rx * rad);
  const ny = Math.sin(rx * rad);
  const nz = Math.cos(ry * rad) * Math.cos(rx * rad);
  const b = nx * L[0] + ny * L[1] + nz * L[2];          // recto
  const spec = Math.max(0, nx * H[0] + ny * H[1] + nz * H[2]) ** 24;
  return {
    // assombrissement de la face tournée hors de la lumière (le recto, puis le dos)
    recto: Math.min(0.42, Math.max(0, (0.8 - b) * 0.5)),
    dos: Math.min(0.28, Math.max(0, (0.8 + b) * 0.35)),
    // le reflet glisse avec la rotation, du côté de la lumière
    refletX: Math.max(-60, Math.min(60, -ry * 1.1 - 18)),
    refletA: Math.min(0.75, 0.12 + Math.abs(Math.sin(ry * rad)) * 0.55 + spec * 0.3),
  };
}

type Lumiere = {
  ombrage: HTMLElement[]; reflet: HTMLElement[]; ombrageDos: HTMLElement[];
  ombre: HTMLElement | null;
};

export function lumieres(sc: HTMLElement): Lumiere {
  return {
    ombrage: [...sc.querySelectorAll<HTMLElement>(".v-ombrage")],
    reflet: [...sc.querySelectorAll<HTMLElement>(".v-reflet")],
    ombrageDos: [...sc.querySelectorAll<HTMLElement>(".v-ombrage-dos")],
    ombre: sc.querySelector<HTMLElement>(".v-ombre"),
  };
}

/* Pose la lumière sur une face (index i) tournée de ry en plus de la caméra
   (une page qui se retourne). */
export function eclairer(l: Lumiere, i: number, rx: number, ry: number) {
  const e = eclairage(rx, ry);
  const o = l.ombrage[i], r = l.reflet[i], d = l.ombrageDos[i];
  if (o) o.style.opacity = e.recto.toFixed(3);
  if (d) d.style.opacity = e.dos.toFixed(3);
  if (r) {
    r.style.opacity = e.refletA.toFixed(3);
    r.style.transform = `translateX(${e.refletX.toFixed(1)}%)`;
  }
}

/* L'ombre de contact, projetée sur le fond derrière la feuille : décalée vers
   le bas à droite (à l'opposé de la lumière), plus étroite quand la feuille
   tourne, plus large et plus diffuse quand elle se couche. */
export function ombrer(l: Lumiere, e: Camera, tx: number, ty: number) {
  const o = l.ombre;
  if (!o) return;
  const cy = Math.abs(Math.cos(e.ry * rad)), cx = Math.cos(e.rx * rad);
  const k = e.s / K;
  const sx = k * Math.max(0.12, cy) * 1.04, sy = k * cx * 1.04;
  const dx = 18 + Math.abs(Math.sin(e.ry * rad)) * 26 + e.rx * 0.3, dy = 22 + e.rx * 0.5;
  o.style.transform = `translate(-50%, -50%) translate3d(${(tx + dx).toFixed(1)}px, ${(ty + dy).toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
  o.style.opacity = (0.55 + (1 - cy) * 0.25 + (1 - cx) * 0.2).toFixed(3);
}
