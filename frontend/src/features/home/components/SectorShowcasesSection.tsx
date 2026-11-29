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

interface SectorProduct {
  id: string;
  name: string;
  priceUsd: number;
  originalPriceUsd?: number;
  discountLabel?: string;
  imageUrl: string;
  sellerId: string;
  sellerName: string;
  neighborhood: string;
  verified: boolean;
}

interface SectorShowcase {
  categoryId: number;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  products: SectorProduct[];
}

const FX_RATE_FC = 2800;

const formatFc = (usd: number) =>
  `${(usd * FX_RATE_FC).toLocaleString("fr-FR")} FC`;

const SECTOR_SHOWCASES: SectorShowcase[] = [
  {
    categoryId: 1,
    title: "Électronique",
    subtitle: "Téléphones, télévisions, accessoires",
    icon: Smartphone,
    products: [
      {
        id: "sec-elec-1",
        name: "Tecno Spark 20 Pro 256Go / 8Go RAM",
        priceUsd: 125,
        originalPriceUsd: 145,
        discountLabel: "−14%",
        imageUrl:
          "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-elec-2",
        name: "Samsung Galaxy A15 128Go Dual SIM",
        priceUsd: 145,
        originalPriceUsd: 160,
        discountLabel: "−9%",
        imageUrl:
          "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-elec-3",
        name: "Écouteurs Oraimo FreePods 4 ANC",
        priceUsd: 22,
        originalPriceUsd: 28,
        discountLabel: "−21%",
        imageUrl:
          "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
        sellerId: "1",
        sellerName: "Goma Mobile Hub",
        neighborhood: "Centre-Ville",
        verified: true,
      },
      {
        id: "sec-elec-4",
        name: "Smart TV LED 43\" Full HD HDMI/USB",
        priceUsd: 240,
        imageUrl:
          "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80",
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-elec-5",
        name: "Chargeur Rapide Samsung 25W USB-C",
        priceUsd: 12,
        imageUrl:
          "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
        sellerId: "1",
        sellerName: "Goma Mobile Hub",
        neighborhood: "Centre-Ville",
        verified: true,
      },
    ],
  },
  {
    categoryId: 2,
    title: "Énergie",
    subtitle: "Panneaux solaires, batteries, onduleurs",
    icon: Sun,
    products: [
      {
        id: "sec-ener-1",
        name: "Kit Panneau Solaire Monocristallin 350W",
        priceUsd: 110,
        originalPriceUsd: 135,
        discountLabel: "−19%",
        imageUrl:
          "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80",
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-ener-2",
        name: "Batterie Gel Solaire 150Ah 12V Cycle Profond",
        priceUsd: 190,
        imageUrl:
          "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=600&q=80",
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-ener-3",
        name: "Onduleur Hybride Pure Sinus 3kVA MPPT",
        priceUsd: 320,
        originalPriceUsd: 360,
        discountLabel: "−11%",
        imageUrl:
          "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80",
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-ener-4",
        name: "Kit Solaire Domestique 50W + 4 Lampes LED",
        priceUsd: 45,
        imageUrl:
          "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80",
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-ener-5",
        name: "Power Bank Oraimo 20000mAh Charge 22.5W",
        priceUsd: 19,
        imageUrl:
          "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
        sellerId: "1",
        sellerName: "Goma Mobile Hub",
        neighborhood: "Centre-Ville",
        verified: true,
      },
    ],
  },
  {
    categoryId: 3,
    title: "Alimentation",
    subtitle: "Vivres, boissons, épicerie",
    icon: Utensils,
    products: [
      {
        id: "sec-alim-1",
        name: "Sac de Riz Basmati Long Grain — 25 kg",
        priceUsd: 34,
        originalPriceUsd: 41,
        discountLabel: "−17%",
        imageUrl:
          "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
        sellerId: "3",
        sellerName: "Ets Maman Sifa",
        neighborhood: "Virunga",
        verified: true,
      },
      {
        id: "sec-alim-2",
        name: "Panier Légumes & Vivres Frais du Kivu",
        priceUsd: 18,
        imageUrl:
          "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
        sellerId: "3",
        sellerName: "Ets Maman Sifa",
        neighborhood: "Virunga",
        verified: true,
      },
      {
        id: "sec-alim-3",
        name: "Bidon Huile Végétale Raffinée 5 Litres",
        priceUsd: 11,
        imageUrl:
          "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
        sellerId: "3",
        sellerName: "Ets Maman Sifa",
        neighborhood: "Virunga",
        verified: true,
      },
      {
        id: "sec-alim-4",
        name: "Café Arabica Pur du Nord-Kivu — 1 kg",
        priceUsd: 9,
        imageUrl:
          "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80",
        sellerId: "3",
        sellerName: "Ets Maman Sifa",
        neighborhood: "Virunga",
        verified: true,
      },
      {
        id: "sec-alim-5",
        name: "Pack Épicerie Familiale Essentielle",
        priceUsd: 26,
        originalPriceUsd: 30,
        discountLabel: "−13%",
        imageUrl:
          "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&w=600&q=80",
        sellerId: "3",
        sellerName: "Ets Maman Sifa",
        neighborhood: "Virunga",
        verified: true,
      },
    ],
  },
  {
    categoryId: 4,
    title: "Mode",
    subtitle: "Vêtements, chaussures, sacs",
    icon: Shirt,
    products: [
      {
        id: "sec-mode-1",
        name: "Baskets Running Légères Homme/Femme",
        priceUsd: 32,
        originalPriceUsd: 40,
        discountLabel: "−20%",
        imageUrl:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        sellerId: "4",
        sellerName: "Style Goma 243",
        neighborhood: "Katindo",
        verified: false,
      },
      {
        id: "sec-mode-2",
        name: "Chemise Coton Coupe Classique Manches Longues",
        priceUsd: 18,
        imageUrl:
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
        sellerId: "4",
        sellerName: "Style Goma 243",
        neighborhood: "Katindo",
        verified: false,
      },
      {
        id: "sec-mode-3",
        name: "Montre Classique Bracelet Cuir & Boîtier Acier",
        priceUsd: 24,
        imageUrl:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        sellerId: "4",
        sellerName: "Style Goma 243",
        neighborhood: "Katindo",
        verified: false,
      },
      {
        id: "sec-mode-4",
        name: "Sac à Dos Urbain Imperméable 20L",
        priceUsd: 21,
        imageUrl:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
        sellerId: "4",
        sellerName: "Style Goma 243",
        neighborhood: "Katindo",
        verified: false,
      },
      {
        id: "sec-mode-5",
        name: "Sac à Main Cuir Synthétique Élégant",
        priceUsd: 27,
        originalPriceUsd: 33,
        discountLabel: "−18%",
        imageUrl:
          "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
        sellerId: "4",
        sellerName: "Style Goma 243",
        neighborhood: "Katindo",
        verified: false,
      },
    ],
  },
  {
    categoryId: 5,
    title: "Maison",
    subtitle: "Meubles, décoration, cuisine",
    icon: Sofa,
    products: [
      {
        id: "sec-mais-1",
        name: "Canapé Salon 3 Places Tissu Résistant",
        priceUsd: 290,
        originalPriceUsd: 330,
        discountLabel: "−12%",
        imageUrl:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-mais-2",
        name: "Ensemble Ustensiles Cuisine Inox 7 Pièces",
        priceUsd: 38,
        imageUrl:
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80",
        sellerId: "3",
        sellerName: "Ets Maman Sifa",
        neighborhood: "Virunga",
        verified: true,
      },
      {
        id: "sec-mais-3",
        name: "Lit Double Bois Massif avec Tête Capitonnée",
        priceUsd: 220,
        imageUrl:
          "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80",
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-mais-4",
        name: "Mixeur Blender Haute Puissance Bol Verre",
        priceUsd: 42,
        originalPriceUsd: 49,
        discountLabel: "−14%",
        imageUrl:
          "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=600&q=80",
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-mais-5",
        name: "Table Basse Salon Design Bois & Métal",
        priceUsd: 85,
        imageUrl:
          "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80",
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Birere",
        verified: true,
      },
    ],
  },
  {
    categoryId: 13,
    title: "Construction",
    subtitle: "Ciment, peinture, matériaux, outils",
    icon: Hammer,
    products: [
      {
        id: "sec-cons-1",
        name: "Perceuse Visseuse Sans Fil 20V + Coffret",
        priceUsd: 68,
        originalPriceUsd: 78,
        discountLabel: "−13%",
        imageUrl:
          "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80",
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-cons-2",
        name: "Boîte à Outils Complète Chantier 64 Pièces",
        priceUsd: 54,
        imageUrl:
          "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=600&q=80",
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-cons-3",
        name: "Seau Peinture Acrylique Intérieur/Extérieur 20L",
        priceUsd: 46,
        imageUrl:
          "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80",
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-cons-4",
        name: "Meuleuse d'Angle Pro 850W Disque 115mm",
        priceUsd: 49,
        imageUrl:
          "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
        sellerId: "2",
        sellerName: "Quincaillerie Alpha",
        neighborhood: "Birere",
        verified: true,
      },
      {
        id: "sec-cons-5",
        name: "Multimètre & Testeur Électrique Chantier",
        priceUsd: 24,
        imageUrl:
          "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80",
        sellerId: "kivu-tech",
        sellerName: "Kivu Tech",
        neighborhood: "Birere",
        verified: true,
      },
    ],
  },
];

const UNIQUE_SECTOR_SHOWCASES = SECTOR_SHOWCASES.filter((sector, index, sectors) => {
  const normalizedTitle = sector.title.trim().toLocaleLowerCase("fr");
  return sectors.findIndex(
    (candidate) =>
      candidate.categoryId === sector.categoryId ||
      candidate.title.trim().toLocaleLowerCase("fr") === normalizedTitle,
  ) === index;
});

export const SectorShowcasesSection: React.FC = () => {
  const { addItem } = useCart();

  const handleAddToCart = (sector: SectorShowcase, product: SectorProduct) => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.priceUsd,
        image: product.imageUrl,
        description: `${sector.title} • ${product.sellerName} (${product.neighborhood})`,
        location: `${product.neighborhood}, Goma`,
        city: "Goma",
        country: "RDC",
        categoryId: String(sector.categoryId),
        updatedAt: new Date().toISOString(),
        user: {
          id: product.sellerId,
          boutiqueName: product.sellerName,
          isVerified: product.verified,
        },
      },
      1
    );
    toast.success(`${product.name} ajouté au panier`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 space-y-10">
      {UNIQUE_SECTOR_SHOWCASES.map((sector) => {
        const SectorIcon = sector.icon;

        return (
          <section key={sector.categoryId}>
            {/* En-tête de secteur */}
            <div className="flex items-end justify-between gap-4 mb-4 border-b border-black/8 dark:border-white/10 pb-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-neutral-200/70 dark:bg-white/10 flex items-center justify-center text-neutral-700 dark:text-neutral-200 shrink-0">
                    <SectorIcon className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight truncate">
                    {sector.title}
                  </h2>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                  {sector.subtitle}
                </p>
              </div>

              <Link
                href={`/products?category=${sector.categoryId}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#E67E22] hover:underline shrink-0"
              >
                <span>Voir tout</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            {/* Grille 5 produits par rangée sur desktop (4-5 style AliExpress) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {sector.products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-3 flex flex-col justify-between hover:border-[#E67E22]/50 transition-colors"
                >
                  <div>
                    <div className="relative w-full h-36 sm:h-40 bg-neutral-50 dark:bg-neutral-900 mb-2.5 overflow-hidden">
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      {product.discountLabel && (
                        <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-neutral-900/80 text-white text-[10px] font-medium tabular-nums">
                          {product.discountLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xs sm:text-[13px] font-semibold text-neutral-900 dark:text-white line-clamp-2 leading-snug mb-1.5">
                      {product.name}
                    </h3>

                    <Link
                      href={`/sellers/${product.sellerId}`}
                      className="inline-flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400 hover:text-[#E67E22] transition-colors max-w-full"
                    >
                      <Store className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                      <span className="truncate">{product.sellerName}</span>
                      {product.verified && (
                        <BadgeCheck
                          className="w-3 h-3 text-[#2D5A27] shrink-0"
                          strokeWidth={1.75}
                        />
                      )}
                    </Link>
                  </div>

                  <div className="pt-2.5 mt-2.5 border-t border-black/5 dark:border-white/5">
                    <div className="mb-2.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-bold text-neutral-900 dark:text-white tabular-nums">
                          {product.priceUsd} $
                        </span>
                        {product.originalPriceUsd && (
                          <span className="text-[11px] text-neutral-400 line-through tabular-nums">
                            {product.originalPriceUsd} $
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-neutral-500 tabular-nums block">
                        {formatFc(product.priceUsd)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(sector, product)}
                      className="w-full min-h-11 flex items-center justify-center gap-1.5 py-2 bg-[#E67E22] hover:bg-[#d36e1b] text-white text-xs font-semibold transition-colors active:scale-[0.99]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                      <span>Ajouter</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};
