import { redirect } from "next/navigation";

/* Page retirée (décembre 2026) : ses vidéos n'avaient pas de source établie
   et se lisaient en boucle sans bouton pause. L'adresse est gardée pour les
   anciens liens et renvoie à l'accueil. */
export default async function VideoLogementPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}`);
}
