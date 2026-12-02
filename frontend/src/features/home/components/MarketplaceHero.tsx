"use client";

import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";
import {
  Baby,
  Building2,
  Car,
  Dumbbell,
  GraduationCap,
  Hammer,
  HeartPulse,
  Laptop,
  Package,
  Shirt,
  Smartphone,
  Sofa,
  Sprout,
  Sun,
  Utensils,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Category, Product } from "@/features/products/types";
import { translateCategoryName } from "@/i18n/categoryNames";
import { useT } from "@/i18n/useT";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  sun: Sun,
  utensils: Utensils,
  shirt: Shirt,
  sofa: Sofa,
  sprout: Sprout,
  car: Car,
  "heart-pulse": HeartPulse,
  wrench: Wrench,
  laptop: Laptop,
  dumbbell: Dumbbell,
  baby: Baby,
  hammer: Hammer,
  "building-2": Building2,
  "graduation-cap": GraduationCap,
};

interface MarketplaceHeroProps {
  categories: Category[];
  products: Product[];
}

export const MarketplaceHero: FC<MarketplaceHeroProps> = ({ categories, products }) => {
  const { t } = useT();

  const featuredCategories = [...categories]
    .sort((a, b) => (b.productCount ?? 0) - (a.productCount ?? 0))
    .slice(0, 5);

  return (
    <section className="border-b border-neutral-200 bg-[#F7F8F6] dark:border-white/10 dark:bg-neutral-950">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-8 lg:py-12">
        <div className="flex flex-col items-start">
          <h1 className="max-w-xl text-3xl font-semibold leading-[1.12] tracking-tight text-neutral-950 dark:text-white sm:text-4xl lg:text-[3.25rem]">
            <span>{t("home.hero.marketplaceTitle")}</span>{" "}
            <span className="text-[#E67E22]">{t("home.hero.marketplaceTitleAccent")}</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-neutral-600 dark:text-neutral-300 sm:text-base sm:leading-7">
            {t("home.hero.marketplaceDescription")}
          </p>

          <div className="mt-6 flex w-full flex-col gap-3 min-[440px]:w-auto min-[440px]:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center justify-center bg-[#E67E22] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#C96B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22]"
            >
              {t("home.hero.exploreProducts")}
            </Link>
            <Link
              href="/compare"
              className="inline-flex min-h-11 items-center justify-center border border-[#2D5A27]/35 bg-white px-5 text-sm font-semibold text-[#2D5A27] transition-colors hover:border-[#2D5A27] hover:bg-[#2D5A27]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] dark:bg-neutral-900 dark:text-emerald-300"
            >
              {t("header.nav.compare")}
            </Link>
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-white sm:text-base">
              {t("home.hero.browseCategories")}
            </h2>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              {t("home.categories.exploreBy")} {t("home.categories.sector").toLowerCase()}
            </span>
          </div>

          {featuredCategories.length > 0 ? (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {featuredCategories.map((category, index) => {
                const representativeProduct = products.find(
                  (product) => Number(product.categoryId) === category.id && product.image,
                );
                const CategoryIcon = category.icon
                  ? CATEGORY_ICONS[category.icon] ?? Package
                  : Package;
                const isLeadCategory = index === 0;

                return (
                  <Link
                    key={category.id}
                    href={`/products?category=${category.id}`}
                    className={`group relative isolate flex min-w-0 items-end overflow-hidden border border-black/10 bg-neutral-200 p-3 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] sm:p-4 ${
                      isLeadCategory ? "col-span-2 aspect-[2.4/1]" : "aspect-[1.2/1]"
                    }`}
                    aria-label={`${translateCategoryName(category.name, t)}${typeof category.productCount === "number" ? `, ${category.productCount} ${t("home.categories.count").replace("{count} ", "")}` : ""}`}
                  >
                    {representativeProduct?.image ? (
                      <Image
                        src={representativeProduct.image}
                        alt=""
                        fill
                        unoptimized
                        sizes={isLeadCategory ? "(max-width: 640px) 100vw, 55vw" : "(max-width: 640px) 50vw, 28vw"}
                        className="-z-20 object-cover transition-[filter] duration-300 group-hover:brightness-110"
                      />
                    ) : (
                      <div className="absolute inset-0 -z-20 flex items-center justify-center bg-[#2D5A27]">
                        <CategoryIcon className="size-10 text-white/70" strokeWidth={1.4} aria-hidden="true" />
                      </div>
                    )}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                    <div className="flex min-w-0 items-end justify-between gap-2">
                      <span className="line-clamp-2 text-sm font-semibold leading-5 sm:text-base">
                        {translateCategoryName(category.name, t)}
                      </span>
                      {typeof category.productCount === "number" && (
                        <span className="shrink-0 text-[11px] font-medium text-white/80 tabular-nums">
                          {t("home.categories.count").replace("{count}", String(category.productCount))}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="border border-neutral-200 bg-white px-4 py-5 text-sm text-neutral-600 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-300" aria-live="polite">
              {t("home.hero.categoriesUnavailable")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
