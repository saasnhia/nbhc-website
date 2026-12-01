/* Les dix pages métier. Les adresses `automatisation-*` ne changent pas
   (règle : ne jamais casser une route existante). */
export type Metier = { slug: string; fr: string; en: string };

export const METIERS: Metier[] = [
  { slug: "automatisation-garage-automobile", fr: "Garage automobile", en: "Car garage" },
  { slug: "automatisation-artisan-btp", fr: "Artisan du bâtiment", en: "Building trades" },
  { slug: "automatisation-restaurant", fr: "Restaurant", en: "Restaurant" },
  { slug: "automatisation-salon-de-coiffure", fr: "Salon de coiffure", en: "Hair salon" },
  { slug: "automatisation-salle-de-sport", fr: "Salle de sport", en: "Gym" },
  { slug: "automatisation-association-sportive", fr: "Association sportive", en: "Sports club" },
  { slug: "automatisation-organisme-formation", fr: "Organisme de formation", en: "Training provider" },
  { slug: "automatisation-marque-cosmetique", fr: "Marque cosmétique", en: "Cosmetics brand" },
  { slug: "automatisation-pharmacie", fr: "Pharmacie", en: "Pharmacy" },
  { slug: "automatisation-opticien", fr: "Opticien", en: "Optician" },
];

export const CALENDLY_URL = "https://calendly.com/saasnhia/30min";
