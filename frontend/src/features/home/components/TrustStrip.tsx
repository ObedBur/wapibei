"use client";

import React from "react";
import { ShieldCheck, Bike, Smartphone, Store } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Paiement WapiSafe",
    desc: "Votre argent libéré après réception",
  },
  {
    icon: Bike,
    title: "Livraison motard 2 $",
    desc: "Dans tout Goma, même jour",
  },
  {
    icon: Smartphone,
    title: "M-Pesa · Airtel Money",
    desc: "Paiement mobile accepté partout",
  },
  {
    icon: Store,
    title: "Retrait comptoir",
    desc: "Récupérez chez le vendeur",
  },
];

export const TrustStrip: React.FC = () => {
  return (
    <div className="bg-neutral-900 dark:bg-black border-t border-white/5 py-6">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {TRUST_ITEMS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="shrink-0 w-9 h-9 rounded-lg bg-[#E67E22]/10 flex items-center justify-center">
                <Icon size={18} className="text-[#E67E22]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white leading-tight">{title}</p>
                <p className="text-[10px] text-neutral-400 mt-0.5 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
