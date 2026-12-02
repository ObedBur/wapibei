'use client';

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { VendorSidebar } from "@/components/layout/VendorSidebar";
import { SplashScreen } from "@/components/SplashScreen";
import { useAuth } from "@/context/AuthContext";

const AUTH_PATHS = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-otp"];

export default function RootLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const isAdminPage = pathname?.startsWith('/admin');
  const isDashboardPage = pathname?.startsWith('/dashboard') || pathname?.startsWith('/settings');
  const isAuthPage = AUTH_PATHS.some((path) => pathname?.startsWith(path));

  // Affiché une fois au chargement/rechargement complet sur les pages publiques (pas en navigation interne)
  const [showSplash, setShowSplash] = useState(() => !isAdminPage && !isDashboardPage && !isAuthPage);

  // Reset scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isAdminPage) {
    return <>{children}</>;
  }

  if (isDashboardPage) {
    return (
      <div className="flex flex-row min-h-screen bg-background text-foreground font-sans antialiased">
        {/* Left column sidebar — desktop only (hidden on mobile/tablet) */}
        <div className="hidden lg:block shrink-0 z-50">
          <VendorSidebar user={user} />
        </div>

        {/* Right column: Navbar + Main content */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen relative">
          <DashboardHeader />

          <div className="flex-1">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {showSplash && (
        <SplashScreen
          duration={1800}
          onFinish={() => setShowSplash(false)}
        />
      )}
      <Header />
      <main className="flex-1 min-h-[calc(100vh-96px)]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
