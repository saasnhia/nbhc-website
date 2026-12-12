import { Fragment } from "react";
import { Coche, Feuille } from "./Feuille";
import { DEVIS, ENTETE, ENVOI, FICHE, MESSAGE } from "./f5";

/* LES QUATRE PIÈCES DE F5 (passe 12, R5 ; §2.B du prompt) : la maquette de
   l'outil de devis de l'agence, redessinée en HTML, aux jetons D2 (Fraunces
   pour les titres des panneaux, Geist pour le reste ; les coches de F5 étaient
   vertes, elles sont ici en encre et en or).
   Ce qui se remplit (les passages surlignés, les champs, les lignes, la
   validation) porte `data-pas` : la scène pose `data-off` sur ce qui n'est pas
   encore arrivé. Sans script, au téléphone et en mouvement réduit, rien ne
   porte `data-off` : chaque pièce est dans son état final. */

type Props = React.HTMLAttributes<HTMLDivElement> & { "data-piece"?: string };

/* Un passage utile : mot par mot, pour que le surlignage glisse de gauche à
   droite par des transformations seules (un fond qui s'étend serait repeint). */
function Passage({ texte, k }: { texte: string; k: number }) {
  const mots = texte.split(" ");
  return (
    <span className="ro-passage" data-pas={`surl-${k}`} data-passage={k}>
      {mots.map((m, i) => (
        <Fragment key={i}>
          <span className={i < mots.length - 1 ? "ro-mot" : "ro-mot ro-mot-fin"} style={{ "--i": i } as React.CSSProperties}>{m}</span>
          {i < mots.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}

export function PieceMessage({ className = "", ...rest }: Props) {
  return (
    <Feuille className={`ro-message ${className}`} {...rest}>
      <div className="ro-msg-tete">
        <span className="ro-avatar" aria-hidden="true">{ENTETE.initiale}</span>
        <span className="ro-msg-qui">
          <span className="ro-msg-nom">{ENTETE.nom}</span>
          <span className="ro-msg-adresse">{ENTETE.adresse}</span>
        </span>
        <span className="ro-msg-heure">{ENTETE.heure}</span>
      </div>
      <p className="ro-msg-objet">{ENTETE.objet}</p>
      <div className="ro-msg-corps">
        {MESSAGE.map((para, i) => (
          <p key={i}>
            {para.map((m, j) => (m.passage === undefined ? <Fragment key={j}>{m.texte}</Fragment> : <Passage key={j} texte={m.texte} k={m.passage} />))}
          </p>
        ))}
      </div>
    </Feuille>
  );
}

export function PieceFiche({ className = "", ...rest }: Props) {
  return (
    <Feuille className={`ro-fiche ${className}`} {...rest}>
      <div className="ro-panneau-tete">
        <p className="ro-panneau-titre">{FICHE.titre}</p>
        <p className="ro-panneau-sous">{FICHE.sous}</p>
      </div>
      <dl className="ro-champs">
        {FICHE.champs.map((c, i) => {
          const vide = c.passage < 0;
          return (
            <div key={c.nom} className={vide ? "ro-champ ro-champ-vide" : "ro-champ"} data-pas={`champ-${i}`} data-ancre={vide ? undefined : `champ-${c.passage}`}>
              <dt className="ro-champ-nom">{c.nom}</dt>
              <dd className="ro-champ-val">
                <span className="ro-champ-ligne">
                  <span className="ro-champ-valeur">{c.valeur}</span>
                  <span className={vide ? "ro-pastille ro-pastille-vide" : "ro-pastille"}>{vide ? FICHE.vide : FICHE.cite}</span>
                </span>
                <span className="ro-champ-citation">{c.citation}</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </Feuille>
  );
}

export function PieceDevis({ className = "", ...rest }: Props) {
  return (
    <Feuille className={`ro-devis ${className}`} {...rest}>
      <div className="ro-panneau-tete">
        <p className="ro-panneau-titre">{DEVIS.titre}</p>
        <p className="ro-panneau-sous">{DEVIS.sous}</p>
      </div>
      <div className="ro-circuit" data-pas="circuit" data-ancre="circuit">
        <p className="ro-circuit-tete">{DEVIS.circuitTete}</p>
        <p className="ro-circuit-nom">{DEVIS.circuit}</p>
        <ul className="ro-criteres">
          {DEVIS.criteres.map((c) => (
            <li key={c}><Coche />{c}</li>
          ))}
        </ul>
      </div>
      <ul className="ro-lignes">
        {DEVIS.lignes.map((l, i) => (
          <li key={l.libelle} className="ro-ligne" data-pas={`ligne-${i}`}>
            <span className="ro-ligne-libelle">{l.libelle}</span>
            <span className="ro-pastille ro-pastille-grille">{DEVIS.grille}</span>
            <span className="ro-ligne-prix">{l.prix}</span>
          </li>
        ))}
      </ul>
      <p className="ro-total" data-pas="total" data-ancre="total">
        <span>{DEVIS.total.libelle}</span>
        <span className="ro-total-prix">{DEVIS.total.prix}</span>
      </p>
    </Feuille>
  );
}

export function PieceEnvoi({ className = "", ...rest }: Props) {
  return (
    <Feuille className={`ro-envoi ${className}`} {...rest}>
      <div className="ro-envoi-rang">
        <span className="ro-case" data-pas="relu" data-ancre="relu"><Coche /></span>
        <span className="ro-envoi-relu">{ENVOI.relu}</span>
        <span className="ro-bouton-outil" data-pas="envoye">
          <span className="ro-bouton-avant">{ENVOI.envoyer}</span>
          <span className="ro-bouton-apres"><Coche />{ENVOI.envoyee}</span>
        </span>
      </div>
      <div className="ro-pdf" data-pas="pdf">
        <span className="ro-pdf-icone" aria-hidden="true">{ENVOI.pdf}</span>
        <span className="ro-pdf-texte">
          <span className="ro-pdf-titre">{ENVOI.pdfTitre}</span>
          <span className="ro-pdf-sous">{ENVOI.pdfSous}</span>
        </span>
      </div>
    </Feuille>
  );
}
