"use client";

import React from "react";
import Link from "next/link";
import { BadgeCheck, Star, ArrowRight } from "lucide-react";
import { FEATURED_STORES } from "@/features/home/data/stores";

export const FeaturedStoresSection: React.FC = () => {
  return (
    <section className="py-10 bg-white dark:bg-[#0f0f0f] border-t border-neutral-100 dark:border-white/5">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start gap-3 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
          <div>
            <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
              Boutiques vérifiées de Goma
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Vendeurs de confiance, présents à Goma
            </p>
          </div>
          <Link
            href="/sellers"
            className="inline-flex min-h-11 items-center gap-1 text-xs font-medium text-[#E67E22] hover:underline"
          >
            Voir toutes les boutiques
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {FEATURED_STORES.map((store) => (
            <Link
              key={store.id}
              href={`/sellers/${store.id}`}
              className="group bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/8 rounded-xl overflow-hidden hover:border-[#E67E22]/30 transition-colors"
            >
              {/* Product image strip */}
              <div className="grid grid-cols-3 h-24 gap-px bg-neutral-200 dark:bg-white/10">
                {store.previews.slice(0, 3).map((p, i) => (
                  <div key={i} className="overflow-hidden bg-neutral-100 dark:bg-white/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>

              {/* Store info */}
              <div className="p-3 flex items-start gap-2">
                {/* Avatar */}
                <div className="w-9 h-9 rounded-lg overflow-hidden border border-neutral-200 dark:border-white/10 shrink-0 -mt-5 relative bg-white dark:bg-neutral-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={store.avatar}
                    alt={store.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold text-neutral-900 dark:text-white truncate leading-tight">
                      {store.name}
                    </span>
                    {store.verified && (
                      <BadgeCheck size={12} className="text-[#E67E22] shrink-0" />
                    )}
                  </div>
                  <p className="text-[10px] text-neutral-500 truncate">{store.location} · {store.category}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={10} className="fill-amber-400 text-amber-400" />
                    <span className="text-[10px] font-medium text-neutral-700 dark:text-neutral-300 tabular-nums">
                      {store.rating}
                    </span>
                    <span className="text-[10px] text-neutral-400">({store.reviews})</span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="px-3 pb-3">
                <span className="block text-center text-[11px] font-medium text-[#E67E22] border border-[#E67E22]/30 rounded-md py-1 group-hover:bg-[#E67E22] group-hover:text-white transition-colors">
                  Visiter la boutique
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
