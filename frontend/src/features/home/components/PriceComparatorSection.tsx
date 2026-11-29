"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  Scale,
  ShoppingBag,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/features/cart/context/CartContext";

interface VendorOffer {
  sellerId: string;
  sellerName: string;
  neighborhood: string;
  verified: boolean;
  priceUsd: number;
  deliveryInfo: string;
  stockLabel: string;
}

interface ComparedProduct {
  id: string;
  shortLabel: string;
  name: string;
  category: string;
  categoryId: string;
  specs: string;
  imageUrl: string;
  offers: VendorOffer[];
}

const COMPARED_PRODUCTS: ComparedProduct[] = [
  {
    id: "cmp-tecno-spark-20-pro",
    shortLabel: "Tecno Spark 20 Pro",
    name: "Tecno Spark 20 Pro (256Go / 8Go RAM, 108MP)",
    category: "Électronique",
    categoryId: "1",
    specs: "Neuf scellé • Écran 120Hz • Batterie 5000mAh 33W • Garantie 12 mois",
    imageUrl:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
    offers: [
      {
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Av. Commerciale, Birere",
        verified: true,
        priceUsd: 125,
        deliveryInfo: "Retrait 30 min • Motard 2 $",
        stockLabel: "4 en stock",
      },
      {
        sellerId: "1",
        sellerName: "Goma Mobile Hub",
        neighborhood: "Galerie Okapi, Centre-Ville",
        verified: true,
        priceUsd: 132,
        deliveryInfo: "Motard 2 $ • M-Pesa",
        stockLabel: "7 en stock",
      },
      {
        sellerId: "2",
        sellerName: "Virunga Phone Shop",
        neighborhood: "Rond-Point Virunga",
        verified: true,
        priceUsd: 138,
        deliveryInfo: "Retrait comptoir • Motard 2 $",
        stockLabel: "5 en stock",
      },
      {
        sellerId: "4",
        sellerName: "Congo Connect Store",
        neighborhood: "Bd Kanyamuhanga, Katindo",
        verified: false,
        priceUsd: 145,
        deliveryInfo: "Livraison sous 2h (3 $)",
        stockLabel: "2 en stock",
      },
    ],
  },
  {
    id: "cmp-kit-solaire-350w",
    shortLabel: "Kit Solaire 350W",
    name: "Kit Panneau Solaire Monocristallin 350W + Régulateur MPPT",
    category: "Énergie",
    categoryId: "2",
    specs: "Cellules Grade A • Anti-délestage • Installation possible à Goma",
    imageUrl:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80",
    offers: [
      {
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Galerie Horizon, Birere",
        verified: true,
        priceUsd: 110,
        deliveryInfo: "Retrait gratuit • Devis pose",
        stockLabel: "8 en stock",
      },
      {
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Avenue Bunia, Birere",
        verified: true,
        priceUsd: 124,
        deliveryInfo: "Livraison Goma 3 $",
        stockLabel: "5 en stock",
      },
      {
        sellerId: "1",
        sellerName: "Énergie Nord-Kivu",
        neighborhood: "Himbi, Av. du Lac",
        verified: true,
        priceUsd: 135,
        deliveryInfo: "Pose incluse sous 24h",
        stockLabel: "3 en stock",
      },
    ],
  },
  {
    id: "cmp-riz-basmati-25kg",
    shortLabel: "Riz Basmati 25kg",
    name: "Sac de Riz Long Grain Basmati Importé — 25 kg",
    category: "Alimentation",
    categoryId: "3",
    specs: "Sac scellé 25 kg • Qualité supérieure • Vente détail et demi-gros",
    imageUrl:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
    offers: [
      {
        sellerId: "3",
        sellerName: "Ets Maman Sifa",
        neighborhood: "Marché Virunga, Stand B-14",
        verified: true,
        priceUsd: 34,
        deliveryInfo: "Retrait stand • Motard 2 $",
        stockLabel: "25 sacs",
      },
      {
        sellerId: "2",
        sellerName: "Dépôt Kivu Frais",
        neighborhood: "Majengo, Av. Munigi",
        verified: true,
        priceUsd: 37,
        deliveryInfo: "Livraison sous 90 min (2 $)",
        stockLabel: "14 sacs",
      },
      {
        sellerId: "4",
        sellerName: "Supermarché Centre",
        neighborhood: "Centre-Ville, Rond-Point Signers",
        verified: false,
        priceUsd: 41,
        deliveryInfo: "Retrait caisse • M-Pesa",
        stockLabel: "9 sacs",
      },
    ],
  },
];

const FX_RATE_FC = 2800;

const formatFc = (usd: number) =>
  `${(usd * FX_RATE_FC).toLocaleString("fr-FR")} FC`;

export const PriceComparatorSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(COMPARED_PRODUCTS[0].id);
  const { addItem } = useCart();

  const activeProduct = useMemo(
    () =>
      COMPARED_PRODUCTS.find((p) => p.id === selectedId) || COMPARED_PRODUCTS[0],
    [selectedId]
  );

  const sortedOffers = useMemo(
    () => [...activeProduct.offers].sort((a, b) => a.priceUsd - b.priceUsd),
    [activeProduct]
  );

  const minPrice = sortedOffers[0]?.priceUsd ?? 0;
  const maxPrice = sortedOffers[sortedOffers.length - 1]?.priceUsd ?? 0;
  const maxSavingsUsd = Math.max(0, maxPrice - minPrice);

  const handleAddOffer = (offer: VendorOffer) => {
    addItem(
      {
        id: `${activeProduct.id}-${offer.sellerId}`,
        name: `${activeProduct.name} (${offer.sellerName})`,
        price: offer.priceUsd,
        image: activeProduct.imageUrl,
        description: activeProduct.specs,
        location: offer.neighborhood,
        city: "Goma",
        country: "RDC",
        categoryId: activeProduct.categoryId,
        updatedAt: new Date().toISOString(),
        user: {
          id: offer.sellerId,
          boutiqueName: offer.sellerName,
          isVerified: offer.verified,
        },
      },
      1
    );
    toast.success(`${activeProduct.shortLabel} (${offer.sellerName}) ajouté au panier`);
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6">
      {/* En-tête de section */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 border-b border-black/8 dark:border-white/10 pb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Scale className="w-4 h-4 text-[#E67E22]" strokeWidth={1.75} />
            <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight">
              Comparateur de prix à Goma
            </h2>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Même article vérifié, plusieurs boutiques — repérez immédiatement l&apos;offre la moins chère
          </p>
        </div>

        <Link
          href="/compare"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E67E22] hover:underline shrink-0"
        >
          <span>Ouvrir le comparateur complet</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
        </Link>
      </div>

      {/* Sélecteur de produit comparé */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-4">
        {COMPARED_PRODUCTS.map((item) => {
          const isActive = item.id === activeProduct.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3.5 py-2 text-xs font-semibold border whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white"
                  : "bg-white dark:bg-[#141414] text-neutral-700 dark:text-neutral-300 border-black/10 dark:border-white/10 hover:border-neutral-400"
              }`}
            >
              <span>{item.shortLabel}</span>
              <span
                className={`ml-2 text-[11px] tabular-nums ${
                  isActive ? "text-neutral-300 dark:text-neutral-600" : "text-neutral-400"
                }`}
              >
                {item.offers.length} boutiques
              </span>
            </button>
          );
        })}
      </div>

      {/* Panneau comparatif : Fiche produit à gauche + Offres classées à droite */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Colonne gauche : Produit de référence */}
        <div className="lg:col-span-4 bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 flex flex-col justify-between">
          <div>
            <div className="relative w-full h-48 bg-neutral-50 dark:bg-neutral-900 mb-4 overflow-hidden">
              <Image
                src={activeProduct.imageUrl}
                alt={activeProduct.name}
                fill
                className="object-contain p-3"
              />
            </div>

            <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 block mb-1">
              {activeProduct.category}
            </span>
            <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white leading-snug mb-1.5">
              {activeProduct.name}
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {activeProduct.specs}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-black/8 dark:border-white/10 flex items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] text-neutral-500 block">
                À partir de
              </span>
              <span className="text-xl font-bold text-neutral-900 dark:text-white tabular-nums">
                {minPrice} $
              </span>
              <span className="ml-2 text-xs text-neutral-500 tabular-nums">
                {formatFc(minPrice)}
              </span>
            </div>

            {maxSavingsUsd > 0 && (
              <div className="text-right">
                <span className="text-[11px] text-neutral-500 block">
                  Économie max
                </span>
                <span className="text-xs font-semibold text-[#2D5A27] tabular-nums">
                  −{maxSavingsUsd} $ ({formatFc(maxSavingsUsd)})
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Colonne droite : 3 offres classées du moins cher au plus cher */}
        <div className="lg:col-span-8 flex flex-col gap-3">
          {sortedOffers.map((offer, index) => {
            const isCheapest = index === 0;
            const diffUsd = offer.priceUsd - minPrice;

            return (
              <div
                key={`${activeProduct.id}-${offer.sellerId}-${index}`}
                className={`bg-white dark:bg-[#141414] border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                  isCheapest
                    ? "border-[#2D5A27]"
                    : "border-black/10 dark:border-white/10 hover:border-neutral-300 dark:hover:border-white/25"
                }`}
              >
                {/* Infos boutique */}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/sellers/${offer.sellerId}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-900 dark:text-white hover:text-[#E67E22] transition-colors"
                    >
                      <Store className="w-3.5 h-3.5 text-neutral-400 shrink-0" strokeWidth={1.75} />
                      <span>{offer.sellerName}</span>
                    </Link>

                    {offer.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2D5A27]">
                        <BadgeCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Vérifié</span>
                      </span>
                    )}

                    {isCheapest && (
                      <span className="px-2 py-0.5 bg-[#2D5A27]/10 text-[#2D5A27] text-[11px] font-semibold">
                        Meilleur prix
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-neutral-400 shrink-0" strokeWidth={1.75} />
                      {offer.neighborhood}
                    </span>
                    <span className="text-neutral-300 dark:text-neutral-700">•</span>
                    <span>{offer.deliveryInfo}</span>
                    <span className="text-neutral-300 dark:text-neutral-700">•</span>
                    <span className="tabular-nums">{offer.stockLabel}</span>
                  </div>
                </div>

                {/* Prix & Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-black/5 dark:border-white/5">
                  <div className="sm:text-right">
                    <div className="flex items-baseline gap-2 sm:justify-end">
                      <span className="text-lg font-bold text-neutral-900 dark:text-white tabular-nums">
                        {offer.priceUsd} $
                      </span>
                      {diffUsd > 0 && (
                        <span className="text-[11px] font-medium text-neutral-400 tabular-nums">
                          +{diffUsd} $
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-neutral-500 tabular-nums block">
                      {formatFc(offer.priceUsd)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddOffer(offer)}
                      className="inline-flex min-h-11 items-center gap-1.5 px-3.5 py-2 bg-[#E67E22] hover:bg-[#d36e1b] text-white text-xs font-semibold transition-colors active:scale-[0.99] whitespace-nowrap"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Ajouter</span>
                    </button>

                    <Link
                      href={`/sellers/${offer.sellerId}`}
                      className="inline-flex min-h-11 items-center px-3 py-2 border border-black/15 dark:border-white/15 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:border-neutral-400 transition-colors whitespace-nowrap"
                    >
                      Boutique
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
