"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from 'next/image';
import { Phone, Mail } from "lucide-react";
import { useT } from "@/i18n/useT";
import { getCategories } from "@/features/products/services/product.service";

// Cache module : évite de refetch les catégories à chaque navigation/remontage
let categoryIdCache: Record<string, number> | null = null;

// --- Sous-composant pour éviter la répétition ---
const FooterLink = ({ href, label, dotColor = "bg-[#E67E22]/30" }: { href: string; label: string; dotColor?: string }) => (
  <li>
    <Link href={href} className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#E67E22] transition-colors flex items-center gap-2 group">
      <span className={`size-1 rounded-sm group-hover:bg-[#E67E22] transition-colors ${dotColor}`}></span>
      {label}
    </Link>
  </li>
);

export const Footer: React.FC = () => {
  const pathname = usePathname();
  const { t } = useT();
  const authPaths = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-otp"];

  const [categoryIds, setCategoryIds] = useState<Record<string, number>>(
    categoryIdCache ?? {}
  );

  useEffect(() => {
    if (categoryIdCache) return;

    let cancelled = false;
    getCategories().then((res) => {
      const map: Record<string, number> = {};
      for (const c of res.success ? res.data : []) {
        map[c.name] = c.id;
      }
      categoryIdCache = map;
      if (!cancelled) setCategoryIds(map);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (authPaths.some((path) => pathname?.startsWith(path))) return null;

  const NAV_LINKS = [
    { label: t("header.nav.home"), href: "/" },
    { label: t("header.nav.products"), href: "/products" },
    { label: t("header.nav.sellers"), href: "/sellers" },
    { label: t("footer.howItWorks"), href: "/#how-it-works" },
  ];

  const SECTORS = [
    { key: "home.categories.names.electronique", catName: "Électronique" },
    { key: "home.categories.names.energie", catName: "Énergie" },
    { key: "home.categories.names.alimentation", catName: "Alimentation" },
    { key: "home.categories.names.mode", catName: "Mode" },
    { key: "home.categories.names.services", catName: "Services" },
  ];

  const sectorHref = (catName: string) => {
    const id = categoryIds[catName];
    return id ? `/products?category=${id}` : "/products";
  };

  return (
    <footer className="bg-slate-50 dark:bg-[#0b1221] text-slate-900 dark:text-white pt-14 pb-10 border-t border-slate-200 dark:border-white/10">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">

          {/* Logo & Slogan (Col 4) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-white/10 p-2 flex items-center justify-center">
                <Image
                  src="/shopping-cart.png"
                  alt="WapiBei"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Wapi<span className="text-[#E67E22]">Bei</span></h2>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
              {t("footer.description")}
            </p>
          </div>

          {/* Navigation (Col 2) */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white">{t("footer.navigation")}</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => <FooterLink key={link.label} {...link} />)}
            </ul>
          </div>

          {/* Secteurs (Col 3) */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white">{t("footer.sectors")}</h4>
            <ul className="space-y-3">
              {SECTORS.map((s) => (
                <FooterLink key={s.key} label={t(s.key)} href={sectorHref(s.catName)} dotColor="bg-slate-300 dark:bg-slate-600" />
              ))}
            </ul>
          </div>

          {/* Contact (Col 3) */}
          <div className="lg:col-span-3 space-y-5 bg-white dark:bg-slate-800/60 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white">{t("footer.customerService")}</h4>
            <ContactItem icon={Phone} label={t("footer.phone")} value="+243 999 123 456" />
            <ContactItem icon={Mail} label={t("footer.emailSupport")} value="contact@wapibei.cd" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px] text-slate-400">
          <div className="flex flex-wrap gap-x-5 gap-y-1.5">
            <Link href="/privacy" className="hover:text-[#E67E22] transition-colors">{t("footer.privacy")}</Link>
            <Link href="/terms" className="hover:text-[#E67E22] transition-colors">{t("footer.terms")}</Link>
            <Link href="/cookies" className="hover:text-[#E67E22] transition-colors">{t("footer.cookies")}</Link>
            <Link href="/mentions-legales" className="hover:text-[#E67E22] transition-colors">{t("footer.legal")}</Link>
          </div>
          <p className="text-slate-400 dark:text-slate-600">
            {t("footer.rightsReserved").replace("{year}", String(new Date().getFullYear()))}
          </p>
        </div>
      </div>
    </footer>
  );
};

// Petit composant utilitaire pour le contact (Lucide icons)
const ContactItem = ({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) => (
  <div className="flex items-start gap-3">
    <div className="shrink-0 w-8 h-8 rounded-lg bg-[#E67E22]/10 flex items-center justify-center mt-0.5">
      <Icon size={15} className="text-[#E67E22]" />
    </div>
    <div>
      <p className="text-[10px] text-slate-400 mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-slate-900 dark:text-white">{value}</p>
    </div>
  </div>
);
