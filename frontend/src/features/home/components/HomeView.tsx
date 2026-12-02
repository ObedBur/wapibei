"use client";

import React from "react";
import { MarketplaceHero } from "@/features/home/components/MarketplaceHero";
import { CategoriesGrid } from "@/features/home/components/CategoriesGrid";
import { PriceComparatorSection } from "@/features/home/components/PriceComparatorSection";
import { SectorShowcasesSection } from "@/features/home/components/SectorShowcasesSection";
import { FeaturedStoresSection } from "@/features/home/components/FeaturedStoresSection";
import { TrustStrip } from "@/features/home/components/TrustStrip";
import type { HomeSeller } from "@/features/home/services/seller.service";
import type { Category, Product } from "@/features/products/types";

export interface HomeViewProps {
  categories?: Category[];
  products?: Product[];
  sellers?: HomeSeller[];
}

export const HomeView: React.FC<HomeViewProps> = ({ categories = [], products = [], sellers = [] }) => {
  return (
    <main className="flex flex-col flex-1 min-h-[calc(100vh-116px)] bg-neutral-100/60 dark:bg-black pb-0">
      <MarketplaceHero categories={categories} products={products} />
      <CategoriesGrid categories={categories} />
      <PriceComparatorSection products={products} />
      <SectorShowcasesSection categories={categories} products={products} />
      <FeaturedStoresSection sellers={sellers} />
      <TrustStrip />
    </main>
  );
};
