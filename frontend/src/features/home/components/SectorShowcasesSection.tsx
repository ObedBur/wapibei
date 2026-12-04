"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Hammer,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sofa,
  Store,
  Sun,
  Utensils,
} from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/features/cart/context/CartContext";
import type { Category } from "@/features/products/types";

type HomeProduct = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number | null;
  image?: string | null;
  categoryId: string | number;
  category?: { id: number; name: string };
  city?: string | null;
  market?: string | null;
  user?: {
    id: string;
    boutiqueName?: string | null;
    isVerified?: boolean;
  };
};

const FX_RATE_FC = 2800;
const FALLBACK_IMAGE = "/shopping-cart.png";
const ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  smartphone: Smartphone,
  sun: Sun,
  utensils: Utensils,
  shirt: Shirt,
  sofa: Sofa,
  hammer: Hammer,
};

const formatFc = (usd: number) => `${(usd * FX_RATE_FC).toLocaleString("fr-FR")} FC`;

export const SectorShowcasesSection: React.FC<{
  categories: Category[];
  products: HomeProduct[];
}> = ({ categories, products }) => {
  const { addItem } = useCart();
  const populatedCategories = categories
    .map((category) => ({
      category,
      products: products.filter(
        (product) => Number(product.categoryId ?? product.category?.id) === category.id,
      ).slice(0, 5),
    }))
    .filter(({ products: items }) => items.length > 0);

  if (populatedCategories.length === 0) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 xl:px-8 py-10 text-sm text-neutral-500">
        Les produits publiés apparaîtront ici.
      </section>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 xl:px-8 pt-4 space-y-10">
      {populatedCategories.map(({ category, products: items }) => {
        const SectorIcon = ICONS[category.icon?.toLowerCase() ?? ""] ?? ShoppingBag;
        return (
          <section key={category.id}>
            <div className="flex items-end justify-between gap-4 mb-4 border-b border-black/8 dark:border-white/10 pb-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-neutral-200/70 dark:bg-white/10 flex items-center justify-center text-neutral-700 dark:text-neutral-200 shrink-0">
                    <SectorIcon className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight truncate">
                    {category.name}
                  </h2>
                </div>
                {category.description && (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                    {category.description}
                  </p>
                )}
              </div>
              <Link
                href={`/products?category=${category.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#E67E22] hover:underline shrink-0"
              >
                Voir tout <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {items.map((product) => {
                const image = product.image || FALLBACK_IMAGE;
                const sellerName = product.user?.boutiqueName || "Boutique";
                const discount = product.originalPrice && product.originalPrice > product.price
                  ? Math.round((1 - product.price / product.originalPrice) * 100)
                  : 0;

                return (
                  <article key={product.id} className="min-w-0 bg-white dark:bg-[#141414] flex flex-col justify-between">
                    <div className="min-w-0">
                      <Link href={`/products/${product.id}`} className="block">
                        <div className="relative w-full h-24 min-[390px]:h-28 sm:h-40 bg-neutral-50 dark:bg-neutral-900 overflow-hidden">
                          <Image src={image} alt={product.name} fill unoptimized className="object-cover" />
                          {discount > 0 && (
                            <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-neutral-900/80 text-white text-[10px] font-medium">
                              −{discount}%
                            </span>
                          )}
                        </div>
                        <h3 className="px-2.5 pt-2 text-[11px] sm:text-[13px] font-semibold text-neutral-900 dark:text-white line-clamp-2 leading-snug">
                          {product.name}
                        </h3>
                      </Link>
                      <Link href={`/sellers/${product.user?.id ?? ""}`} className="mx-2.5 mt-1 inline-flex min-h-8 items-center gap-1 text-[10px] sm:text-[11px] text-neutral-500 dark:text-neutral-400 hover:text-[#E67E22] max-w-[calc(100%-1.25rem)]">
                        <Store className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                        <span className="truncate">{sellerName}</span>
                        {product.user?.isVerified && <BadgeCheck className="w-3 h-3 text-[#2D5A27] shrink-0" strokeWidth={1.75} />}
                      </Link>
                    </div>

                    <div className="px-2.5 pt-1.5 pb-2">
                      <div className="mb-1.5">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-base font-bold text-neutral-900 dark:text-white tabular-nums">{product.price} $</span>
                          {discount > 0 && <span className="text-[11px] text-neutral-400 line-through tabular-nums">{product.originalPrice} $</span>}
                        </div>
                        <span className="text-[11px] text-neutral-500 tabular-nums block">{formatFc(product.price)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addItem({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image,
                            description: product.name,
                            location: product.market || product.city || "",
                            city: product.city || "Goma",
                            country: "RDC",
                            categoryId: String(product.categoryId),
                            updatedAt: new Date().toISOString(),
                            user: {
                              id: product.user?.id ?? "",
                              boutiqueName: sellerName,
                              isVerified: Boolean(product.user?.isVerified),
                            },
                          }, 1);
                          toast.success(`${product.name} ajouté au panier`);
                        }}
                        className="w-full min-h-11 flex items-center justify-center gap-1.5 py-1.5 sm:py-2 bg-[#E67E22] hover:bg-[#d36e1b] text-white text-xs font-semibold transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                        Ajouter
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
