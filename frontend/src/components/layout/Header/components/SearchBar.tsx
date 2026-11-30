'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Clock, Search } from 'lucide-react';
import { api } from '@/lib/axios';
import { useT } from '@/i18n/useT';

interface SearchBarProps {
  isSearchExpanded: boolean;
  setIsSearchExpanded: (expanded: boolean) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ isSearchExpanded, setIsSearchExpanded }) => {
  const { t } = useT();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (isSearchExpanded && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchExpanded]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
        // Optionally close search entirely on mobile if clicking outside
        // setIsSearchExpanded(false); 
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch suggestions with debounce
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await api.get('/products/suggestions', { params: { q: query } });
        if (res.data.success) {
          setSuggestions(res.data.data);
          setShowSuggestions(true);
        }
      } catch (error) {
        console.error('Suggestions error:', error);
      }
    };

    const timer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSearch = (e?: React.FormEvent, selectedQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = selectedQuery || query;
    if (finalQuery.trim()) {
      router.push(`/compare?q=${encodeURIComponent(finalQuery.trim())}`);
      setIsSearchExpanded(false);
      setShowSuggestions(false);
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
          className="md:hidden mr-2 p-2 text-neutral-500 hover:text-[#E67E22] transition-colors rounded-lg"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>
      )}
      <form onSubmit={handleSearch} className="relative w-full">
        <input
          ref={searchInputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length >= 2 && setShowSuggestions(true)}
          placeholder={t('search.placeholder')}
          className="w-full bg-neutral-100 dark:bg-white/5 border border-black/8 dark:border-white/10 rounded-full py-2 md:py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-[#E67E22] focus:bg-white dark:focus:bg-[#1a1a1a] text-neutral-900 dark:text-white placeholder:text-neutral-500 transition-colors"
        />
        <button
          type="submit"
          aria-label={t('header.search')}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#E67E22] transition-colors"
        >
          <Search className="w-4 h-4 group-focus-within:text-[#E67E22]" strokeWidth={1.75} />
        </button>

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full mt-2 w-full bg-white dark:bg-[#1A1A1A] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-black/10 dark:border-white/10 overflow-hidden z-[100]">
            {suggestions.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSearch(undefined, s.text)}
                className="w-full flex items-center justify-between gap-2 px-4 py-3 hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors border-b last:border-0 border-black/5 dark:border-white/5 text-left overflow-hidden"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
                  <Clock className="w-4 h-4 text-neutral-400 shrink-0" strokeWidth={1.75} />
                  <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200 truncate">{s.text}</span>
                </div>
                {s.category && (
                  <span className="text-xs font-medium text-[#E67E22] bg-[#E67E22]/10 px-2 py-0.5 rounded shrink-0 max-w-[35%] sm:max-w-none truncate">
                    {s.category}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};
