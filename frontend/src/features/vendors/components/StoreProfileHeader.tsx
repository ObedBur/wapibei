'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  BadgeCheck, 
  MapPin, 
  Store, 
  ShieldCheck, 
  MessageCircle, 
  Heart, 
  Phone, 
  Star, 
  Zap, 
  ShoppingBag, 
  Bike, 
  Banknote,
  Check,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export interface StoreSlide {
  url: string;
  title?: string;
}

export interface StoreProfileHeaderProps {
  id?: string;
  name?: string;
  category?: string;
  logoText?: string;
  avatarUrl?: string;
  slides?: StoreSlide[];
  coverImageUrl?: string;
  partnerId?: string;
  address?: string;
  verified?: boolean;
  memberSince?: string;
  badgeLabel?: string;
  rating?: number;
  reviewsCount?: number;
  responseRate?: number;
  responseTime?: string;
  salesCount?: string;
  warrantyLabel?: string;
  phone?: string;
  whatsappNumber?: string;
  followersCount?: number;
  isFollowed?: boolean;
  fullWidth?: boolean;
  compactSpacing?: boolean;
  onFollowToggle?: () => void;
}

const DEFAULT_SLIDES: StoreSlide[] = [
  {
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2000&q=80',
    title: 'Comptoir de vente & Service client Kivu Tech',
  },
  {
    url: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=2000&q=80',
    title: 'Rayon Systèmes Solaires & Onduleurs Hybrides',
  },
  {
    url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=80',
    title: 'Équipe technique & Diagnostic matériel',
  },
  {
    url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=2000&q=80',
    title: 'Composants électroniques, Accessoires & Batteries',
  },
  {
    url: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=2000&q=80',
    title: 'Showroom Smartphones neufs scellés & Objets connectés',
  },
];

export const StoreProfileHeader: React.FC<StoreProfileHeaderProps> = ({
  id = 'KT-GOM-042',
  name = 'Kivu Tech — Électronique & Énergie Solaire',
  logoText = 'KT',
  avatarUrl,
  slides = DEFAULT_SLIDES,
  coverImageUrl,
  partnerId = 'KT-GOM-042',
  address = 'Galerie Horizon, Rez-de-chaussée, Porte 12 • Avenue Commerciale, Birere, Goma',
  verified = true,
  memberSince = '2021',
  badgeLabel = 'Top Vendeur Av. Commerciale',
  rating = 4.9,
  reviewsCount = 142,
  responseRate = 98,
  responseTime = '< 10 min',
  salesCount = '1 450+',
  warrantyLabel = 'Garantie Carlcare & SAV',
  phone = '+243990000000',
  whatsappNumber = '+243 99X XXX XXX',
  followersCount = 1800,
  isFollowed: initialFollowed = false,
  fullWidth = true,
  compactSpacing = false,
  onFollowToggle,
}) => {
  const [isFollowed, setIsFollowed] = useState(initialFollowed);
  const [followers, setFollowers] = useState(followersCount);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Construction de la liste des slides (garantit au minimum 5 images)
  const activeSlides = slides && slides.length >= 5 
    ? slides 
    : (coverImageUrl ? [{ url: coverImageUrl, title: name }, ...DEFAULT_SLIDES.slice(1)] : DEFAULT_SLIDES);

  // Défilement automatique toutes les 5 secondes
  useEffect(() => {
    if (isPaused || activeSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, activeSlides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
  };

  const handleFollowClick = () => {
    setIsFollowed((prev) => !prev);
    setFollowers((prev) => (isFollowed ? prev - 1 : prev + 1));
    if (onFollowToggle) onFollowToggle();
  };

  const whatsappCleanNumber = (phone || '').replace(/[^0-9]/g, '') || '243990000000';
  const whatsappUrl = `https://wa.me/${whatsappCleanNumber}?text=${encodeURIComponent(
    `Bonjour ${name}, j'ai vu votre boutique sur WapiBei et je souhaite avoir des renseignements.`
  )}`;

  return (
    <div className="w-full flex flex-col flex-1">
      {/* ── BANNIÈRE SLIDER IMMERSIVE (5 IMAGES MINIMUM) ───────────── */}
      <div
        className="relative w-full h-[280px] min-[380px]:h-72 sm:h-96 md:h-[440px] lg:h-[480px] overflow-hidden bg-neutral-900 select-none group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slides avec transition en fondu */}
        {activeSlides.map((slide, index) => (
          <div
            key={slide.url + index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.url}
              alt={slide.title || `Photo boutique ${index + 1}`}
              fill
              priority={index === 0}
              className="object-cover object-center brightness-90 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25" />
          </div>
        ))}

        {/* Flèches de navigation manuelle du slider */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Image précédente"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 hover:bg-black/75 text-white/90 backdrop-blur-md border border-white/10 transition-all opacity-100 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 focus-visible:outline-none"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Image suivante"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 hover:bg-black/75 text-white/90 backdrop-blur-md border border-white/10 transition-all opacity-100 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 focus-visible:outline-none"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2} />
        </button>

        {/* Badges en haut à droite */}
        <div className="absolute left-3 right-3 top-3 z-20 flex flex-wrap items-center justify-end gap-2 sm:left-auto sm:right-8 sm:top-6">
          <div className="inline-flex max-w-full items-center gap-1.5 border border-white/20 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#2D5A27] shadow-sm dark:bg-[#111]/90 sm:px-3 sm:text-xs">
            <ShieldCheck className="w-4 h-4 text-[#2D5A27]" strokeWidth={2} />
            <span className="truncate">Boutique Partenaire Agréée</span>
          </div>

          <div className="hidden items-center border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-mono font-medium text-white/90 shadow-sm sm:inline-flex">
            ID: {partnerId}
          </div>
        </div>

        {/* Pagination du slider (5 indicateurs cliquables en bas) */}
        <div className="absolute bottom-28 sm:bottom-36 md:bottom-40 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {activeSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Aller à la photo ${index + 1}`}
              className={`h-1.5 transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-white'
                  : 'w-3 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Compteur photo discret (ex: 2/5) */}
        <div className="absolute bottom-28 sm:bottom-36 md:bottom-40 right-4 sm:right-8 z-20 px-2.5 py-1 bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/90">
          <span className="tabular-nums">{currentSlide + 1}</span> / <span className="tabular-nums">{activeSlides.length}</span>
        </div>
      </div>

      {/* ── CARTE D'INFOS DU VENDEUR (SANS BORDER RADIUS) ──────────── */}
      <div className={`w-full max-w-6xl mx-auto -mt-24 sm:-mt-32 md:-mt-36 relative z-30 px-3 sm:px-6 flex-1 ${compactSpacing ? 'pb-8 sm:pb-10' : 'pb-12 sm:pb-16'}`}>
        <div className="bg-white dark:bg-[#141414] rounded-none border border-black/10 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-4 min-[380px]:p-5 sm:p-7">
          
          {/* Ligne principale épurée : Identité vs Action */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            
            {/* Gauche : Logo + Titre + Localisation & Note */}
            <div className="flex min-w-0 items-center gap-3 sm:gap-5">
              {/* Logo de la boutique (Sans border-radius) */}
              <div className="shrink-0 relative">
                {avatarUrl ? (
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-none overflow-hidden border border-black/8 dark:border-white/10 shadow-sm relative">
                    <Image
                      src={avatarUrl}
                      alt={name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-none bg-[#2D5A27] text-white flex flex-col items-center justify-center shrink-0 shadow-sm border border-white/10 select-none">
                    <Zap className="w-5 h-5 text-emerald-300 mb-0.5" strokeWidth={2.5} />
                    <span className="text-base sm:text-lg font-semibold leading-none">
                      {logoText}
                    </span>
                  </div>
                )}
              </div>

              {/* Infos textuelles calmes */}
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="break-words text-lg font-bold leading-snug tracking-tight text-neutral-900 dark:text-white min-[380px]:text-xl sm:text-2xl">
                    {name}
                  </h1>
                  {verified && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-none bg-[#2D5A27]/10 text-[#2D5A27] text-[11px] font-semibold border border-[#2D5A27]/20">
                      <Check className="w-3 h-3 text-[#2D5A27]" strokeWidth={2.5} />
                      Vérifié
                    </span>
                  )}
                </div>

                {/* Localisation, Note & Avis sur une seule ligne fluide */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                  <div className="flex items-center gap-1 font-semibold text-neutral-800 dark:text-neutral-200">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="tabular-nums">{rating.toFixed(1)}</span>
                    <span className="text-neutral-400 font-normal">({reviewsCount} avis)</span>
                  </div>
                  <span className="text-neutral-300 dark:text-neutral-600 hidden sm:inline">•</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" strokeWidth={1.75} />
                    <span>{address}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Droite : 2 boutons essentiels sans border-radius */}
            <div className="flex w-full shrink-0 items-center gap-2.5 md:w-auto">
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-none bg-[#2D5A27] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#23471f] active:scale-[0.98] sm:flex-none sm:px-5 sm:text-sm"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2} />
                <span>WhatsApp</span>
              </Link>

              <button
                type="button"
                onClick={handleFollowClick}
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-none text-xs font-semibold border transition-colors active:scale-[0.98] ${
                  isFollowed
                    ? 'bg-[#E67E22]/10 text-[#E67E22] border-[#E67E22]/30'
                    : 'bg-neutral-50 dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 text-neutral-700 dark:text-neutral-200 border-neutral-200/80 dark:border-white/10'
                }`}
                title="Suivre la boutique"
              >
                <Heart
                  className={`w-4 h-4 ${isFollowed ? 'fill-[#E67E22] text-[#E67E22]' : 'text-neutral-500'}`}
                  strokeWidth={1.75}
                />
                <span className="hidden sm:inline">{isFollowed ? 'Abonné' : 'Suivre'}</span>
              </button>

              <a
                href={`tel:${phone}`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-none border border-neutral-200/80 bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 active:scale-[0.98] dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-white/10"
                title="Appeler le comptoir"
              >
                <Phone className="w-4 h-4 text-neutral-600 dark:text-neutral-300" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* ── LIGNE DE RÉASSURANCE DISCRÈTE (1 SEULE LIGNE LISIBLE) ───── */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5 pt-4 border-t border-black/5 dark:border-white/5 text-xs text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-1.5">
              <Store className="w-3.5 h-3.5 text-[#2D5A27]" strokeWidth={1.75} />
              <span>Retrait en magasin gratuit (30 min)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bike className="w-3.5 h-3.5 text-[#E67E22]" strokeWidth={1.75} />
              <span>Livraison motard express Goma</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Banknote className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.75} />
              <span>Paiement M-Pesa • Airtel Money • Cash</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StoreProfileHeader;

