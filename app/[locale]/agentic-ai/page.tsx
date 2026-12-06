import { permanentRedirect } from "next/navigation";

/* Pas de prix sur le site pour l'instant : cette adresse est gardee pour les
   anciens liens, et renvoie a la prise de contact (308, permanent). */
export default async function AgenticAIPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  permanentRedirect(`/${locale}/contact`);
}
