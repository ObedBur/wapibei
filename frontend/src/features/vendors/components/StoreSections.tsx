'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Flame, 
  Smartphone, 
  Sun, 
  Wrench, 
  Check, 
  ShoppingBag, 
  Star, 
  ArrowRight, 
  MessageCircle, 
  ShieldCheck, 
  Bike, 
  Search,
  Clock,
  MapPin,
  ExternalLink,
  Circle
} from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '@/features/cart/context/CartContext';

interface ProductItem {
  id: string;
  name: string;
  category: 'smartphones' | 'solar' | 'accessories' | 'deals';
  priceUsd: number;
  originalPriceUsd?: number;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  specs: string;
  badge?: string;
  warranty?: string;
}

const PRODUCTS: ProductItem[] = [
  // ── VENTES FLASH / DEALS ───────────────────────────────────────
  {
    id: 'prod-flash-1',
    name: 'Tecno Spark 20 Pro (256Go ROM / 8Go RAM, 108MP)',
    category: 'deals',
    priceUsd: 125,
    originalPriceUsd: 145,
    inStock: true,
    stockCount: 4,
    rating: 4.9,
    reviewsCount: 84,
    imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80',
    specs: 'Écran 120Hz • 5000mAh 33W Fast Charge • Vert Émeraude',
    badge: '−14%',
    warranty: 'Garantie 12M Carlcare',
  },
  {
    id: 'prod-flash-2',
    name: 'Kit Panneau Solaire Monocristallin 350W Haute Efficacité',
    category: 'deals',
    priceUsd: 110,
    originalPriceUsd: 135,
    inStock: true,
    stockCount: 8,
    rating: 4.8,
    reviewsCount: 42,
    imageUrl: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80',
    specs: 'Cellules Grade A • Résistant aux intempéries • Anti-délestage',
    badge: '−19%',
    warranty: 'Garantie constructeur 5 ans',
  },
  {
    id: 'prod-flash-3',
    name: 'Écouteurs Sans Fil Oraimo FreePods 4 Active Noise Cancelling',
    category: 'deals',
    priceUsd: 22,
    originalPriceUsd: 28,
    inStock: true,
    stockCount: 15,
    rating: 4.7,
    reviewsCount: 63,
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    specs: 'Autonomie 35h • Réduction active du bruit • 100% Original',
    badge: '−21%',
    warranty: 'Garantie 12 mois Oraimo',
  },

  // ── SMARTPHONES & TÉLÉPHONIE ──────────────────────────────────
  {
    id: 'prod-phone-1',
    name: 'Samsung Galaxy A15 (128GB, 4G Dual SIM)',
    category: 'smartphones',
    priceUsd: 145,
    originalPriceUsd: 160,
    inStock: true,
    stockCount: 6,
    rating: 4.9,
    reviewsCount: 51,
    imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80',
    specs: 'Écran Super AMOLED 90Hz • 50 MP Triple Caméra • Bleu Nuit',
    warranty: 'Neuf Scellé • Garantie 24M',
  },
  {
    id: 'prod-phone-2',
    name: 'Infinix Hot 40 Pro (256GB / 8GB RAM + 8GB Virtuel)',
    category: 'smartphones',
    priceUsd: 135,
    inStock: true,
    stockCount: 9,
    rating: 4.8,
    reviewsCount: 39,
    imageUrl: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=600&q=80',
    specs: 'Processeur Helio G99 Gaming • Charge rapide 33W',
    warranty: 'Garantie officielle Carlcare',
  },
  {
    id: 'prod-phone-3',
    name: 'Tecno Camon 30 (256Go / 8Go RAM, Caméra Portrait 50MP)',
    category: 'smartphones',
    priceUsd: 195,
    originalPriceUsd: 215,
    inStock: true,
    stockCount: 3,
    rating: 4.9,
    reviewsCount: 28,
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    specs: 'Design ultra-fin cuir texturé • Stabilisation optique OIS',
    warranty: 'Garantie 13 mois',
  },
  {
    id: 'prod-phone-4',
    name: 'iPhone 13 (128GB) Reconditionné État Neuf Certifié',
    category: 'smartphones',
    priceUsd: 390,
    originalPriceUsd: 430,
    inStock: true,
    stockCount: 2,
    rating: 4.9,
    reviewsCount: 45,
    imageUrl: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80',
    specs: 'Batterie 95%+ • Puce A15 Bionic • Débloqué tout opérateur',
    warranty: 'Garantie échange 6 mois',
  },

  // ── ÉNERGIE SOLAIRE & ONDULEURS ───────────────────────────────
  {
    id: 'prod-solar-1',
    name: 'Batterie Gel Solaire Cycle Profond 150Ah 12V Spécial Goma',
    category: 'solar',
    priceUsd: 190,
    inStock: true,
    stockCount: 12,
    rating: 4.8,
    reviewsCount: 33,
    imageUrl: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=600&q=80',
    specs: '12V / 150Ah • Durée de vie 8 ans • Sans entretien • Conçu délestages',
    warranty: 'Garantie 2 ans remplacement',
  },
  {
    id: 'prod-solar-2',
    name: 'Onduleur Hybride Solaire Pure Sinus 3kVA 24V MPPT 60A',
    category: 'solar',
    priceUsd: 320,
    originalPriceUsd: 360,
    inStock: true,
    stockCount: 4,
    rating: 4.9,
    reviewsCount: 19,
    imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80',
    specs: 'Chargeur intégré 24V • Compatible groupe électrogène • Écran LCD',
    warranty: 'Garantie 2 ans & SAV local',
  },
  {
    id: 'prod-solar-3',
    name: 'Kit Solaire Domestique Autonome (Panneau 50W + 4 Lampes + Radio)',
    category: 'solar',
    priceUsd: 45,
    inStock: true,
    stockCount: 18,
    rating: 4.7,
    reviewsCount: 77,
    imageUrl: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80',
    specs: 'Éclairage 12h d autonomie • Sorties USB recharge téléphone',
    warranty: 'Garantie 12 mois',
  },

  // ── ACCESSOIRES & AUDIO ───────────────────────────────────────
  {
    id: 'prod-acc-1',
    name: 'Power Bank Oraimo Toast 10 Flash 20000mAh 22.5W',
    category: 'accessories',
    priceUsd: 19,
    inStock: true,
    stockCount: 25,
    rating: 4.9,
    reviewsCount: 94,
    imageUrl: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80',
    specs: 'Recharge ultra-rapide Type-C PD 3.0 • Double sortie USB',
    warranty: '100% Original Oraimo',
  },
  {
    id: 'prod-acc-2',
    name: 'Chargeur Rapide Samsung 25W USB-C Super Fast Charging',
    category: 'accessories',
    priceUsd: 12,
    inStock: true,
    stockCount: 30,
    rating: 4.8,
    reviewsCount: 58,
    imageUrl: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
    specs: 'Original Samsung avec câble Type-C vers Type-C inclus',
    warranty: 'Garantie 6 mois',
  },
];

interface ServiceItem {
  id: string;
  title: string;
  price: string;
  description: string;
  delay: string;
  features: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: 'serv-1',
    title: 'Installation Solaire à Domicile & Bureau',
    price: 'À partir de 25 $ (devis gratuit)',
    description: 'Déplacement d un technicien certifié Kivu Tech pour dimensionner et installer vos panneaux, onduleurs et batteries dans tout Goma.',
    delay: 'Intervention sous 24h',
    features: [
      'Dimensionnement précis selon vos besoins (lampes, TV, congélateur)',
      'Câblage sécurisé et protections anti-surtension',
      'Mise en service et test de charge complet',
      'Assistance technique locale 7j/7',
    ],
  },
  {
    id: 'serv-2',
    title: 'Diagnostic & Réparation Express Smartphones',
    price: 'Devis immédiat au comptoir',
    description: 'Remplacement d écran d origine, changement de batterie, réparation connecteur de charge et déblocage logiciel officiel.',
    delay: 'Prêt en 45 min à 2h',
    features: [
      'Pièces certifiées d origine Carlcare & constructeurs',
      'Techniciens formés sur place à la Galerie Horizon',
      'Garantie de 3 mois sur toute réparation effectuée',
      'Appareil de prêt disponible si immobilisation longue',
    ],
  },
  {
    id: 'serv-3',
    title: 'Livraison Motard Express Sécurisée (WapiSafe)',
    price: '2 $ forfait unique Goma',
    description: 'Un motard coursier vérifié vous apporte votre colis scellé à domicile ou au bureau. Vous testez l appareil avant que le paiement soit validé.',
    delay: 'Livré en moins de 90 min',
    features: [
      'Couverture complète : Birere, Av. Commerciale, Katindo, Himbi, Kyeshero',
      'Colis scellé avec facture physique de la boutique',
      'Inspection et test en main propre avant confirmation',
      'Paiement M-Pesa ou Cash à l arrivée du motard',
    ],
  },
];

export interface StoreSectionsProps {
  showToolbar?: boolean;
  storeName?: string;
  address?: string;
  whatsappNumber?: string;
}

interface ProductStoreCardProps {
  product: ProductItem;
  usdToFc: (usd: number) => string;
  onAddToCart: (product: ProductItem) => void;
  showQuoteLink?: boolean;
  imageFit?: 'contain' | 'cover';
  storeName?: string;
  whatsappNumber?: string;
}

/** Carte produit unifiée pour toutes les sections de la vitrine */
const ProductStoreCard: React.FC<ProductStoreCardProps> = ({
  product,
  usdToFc,
  onAddToCart,
  showQuoteLink = false,
  imageFit = 'contain',
  storeName = 'Kivu Tech',
  whatsappNumber = '243990000000',
}) => (
  <div className="bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 flex flex-col justify-between hover:border-[#E67E22]/50 transition-colors">
    <div>
      <div className="relative w-full h-44 bg-neutral-50 dark:bg-neutral-900 mb-3 overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className={imageFit === 'cover' ? 'object-cover' : 'object-contain p-2'}
        />
        {product.badge && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-neutral-900/80 text-white text-[10px] font-medium tabular-nums">
            {product.badge}
          </span>
        )}
      </div>

      <div className="space-y-1 mb-3">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
            <span className="tabular-nums">{product.rating}</span>
            <span className="text-neutral-400 font-normal">({product.reviewsCount})</span>
          </span>
          {product.warranty && (
            <span className="text-[10px] font-medium text-[#2D5A27] truncate">
              {product.warranty}
            </span>
          )}
        </div>
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-white line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">
          {product.specs}
        </p>
      </div>
    </div>

    <div className="pt-3 border-t border-black/5 dark:border-white/5">
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-neutral-900 dark:text-white tabular-nums">
              {product.priceUsd} $
            </span>
            {product.originalPriceUsd && (
              <span className="text-xs text-neutral-400 line-through tabular-nums">
                {product.originalPriceUsd} $
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium text-neutral-500 tabular-nums">
            {usdToFc(product.priceUsd)}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#2D5A27] tabular-nums">
          <Circle className="w-2 h-2 fill-[#2D5A27] text-[#2D5A27]" />
          {product.stockCount} en stock
        </span>
      </div>

      <div className={showQuoteLink ? 'flex items-center gap-2' : ''}>
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className={`${showQuoteLink ? 'flex-1' : 'w-full'} flex items-center justify-center gap-2 py-2.5 px-3 bg-[#E67E22] hover:bg-[#d36e1b] text-white text-xs font-semibold transition-colors active:scale-[0.99]`}
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
          <span>Ajouter au panier</span>
        </button>

        {showQuoteLink && (
          <Link
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Bonjour ${storeName}, je souhaite un devis pour : ${product.name}`)}`}
            target="_blank"
            className="py-2.5 px-3 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap"
          >
            Devis
          </Link>
        )}
      </div>
    </div>
  </div>
);

export const StoreSections: React.FC<StoreSectionsProps> = ({
  showToolbar = false,
  storeName = 'Kivu Tech',
  address = 'Galerie Horizon, Rez-de-chaussée, Porte 12 • Avenue Commerciale, Birere, Goma.',
  whatsappNumber = '243990000000',
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'deals' | 'services'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { addItem } = useCart();

  const handleAddToCart = (product: ProductItem) => {
    // Adapter vers le format Cart
    addItem({
      id: product.id,
      name: product.name,
      price: product.priceUsd,
      image: product.imageUrl,
      description: product.specs,
      location: 'Galerie Horizon, Goma',
      city: 'Goma',
      country: 'RDC',
      categoryId: product.category,
      updatedAt: new Date().toISOString(),
      user: {
        id: 'kivu-tech',
        boutiqueName: 'Kivu Tech',
        isVerified: true,
      },
    }, 1);
    toast.success(`${product.name} ajouté au panier !`);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchesSearch = (p: ProductItem) =>
    normalizedQuery === '' ||
    p.name.toLowerCase().includes(normalizedQuery) ||
    p.specs.toLowerCase().includes(normalizedQuery);

  const dealProducts = PRODUCTS.filter((p) => p.category === 'deals' && matchesSearch(p));
  const smartphoneProducts = PRODUCTS.filter((p) => p.category === 'smartphones' && matchesSearch(p));
  const solarProducts = PRODUCTS.filter((p) => p.category === 'solar' && matchesSearch(p));

  const usdToFc = (usd: number) => {
    return (usd * 2800).toLocaleString('fr-FR') + ' FC';
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-20">
      
      {/* ── BARRE DE FILTRE BOUTIQUE (affichée uniquement en mode fiche boutique autonome) ── */}
      {showToolbar && (
        <div className="bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-2.5 sm:p-3 mb-8 sticky top-28 z-20 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'all'
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5'
                }`}
              >
                Tout voir ({PRODUCTS.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('deals')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'deals'
                    ? 'bg-[#E67E22] text-white'
                    : 'text-[#E67E22] hover:bg-[#E67E22]/10'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Ventes Flash ({PRODUCTS.filter(p => p.category === 'deals').length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('services')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'services'
                    ? 'bg-[#2D5A27] text-white'
                    : 'text-[#2D5A27] hover:bg-[#2D5A27]/10'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Services & Devis ({SERVICES.length})</span>
              </button>
            </div>

            {/* Recherche dans la boutique */}
            <div className="relative min-w-[220px] sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher dans la vitrine..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:border-neutral-400 text-neutral-900 dark:text-white placeholder:text-neutral-400"
              />
            </div>
          </div>
        </div>
      )}

      {/* ── CONTENU DES SECTIONS ──────────────────────────────────────── */}

      {/* SECTION 1 : VENTES FLASH (SI ACTIF OU TOUT) */}
      {(activeTab === 'all' || activeTab === 'deals') && dealProducts.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5 border-b border-black/8 dark:border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#E67E22]/10 flex items-center justify-center text-[#E67E22]">
                <Flame className="w-4 h-4" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight">
                Ventes Flash — {storeName}
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-500">Taux local : 1 $ = 2 800 FC</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {dealProducts.map((product) => (
              <ProductStoreCard
                key={product.id}
                product={product}
                usdToFc={usdToFc}
                onAddToCart={handleAddToCart}
                storeName={storeName}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2 : SMARTPHONES & TÉLÉPHONIE */}
      {activeTab === 'all' && smartphoneProducts.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5 border-b border-black/8 dark:border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-500/10 flex items-center justify-center text-blue-600">
                <Smartphone className="w-4 h-4" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight">
                Smartphones & Téléphonie (Garantie Carlcare)
              </h2>
            </div>
            <Link 
              href="/products?category=1" 
              className="text-xs font-semibold text-[#E67E22] hover:underline inline-flex items-center gap-1"
            >
              Voir tout le catalogue <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {smartphoneProducts.map((product) => (
              <ProductStoreCard
                key={product.id}
                product={product}
                usdToFc={usdToFc}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3 : SOLAIRE & ÉNERGIE */}
      {activeTab === 'all' && solarProducts.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5 border-b border-black/8 dark:border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-amber-500/10 flex items-center justify-center text-amber-600">
                <Sun className="w-4 h-4" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight">
                Solaire & Anti-Délestage
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <Check className="w-3.5 h-3.5" strokeWidth={2} />
              Installation à Goma
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {solarProducts.map((product) => (
              <ProductStoreCard
                key={product.id}
                product={product}
                usdToFc={usdToFc}
                onAddToCart={handleAddToCart}
                showQuoteLink
                imageFit="cover"
                storeName={storeName}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4 : SERVICES TECHNIQUES & INSTALLATIONS À GOMA */}
      {(activeTab === 'all' || activeTab === 'services') && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5 border-b border-black/8 dark:border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-emerald-500/10 flex items-center justify-center text-[#2D5A27]">
                <Wrench className="w-4 h-4" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white tracking-tight">
                Services & Installations à Goma
              </h2>
            </div>
            <span className="text-xs text-neutral-500">Comptoir Galerie Horizon</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SERVICES.map((serv) => (
              <div
                key={serv.id}
                className="bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-xs font-bold text-[#2D5A27]">{serv.price}</span>
                    <span className="text-[11px] text-neutral-400 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {serv.delay}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-2 leading-snug">
                    {serv.title}
                  </h3>

                  <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                    {serv.description}
                  </p>

                  <ul className="space-y-2 mb-6 border-t border-black/5 dark:border-white/5 pt-3">
                    {serv.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                        <Check className="w-3.5 h-3.5 text-[#2D5A27] shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Bonjour ${storeName}, je souhaite réserver le service : ${serv.title}`)}`}
                  target="_blank"
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-neutral-900 hover:bg-black text-white dark:bg-white dark:text-neutral-900 text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Réserver ce service</span>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 5 : RÉASSURANCE ET LOCALISATION GOMA */}
      <section className="bg-neutral-900 text-white p-6 sm:p-8 border border-black/10 dark:border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-[11px] font-medium text-amber-400/80 block mb-1">
              Commerce local de confiance
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 tracking-tight">
              Pourquoi acheter chez {storeName} ?
            </h2>
            <div className="space-y-3 text-xs text-neutral-300">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#E67E22] shrink-0 mt-0.5" />
                <p><strong className="text-white">Paiement WapiSafe Sécurisé :</strong> Vos fonds restent bloqués jusqu à ce que vous testiez l appareil en main propre.</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Bike className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p><strong className="text-white">Motards vérifiés à Goma :</strong> Livraison rapide sous 90 min à Birere, Av. Commerciale, Himbi, Katindo et Kyeshero.</p>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p><strong className="text-white">Magasin réel avec pignon sur rue :</strong> {address}. Vous pouvez récupérer vos articles sur place sans frais.</p>
              </div>
            </div>
          </div>

          <div className="bg-neutral-800/80 p-5 border border-white/10 text-xs">
            <h3 className="font-bold text-sm text-white mb-2">Horaires & Retrait au Comptoir</h3>
            <p className="text-neutral-400 mb-3">
              {address}
            </p>
            <div className="space-y-1.5 text-neutral-300 font-mono text-[11px] mb-4">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span>Lundi – Vendredi :</span>
                <span className="text-white">08h00 – 18h30</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span>Samedi :</span>
                <span className="text-white">08h30 – 17h00</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Dimanche :</span>
                <span className="text-amber-400">Fermé (Commandes en ligne actives)</span>
              </div>
            </div>
            <Link
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 text-[#E67E22] hover:underline font-semibold"
            >
              <span>Contacter le gérant {storeName}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default StoreSections;
