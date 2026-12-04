"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail } from "lucide-react";
import Logo from "@/components/Logo";
import { useT } from "@/i18n/useT";
import { mockCategories } from "@/features/products/data/mocks";

const CATEGORY_ID_BY_NAME: Record<string, number> = Object.fromEntries(
  mockCategories.map((c) => [c.name, c.id]),
);

const FooterLink = ({
  href,
  label,
  dotColor = "bg-[#E67E22]/40",
}: {
  href: string;
  label: string;
  dotColor?: string;
}) => (
  <li>
    <Link
      href={href}
      className="group flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-[#E67E22] dark:text-neutral-400"
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-none transition-colors group-hover:bg-[#E67E22] ${dotColor}`}
      />
      {label}
    </Link>
  </li>
);

export const Footer: React.FC = () => {
  const pathname = usePathname();
  const { t } = useT();
  const authPaths = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-otp"];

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
    const id = CATEGORY_ID_BY_NAME[catName];
    return id ? `/products?category=${id}` : "/products";
  };

  return (
    <footer className="border-t border-neutral-200 bg-white pt-14 pb-10 text-neutral-900 dark:border-white/10 dark:bg-[#111] dark:text-white">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 xl:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Logo officiel du Header & Slogan (Col 4) */}
          <div className="space-y-4 lg:col-span-4">
            <Link
              href="/"
              aria-label="WapiBei — Accueil"
              className="inline-flex flex-col items-start gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22]"
            >
              <Logo iconClassName="w-9 h-9" textClassName="text-2xl" />
              <span className="text-[10px] font-medium leading-none tracking-wide text-neutral-500 dark:text-neutral-400">
                {t("header.marketSignature")}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {t("footer.description")}
            </p>
          </div>

          {/* Navigation (Col 2) */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="text-xs font-semibold text-[#2D5A27] dark:text-emerald-400">
              {t("footer.navigation")}
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <FooterLink key={link.label} {...link} />
              ))}
            </ul>
          </div>

          {/* Secteurs (Col 3) */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-xs font-semibold text-[#2D5A27] dark:text-emerald-400">
              {t("footer.sectors")}
            </h4>
            <ul className="space-y-3">
              {SECTORS.map((s) => (
                <FooterLink
                  key={s.key}
                  label={t(s.key)}
                  href={sectorHref(s.catName)}
                  dotColor="bg-[#2D5A27]/35 dark:bg-emerald-500/40"
                />
              ))}
            </ul>
          </div>

          {/* Contact (Col 3) */}
          <div className="space-y-5 rounded-none border border-black/10 bg-neutral-50 p-6 dark:border-white/10 dark:bg-[#141414] lg:col-span-3">
            <h4 className="text-xs font-semibold text-[#2D5A27] dark:text-emerald-400">
              {t("footer.customerService")}
            </h4>
            <ContactItem icon={Phone} label={t("footer.phone")} value="+243 999 123 456" />
            <ContactItem icon={Mail} label={t("footer.emailSupport")} value="contact@wapibei.cd" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-neutral-200 pt-8 text-[11px] text-neutral-500 dark:border-white/10 dark:text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-1.5">
            <Link href="/privacy" className="transition-colors hover:text-[#E67E22]">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#E67E22]">
              {t("footer.terms")}
            </Link>
            <Link href="/cookies" className="transition-colors hover:text-[#E67E22]">
              {t("footer.cookies")}
            </Link>
            <Link href="/mentions-legales" className="transition-colors hover:text-[#E67E22]">
              {t("footer.legal")}
            </Link>
          </div>
          <p className="text-neutral-500 dark:text-neutral-500">
            {t("footer.rightsReserved").replace("{year}", String(new Date().getFullYear()))}
          </p>
        </div>
      </div>
    </footer>
  );
};

const ContactItem = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) => (
  <div className="flex items-start gap-3">
    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-none bg-[#E67E22]/10">
      <Icon size={15} className="text-[#E67E22]" />
    </div>
    <div>
      <p className="mb-0.5 text-[10px] text-neutral-500 dark:text-neutral-400">{label}</p>
      <p className="text-sm font-semibold text-neutral-900 dark:text-white">{value}</p>
    </div>
  </div>
);
