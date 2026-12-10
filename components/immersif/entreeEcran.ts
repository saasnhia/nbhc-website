import { couvrir } from "./moteur";

/* LA BRIQUE 6 : L'ENTRÉE DANS L'ÉCRAN (DIRECTION_IMMERSIVE_NBHC.md §2, geste 7).
   Le film reste sur sa dernière image ; la scène s'agrandit (transform: scale)
   autour du centre de l'écran du film, qui vient au centre de la fenêtre,
   jusqu'à ce que l'écran tienne en entier dans la fenêtre, sous la barre (passe 11 :
   à 1024 × 768, « couvrir » coupait ses bords gauche et droit, « aire D. »). L'échelle ne dépasse pas 1,7 (au-delà,
   le texte de l'écran perd sa netteté). Les coins de l'écran sont en % de la
   vidéo (immersif-v11\ecrans.json) ; leur place dans la fenêtre suit le
   recadrage object-fit: cover de la scène (moteur.couvrir).
   z : de 0 (rien) à 1 (l'écran est entier, au plus grand).
   `barre` (passe 11) : la hauteur de la barre de navigation ; l'écran se centre
   dans la zone sous elle, sinon sa rangée du haut passait sous la barre. */

export type Coins = [number, number][]; // haut gauche, haut droit, bas droit, bas gauche (% de la vidéo)

export const ECHELLE_MAX = 1.7;

export function entreeEcran(l: number, h: number, coins: Coins, z: number, barre = 0) {
  const place = couvrir(l, h);
  const pts = coins.map(([x, y]) => place(x, y));
  const x1 = Math.min(...pts.map((p) => p[0])), x2 = Math.max(...pts.map((p) => p[0]));
  const y1 = Math.min(...pts.map((p) => p[1])), y2 = Math.max(...pts.map((p) => p[1]));
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  const s = Math.min(ECHELLE_MAX, Math.min(l / (x2 - x1), (h - barre) / (y2 - y1)));
  const k = 1 + (s - 1) * z;
  return {
    origine: `${cx.toFixed(1)}px ${cy.toFixed(1)}px`,
    transform: `translate3d(${((l / 2 - cx) * z).toFixed(1)}px, ${((h / 2 + barre / 2 - cy) * z).toFixed(1)}px, 0) scale(${k.toFixed(4)})`,
    echelle: s,
  };
}

/* La boîte de l'écran à un palier, en px de la scène : pour poser les cartes
   autour (bande haute, bande basse, colonne de gauche). */
export function boiteEcran(l: number, h: number, b: { gauche: number; haut: number; droite: number; bas: number }) {
  const place = couvrir(l, h);
  const [x1, y1] = place(b.gauche, b.haut), [x2, y2] = place(b.droite, b.bas);
  return { x1, y1, x2, y2 };
}
