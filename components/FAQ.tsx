"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { QUESTIONS } from "@/lib/faq";

/* Les rangées ne sont plus masquées au chargement puis révélées au défilement :
   la section est lisible telle qu'elle est servie. Une réponse s'ouvre et se
   ferme sans animer de hauteur. */
export default function FAQ() {
  /* Passe téléphone (11/12/2026) : plus aucune réponse ouverte d'office. « Combien ça coûte ? » (q3) l'était
     depuis la passe 11 ; le bloc « Combien ça coûte ? » est désormais deux écrans plus haut sur l'accueil,
     et le téléphone lisait deux fois le même paragraphe. */
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const t = useTranslations("faq");

  return (
    /* Passe 11, relecture de finition : le même bord gauche et le même titre (.t-titre, Fraunces) que
       les autres sections ; la largeur de lecture reste sur la liste (880 px). */
    <section id="faq" className="section" aria-labelledby="faq-titre">
      <div className="conteneur">
      <h2 id="faq-titre" className="t-titre" style={{ marginBottom: 16 }}>
        {t("title")}
      </h2>
      <p
        style={{
          color: "var(--text-muted)",
          fontSize: 16,
          lineHeight: 1.7,
          marginBottom: 40,
        }}
      >
        {t("subtitle")}
      </p>

      <div style={{ borderTop: "1px solid var(--border)", maxWidth: 880 }}>
        {QUESTIONS.map((n, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={n} style={{ borderBottom: "1px solid var(--border)" }}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer"
                style={{ padding: "20px 0" }}
                aria-expanded={isOpen}
                aria-controls={`faq-reponse-${n}`}
              >
                <span
                  style={{
                    fontSize: 17,
                    lineHeight: 1.4,
                    fontWeight: 500,
                    color: "var(--text)",
                  }}
                >
                  {t(`q${n}`)}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                  className="flex-shrink-0"
                  style={{
                    color: isOpen ? "var(--gold-light)" : "var(--text-muted)",
                    transform: isOpen ? "rotate(45deg)" : "none",
                    transition: "transform 150ms ease-out, color 150ms ease-out",
                  }}
                >
                  <path
                    d="M8 2.5v11M2.5 8h11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <div
                id={`faq-reponse-${n}`}
                hidden={!isOpen}
                style={{
                  paddingBottom: 24,
                  maxWidth: "68ch",
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "var(--text-muted)",
                }}
              >
                {t(`a${n}`)}
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
