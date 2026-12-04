"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useSettings } from "@/context/SettingsContext";
import { HomeView } from "@/features/home/components/HomeView";

interface HomeSections {
  categories: any[];
  sellers: any[];
  products: any[];
  deals: any[];
  newArrivals: any[];
  bestSellers: any[];
}

interface HomeClientProps {
  initialSections: HomeSections;
  initialLanguage: string;
}

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:4000/api"
).replace(/\/+$/, "");

export function HomeClient({ initialSections, initialLanguage }: HomeClientProps) {
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const { language } = useSettings();
  const router = useRouter();

  // Sections pré-rendues côté serveur (langue par défaut).
  const [sections, setSections] = useState<HomeSections>(initialSections);

  // Redirect ADMIN users away from Home to Admin Dashboard
  useEffect(() => {
    if (!authLoading && isAuthenticated && user?.role === "ADMIN") {
      router.replace("/admin");
    }
  }, [authLoading, isAuthenticated, user, router]);

  // Le HTML est pré-rendu dans la langue par défaut. Si l'utilisateur a choisi
  // une autre langue, on recharge les sections localisées en arrière-plan.
  useEffect(() => {
    if (language === initialLanguage) {
      setSections(initialSections);
      return;
    }

    let cancelled = false;

    fetch(`${API_URL}/home/sections?lang=${encodeURIComponent(language)}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (!cancelled && payload?.success && payload.data) {
          setSections({ ...initialSections, ...payload.data });
        }
      })
      .catch(() => {
        // Erreur silencieuse : on conserve le contenu pré-rendu.
      });

    return () => {
      cancelled = true;
    };
  }, [language, initialLanguage, initialSections]);

  // Don't render Home content for admins to prevent flash
  if (isAuthenticated && user?.role === "ADMIN") {
    return null;
  }

  return (
    <HomeView
      categories={sections.categories || []}
      products={sections.products || []}
      sellers={sections.sellers || []}
    />
  );
}
