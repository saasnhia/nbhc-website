/* Les onze pages métier. Les adresses `automatisation-*` ne changent pas
   (règle : ne jamais casser une route existante). `accueil` : les sept métiers (passe 11 ; six de la passe 6 à la passe 10)
   du sélecteur de l'accueil (passe 6, H12), dans l'ordre de cette liste ; les
   cinq autres gardent leur page, leur démonstration et leur lien en pied de
   page, qui garde la liste entière. */
export type Metier = { slug: string; fr: string; en: string; accueil: boolean };

export const METIERS: Metier[] = [
  { slug: "automatisation-garage-automobile", fr: "Garage automobile", en: "Car garage", accueil: true },
  { slug: "automatisation-artisan-btp", fr: "Artisan du bâtiment", en: "Building trades", accueil: true },
  { slug: "automatisation-restaurant", fr: "Restaurant", en: "Restaurant", accueil: true },
  { slug: "automatisation-opticien", fr: "Opticien", en: "Optician", accueil: true },
  { slug: "automatisation-organisme-formation", fr: "Organisme de formation", en: "Training provider", accueil: true },
  { slug: "automatisation-agence-de-voyage", fr: "Agence de voyage", en: "Travel agency", accueil: true },
  { slug: "automatisation-salon-de-coiffure", fr: "Salon de coiffure", en: "Hair salon", accueil: true }, // passe 11 : le septième onglet
  { slug: "automatisation-salle-de-sport", fr: "Salle de sport", en: "Gym", accueil: false },
  { slug: "automatisation-association-sportive", fr: "Association sportive", en: "Sports club", accueil: false },
  { slug: "automatisation-marque-cosmetique", fr: "Marque cosmétique", en: "Cosmetics brand", accueil: false },
  { slug: "automatisation-pharmacie", fr: "Pharmacie", en: "Pharmacy", accueil: false },
];

export const CALENDLY_URL = "https://calendly.com/saasnhia/30min";
