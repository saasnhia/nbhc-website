/* LES DESSINS DES PIÈCES (passe 12, R5 ; §2.A du prompt).
   Dessinés ici, en SVG, sur une même grille (120 × 72) et une même main :
   un trait d'encre de 1,5, des aplats --table, et l'or pour la seule chose
   qui arrive (le passage retenu, le créneau pris, la ligne ajoutée). Sans
   marque, sans logo, sans visage, sans nom, sans chiffre, sans texte : les
   mots sont en HTML, sous le dessin. Aucune icône n'est tirée d'un CDN. */

export type TypePiece =
  | "message" | "appel" | "fiche" | "devis" | "creneau" | "planning"
  | "rappel" | "alerte" | "liste" | "stock" | "document";

const T = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const FOND = { fill: "var(--table)" } as const;
const OR = { fill: "var(--or)" } as const;
const OR_T = { fill: "none", stroke: "var(--or)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Dessin({ type }: { type: TypePiece }) {
  switch (type) {
    case "message":
      return (
        <>
          <path {...FOND} d="M22 10h68a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H44l-12 10v-10H22a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" />
          <path {...T} d="M22 10h68a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H44l-12 10v-10H22a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" />
          <rect {...OR} x="24" y="28" width="34" height="8" rx="2" opacity="0.45" />
          <path {...T} d="M26 22h58M26 32h46M26 42h34" />
        </>
      );
    case "appel":
      return (
        <>
          <path {...FOND} d="M37 16h9l5 12-6 5c3 7 8 12 15 15l5-6 12 5v9c0 3-3 6-6 6-25 0-46-21-46-46 0-3 3-6 6-6z" />
          <path {...T} d="M37 16h9l5 12-6 5c3 7 8 12 15 15l5-6 12 5v9c0 3-3 6-6 6-25 0-46-21-46-46 0-3 3-6 6-6z" />
          <path {...OR_T} d="M70 22a12 12 0 0 1 12 12M70 11a23 23 0 0 1 23 23" />
        </>
      );
    case "fiche":
      return (
        <>
          <rect {...FOND} x="24" y="6" width="72" height="60" rx="4" />
          <rect {...T} x="24" y="6" width="72" height="60" rx="4" />
          <path {...T} d="M32 20h12M32 36h12M32 52h12" />
          <rect {...T} x="50" y="14" width="38" height="11" rx="2" />
          <rect {...OR} x="50" y="30" width="38" height="11" rx="2" opacity="0.6" />
          <rect {...T} x="50" y="30" width="38" height="11" rx="2" />
          <rect {...T} x="50" y="46" width="38" height="11" rx="2" />
        </>
      );
    case "devis":
      return (
        <>
          <path {...FOND} d="M34 4h40l12 12v52H34z" />
          <path {...T} d="M34 4h40l12 12v52H34zM74 4v12h12" />
          <path {...T} d="M41 16h22M41 28h22M70 28h9M41 36h18M70 36h9M41 44h22M70 44h9M41 52h38" />
          <rect {...OR} x="62" y="57" width="17" height="5" rx="1.5" />
        </>
      );
    case "creneau":
      return (
        <>
          <rect {...FOND} x="26" y="10" width="68" height="56" rx="5" />
          <rect {...T} x="26" y="10" width="68" height="56" rx="5" />
          <path {...T} d="M26 22h68M42 5v10M78 5v10" />
          {[0, 1, 2, 3].map((c) => [0, 1, 2].map((r) => (
            <rect key={`${c}-${r}`} x={33 + c * 15} y={28 + r * 12} width="11" height="8" rx="1.5"
              {...(c === 2 && r === 1 ? OR : { fill: "none", stroke: "currentColor", strokeWidth: 1.2, opacity: 0.55 })} />
          )))}
        </>
      );
    case "planning":
      return (
        <>
          <rect {...T} x="14" y="8" width="92" height="56" rx="5" />
          <path {...T} d="M14 26.5h92M14 45.5h92M30 8v56" />
          <rect {...FOND} x="36" y="12" width="26" height="11" rx="2" />
          <rect {...OR} x="52" y="31" width="34" height="11" rx="2" />
          <rect {...FOND} x="36" y="50" width="16" height="11" rx="2" />
          <rect {...FOND} x="70" y="50" width="22" height="11" rx="2" />
        </>
      );
    case "rappel":
      return (
        <>
          <path {...FOND} d="M60 12c-10 0-17 8-17 18v11l-7 9h48l-7-9V30c0-10-7-18-17-18z" />
          <path {...T} d="M60 12c-10 0-17 8-17 18v11l-7 9h48l-7-9V30c0-10-7-18-17-18zM54 55a6 6 0 0 0 12 0M60 8v4" />
          <circle {...OR} cx="77" cy="17" r="5" />
        </>
      );
    case "alerte":
      return (
        <>
          <path {...FOND} d="M60 10 88 60H32z" />
          <path {...T} d="M60 10 88 60H32z" />
          <path {...OR_T} d="M60 28v15" />
          <circle {...OR} cx="60" cy="51" r="2" />
        </>
      );
    case "liste":
      return (
        <>
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect {...(r < 2 ? OR : FOND)} x="30" y={10 + r * 20} width="13" height="13" rx="3" />
              <rect {...T} x="30" y={10 + r * 20} width="13" height="13" rx="3" />
              {r < 2 && <path {...T} d={`M33 ${17 + r * 20}l3 3 5-6`} />}
              <path {...T} d={`M52 ${16.5 + r * 20}h${r === 1 ? 28 : 38}`} />
            </g>
          ))}
        </>
      );
    case "stock":
      return (
        <>
          <rect {...FOND} x="30" y="38" width="28" height="24" rx="2" />
          <rect {...FOND} x="62" y="38" width="28" height="24" rx="2" />
          <rect {...OR} x="46" y="12" width="28" height="24" rx="2" opacity="0.6" />
          <rect {...T} x="30" y="38" width="28" height="24" rx="2" />
          <rect {...T} x="62" y="38" width="28" height="24" rx="2" />
          <rect {...T} x="46" y="12" width="28" height="24" rx="2" />
          <path {...T} d="M44 38v8M76 38v8M60 12v8M22 62h76" />
        </>
      );
    case "document":
      return (
        <>
          <path {...FOND} d="M38 4h32l14 14v50H38z" />
          <path {...T} d="M38 4h32l14 14v50H38zM70 4v14h14" />
          <path {...T} d="M46 28h30M46 36h30M46 44h22" />
          <rect {...OR} x="46" y="54" width="16" height="5" rx="1.5" />
        </>
      );
  }
}

export function Icone({ type, className = "ro-icone" }: { type: TypePiece; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 72" aria-hidden="true" focusable="false">
      <Dessin type={type} />
    </svg>
  );
}
