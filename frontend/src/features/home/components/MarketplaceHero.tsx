"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type FC } from "react";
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

interface CategorySlidePreset {
  title: string;
  titleAccent: string;
  description: string;
  fallbackItems: Array<{ label: string; image: string }>;
}

const SLIDE_PRESETS: Record<string, CategorySlidePreset> = {
  Électronique: {
    title: "Smartphones & high-tech",
    titleAccent: "à prix comparés.",
    description:
      "Téléphones neufs, écouteurs sans fil et téléviseurs disponibles dans les boutiques vérifiées à Goma.",
    fallbackItems: [
      { label: "Smartphones", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800" },
      { label: "Samsung Galaxy", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800" },
      { label: "Audio sans fil", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800" },
      { label: "Smart TV LED", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800" },
    ],
  },
  Énergie: {
    title: "Énergie solaire &",
    titleAccent: "anti-délestage.",
    description:
      "Panneaux monocristallins, batteries gel et kits complets prêts à installer pour votre maison ou boutique.",
    fallbackItems: [
      { label: "Panneau 350W", image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800" },
      { label: "Kits toiture", image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=800" },
      { label: "Batteries gel", image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800" },
      { label: "Power Bank", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800" },
    ],
  },
  Alimentation: {
    title: "Vivres frais & épicerie",
    titleAccent: "du quotidien.",
    description:
      "Riz en sac, légumes du Nord-Kivu et café local directement auprès des vendeurs et dépôts de Goma.",
    fallbackItems: [
      { label: "Riz Basmati", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800" },
      { label: "Vivres frais", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800" },
      { label: "Café du Kivu", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800" },
      { label: "Épicerie", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800" },
    ],
  },
  Mode: {
    title: "Mode, vêtements &",
    titleAccent: "chaussures.",
    description:
      "Tenues de ville, chemises en coton et baskets tendance en stock chez les commerçants locaux.",
    fallbackItems: [
      { label: "Prêt-à-porter", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800" },
      { label: "Chemises coton", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800" },
      { label: "Baskets", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800" },
      { label: "Montres & sacs", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800" },
    ],
  },
  Maison: {
    title: "Meubles & confort",
    titleAccent: "pour votre intérieur.",
    description:
      "Canapés, fauteuils et tables en bois massif sélectionnés chez les menuisiers et magasins de la ville.",
    fallbackItems: [
      { label: "Canapés salon", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800" },
      { label: "Fauteuils", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800" },
      { label: "Tables bois", image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800" },
      { label: "Décoration", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800" },
    ],
  },
};

const TARGET_CATEGORY_ORDER = ["Électronique", "Énergie", "Alimentation", "Mode", "Maison"];
const ROTATION_INTERVAL_MS = 5000;

const LABEL_POSITIONS = [
  "top-2 left-2.5",
  "top-2 right-2.5",
  "bottom-2 left-2.5",
  "bottom-2 right-2.5",
] as const;

interface HeroTile {
  key: string;
  href: string;
  label: string;
  image?: string;
}

interface HeroSlide {
  category: Category;
  categoryLabel: string;
  Icon: LucideIcon;
  title: string;
  titleAccent: string;
  description: string;
  tiles: HeroTile[];
}

interface MarketplaceHeroProps {
  categories: Category[];
  products: Product[];
}

export const MarketplaceHero: FC<MarketplaceHeroProps> = ({ categories, products }) => {
  const { t } = useT();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides: HeroSlide[] = useMemo(() => {
    if (!categories.length) return [];

    // Priorise les 5 grands secteurs puis complète jusqu'à 5 avec les catégories restantes
    const ordered: Category[] = [];
    for (const targetName of TARGET_CATEGORY_ORDER) {
      const match = categories.find((cat) => cat.name === targetName);
      if (match) ordered.push(match);
    }
    for (const cat of categories) {
      if (ordered.length >= 5) break;
      if (!ordered.some((existing) => existing.id === cat.id)) {
        ordered.push(cat);
      }
    }

    return ordered.slice(0, 5).map((category) => {
      const categoryLabel = translateCategoryName(category.name, t);
      const Icon = category.icon ? CATEGORY_ICONS[category.icon] ?? Package : Package;
      const preset = SLIDE_PRESETS[category.name];

      const categoryProducts = products.filter(
        (product) => Number(product.categoryId) === category.id,
      );

      const usedImages = new Set<string>();
      const tiles: HeroTile[] = [];

      for (const product of categoryProducts) {
        if (tiles.length >= 4) break;
        const candidates = [product.image, ...(product.images || [])].filter(
          (img): img is string => Boolean(img),
        );
        const uniqueImage = candidates.find((img) => !usedImages.has(img));
        if (!uniqueImage) continue;

        usedImages.add(uniqueImage);
        tiles.push({
          key: `prod-${product.id}`,
          href: `/products/${product.id}`,
          label: product.name,
          image: uniqueImage,
        });
      }

      if (preset) {
        for (const fallback of preset.fallbackItems) {
          if (tiles.length >= 4) break;
          if (usedImages.has(fallback.image)) continue;

          usedImages.add(fallback.image);
          tiles.push({
            key: `cat-${category.id}-${fallback.label}`,
            href: `/products?category=${category.id}`,
            label: fallback.label,
            image: fallback.image,
          });
        }
      }

      while (tiles.length < 4) {
        tiles.push({
          key: `empty-${category.id}-${tiles.length}`,
          href: `/products?category=${category.id}`,
          label: categoryLabel,
        });
      }

      return {
        category,
        categoryLabel,
        Icon,
        title: preset?.title ?? categoryLabel,
        titleAccent: preset?.titleAccent ?? t("home.hero.marketplaceTitleAccent"),
        description:
          preset?.description ??
          category.description ??
          t("home.hero.marketplaceDescription"),
        tiles,
      };
    });
  }, [categories, products, t]);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [slides.length, isPaused]);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="border-b border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 sm:py-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:px-8 lg:py-5">
        {/* Colonne gauche : texte synchronisé avec la catégorie active + sélecteur 5 catégories */}
        <div className="flex min-w-0 flex-col items-start">
          {activeSlide ? (
            <div key={activeSlide.category.id} className="animate-in fade-in duration-300">
              <h1 className="max-w-lg text-[1.6rem] font-bold leading-[1.1] tracking-tight text-neutral-950 dark:text-white sm:text-3xl lg:text-[2.25rem]">
                <span>{activeSlide.title}</span>{" "}
                <span className="text-[#E67E22]">{activeSlide.titleAccent}</span>
              </h1>
              <p className="mt-2 max-w-md line-clamp-2 text-sm leading-5 text-neutral-600 dark:text-neutral-300">
                {activeSlide.description}
              </p>
            </div>
          ) : (
            <div>
              <h1 className="max-w-lg text-[1.6rem] font-bold leading-[1.1] tracking-tight text-neutral-950 dark:text-white sm:text-3xl lg:text-[2.25rem]">
                <span>{t("home.hero.marketplaceTitle")}</span>{" "}
                <span className="text-[#E67E22]">{t("home.hero.marketplaceTitleAccent")}</span>
              </h1>
              <p className="mt-2 max-w-md line-clamp-2 text-sm leading-5 text-neutral-600 dark:text-neutral-300">
                {t("home.hero.marketplaceDescription")}
              </p>
            </div>
          )}

          {slides.length > 1 && (
            <div
              role="tablist"
              aria-label="Catégories mises en avant"
              className="mt-3.5 flex w-full items-center gap-1.5 overflow-x-auto no-scrollbar"
            >
              {slides.map((slide, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={slide.category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 rounded-none border-b-2 px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] ${
                      isSelected
                        ? "border-[#E67E22] bg-[#E67E22]/10 text-[#C96B16] dark:text-[#E67E22]"
                        : "border-transparent text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/5 dark:hover:text-white"
                    }`}
                  >
                    {slide.categoryLabel}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Colonne droite : 4 visuels de la catégorie active avec découpe intérieure arrondie */}
        {activeSlide ? (
          <div className="relative min-w-0">
            <div
              key={`grid-${activeSlide.category.id}`}
              className="animate-in fade-in duration-300 grid grid-cols-2 gap-1.5 sm:gap-2 lg:h-[244px] lg:grid-rows-2 xl:h-[256px]"
            >
              {activeSlide.tiles.map((tile, idx) => {
                const isTop = idx < 2;
                const ActiveIcon = activeSlide.Icon;

                return (
                  <Link
                    key={tile.key}
                    href={tile.href}
                    aria-label={`${activeSlide.categoryLabel} — ${tile.label}`}
                    className="group relative isolate h-[88px] min-w-0 overflow-hidden rounded-none bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] sm:h-[116px] lg:h-full"
                  >
                    {tile.image ? (
                      <Image
                        src={tile.image}
                        alt=""
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 48vw, (max-width: 1024px) 45vw, 28vw"
                        className="-z-20 object-cover transition-opacity duration-200 group-hover:opacity-90"
                      />
                    ) : (
                      <div className="absolute inset-0 -z-20 flex items-center justify-center bg-[#2D5A27]">
                        <ActiveIcon className="size-7 text-white/85 sm:size-8" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 -z-10 ${
                        isTop
                          ? "bg-gradient-to-b from-black/75 via-black/15 to-transparent"
                          : "bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      }`}
                    />

                    <span
                      className={`absolute ${LABEL_POSITIONS[idx] ?? "bottom-2 left-2.5"} flex max-w-[78%] items-center gap-1.5 text-xs font-semibold text-white`}
                    >
                      <ActiveIcon className="size-3.5 shrink-0 text-[#E67E22]" strokeWidth={2} aria-hidden="true" />
                      <span className="truncate">{tile.label}</span>
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Découpe centrale arrondie côté intérieur uniquement, raccordée aux gouttières (6px mobile / 8px sm+) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 128 96"
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[72px] w-[96px] -translate-x-1/2 -translate-y-1/2 text-white dark:text-neutral-950 sm:h-[96px] sm:w-[128px]"
            >
              <path
                fill="currentColor"
                d="M60 0 L60 8 C60 16,54 20,44 20 C28 20,22 26,22 40 C22 44,16 44,0 44 L0 52 C16 52,22 52,22 56 C22 70,28 76,44 76 C54 76,60 80,60 88 L60 96 L68 96 L68 88 C68 80,74 76,84 76 C100 76,106 70,106 56 C106 52,112 52,128 52 L128 44 C112 44,106 44,106 40 C106 26,100 20,84 20 C74 20,68 16,68 8 L68 0 Z"
              />
            </svg>
          </div>
        ) : (
          <p
            className="rounded-none border border-neutral-200 bg-white px-4 py-4 text-sm text-neutral-600 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-300"
            aria-live="polite"
          >
            {t("home.hero.categoriesUnavailable")}
          </p>
        )}
      </div>
    </section>
  );
};
