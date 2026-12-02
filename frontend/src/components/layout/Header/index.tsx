"use client";

import { useCallback, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Bell, Menu, Search, ShoppingBag } from "lucide-react";
import { SearchBar } from "./components/SearchBar";
import { DesktopHeader } from "./components/DesktopHeader";
import { MobileSidebar } from "./components/MobileSidebar";
import Logo from "@/components/Logo";
import { useCart } from "@/features/cart/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/i18n/useT";
import { useAppNotifications } from "@/hooks/useAppNotifications";
import { getCategories } from "@/features/products/services/product.service";
import { mockCategories } from "@/features/products/data/mocks";
import { Category } from "@/types/category.types";
import { translateCategoryName } from "@/i18n/categoryNames";

/**
 * Inner component keyed by `pathname`.
 * When the route changes, React remounts this component,
 * which naturally resets all overlay states to `false`.
 */
const HeaderOverlays = ({
  pathname,
  totalItems,
  isAuthenticated,
  isAuthLoading,
  user,
  logout,
  categories,
  isCategoriesLoading,
}: {
  pathname: string;
  totalItems: number;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  user: ReturnType<typeof useAuth>["user"];
  logout: () => Promise<void>;
  categories: Category[];
  isCategoriesLoading: boolean;
}) => {
  const { t } = useT();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);
  const { unreadCount } = useAppNotifications();

  const findCategoryByKeywords = (keywords: string[]) =>
    categories.find((cat) => {
      const lower = cat.name.toLowerCase();
      return keywords.some((kw) => lower.includes(kw));
    });

  const techCat = findCategoryByKeywords(["électron", "electron", "high-tech", "tech"]);
  const modeCat = findCategoryByKeywords(["mode", "fashion", "vêtement", "vetement"]);

  const navLinks = [
    { id: "/products", label: t("home.homeView.dealsTitle"), icon: "local_fire_department", highlight: true },
    { id: "/products?sortBy=newest", label: t("home.homeView.newTitle"), icon: "fiber_new" },
    { id: "/sellers", label: t("search.shops"), icon: "store" },
    { id: "/compare", label: t("header.nav.compare"), icon: "compare_arrows" },
    {
      id: techCat ? `/products?category=${techCat.id}` : "/products?search=Électronique",
      label: techCat ? translateCategoryName(techCat.name, t) : t("home.categories.names.electronique"),
      icon: "devices",
    },
    {
      id: modeCat ? `/products?category=${modeCat.id}` : "/products?search=Mode",
      label: modeCat ? translateCategoryName(modeCat.name, t) : t("home.categories.names.mode"),
      icon: "checkroom",
    },
  ];

  const isActive = (path: string) => pathname === path;
  const isAuthPage = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/verify-otp",
  ].some((path) => pathname.startsWith(path));

  return (
    <>
      <DesktopHeader
        navLinks={navLinks}
        isAuthenticated={isAuthenticated}
        isAuthLoading={isAuthLoading}
        user={user}
        logout={logout}
        totalItems={totalItems}
        categories={categories}
        isCategoriesLoading={isCategoriesLoading}
      />

      <div
        className={`w-full px-4 md:px-6 h-16 md:h-20 flex lg:hidden items-center ${isAuthPage ? "justify-center" : "justify-between"} gap-2 relative`}
      >
        {isAuthPage && (
          <Link
            href="/"
            className="absolute left-4 p-2  bg-[#E67E22]/10 text-[#E67E22] hover:bg-[#E67E22]/20 transition-colors border border-[#E67E22]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
            title={t("header.backToHome")}
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.75} />
          </Link>
        )}

        {!isSearchExpanded && (
          <Link
            href="/"
            id="mobile-header-logo"
            aria-label="WapiBei — Accueil"
            className={`flex items-center cursor-pointer shrink-0 ${isAuthPage ? "mx-auto" : ""}`}
          >
            <Logo iconClassName="w-7 h-7 md:w-8 md:h-8" textClassName="text-lg md:text-2xl" />
          </Link>
        )}

        {!isAuthPage && (
          <SearchBar
            isSearchExpanded={isSearchExpanded}
            setIsSearchExpanded={setIsSearchExpanded}
          />
        )}

        {!isSearchExpanded && !isAuthPage && (
          <div className="flex items-center gap-1 md:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchExpanded(true)}
              className="md:hidden flex size-11 shrink-0 items-center justify-center  text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
              aria-label={t("header.search")}
            >
              <Search className="w-5 h-5" strokeWidth={1.75} />
            </button>

            {isAuthenticated && (
              <Link
                href="/notifications"
                className="lg:hidden relative flex size-11 shrink-0 items-center justify-center  text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
                aria-label={t("header.notifications")}
              >
                <Bell className="w-5 h-5" strokeWidth={1.75} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 bg-[#E67E22] text-white text-[10px] font-semibold flex items-center justify-center rounded-full tabular-nums ring-2 ring-white dark:ring-[#111]">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Link>
            )}

            <Link
              href="/cart"
              className="lg:hidden relative flex size-11 shrink-0 items-center justify-center  text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
              aria-label={t("header.viewCart")}
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />
              {totalItems > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 right-1 z-10 flex h-4 min-w-4 items-center justify-center rounded-full ring-2 ring-white bg-[#E67E22] px-1 text-[10px] font-semibold leading-none tabular-nums text-white dark:ring-[#111]"
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden flex size-11 shrink-0 items-center justify-center  text-neutral-700 dark:text-neutral-300 hover:text-[#E67E22] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
              aria-label={t("header.menu")}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>

      {!isAuthPage && (
        <MobileSidebar
          isOpen={isMobileMenuOpen}
          onClose={closeMobileMenu}
          navLinks={navLinks}
          isAuthenticated={isAuthenticated}
          isAuthLoading={isAuthLoading}
          user={user}
          onLogout={logout}
        />
      )}
    </>
  );
};

export const Header = () => {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    getCategories()
      .then((res) => {
        if (mounted && res.success && res.data?.length) {
          setCategories(res.data);
        }
      })
      .finally(() => {
        if (mounted) setIsCategoriesLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white dark:border-white/10 dark:bg-[#111]">
      <HeaderOverlays
        key={pathname}
        pathname={pathname}
        totalItems={totalItems}
        isAuthenticated={isAuthenticated}
        isAuthLoading={isLoading}
        user={user}
        logout={logout}
        categories={categories}
        isCategoriesLoading={isCategoriesLoading}
      />
    </header>
  );
};
