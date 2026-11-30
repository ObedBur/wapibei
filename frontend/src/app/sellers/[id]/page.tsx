'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getSellerById, getMockSellerById, toggleFollowVendor } from '@/features/home/services/seller.service';
import { useAuth } from '@/context/AuthContext';
import { StoreProfileHeader } from '@/features/vendors/components/StoreProfileHeader';
import { StoreSections } from '@/features/vendors/components/StoreSections';

export default function SellerDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const sellerId = (Array.isArray(id) ? id[0] : id) || 'kivu-tech';
  const [sellerData, setSellerData] = useState<any>(() => getMockSellerById(sellerId));
  const [isFollowed, setIsFollowed] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchSeller = async () => {
      try {
        if (sellerId) {
          const data = await getSellerById(sellerId);
          if (mounted && data) {
            setSellerData(data);
            setIsFollowed(Boolean(data?.isFollowed));
          }
        }
      } catch (error) {
        console.error('Error fetching seller detail:', error);
      }
    };
    fetchSeller();
    return () => {
      mounted = false;
    };
  }, [sellerId]);

  const handleToggleFollow = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    const result = await toggleFollowVendor(sellerId);
    if (result) {
      setIsFollowed(result.followed);
    } else {
      setIsFollowed((prev) => !prev);
    }
  };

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
