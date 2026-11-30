"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { HomeView } from "@/features/home/components/HomeView";

interface HomeClientProps {
  initialSections: {
    categories: any[];
    sellers: any[];
    products: any[];
    deals: any[];
    newArrivals: any[];
    bestSellers: any[];
  };
}

export function HomeClient({ initialSections }: HomeClientProps) {
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const router = useRouter();

  // Redirect ADMIN users away from Home to Admin Dashboard
  useEffect(() => {
    if (!authLoading && isAuthenticated && user?.role === "ADMIN") {
      router.replace("/admin");
    }
  }, [authLoading, isAuthenticated, user, router]);

  // Don't render Home content for admins to prevent flash
  if (isAuthenticated && user?.role === "ADMIN") {
    return null;
  }

  return (
    <HomeView
      categories={initialSections.categories || []}
      products={initialSections.products || []}
      sellers={initialSections.sellers || []}
    />
  );
}
