'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User } from '@/types/auth';
import { ChevronDown, CircleUserRound, LogOut, ShieldCheck } from 'lucide-react';
import { useT } from '@/i18n/useT';

interface ProfileDropdownProps {
  isAuthenticated: boolean;
  isAuthLoading?: boolean;
  user: User | null;
  onLogout: () => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
}

export const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ 
  isAuthenticated, 
  isAuthLoading = false,
  user,
  onLogout,
  isProfileOpen, 
  setIsProfileOpen 
}) => {
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const { t } = useT();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [setIsProfileOpen]);

  const getInitials = (name: string) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || 'U';
  };

  // Build dynamic navigation based on user role
  const getNavItems = () => {
    if (user?.role === 'VENDOR') {
      return [
        { label: t('header.dashboard'), href: '/dashboard' },
        { label: t('header.myAccount'), href: '/settings' }
      ];
    } 
    
    return [
      { label: t('header.myAccount'), href: '/settings' },
      { label: t('header.myOrders'), href: '/settings?tab=orders' },
      { label: t('header.myFavorites'), href: '/settings?tab=favorites' }
    ];
  };

  const navItems = getNavItems();

  return (
    <div className="relative" ref={profileMenuRef}>
      {isAuthenticated ? (
        <button 
          type="button"
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          className="flex items-center gap-2 p-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
          aria-label={t('header.myAccount')}
          aria-expanded={isProfileOpen}
          aria-haspopup="menu"
        >
          <div className="w-8 h-8 rounded-full bg-[#E67E22] flex items-center justify-center text-white text-xs font-bold overflow-hidden relative select-none">
            {user?.avatarUrl ? (
              <Image
                src={user.avatarUrl}
                alt={user.fullName || 'User'}
                fill
                className="object-cover"
              />
            ) : (
              getInitials(user?.fullName || '')
            )}
          </div>
          <div className="hidden sm:flex flex-col items-start pr-1 text-left">
            <span className="text-xs font-semibold text-neutral-900 dark:text-white leading-tight">
              {user?.fullName?.split(' ')[0] || t('header.myAccount')}
            </span>
            <span className="text-[10px] text-neutral-400 font-medium">
              {user?.role === 'VENDOR' ? t('header.vendorBadge') : t('header.clientBadge')}
            </span>
          </div>
          <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
        </button>
      ) : (
        <Link 
          href="/login"
          className="flex items-center justify-center w-10 h-10 rounded-lg text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
          title={t('header.login')}
          aria-label={t('header.login')}
        >
          <CircleUserRound className="w-6 h-6" strokeWidth={1.75} />
        </Link>
      )}

      {isAuthenticated && isProfileOpen && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+8px)] w-60 bg-white dark:bg-[#1a1a1a] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-black/10 dark:border-white/10 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150 origin-top-right"
        >
          <div className="p-2">
            <div className="px-3 py-1.5 border-b border-black/5 dark:border-white/5 mb-1">
              <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block">
                {user?.role === 'VENDOR' ? t('header.menuVendor') : t('header.menuPersonal')}
              </span>
              <p className="text-xs font-medium text-neutral-900 dark:text-white truncate">
                {user?.fullName || user?.email}
              </p>
            </div>

            <div className="space-y-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="w-full flex items-center px-3 py-2 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-[#E67E22]/10 hover:text-[#E67E22] transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              {user?.role === 'ADMIN' && (
                <Link
                  href="/admin"
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-[#2D5A27]/10 hover:text-[#2D5A27] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-neutral-400" strokeWidth={1.75} />
                  {t('header.admin')}
                </Link>
              )}
            </div>

            <div className="h-px bg-black/5 dark:border-white/5 my-1"></div>

            <button
              type="button"
              role="menuitem"
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.75} />
              {t('header.logout')}
            </button>
          </div>

          <div className="p-2 bg-neutral-50 dark:bg-white/5 border-t border-black/5 dark:border-white/5 text-center">
            <p className="text-[10px] font-semibold text-[#2D5A27] tracking-wider uppercase">{t('header.exclusive')}</p>
          </div>
        </div>
      )}
    </div>
  );
};


