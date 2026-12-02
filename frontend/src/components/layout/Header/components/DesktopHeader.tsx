'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Bell, ChevronDown, ChevronRight, Menu, Scale, ShoppingBag, Store } from 'lucide-react';
import { User } from '@/types/auth';
import { Category } from '@/types/category.types';
import { translateCategoryName } from '@/i18n/categoryNames';
import { ProfileDropdown } from './ProfileDropdown';
import { GlobalSearch } from './GlobalSearch';
import Logo from '@/components/Logo';
import { useAppNotifications } from '@/hooks/useAppNotifications';
import { resolveNotificationUrl } from '@/types/notification';
import { useT } from '@/i18n/useT';
import { Button } from '@/components/ui/Button';
import { getProducts } from '@/features/products/services/product.service';
import { Product } from '@/types/product.types';

interface NavLink {
  id: string;
  label: string;
  icon: string;
  highlight?: boolean;
}

interface DesktopHeaderProps {
  navLinks: NavLink[];
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  user: User | null;
  logout: () => void;
  totalItems: number;
  categories?: Category[];
  isCategoriesLoading?: boolean;
}

function DesktopNavLinks({ navLinks }: { navLinks: NavLink[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentQuery = searchParams.toString();
  const currentUrl = currentQuery ? `${pathname}?${currentQuery}` : pathname;

  const hasExactMatch = navLinks.some((link) => link.id === currentUrl);
  const compareLink = navLinks.find((link) => link.id === '/compare');
  const storesLink = navLinks.find((link) => link.id === '/sellers');
  const discoveryLinks = navLinks.filter((link) => link.id !== '/compare' && link.id !== '/sellers');

  return (
    <nav aria-label="Navigation principale" className="flex min-w-0 flex-1 items-center gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
      {discoveryLinks.map((link) => {
        const active = hasExactMatch ? currentUrl === link.id : pathname === link.id;
        const highlighted = link.highlight && !hasExactMatch && pathname === '/';
        const showActiveStyle = active || highlighted;

        return (
          <Link
            key={link.id}
            href={link.id}
            aria-current={active ? 'page' : undefined}
            className={`group relative flex items-center h-full px-3 whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22] after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[#E67E22] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none ${
              showActiveStyle
                ? 'font-semibold text-[#E67E22]'
                : 'font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22]'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
      </div>
      {storesLink && (
        <Button
          asChild
          variant="ghost"
          className={`h-9 rounded-none px-3 text-[#E67E22] hover:bg-[#E67E22]/10 hover:text-[#C96B16] focus-visible:ring-[#E67E22] ${pathname === storesLink.id ? 'bg-[#E67E22]/10' : ''}`}
        >
          <Link href={storesLink.id} aria-current={pathname === storesLink.id ? 'page' : undefined}>
            <Store className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            {storesLink.label}
          </Link>
        </Button>
      )}
      {compareLink && (
        <Link
          href={compareLink.id}
          aria-current={pathname === compareLink.id ? 'page' : undefined}
          className="inline-flex h-9 shrink-0 items-center gap-2 bg-[#2D5A27] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#234A20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22] focus-visible:ring-offset-2"
        >
          <Scale className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          {compareLink.label}
        </Link>
      )}
    </nav>
  );
}

export const DesktopHeader = ({
  navLinks,
  isAuthenticated,
  isAuthLoading,
  user,
  logout,
  totalItems,
  categories = [],
  isCategoriesLoading = false,
}: DesktopHeaderProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const { t, language } = useT();
  const { notifications, unreadCount, markAsRead } = useAppNotifications();

  const isAuthPage = ['/login', '/register', '/forgot-password', '/reset-password', '/verify-otp'].some(
    (p) => pathname.startsWith(p)
  );

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isCatOpen, setIsCatOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [isCategoryProductsLoading, setIsCategoryProductsLoading] = useState(false);
  const [categoryProductsError, setCategoryProductsError] = useState<string | null>(null);
  const categoryProductCache = useRef(new Map<string, Product[]>());

  useEffect(() => {
    if (selectedCategoryId === null && categories.length > 0) {
      setSelectedCategoryId(categories[0].id);
    }
  }, [categories, selectedCategoryId]);

  useEffect(() => {
    if (!isCatOpen || selectedCategoryId === null) return;

    let isCurrentRequest = true;
    const cacheKey = `${language}:${selectedCategoryId}`;
    const cachedProducts = categoryProductCache.current.get(cacheKey);
    setCategoryProductsError(null);

    if (cachedProducts) {
      setCategoryProducts(cachedProducts);
      setIsCategoryProductsLoading(false);
      return;
    }

    const requestTimer = window.setTimeout(() => {
      setIsCategoryProductsLoading(true);
      getProducts({ categoryId: selectedCategoryId, limit: 14 }).then((response) => {
        if (!isCurrentRequest) return;

        if (!response.success) {
          setCategoryProducts([]);
          setCategoryProductsError(response.message || t('search.noProducts'));
        } else {
          const productsForCategory = response.data.filter(
            (product) => Number(product.categoryId) === selectedCategoryId,
          );
          categoryProductCache.current.set(cacheKey, productsForCategory);
          setCategoryProducts(productsForCategory);
        }

        setIsCategoryProductsLoading(false);
      });
    }, 120);

    return () => {
      isCurrentRequest = false;
      window.clearTimeout(requestTimer);
    };
  }, [isCatOpen, selectedCategoryId, language, t]);

  const selectedCategory = categories.find((category) => category.id === selectedCategoryId);
  const notifRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setIsNotifOpen(false);
      }
      if (catRef.current && !catRef.current.contains(target)) {
        setIsCatOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsNotifOpen(false);
        setIsCatOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (isAuthPage) {
    return (
      <div className="hidden lg:flex w-full h-16 items-center justify-center border-b border-black/8 dark:border-white/10">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold text-[#E67E22] hover:opacity-80 transition-opacity  px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          {t('header.nav.home')}
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden lg:block w-full bg-white dark:bg-[#111]">
      {/* ── ROW 1 : Logo · Recherche · Actions ────────────────────── */}
      <div className="border-b border-black/8 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-6 xl:px-8 h-[72px] flex items-center justify-between gap-6 xl:gap-8">
          {/* Logo */}
          <Link
            href="/"
            aria-label="WapiBei — Accueil"
            className="flex shrink-0 flex-col items-start gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
          >
            <Logo iconClassName="w-10 h-10" textClassName="text-[26px]" />
            <span className="text-[10px] font-medium leading-none tracking-wide text-neutral-500 dark:text-neutral-400">
              {t('header.marketSignature')}
            </span>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-[680px]">
            <GlobalSearch />
          </div>

          {/* Actions: Notifications · Panier · Compte */}
          <div className="shrink-0 flex items-center gap-4">
            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setIsNotifOpen((prev) => !prev)}
                aria-label={t('header.notifications')}
                aria-expanded={isNotifOpen}
                aria-haspopup="menu"
                className="relative flex items-center justify-center w-10 h-10  text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
              >
                <Bell className="w-5 h-5" strokeWidth={1.75} />
                {unreadCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-2 w-2 h-2 bg-[#E67E22] rounded-full ring-2 ring-white dark:ring-[#111]"
                  />
                )}
              </button>

              {isNotifOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] w-80 z-50 bg-white dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10  shadow-[0_8px_24px_rgba(0,0,0,0.08)] overflow-hidden max-h-[400px] flex flex-col"
                >
                  <div className="px-4 py-3 border-b border-black/8 dark:border-white/10 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {t('header.notifications')}
                    </h3>
                    {unreadCount > 0 && (
                      <span className="text-xs font-medium text-[#E67E22] tabular-nums">
                        {t('header.newNotification')
                          .replace('{count}', String(unreadCount))
                          .replace('{s}', unreadCount > 1 ? 's' : '')}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-sm text-neutral-500">
                        {t('header.noNotifications')}
                      </div>
                    ) : (
                      notifications.slice(0, 5).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            if (!n.isRead) markAsRead(n.id);
                            setIsNotifOpen(false);
                            const url = resolveNotificationUrl(n, user?.role);
                            if (url) router.push(url);
                          }}
                          className={`w-full text-left px-4 py-3 border-b border-black/5 dark:border-white/5 hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:bg-neutral-100 dark:focus-visible:bg-white/10 ${
                            !n.isRead ? 'bg-[#E67E22]/5' : ''
                          }`}
                        >
                          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 leading-snug mb-1">
                            {n.title}
                          </p>
                          <p className="text-xs text-neutral-500 line-clamp-1">{n.message}</p>
                        </button>
                      ))
                    )}
                  </div>
                  <div className="px-4 py-2 border-t border-black/8 dark:border-white/10 text-center">
                    <Link
                      href="/notifications"
                      onClick={() => setIsNotifOpen(false)}
                      className="text-xs font-semibold text-[#E67E22] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]  px-2 py-1 inline-block"
                    >
                      {t('header.viewAllNotifications')}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Panier */}
            <Link
              href="/cart"
              className="relative flex items-center gap-2 px-3 h-10  text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
              aria-label={t('header.viewCart')}
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#E67E22] text-white text-xs font-semibold h-4 min-w-4 px-1 rounded-full flex items-center justify-center tabular-nums ring-2 ring-white dark:ring-[#111]">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </div>
              <span className="text-sm font-medium hidden xl:inline">Panier</span>
            </Link>

            {/* Profil */}
            <ProfileDropdown
              isAuthenticated={isAuthenticated}
              isAuthLoading={isAuthLoading}
              user={user}
              onLogout={logout}
              isProfileOpen={isProfileOpen}
              setIsProfileOpen={setIsProfileOpen}
            />
          </div>
        </div>
      </div>

      {/* ── ROW 2 : Catégories · Navigation ───────────────────────── */}
      <div className="border-b border-black/8 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-6 xl:px-8 h-11 flex items-center gap-6 text-sm">
          {/* Toutes les catégories (Menu déroulant) */}
          <div className="relative h-full shrink-0" ref={catRef}>
            <button
              type="button"
              onClick={() => setIsCatOpen((prev) => !prev)}
              aria-expanded={isCatOpen}
              aria-controls="header-category-panel"
              className={`flex items-center gap-2 h-full px-2 -ml-2 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]  ${
                isCatOpen
                  ? 'text-[#E67E22]'
                  : 'text-neutral-900 dark:text-neutral-100 hover:text-[#E67E22]'
              }`}
            >
              <Menu className="w-4 h-4" strokeWidth={1.75} />
              <span>{t('products.sidebar.allCategories')}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${isCatOpen ? 'rotate-180' : ''}`}
                strokeWidth={1.75}
              />
            </button>

            {isCatOpen && (
              <div
                id="header-category-panel"
                role="region"
                aria-label={t('products.sidebar.allCategories')}
                className="absolute left-0 top-[calc(100%+1px)] z-50 grid w-[calc(100vw-3rem)] max-w-[76rem] grid-cols-[220px_minmax(0,1fr)] overflow-hidden border border-black/10 bg-white shadow-[0_12px_36px_rgba(0,0,0,0.14)] dark:border-white/10 dark:bg-[#1a1a1a]"
              >
                <div className="category-menu-scrollbar max-h-[min(72vh,680px)] overflow-y-auto border-r border-neutral-200 py-2 dark:border-white/10">
                  {isCategoriesLoading && categories.length === 0 ? (
                    <div className="px-4 py-3 space-y-2">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <div key={idx} className="h-8  bg-neutral-100 dark:bg-white/5 animate-pulse" />
                      ))}
                    </div>
                  ) : categories.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-neutral-500">
                      Aucune catégorie disponible
                    </div>
                  ) : (
                    categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onMouseEnter={() => setSelectedCategoryId(cat.id)}
                        onFocus={() => setSelectedCategoryId(cat.id)}
                        onClick={() => setSelectedCategoryId(cat.id)}
                        aria-pressed={selectedCategoryId === cat.id}
                        className={`group flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E67E22] ${selectedCategoryId === cat.id ? 'bg-[#E67E22]/8 font-semibold text-[#C96B16]' : 'text-neutral-700 hover:bg-neutral-50 hover:text-[#E67E22] dark:text-neutral-200 dark:hover:bg-white/5'}`}
                      >
                        <span className="font-medium truncate">
                          {translateCategoryName(cat.name, t)}
                        </span>
                        <span className="flex shrink-0 items-center text-xs text-neutral-400">
                          <ChevronRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-[#E67E22] transition-colors" strokeWidth={1.75} />
                        </span>
                      </button>
                    ))
                  )}
                </div>
                <div className="flex min-h-[410px] flex-col p-5">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
                        {selectedCategory ? translateCategoryName(selectedCategory.name, t) : t('products.sidebar.allCategories')}
                      </h2>
                      <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                        {selectedCategory?.description || `${selectedCategory?.productCount ?? 0} ${t('search.products').toLowerCase()}`}
                      </p>
                    </div>
                    {selectedCategory && (
                      <Link
                        href={`/products?category=${selectedCategory.id}`}
                        onClick={() => setIsCatOpen(false)}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#E67E22] transition-colors hover:text-[#C96B16]"
                      >
                        {t('home.productStrip.viewAll')}
                        <ChevronRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    )}
                  </div>

                  {isCategoryProductsLoading ? (
                    <div className="grid flex-1 grid-cols-2 gap-3 lg:grid-cols-4 xl:grid-cols-7">
                      {Array.from({ length: 14 }).map((_, index) => (
                        <div key={index} className="animate-pulse">
                          <div className="aspect-[4/3] bg-neutral-100 dark:bg-white/5" />
                          <div className="space-y-2 pt-2"><div className="h-3 w-4/5 bg-neutral-200 dark:bg-white/10" /><div className="h-3 w-2/5 bg-neutral-200 dark:bg-white/10" /></div>
                        </div>
                      ))}
                    </div>
                  ) : categoryProductsError ? (
                    <div role="alert" className="flex flex-1 items-center justify-center text-sm text-neutral-600 dark:text-neutral-300">
                      {categoryProductsError}
                    </div>
                  ) : categoryProducts.length > 0 ? (
                    <div className="grid flex-1 grid-cols-2 content-start gap-3 lg:grid-cols-4 xl:grid-cols-7">
                      {categoryProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={`/products/${product.id}`}
                          onClick={() => setIsCatOpen(false)}
                          className="group min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22]"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-white/5">
                            {product.image ? (
                              <Image src={product.image} alt="" fill unoptimized sizes="180px" className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
                            ) : (
                              <div className="absolute inset-0" />
                            )}
                          </div>
                          <p title={product.name} className="mt-1.5 line-clamp-2 min-h-8 text-xs font-medium leading-4 text-neutral-800 group-hover:text-[#C96B16] dark:text-neutral-100">{product.name}</p>
                          <p className="mt-1 text-xs font-semibold text-[#2D5A27]">{product.displayPrice?.replace(/([\d])\s*(\$|FC)\s*$/i, '$1 $2') || `${product.price} $`}</p>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-1 items-center justify-center text-sm text-neutral-500 dark:text-neutral-400">
                      {selectedCategory ? t('search.noProducts') : t('products.sidebar.allCategories')}
                    </div>
                  )}
                </div>
                <div className="col-span-2 border-t border-black/8 dark:border-white/10">
                  <Link
                    href={selectedCategory ? `/products?category=${selectedCategory.id}` : '/products'}
                    onClick={() => setIsCatOpen(false)}
                    className="flex w-full items-center justify-between bg-neutral-50/70 px-5 py-3 text-sm font-semibold text-[#E67E22] transition-colors hover:bg-[#E67E22]/8 hover:text-[#C96B16] dark:border-white/10 dark:bg-white/[0.02]"
                  >
                    <span>{t('home.homeView.viewAllProducts')}{selectedCategory ? ` · ${translateCategoryName(selectedCategory.name, t)}` : ''}</span>
                    <ChevronRight className="size-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Séparateur */}
          <div className="h-4 w-px bg-black/10 dark:bg-white/10 shrink-0" aria-hidden="true" />

          {/* Liens de navigation */}
          <Suspense
            fallback={
              <nav aria-label="Navigation principale" className="flex min-w-0 flex-1 items-center gap-4">
                <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
                {navLinks.filter((link) => link.id !== '/compare' && link.id !== '/sellers').map((link) => (
                  <Link
                    key={link.id}
                    href={link.id}
                    className="relative flex items-center h-full px-3 whitespace-nowrap font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    {link.label}
                  </Link>
                ))}
                </div>
                {navLinks.find((link) => link.id === '/sellers') && (
                  <Button asChild variant="ghost" className="h-9 rounded-none px-3 text-[#E67E22] hover:bg-[#E67E22]/10 hover:text-[#C96B16]">
                    <Link href="/sellers">
                      <Store className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                      {navLinks.find((link) => link.id === '/sellers')?.label}
                    </Link>
                  </Button>
                )}
                {navLinks.find((link) => link.id === '/compare') && (
                  <Link
                    href="/compare"
                    className="ml-auto inline-flex h-9 shrink-0 items-center gap-2 bg-[#2D5A27] px-4 text-sm font-semibold text-white"
                  >
                    <Scale className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    {navLinks.find((link) => link.id === '/compare')?.label}
                  </Link>
                )}
              </nav>
            }
          >
            <DesktopNavLinks navLinks={navLinks} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};
