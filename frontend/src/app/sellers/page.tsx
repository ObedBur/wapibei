'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getActiveSellers, Seller } from '@/features/home/services/seller.service';
import { FeaturedStoreCard } from '@/features/home/components/FeaturedStoreCard';
import { FeaturedStoreSkeleton } from '@/features/home/components/FeaturedStoreSkeleton';
import useT from '@/i18n/useT';

const SELLERS_PER_PAGE = 10;

export default function SellersPage() {
    const { t } = useT();
    const searchParams = useSearchParams();
    const [sellers, setSellers] = useState<Seller[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');

    useEffect(() => {
        const fetchSellers = async () => {
            try {
                const data = await getActiveSellers();
                setSellers(data);
            } catch (error) {
                console.error('Error fetching sellers:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSellers();
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

    const filteredSellers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return sellers;
        return sellers.filter((s) => s.boutiqueName.toLowerCase().includes(q));
    }, [sellers, searchQuery]);

    const totalPages = useMemo(
        () => Math.ceil(filteredSellers.length / SELLERS_PER_PAGE),
        [filteredSellers]
    );

    const paginatedSellers = useMemo(
        () => filteredSellers.slice(
            (currentPage - 1) * SELLERS_PER_PAGE,
            currentPage * SELLERS_PER_PAGE
        ),
        [filteredSellers, currentPage]
    );

    const goToPage = (page: number) => {
        setCurrentPage(Math.max(1, Math.min(page, totalPages)));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

  return (
    <main className="flex-1 pt-20 bg-neutral-50 dark:bg-black">
      <section className="py-10 container mx-auto max-w-7xl px-4">

        {/* Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <div className="flex items-center gap-3 mb-5">
            <Link
              href="/"
              className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-500 hover:bg-[#E67E22] hover:text-white hover:border-[#E67E22] transition-colors"
            >
              <ArrowLeft size={16} />
            </Link>
            <span className="text-xs text-neutral-500 font-medium">{t('sellersPage.partners')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-1.5">{t('sellersPage.title')}</h1>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm">{t('sellersPage.subtitle')}</p>

          {/* Search */}
          <div className="relative max-w-sm mt-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('sellersPage.searchPlaceholder')}
              className="w-full bg-white dark:bg-[#1a1a1a] border border-neutral-200 dark:border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-neutral-900 dark:text-white outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20 transition-colors placeholder:text-neutral-400"
            />
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {Array.from({ length: 10 }).map((_, idx) => (
              <FeaturedStoreSkeleton key={idx} />
            ))}
          </div>
        ) : (
          <>
            {filteredSellers.length === 0 ? (
              <div className="py-16 text-center bg-white dark:bg-[#111827] rounded-xl border border-neutral-100 dark:border-white/5">
                <div className="mx-auto w-11 h-11 bg-neutral-50 dark:bg-white/5 rounded-xl flex items-center justify-center mb-4">
                  <Search className="w-5 h-5 text-neutral-300 dark:text-white/20" />
                </div>
                <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">{t('sellersPage.noResults')}</h3>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {paginatedSellers.map((seller) => (
                  <FeaturedStoreCard key={seller.id} store={seller} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center justify-center w-9 h-9 rounded-lg bg-white dark:bg-[#111827] border border-neutral-100 dark:border-white/5 text-neutral-400 hover:text-[#E67E22] hover:border-[#E67E22]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Page précédente"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={2} />
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const page = idx + 1;
                  const showPage = page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
                  const showEllipsisBefore = page === currentPage - 2 && page > 2;
                  const showEllipsisAfter = page === currentPage + 2 && page < totalPages - 1;

                  if (!showPage && !showEllipsisBefore && !showEllipsisAfter) return null;
                  if (showEllipsisBefore || showEllipsisAfter) {
                    return <span key={`ellipsis-${idx}`} className="text-neutral-400 text-sm px-1">…</span>;
                  }

                  return (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      aria-current={currentPage === page ? 'page' : undefined}
                      className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                        currentPage === page
                          ? 'bg-[#E67E22] text-white'
                          : 'bg-white dark:bg-[#111827] border border-neutral-100 dark:border-white/5 text-neutral-500 hover:border-[#E67E22]/30 hover:text-[#E67E22]'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center justify-center w-9 h-9 rounded-lg bg-white dark:bg-[#111827] border border-neutral-100 dark:border-white/5 text-neutral-400 hover:text-[#E67E22] hover:border-[#E67E22]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Page suivante"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <p className="text-center text-xs text-neutral-400 mt-3">
                {(currentPage - 1) * SELLERS_PER_PAGE + 1}–{Math.min(currentPage * SELLERS_PER_PAGE, filteredSellers.length)} sur {filteredSellers.length} vendeurs
              </p>
            )}
          </>
        )}

      </section>
    </main>
  );
}
