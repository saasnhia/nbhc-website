import { eclairage } from "@/components/da/volume";

/* LA CAMÉRA DU SYSTÈME DE RENDU (passe 12, R5 ; §2.A du prompt).
   Une pose : où est une pièce dans la scène, et comment elle est tournée.
   Les translations sont en largeurs de pièce (--ro-l, en px) : la même pose
   s'écrit dans le HTML servi (calc() sur la variable, avant tout script) et
   dans le script (px). Angles en degrés ; s : l'échelle ; o : l'opacité.
   Au palier, la pièce lue est en pose NEUTRE : aucune rotation, échelle 1,
   z 0 ; la transformation posée est alors `translate(-50%, -50%)` seule (un
   texte tourné ou agrandi se lit flou). Une seule perspective par scène. */

export type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; o: number };

export const NEUTRE: Pose = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, o: 1 };

export const PERSPECTIVE = 1600;

const neutre = (p: Pose) =>
  Math.abs(p.x) < 1e-3 && Math.abs(p.y) < 1e-3 && Math.abs(p.z) < 1e-3 &&
  Math.abs(p.rx) < 0.02 && Math.abs(p.ry) < 0.02 && Math.abs(p.rz) < 0.02 && Math.abs(p.s - 1) < 1e-3;

const fin = (n: number, d = 4) => Number(n.toFixed(d));

/* `l` : la largeur d'une pièce en px ; sans elle (HTML servi), calc() sur --ro-l. */
export function transformDe(p: Pose, l?: number) {
  if (neutre(p)) return "translate(-50%, -50%)";
  const u = (k: number) => (l ? `${(k * l).toFixed(1)}px` : `calc(var(--ro-l) * ${fin(k)})`);
  return `translate(-50%, -50%) translate3d(${u(p.x)}, ${u(p.y)}, ${u(p.z)}) rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg) rotateZ(${p.rz.toFixed(2)}deg) scale(${p.s.toFixed(4)})`;
}

export const melange = (a: Pose, b: Pose, t: number): Pose => ({
  x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t,
  rx: a.rx + (b.rx - a.rx) * t, ry: a.ry + (b.ry - a.ry) * t, rz: a.rz + (b.rz - a.rz) * t,
  s: a.s + (b.s - a.s) * t, o: a.o + (b.o - a.o) * t,
});

/* L'ombrage d'une face tournée, à partir de la face de face (qui n'en a aucun) : le calcul du devis en volume (volume.ts). */
const BASE = eclairage(0, 0).recto;
export const ombrageDe = (p: Pose) => Math.max(0, eclairage(p.rx, p.ry).recto - BASE);

/* La projection d'un point d'une pièce sur l'écran, pour le fil d'or.
   (u, v) : le point, en px, depuis le centre de la pièce (avant transformation).
   Rend (x, y) en px depuis le centre de la scène, origine de la perspective.
   L'ordre est celui de transformDe : scale, rotateZ, rotateY, rotateX, puis la translation. */
export function projeter(p: Pose, u: number, v: number, l: number) {
  const rz = (p.rz * Math.PI) / 180, ry = (p.ry * Math.PI) / 180, rx = (p.rx * Math.PI) / 180;
  const a = u * p.s, b = v * p.s;
  const x0 = a * Math.cos(rz) - b * Math.sin(rz), y0 = a * Math.sin(rz) + b * Math.cos(rz);
  const x1 = x0 * Math.cos(ry), z1 = -x0 * Math.sin(ry);
  const y2 = y0 * Math.cos(rx) - z1 * Math.sin(rx), z2 = y0 * Math.sin(rx) + z1 * Math.cos(rx);
  const X = x1 + p.x * l, Y = y2 + p.y * l, Z = z2 + p.z * l;
  const k = PERSPECTIVE / (PERSPECTIVE - Z);
  return [X * k, Y * k] as const;
}

/* Une pièce couchée sur la table : la table penche de `incl` degrés (le haut
   s'éloigne) ; (a, b) est la place sur la table, en largeurs de pièce
   (b > 0 : plus près de vous) ; `fond` recule toute la table, `haut` la remonte. */
export function couchee(a: number, b: number, o = 1, { incl = 42, tour = -8, s = 0.68, fond = -0.3, haut = -0.2 } = {}): Pose {
  const r = (incl * Math.PI) / 180;
  return { x: a, y: b * Math.cos(r) + haut, z: b * Math.sin(r) + fond, rx: incl, ry: 0, rz: tour, s, o };
}
