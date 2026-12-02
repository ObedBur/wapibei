'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { User as UserType } from '@/types/auth';
import {
  X,
  Home,
  ShoppingBag,
  Store,
  Scale,
  LayoutGrid,
  Settings,
  LogOut,
  User as UserIcon,
  ArrowRight,
  GripHorizontal,
  Flame,
  Sparkles,
  Laptop,
  Shirt,
  type LucideIcon,
} from 'lucide-react';
import { useT } from '@/i18n/useT';

interface NavLink {
  id: string;
  label: string;
  icon: string;
  highlight?: boolean;
}

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  user: UserType | null;
  onLogout: () => void;
}

const NAV_ICONS: Record<string, LucideIcon> = {
  home: Home,
  inventory_2: ShoppingBag,
  store: Store,
  compare_arrows: Scale,
  local_fire_department: Flame,
  fiber_new: Sparkles,
  devices: Laptop,
  checkroom: Shirt,
};
const MobileSidebarContent: React.FC<MobileSidebarProps> = ({
  isOpen,
  onClose,
  navLinks,
  isAuthenticated,
  isAuthLoading,
  user,
  onLogout,
}) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useT();
  const [mounted, setMounted] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      previouslyFocusedRef.current?.focus();
      previouslyFocusedRef.current = null;
      return;
    }

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;

      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  const currentQuery = searchParams.toString();
  const currentUrl = currentQuery ? `${pathname}?${currentQuery}` : pathname;
  const isActive = (path: string) =>
    path.includes('?') ? currentUrl === path : pathname === path || pathname.startsWith(`${path}/`);

  const getInitials = (name: string) =>
    name?.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2) || 'U';

  const isVendor = user?.role === 'VENDOR';
  const navItems = navLinks.map((item) => ({
    ...item,
    Icon: NAV_ICONS[item.icon] ?? Home,
  }));

  const sidebarContent = (
    <div
      id="mobile-navigation"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[99999] transition-[visibility] duration-200 ${
        isOpen ? 'visible' : 'invisible'
      }`}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={t('header.close')}
        tabIndex={isOpen ? 0 : -1}
        className={`absolute inset-0 w-full bg-black/35 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E67E22] ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`absolute right-0 top-0 bottom-0 flex w-[88vw] max-w-[400px] flex-col overflow-hidden border-l border-neutral-200 bg-neutral-50 shadow-xl transition-transform duration-200 ease-out dark:border-white/10 dark:bg-neutral-950 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        ref={drawerRef}
        role="dialog"
        aria-modal={isOpen || undefined}
        aria-label={t('header.menu')}
      >
        <div className="flex-1 overflow-y-auto scrollbar-hide flex flex-col">
          {/* Header section with Menu & Login */}
          <div className="shrink-0 border-b border-neutral-200 bg-white px-5 pb-5 pt-5 dark:border-white/10 dark:bg-neutral-900">
            {/* Title + Close */}
            <div className="mb-5 flex items-center justify-between">
              <div>
                <span className="text-lg font-semibold text-neutral-950 dark:text-white">
                  {t('header.menu')}
                </span>
              </div>

              <button
                onClick={onClose}
                aria-label={t('header.close')}
                className="flex size-10 items-center justify-center  bg-neutral-100 text-neutral-700 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-white/10"
                ref={closeButtonRef}
              >
                <X size={20} strokeWidth={1.8} />
              </button>
            </div>

            {/* Auth Card */}
            {isAuthLoading ? (
              <div className="h-[72px] w-full animate-pulse  bg-neutral-100 dark:bg-white/5" />
            ) : isAuthenticated ? (
              <div className="flex items-center gap-3 border border-neutral-200 bg-neutral-50 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden  bg-[#E67E22] text-base font-semibold text-white">
                  {user?.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt={user.fullName || ''}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    getInitials(user?.fullName || '')
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-neutral-950 dark:text-white">
                    {user?.fullName?.split(' ')[0]}
                  </p>
                  <p className="mt-1 truncate text-xs text-neutral-600 dark:text-neutral-400">
                    {isVendor ? t('header.vendor') : t('header.client')}
                  </p>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={onClose}
                className="group flex min-h-16 items-center gap-3 border border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
              >
                <div className="flex size-10 shrink-0 items-center justify-center  bg-neutral-100 text-neutral-700 dark:bg-white/10 dark:text-neutral-200">
                  <UserIcon size={19} strokeWidth={1.8} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-neutral-950 dark:text-white">{t('header.login')}</p>
                  <p className="mt-1 truncate text-xs text-neutral-600 dark:text-neutral-400">{t('header.loginDesc')}</p>
                </div>

                <div className="flex size-8 shrink-0 items-center justify-center text-neutral-500 transition-colors group-hover:text-[#9B4F0D] dark:text-neutral-400 dark:group-hover:text-orange-300">
                  <ArrowRight size={16} strokeWidth={1.8} />
                </div>
              </Link>
            )}
          </div>

          {/* Navigation Links */}
          <div className="flex flex-1 flex-col px-4 py-5 sm:px-5">
            <div className="mb-3 flex items-center gap-2">
              <LayoutGrid size={16} className="text-neutral-500 dark:text-neutral-400" strokeWidth={1.8} />
              <span className="shrink-0 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                {t('header.mainNavigation')}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              {navItems.map(({ id, label, Icon }) => {
                const active = isActive(id);
                const highlighted = !active && pathname === '/' && navLinks.find((item) => item.id === id)?.highlight;
                const isCompare = id === '/compare';

                return (
                  <Link
                    key={id}
                    href={id}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-11 items-center gap-3 px-3 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] ${
                      isCompare
                        ? 'bg-[#2D5A27] text-white hover:bg-[#234A20]'
                        : active || highlighted
                        ? 'bg-[#E67E22]/10 dark:bg-[#E67E22]/20'
                        : 'hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                      <Icon
                        size={18}
                        strokeWidth={1.8}
                        className={isCompare ? 'text-white' : active || highlighted ? 'text-[#9B4F0D] dark:text-orange-300' : 'text-neutral-500 dark:text-neutral-400'}
                      />
                    <span className={`min-w-0 flex-1 text-sm font-medium ${isCompare ? 'text-white' : active || highlighted ? 'text-[#9B4F0D] dark:text-orange-300' : 'text-neutral-800 dark:text-neutral-200'}`}>
                      {label}
                    </span>

                  </Link>
                );
              })}
            </div>

            {/* Authenticated extras */}
            {isAuthenticated && (
              <div className="mt-6 border-t border-neutral-200 pt-5 dark:border-white/10">
                <div className="mb-3 flex items-center gap-2">
                  <GripHorizontal size={16} className="text-neutral-500 dark:text-neutral-400" strokeWidth={1.8} />
                  <span className="shrink-0 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                    {isVendor ? t('header.vendorSpace') : t('header.clientSpace')}
                  </span>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
                </div>

                <div className="flex flex-col gap-1">
                  {isVendor && (
                    <Link
                      href="/dashboard"
                      onClick={onClose}
                      className={`flex min-h-11 items-center gap-3  px-3 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] ${
                        isActive('/dashboard')
                          ? 'bg-[#E67E22]/10 dark:bg-[#E67E22]/20'
                          : 'hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                    >
                      <LayoutGrid size={18} strokeWidth={1.8} className={isActive('/dashboard') ? 'text-[#9B4F0D] dark:text-orange-300' : 'text-neutral-500 dark:text-neutral-400'} />
                      <span className={`flex-1 text-sm font-medium ${isActive('/dashboard') ? 'text-[#9B4F0D] dark:text-orange-300' : 'text-neutral-800 dark:text-neutral-200'}`}>
                        {t('header.dashboard')}
                      </span>
                      {isActive('/dashboard') && <div className="size-1.5 rounded-full bg-[#E67E22]" />}
                    </Link>
                  )}

<Link
                    href="/settings"
                    onClick={onClose}
                    className={`flex min-h-11 items-center gap-3  px-3 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] ${
                      isActive('/settings')
                        ? 'bg-[#E67E22]/10 dark:bg-[#E67E22]/20'
                        : 'hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <Settings size={18} strokeWidth={1.8} className={isActive('/settings') ? 'text-[#9B4F0D] dark:text-orange-300' : 'text-neutral-500 dark:text-neutral-400'} />
                    <span className={`flex-1 text-sm font-medium ${isActive('/settings') ? 'text-[#9B4F0D] dark:text-orange-300' : 'text-neutral-800 dark:text-neutral-200'}`}>
                      {t('header.myAccount')}
                    </span>
                    {isActive('/settings') && <div className="size-1.5 rounded-full bg-[#E67E22]" />}
                  </Link>

                  <button
                    onClick={() => {
                      onLogout();
                      onClose();
                    }}
                    className="mt-1 flex min-h-11 items-center gap-3  px-3 py-2.5 text-left text-sm font-medium text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:text-red-300 dark:hover:bg-red-500/10"
                  >
                    <LogOut size={18} strokeWidth={1.8} />
                    <span className="flex-1">
                      {t('header.logout')}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(sidebarContent, document.body);
};

export const MobileSidebar: React.FC<MobileSidebarProps> = (props) => {
  return (
    <React.Suspense fallback={null}>
      <MobileSidebarContent {...props} />
    </React.Suspense>
  );
};





