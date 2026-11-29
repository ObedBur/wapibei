'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Bell, ChevronDown, ChevronRight, Menu, ShoppingBag } from 'lucide-react';
import { User } from '@/types/auth';
import { Category } from '@/types/category.types';
import { translateCategoryName } from '@/i18n/categoryNames';
import { ProfileDropdown } from './ProfileDropdown';
import { GlobalSearch } from './GlobalSearch';
import Logo from '@/components/Logo';
import { useAppNotifications } from '@/hooks/useAppNotifications';
import { resolveNotificationUrl } from '@/types/notification';
import { useT } from '@/i18n/useT';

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

  return (
    <nav aria-label="Navigation principale" className="flex items-center h-full gap-2 overflow-x-auto no-scrollbar">
      {navLinks.map((link) => {
        const active = hasExactMatch ? currentUrl === link.id : pathname === link.id;
        const highlighted = link.highlight && !hasExactMatch && pathname === '/';
        const showActiveStyle = active || highlighted;

        return (
          <Link
            key={link.id}
            href={link.id}
            aria-current={active ? 'page' : undefined}
            className={`relative flex items-center h-full px-3 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22] rounded-t ${
              showActiveStyle
                ? 'font-semibold text-[#E67E22]'
                : 'font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22]'
            }`}
          >
            {link.label}
            {showActiveStyle && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E67E22]"
              />
            )}
          </Link>
        );
      })}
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
  const { t } = useT();
  const { notifications, unreadCount, markAsRead } = useAppNotifications();

  const isAuthPage = ['/login', '/register', '/forgot-password', '/reset-password', '/verify-otp'].some(
    (p) => pathname.startsWith(p)
  );

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isCatOpen, setIsCatOpen] = useState(false);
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
          className="flex items-center gap-2 text-sm font-semibold text-[#E67E22] hover:opacity-80 transition-opacity rounded-lg px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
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
            className="shrink-0 flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
          >
            <Logo iconClassName="w-10 h-10" textClassName="text-[26px]" />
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
                className="relative flex items-center justify-center w-10 h-10 rounded-lg text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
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
                  className="absolute right-0 top-[calc(100%+8px)] w-80 z-50 bg-white dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] overflow-hidden max-h-[400px] flex flex-col"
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
                      className="text-xs font-semibold text-[#E67E22] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22] rounded px-2 py-1 inline-block"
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
              className="relative flex items-center gap-2 px-3 h-10 rounded-lg text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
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
              aria-haspopup="menu"
              className={`flex items-center gap-2 h-full px-2 -ml-2 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22] rounded ${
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
                role="menu"
                className="absolute left-0 top-[calc(100%+1px)] w-72 z-50 bg-white dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 rounded-b-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] overflow-hidden"
              >
                <div className="max-h-[380px] overflow-y-auto py-2">
                  {isCategoriesLoading && categories.length === 0 ? (
                    <div className="px-4 py-3 space-y-2">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <div key={idx} className="h-8 rounded-lg bg-neutral-100 dark:bg-white/5 animate-pulse" />
                      ))}
                    </div>
                  ) : categories.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-neutral-500">
                      Aucune catégorie disponible
                    </div>
                  ) : (
                    categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products?category=${cat.id}`}
                        role="menuitem"
                        onClick={() => setIsCatOpen(false)}
                        className="flex items-center justify-between px-4 py-2.5 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-white/5 hover:text-[#E67E22] transition-colors group"
                      >
                        <span className="font-medium truncate">
                          {translateCategoryName(cat.name, t)}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-neutral-400 shrink-0 tabular-nums">
                          {typeof cat.productCount === 'number' && cat.productCount > 0 && (
                            <span>{cat.productCount}</span>
                          )}
                          <ChevronRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-[#E67E22] transition-colors" strokeWidth={1.75} />
                        </span>
                      </Link>
                    ))
                  )}
                </div>
                <div className="px-4 py-2.5 border-t border-black/8 dark:border-white/10 bg-neutral-50/70 dark:bg-white/[0.02]">
                  <Link
                    href="/products"
                    onClick={() => setIsCatOpen(false)}
                    className="flex items-center justify-between text-xs font-semibold text-[#E67E22] hover:underline"
                  >
                    <span>{t('home.homeView.viewAllProducts')}</span>
                    <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.75} />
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
              <nav aria-label="Navigation principale" className="flex items-center h-full gap-2 overflow-x-auto no-scrollbar">
                {navLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={link.id}
                    className="relative flex items-center h-full px-3 whitespace-nowrap font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    {link.label}
                  </Link>
                ))}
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
