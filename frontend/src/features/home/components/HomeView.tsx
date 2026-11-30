"use client";

import React from "react";
import { StoreProfileHeader } from "@/features/vendors/components/StoreProfileHeader";
import { CategoriesGrid } from "@/features/home/components/CategoriesGrid";
import { PriceComparatorSection } from "@/features/home/components/PriceComparatorSection";
import { SectorShowcasesSection } from "@/features/home/components/SectorShowcasesSection";
import { FeaturedStoresSection } from "@/features/home/components/FeaturedStoresSection";
import { TrustStrip } from "@/features/home/components/TrustStrip";
import { Category } from "@/features/products/types";

export interface HomeViewProps {
  categories?: Category[];
  products?: any[];
  sellers?: any[];
}

export const HomeView: React.FC<HomeViewProps> = ({ categories = [], products = [], sellers = [] }) => {
  return (
    <main className="flex flex-col flex-1 min-h-[calc(100vh-116px)] bg-neutral-100/60 dark:bg-black pb-0">
      <StoreProfileHeader fullWidth compactSpacing />
      <CategoriesGrid categories={categories} />
      <PriceComparatorSection products={products} />
      <SectorShowcasesSection categories={categories} products={products} />
      <FeaturedStoresSection sellers={sellers} />
      <TrustStrip />
    </main>
  );
};
