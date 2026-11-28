'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getSellerById, toggleFollowVendor } from '@/features/home/services/seller.service';
import { useAuth } from '@/context/AuthContext';
import { StoreProfileHeader } from '@/features/vendors/components/StoreProfileHeader';
import { StoreSections } from '@/features/vendors/components/StoreSections';

export default function SellerDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [sellerData, setSellerData] = useState<any>(null);
  const [isFollowed, setIsFollowed] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchSeller = async () => {
      try {
        setIsLoading(true);
        if (id) {
          const data = await getSellerById(id as string);
          if (mounted) {
            setSellerData(data);
            setIsFollowed(Boolean(data?.isFollowed));
          }
        }
      } catch (error) {
        console.error('Error fetching seller detail:', error);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    fetchSeller();
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleToggleFollow = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    const result = await toggleFollowVendor(id as string);
    if (result) {
      setIsFollowed(result.followed);
    } else {
      setIsFollowed((prev) => !prev);
    }
  };

  if (isLoading) {
    return (
      <main className="flex flex-col flex-1 min-h-[calc(100vh-116px)] bg-neutral-100/60 dark:bg-black">
        <div className="w-full h-[300px] sm:h-[360px] bg-neutral-200 dark:bg-neutral-900" />
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 -mt-16 relative z-10">
          <div className="h-36 bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10" />
        </div>
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="h-12 bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10"
              />
            ))}
          </div>
        </div>
      </main>
    );
  }

  const displayName =
    sellerData?.boutiqueName ||
    sellerData?.fullName ||
    'Kivu Tech — Électronique & Énergie Solaire';
  const shortName = displayName.split('—')[0].trim();
  const logoText = shortName
    .split(/\s+/)
    .slice(0, 2)
    .map((w: string) => w[0]?.toUpperCase() || '')
    .join('') || 'KT';

  return (
    <main className="flex flex-col flex-1 min-h-[calc(100vh-116px)] bg-neutral-100/60 dark:bg-black">
      {/* Fil d'Ariane discret */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between text-xs">
        <Link
          href="/sellers"
          className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-[#E67E22] transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Toutes les boutiques</span>
        </Link>
        <span className="text-neutral-400 truncate max-w-[240px] sm:max-w-none">
          {shortName}
        </span>
      </div>

      {/* En-tête vendeur complet (carrousel 5 photos + fiche sans border-radius) */}
      <StoreProfileHeader
        fullWidth
        id={sellerData?.id || String(id || 'KT-GOM-042')}
        name={displayName}
        logoText={logoText}
        partnerId={`KT-GOM-${String(sellerData?.id || id || '042').slice(0, 4).toUpperCase()}`}
        address={
          sellerData?.address ||
          (sellerData?.city ? `${sellerData.city}, Goma` : 'Galerie Horizon, Rez-de-chaussée, Porte 12 • Avenue Commerciale, Birere, Goma')
        }
        verified={sellerData?.isVerified ?? true}
        rating={sellerData?.trustScore ? Number((sellerData.trustScore / 20).toFixed(1)) : 4.9}
        phone={sellerData?.phone || '+243 990 000 000'}
        whatsappNumber={sellerData?.whatsappNumber || '243990000000'}
        avatarUrl={sellerData?.avatarUrl}
        isFollowed={isFollowed}
        onFollowToggle={handleToggleFollow}
      />

      {/* Vitrine du vendeur : filtres, produits unifiés, services & horaires */}
      <StoreSections
        showToolbar
        storeName={shortName}
        address={sellerData?.address}
        whatsappNumber={sellerData?.whatsappNumber || '243990000000'}
      />
    </main>
  );
}
