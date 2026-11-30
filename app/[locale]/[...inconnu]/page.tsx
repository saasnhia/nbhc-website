import { notFound } from "next/navigation";

/* Toute adresse inconnue sous une langue rend la page 404 de cette langue. */
export default function Inconnu() {
  notFound();
}
