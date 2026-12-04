import { HomeClient } from "./home-client";
import { DEFAULT_LANGUAGE } from "@/i18n/translations";

/**
 * La home est servie en ISR : le HTML est pré-rendu et revalidé en arrière-plan
 * toutes les 60 s. Le premier visiteur reçoit donc une réponse statique en
 * quelques millisecondes au lieu d'attendre un rendu dynamique.
 *
 * La langue est celle par défaut (fr) côté serveur ; HomeClient recharge les
 * sections dans la langue de l'utilisateur si elle diffère, sans bloquer
 * l'affichage initial.
 */
export const revalidate = 60;

const EMPTY_HOME_SECTIONS = {
  categories: [],
  sellers: [],
  products: [],
  deals: [],
  newArrivals: [],
  bestSellers: [],
};

export default async function Home() {
  const apiUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:4000/api"
  ).replace(/\/+$/, "");

  let initialSections = EMPTY_HOME_SECTIONS;
  try {
    const response = await fetch(
      `${apiUrl}/home/sections?lang=${encodeURIComponent(DEFAULT_LANGUAGE)}`,
      { next: { revalidate: 60 } },
    );
    if (response.ok) {
      const payload = await response.json();
      if (payload?.success && payload.data) {
        initialSections = { ...EMPTY_HOME_SECTIONS, ...payload.data };
      }
    }
  } catch (error) {
    console.error("Impossible de charger les données de la page d'accueil :", error);
  }

  return (
    <HomeClient initialSections={initialSections} initialLanguage={DEFAULT_LANGUAGE} />
  );
}
