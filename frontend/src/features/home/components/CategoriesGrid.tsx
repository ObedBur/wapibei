"use client";

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Baby,
  Building2,
  Car,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  GraduationCap,
  Hammer,
  HeartPulse,
  Laptop,
  LayoutGrid,
  Package,
  Shirt,
  Smartphone,
  Sofa,
  Sprout,
  Sun,
  Utensils,
  Wrench,
} from 'lucide-react';
import { Category } from '@/features/products/types';
import { useT } from '@/i18n/useT';
import { translateCategoryName } from '@/i18n/categoryNames';

const CATEGORY_ICON_MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  smartphone: Smartphone,
  sun: Sun,
  utensils: Utensils,
  shirt: Shirt,
  sofa: Sofa,
  sprout: Sprout,
  car: Car,
  'heart-pulse': HeartPulse,
  wrench: Wrench,
  laptop: Laptop,
  dumbbell: Dumbbell,
  baby: Baby,
  hammer: Hammer,
  'building-2': Building2,
  'graduation-cap': GraduationCap,
};

export const CategoriesGrid: React.FC<{ categories: Category[]; isLoading?: boolean }> = ({
  categories,
  isLoading,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const { t } = useT();

  const sortedCategories = useMemo(() => categories || [], [categories]);

  const scrollRail = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: direction === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
  };

  if (isLoading) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 xl:px-8 pt-6 pb-2">
        <div className="flex items-center justify-between mb-3">
          <div className="h-5 w-48 bg-neutral-200 dark:bg-white/10" />
          <div className="h-7 w-28 bg-neutral-100 dark:bg-white/5" />
        </div>
        <div className="flex gap-2.5 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-14 w-48 shrink-0 bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10"
            />
          ))}
        </div>
      </section>
    );
  }

  if (!sortedCategories.length) {
    return null;
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-6 xl:px-8 pt-4 pb-2">
      {/* En-tête compact sur 1 ligne */}
      <div className="flex items-center justify-between gap-4 mb-3">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h2 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white tracking-tight truncate">
            {t('home.categories.exploreBy')} {t('home.categories.sector')}
          </h2>
          <span className="text-xs text-neutral-400 tabular-nums shrink-0">
            {sortedCategories.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isExpanded && (
            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollRail('left')}
                aria-label={t('home.categories.scrollLeft')}
                className="w-7 h-7 flex items-center justify-center bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 text-neutral-600 dark:text-neutral-300 hover:border-neutral-400 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('right')}
                aria-label={t('home.categories.scrollRight')}
                className="w-7 h-7 flex items-center justify-center bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 text-neutral-600 dark:text-neutral-300 hover:border-neutral-400 transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-1.5 px-2.5 py-2 text-xs font-medium bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 text-neutral-700 dark:text-neutral-200 hover:border-[#E67E22]/60 hover:text-[#E67E22] transition-colors"
          >
            <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{isExpanded ? 'Réduire' : `Tout voir (${sortedCategories.length})`}</span>
          </button>
        </div>
      </div>

      {/* Mode compact : rail horizontal 1 ligne / Mode déplié : grille dense */}
      <div
        ref={railRef}
        className={
          isExpanded
            ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5'
            : 'flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1'
        }
      >
        {sortedCategories.map((cat) => {
          const IconComponent = (cat.icon && CATEGORY_ICON_MAP[cat.icon]) || Package;

          return (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              title={cat.description || cat.name}
              className={`group bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-3 py-2.5 flex items-center gap-2.5 hover:border-[#E67E22]/60 transition-colors ${
                isExpanded ? '' : 'shrink-0 min-w-[196px] max-w-[220px]'
              }`}
            >
              <span className="w-7 h-7 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-neutral-700 dark:text-neutral-300 group-hover:text-[#E67E22] transition-colors shrink-0">
                <IconComponent className="w-4 h-4" strokeWidth={1.75} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-xs font-semibold text-neutral-900 dark:text-white truncate group-hover:text-[#E67E22] transition-colors">
                    {translateCategoryName(cat.name, t)}
                  </span>
                  {typeof cat.productCount === 'number' && (
                    <span className="text-[10px] text-neutral-400 tabular-nums shrink-0">
                      {cat.productCount}
                    </span>
                  )}
                </div>
                {cat.description && (
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                    {cat.description}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
