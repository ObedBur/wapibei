import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { CartProvider } from "@/features/cart/context/CartContext";
import { Toaster } from "@/components/ui/Toaster";
import RootLayoutContent from "./RootLayoutContent";
import { CookieConsent } from "@/components/CookieConsent";
import { DEFAULT_LANGUAGE, getOpenGraphLocale } from '@/i18n/translations';

// Utilisation d'une pile de polices système moderne pour éviter les délais de téléchargement Google Fonts
const outfit = {
  variable: "--font-outfit",
  className: "font-sans",
};

const clashDisplay = localFont({
  src: "./fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash",
  weight: "200 700",
  display: "swap",
});

// La langue est désormais appliquée côté client par SettingsContext
// (document.documentElement.lang), ce qui permet au layout de rester statique
// et autorise l'ISR sur les pages publiques comme la home.
const readRequestLanguage = () => DEFAULT_LANGUAGE;

export const generateMetadata = async (): Promise<Metadata> => {
  const lang = readRequestLanguage();

  return {
    title: {
      default: 'WapiBei - Marketplace N°1 en Afrique',
      template: '%s | WapiBei',
    },
    description:
      'La Marketplace de confiance en Afrique. Comparez les prix des produits agricoles, high-tech et mode à travers tout le continent.',
    icons: {
      icon: '/icon.svg',
    },
    metadataBase: new URL('https://wapibei.com'),
    openGraph: {
      title: 'WapiBei - Marketplace N°1 en Afrique',
      description:
        'La Marketplace de confiance en Afrique. Comparez les prix des produits agricoles, high-tech et mode à travers tout le continent.',
      url: 'https://wapibei.com',
      siteName: 'WapiBei',
      images: [
        {
          url: '/shopping-cart.png',
          width: 1200,
          height: 630,
          alt: 'WapiBei Shopping Cart Logo',
        },
      ],
      type: 'website',
      locale: getOpenGraphLocale(lang),
    },
    twitter: {
      card: 'summary_large_image',
      title: 'WapiBei - Marketplace N°1 en Afrique',
      description: 'La Marketplace de confiance en Afrique.',
      images: ['/shopping-cart.png'],
    },
  };
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = readRequestLanguage();

  return (
    <html lang={lang} className={`scroll-smooth ${outfit.variable} ${clashDisplay.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${outfit.className} antialiased text-deep-blue dark:text-white min-h-screen flex flex-col`}>
        <Providers>
          <CartProvider>
            <RootLayoutContent>{children}</RootLayoutContent>

            <CookieConsent />

            <Toaster />
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
