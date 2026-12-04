'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Clock, LoaderCircle, Search } from 'lucide-react';
import { useSearch } from '@/hooks/useSearch';
import { useT } from '@/i18n/useT';

interface SearchBarProps {
  isSearchExpanded: boolean;
  setIsSearchExpanded: (expanded: boolean) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ isSearchExpanded, setIsSearchExpanded }) => {
  const { t } = useT();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);
  const [activeOptionIndex, setActiveOptionIndex] = useState(-1);
  const {
    query,
    setQuery,
    results,
    loading,
    isFocused,
    setIsFocused,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
  } = useSearch();
  const router = useRouter();

  useEffect(() => {
    if (isSearchExpanded && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchExpanded]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setIsFocused]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isFocused) setIsFocused(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFocused, setIsFocused]);

  const handleSearch = (e?: React.FormEvent, selectedQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = selectedQuery || query;
    if (finalQuery.trim()) {
      addRecentSearch(finalQuery);
      router.push(`/compare?q=${encodeURIComponent(finalQuery.trim())}`);
      setIsSearchExpanded(false);
      setIsFocused(false);
    }
  };

  const showDropdown = isFocused && (
    query.trim().length < 2 ? recentSearches.length > 0 : loading || results.suggestions.length > 0
  );
  const options = query.trim().length < 2 ? recentSearches : results.suggestions;

  useEffect(() => {
    setActiveOptionIndex(-1);
  }, [query, results.suggestions.length, recentSearches.length]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && options.length > 0) {
      event.preventDefault();
      setIsFocused(true);
      setActiveOptionIndex((current) => {
        if (event.key === 'ArrowDown') return current >= options.length - 1 ? 0 : current + 1;
        return current <= 0 ? options.length - 1 : current - 1;
      });
    } else if (event.key === 'Enter' && activeOptionIndex >= 0 && options[activeOptionIndex]) {
      event.preventDefault();
      handleSearch(undefined, options[activeOptionIndex]);
      setActiveOptionIndex(-1);
    } else if (event.key === 'Escape') {
      setIsFocused(false);
      setActiveOptionIndex(-1);
      if (isSearchExpanded) {
        setIsSearchExpanded(false);
        requestAnimationFrame(() => document.getElementById('mobile-header-logo')?.focus());
      }
    }
  };

  return (
    <div ref={searchBarRef} className={`
      ${isSearchExpanded 
        ? 'flex flex-1 items-center animate-in slide-in-from-right-4 duration-300' 
        : 'hidden md:flex flex-1 max-w-[500px] mx-4'} 
      relative group
    `}>
      {isSearchExpanded && (
        <button
          type="button"
          onClick={() => setIsSearchExpanded(false)}
          aria-label={t('header.backToHome')}
          className="md:hidden mr-2 flex size-11 shrink-0 items-center justify-center text-neutral-500 hover:text-[#E67E22] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>
      )}
      <form onSubmit={handleSearch} className="relative w-full">
        <input
          ref={searchInputRef}
          type="text"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleInputKeyDown}
          onFocus={() => setIsFocused(true)}
          placeholder={t('search.placeholder')}
          aria-label={t('header.search')}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls={showDropdown && !(query.trim().length >= 2 && loading) ? 'mobile-search-suggestions' : undefined}
          aria-activedescendant={showDropdown && !(query.trim().length >= 2 && loading) && activeOptionIndex >= 0 && activeOptionIndex < options.length ? `mobile-search-option-${activeOptionIndex}` : undefined}
          className="w-full bg-neutral-100 dark:bg-white/5 border border-black/8 dark:border-white/10 py-2 md:py-2.5 pl-10 pr-12 text-base md:text-sm focus:outline-none focus:border-[#E67E22] focus:bg-white dark:focus:bg-[#1a1a1a] text-neutral-900 dark:text-white placeholder:text-neutral-500 transition-colors"
        />
        <button
          type="submit"
          aria-label={t('header.search')}
          className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-neutral-500 hover:text-[#E67E22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E67E22] transition-colors"
        >
          <Search className="w-4 h-4 group-focus-within:text-[#E67E22]" strokeWidth={1.75} />
        </button>

        {/* Suggestions Dropdown */}
        {showDropdown && (
          <div className="absolute top-full mt-2 max-h-[min(60vh,24rem)] w-full overflow-y-auto bg-white dark:bg-[#1A1A1A] shadow-lg border border-black/10 dark:border-white/10 z-[100]">
            {query.trim().length >= 2 && loading ? (
              <div className="flex min-h-14 items-center justify-center gap-2 text-sm text-neutral-500" role="status">
                <LoaderCircle className="h-4 w-4 animate-spin text-[#E67E22]" aria-hidden="true" />
                <span>{t('search.suggestions')}</span>
              </div>
            ) : query.trim().length < 2 ? (
              <>
                <div className="flex items-center justify-between px-4 pt-3 pb-2">
                  <h3 className="flex items-center gap-2 text-xs font-semibold text-neutral-500">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {t('search.recentSearches')}
                  </h3>
                  <button
                    type="button"
                    onClick={clearRecentSearches}
                    className="min-h-11 px-2 text-xs font-medium text-neutral-500 hover:text-[#E67E22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22] "
                  >
                    {t('search.clear')}
                  </button>
                </div>
                <div id="mobile-search-suggestions" role="listbox" aria-label={t('search.recentSearches')}>
                {recentSearches.map((term, i) => (
                  <button
                    key={`${term}-${i}`}
                    id={`mobile-search-option-${i}`}
                    type="button"
                    role="option"
                    aria-selected={activeOptionIndex === i}
                    tabIndex={-1}
                    onClick={() => handleSearch(undefined, term)}
                    className={`w-full flex min-h-11 items-center gap-3 px-4 py-2 transition-colors border-b last:border-0 border-black/5 dark:border-white/5 text-left ${activeOptionIndex === i ? 'bg-neutral-100 dark:bg-white/10' : 'hover:bg-neutral-50 dark:hover:bg-white/5'}`}
                  >
                    <Clock className="w-4 h-4 text-neutral-400 shrink-0" strokeWidth={1.75} />
                    <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200 truncate">{term}</span>
                  </button>
                ))}
                </div>
              </>
            ) : (
              <div id="mobile-search-suggestions" role="listbox" aria-label={t('search.suggestions')}>
              {results.suggestions.map((suggestion, i) => (
              <button
                key={`${suggestion}-${i}`}
                id={`mobile-search-option-${i}`}
                type="button"
                role="option"
                aria-selected={activeOptionIndex === i}
                tabIndex={-1}
                onClick={() => handleSearch(undefined, suggestion)}
                className={`w-full flex min-h-11 items-center gap-2 px-4 py-2 transition-colors border-b last:border-0 border-black/5 dark:border-white/5 text-left overflow-hidden ${activeOptionIndex === i ? 'bg-neutral-100 dark:bg-white/10' : 'hover:bg-neutral-50 dark:hover:bg-white/5'}`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
                  <Clock className="w-4 h-4 text-neutral-400 shrink-0" strokeWidth={1.75} />
                  <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200 truncate">{suggestion}</span>
                </div>
              </button>
              ))}
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  );
};
