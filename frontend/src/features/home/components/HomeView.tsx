"use client";

import React from "react";
import { StoreProfileHeader } from "@/features/vendors/components/StoreProfileHeader";
import { CategoriesGrid } from "@/features/home/components/CategoriesGrid";
import { PriceComparatorSection } from "@/features/home/components/PriceComparatorSection";
import { SectorShowcasesSection } from "@/features/home/components/SectorShowcasesSection";
import { FeaturedStoresSection } from "@/features/home/components/FeaturedStoresSection";
import { TrustStrip } from "@/features/home/components/TrustStrip";
import { mockCategories } from "@/features/products/data/mocks";
import { Category } from "@/features/products/types";

export interface HomeViewProps {
  categories?: Category[];
  [key: string]: any;
}

export const HomeView: React.FC<HomeViewProps> = ({ categories }) => {
  const activeCategories = categories && categories.length > 0 ? categories : mockCategories;

  return (
    <main className="flex flex-col flex-1 min-h-[calc(100vh-116px)] bg-neutral-100/60 dark:bg-black pb-0">
      <StoreProfileHeader fullWidth />
      <CategoriesGrid categories={activeCategories} />
      <PriceComparatorSection />
      <SectorShowcasesSection />
      <FeaturedStoresSection />
      <TrustStrip />
    </main>
  );
};
