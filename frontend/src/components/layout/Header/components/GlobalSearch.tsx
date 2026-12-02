'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  X,
  Store,
  Clock,
  TrendingUp,
  CheckCircle,
  Package
} from 'lucide-react';
import { useSearch } from '@/hooks/useSearch';
import { useT } from '@/i18n/useT';
import { getCategories } from '@/features/products/services/product.service';
import { Category } from '@/types/category.types';
import { translateCategoryName } from '@/i18n/categoryNames';

export const GlobalSearch = () => {
  const router = useRouter();
  const { t } = useT();
  const searchRef = useRef<HTMLDivElement>(null);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const {
    query,
    setQuery,
    results,
    loading,
    isFocused,
    setIsFocused,
    recentSearches,
    addRecentSearch,
    clearRecentSearches
  } = useSearch();

  const [popularCategories, setPopularCategories] = React.useState<Category[]>([]);

  // Catégories réelles pour le raccourci "Catégories populaires"
  useEffect(() => {
    let mounted = true;
    getCategories().then((res) => {
      if (mounted && res.success) {
        setPopularCategories(res.data.slice(0, 4));
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setIsFocused]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    addRecentSearch(query);
    setIsFocused(false);
    router.push(`/compare?q=${encodeURIComponent(query.trim())}`);
  };

  const handleSuggestionClick = (term: string) => {
    setQuery(term);
    addRecentSearch(term);
    setIsFocused(false);
    router.push(`/compare?q=${encodeURIComponent(term)}`);
  };

  const showDropdown = isFocused;

  useEffect(() => {
    setActiveSuggestionIndex(-1);
  }, [query, results.suggestions.length]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.suggestions.length > 0) {
      event.preventDefault();
      setIsFocused(true);
      setActiveSuggestionIndex((current) => {
        if (event.key === 'ArrowDown') return current >= results.suggestions.length - 1 ? 0 : current + 1;
        return current <= 0 ? results.suggestions.length - 1 : current - 1;
      });
    } else if (event.key === 'Enter' && activeSuggestionIndex >= 0 && results.suggestions[activeSuggestionIndex]) {
      event.preventDefault();
      handleSuggestionClick(results.suggestions[activeSuggestionIndex]);
      setActiveSuggestionIndex(-1);
    } else if (event.key === 'Escape') {
      setIsFocused(false);
      setActiveSuggestionIndex(-1);
    }
  };

  // Fermer le dropdown avec la touche Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFocused(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [setIsFocused]);

  return (
    <div className="relative z-50 w-full" ref={searchRef}>
      {/* BARRE DE RECHERCHE TOUJOURS VISIBLE */}
      <form
        onSubmit={handleSubmit}
        className={`relative flex items-center border transition-colors ${
          isFocused
            ? 'bg-white dark:bg-[#1a1a1a] border-[#E67E22]'
            : 'bg-neutral-100 dark:bg-white/5 border-black/8 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20'
        }`}
      >
        {/* Input */}
        <div className="relative flex-1 flex items-center h-11 min-w-0">
          <input
            id="global-search-input"
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            onFocus={() => setIsFocused(true)}
            placeholder={t('search.placeholder')}
            aria-label={t('search.placeholder')}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showDropdown}
            aria-controls={showDropdown && query.trim().length >= 2 && results.suggestions.length > 0 ? 'desktop-search-suggestions' : undefined}
            aria-activedescendant={showDropdown && activeSuggestionIndex >= 0 && activeSuggestionIndex < results.suggestions.length ? `desktop-search-option-${activeSuggestionIndex}` : undefined}
            className="w-full h-full bg-transparent pl-5 pr-12 text-sm text-neutral-900 dark:text-neutral-100 outline-none placeholder:text-neutral-500 truncate"
          />

          {/* Loader ou Bouton Clear */}
          <div className="absolute right-0 flex items-center">
            {loading ? (
              <div className="w-4 h-4 border-2 border-neutral-300 border-t-[#E67E22] rounded-full animate-spin" />
            ) : query.length > 0 ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('search.clear')}
                className="flex size-11 items-center justify-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E67E22]"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            ) : null}
          </div>
        </div>

        <button
          type="submit"
          className="h-11 px-5 mr-1 flex items-center justify-center gap-2 bg-[#E67E22] hover:bg-[#d35400] text-white text-sm font-medium transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#E67E22]"
          aria-label={t('search.placeholder')}
        >
          <Search className="w-4 h-4" strokeWidth={2} />
        </button>
      </form>

      {/* DROPDOWN PANEL */}
      {showDropdown && (
        <div id="desktop-search-panel" className="absolute top-full left-0 mt-2 max-h-[min(70vh,32rem)] w-full overflow-y-auto bg-white dark:bg-[#121212] border border-gray-100 dark:border-white/5 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          
          {/* 1. ÉTAT FOCUS (Input vide ou court) */}
          {query.trim().length < 2 && (
            <div className="p-4 sm:p-6 space-y-6">
              
              {/* Recherches récentes */}
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-semibold text-gray-500 flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" /> {t('search.recentSearches')}
                    </h3>
                    <button
                      onClick={clearRecentSearches}
                      className="min-h-11 px-3 text-xs font-semibold text-gray-500 hover:text-[#E67E22] transition-colors"
                    >
                      {t('search.clear')}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term, i) => (
                      <button
                        key={i}
                        onClick={() => handleSuggestionClick(term)}
                        className="px-3 py-1.5 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5  text-xs font-bold text-gray-600 dark:text-gray-300 hover:border-[#E67E22] hover:text-[#E67E22] transition-all"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Catégories Populaires */}
              {popularCategories.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 flex items-center gap-2 mb-3">
                    <TrendingUp className="w-3.5 h-3.5" /> {t('search.popularCategories')}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {popularCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products?category=${cat.id}`}
                        onClick={() => {
                          setIsFocused(false);
                        }}
                        className="flex items-center gap-2 px-3 py-2  hover:bg-gray-50 dark:hover:bg-white/5 text-left transition-colors group"
                      >
                        <Search className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#E67E22]" />
                        <span className="text-xs font-bold text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white truncate">
                          {translateCategoryName(cat.name, t)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2. ÉTAT TYPING (Résultats de recherche) */}
          {query.trim().length >= 2 && (
            <div className="flex flex-col sm:flex-row max-h-[60vh] sm:max-h-[400px]">
              
              {/* Colonne de Gauche : Suggestions & Boutiques */}
              <div className="w-full sm:w-5/12 sm:border-r border-gray-100 dark:border-white/5 p-4 sm:p-5 space-y-6 overflow-y-auto custom-scrollbar relative">
                
                {loading && results.products.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-[#121212]/80 z-10">
                    <div className="w-6 h-6 border-2 border-gray-300 border-t-[#E67E22] rounded-full animate-spin" />
                  </div>
                )}
                
                {/* Suggestions */}
                {results.suggestions.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 mb-3">
                      {t('search.suggestions')}
                    </h3>
                    <div id="desktop-search-suggestions" role="listbox" aria-label={t('search.suggestions')} className="space-y-1">
                      {results.suggestions.map((sug, i) => (
                        <button
                          key={i}
                          id={`desktop-search-option-${i}`}
                          type="button"
                          role="option"
                          aria-selected={activeSuggestionIndex === i}
                          tabIndex={-1}
                          onClick={() => handleSuggestionClick(sug)}
                          className={`w-full flex items-center gap-3 px-3 py-2 text-left transition-colors group overflow-hidden ${activeSuggestionIndex === i ? 'bg-gray-50 dark:bg-white/10' : 'hover:bg-gray-50 dark:hover:bg-white/5'}`}
                        >
                          <Search className="w-3.5 h-3.5 shrink-0 text-gray-400 group-hover:text-[#E67E22]" />
                          <span className="text-xs font-bold text-gray-700 dark:text-gray-200 group-hover:text-[#E67E22] truncate block">
                            {sug}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Boutiques Correspondantes */}
                {results.shops.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold text-[#2D5A27] dark:text-emerald-400 mb-3 flex items-center gap-2">
                      <Store className="w-3.5 h-3.5" /> {t('search.shops')}
                    </h3>
                    <div className="space-y-2">
                      {results.shops.map(shop => (
                        <Link
                          key={shop.id}
                          href={`/sellers/${shop.id}`}
                          onClick={() => setIsFocused(false)}
                          className="w-full flex items-center gap-3 p-2  hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="relative w-8 h-8 rounded-full bg-gray-100 overflow-hidden shrink-0 border border-gray-200 dark:border-white/10 group-hover:border-[#E67E22]">
                            <Image
                              src={shop.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(shop.boutiqueName)}`}
                              alt={shop.boutiqueName}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-black text-gray-900 dark:text-white truncate">
                                {shop.boutiqueName}
                              </span>
                              {shop.isVerified && <CheckCircle className="w-3 h-3 text-blue-500 shrink-0" fill="currentColor" />}
                            </div>
                            <span className="text-[10px] font-bold text-gray-400">{t('search.score')} {Math.round(shop.trustScore / 20)}/5</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Colonne de Droite : Produits Phares */}
              <div className="w-full sm:w-7/12 bg-gray-50/50 dark:bg-white/[0.02] p-4 sm:p-5 overflow-y-auto custom-scrollbar border-t sm:border-t-0 border-gray-100 dark:border-white/5 relative">
                  {loading && results.products.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-50/80 dark:bg-[#1a1a1a]/80 z-10">
                      <div className="w-6 h-6 border-2 border-gray-300 border-t-[#E67E22] rounded-full animate-spin" />
                    </div>
                  )}
                  <h3 className="text-xs font-semibold text-[#E67E22] mb-4 flex items-center gap-2">
                    <Package className="w-3.5 h-3.5" /> {t('search.featuredProducts')}
                  </h3>
                  
                  {results.products.length > 0 ? (
                    <div className="space-y-3">
                      {results.products.map(product => (
                        <Link
                          key={product.id}
                          href={`/products/${product.id}`}
                          onClick={() => setIsFocused(false)}
                          className="flex items-center gap-4 bg-white dark:bg-[#1a1a1a] p-2 sm:p-3  border border-gray-100 dark:border-white/5 hover:border-[#E67E22] hover:shadow-lg transition-all group"
                        >
                          <div className="relative w-12 h-12  bg-gray-100 overflow-hidden shrink-0">
                            <Image
                              src={product.images?.[0] || product.image || '/placeholder-product.png'}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                            <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 line-clamp-2 leading-snug group-hover:text-[#E67E22] transition-colors">
                              {product.name}
                            </h4>
                            <span className="text-sm font-black text-[#2D5A27] dark:text-emerald-400 tracking-tighter mt-0.5">
                              {product.price} $
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center py-8 opacity-50">
                      <Search className="w-8 h-8 text-gray-300 mb-2" />
                      <p className="text-xs font-medium text-gray-500">
                        {t('search.noProducts')}
                      </p>
                    </div>
                  )}
                  
                  {results.products.length > 0 && (
                    <button 
                      onClick={handleSubmit}
                      className="w-full mt-4 py-2 text-xs font-semibold text-[#E67E22] hover:bg-[#E67E22]/10  transition-colors"
                    >
                      {t('search.viewAllResults')}
                    </button>
                  )}
                </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
};
