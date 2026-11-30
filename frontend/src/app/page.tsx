import { cookies } from "next/headers";
import { HomeClient } from "./home-client";
import { resolveLanguage } from "@/i18n/translations";

const EMPTY_HOME_SECTIONS = {
  categories: [],
  sellers: [],
  products: [],
  deals: [],
  newArrivals: [],
  bestSellers: [],
};

export default async function Home() {
  const cookieStore = await cookies();
  const lang = resolveLanguage(
    cookieStore.get("lang")?.value ?? cookieStore.get("language")?.value,
  );
  const apiUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:4000/api"
  ).replace(/\/+$/, "");

  let initialSections = EMPTY_HOME_SECTIONS;
  try {
    const response = await fetch(
      `${apiUrl}/home/sections?lang=${encodeURIComponent(lang)}`,
      { cache: "no-store" },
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

  return <HomeClient initialSections={initialSections} />;
}
