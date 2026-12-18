"use client";

import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import { translations } from "@/lib/translations";
import { useLanguage } from "@/components/AppProviders";

export default function AppShell({
  children,
  activePage,
}: {
  children: ReactNode;
  activePage?: "home" | "items";
}) {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="flex min-h-screen flex-col bg-brand-white text-brand-deep">
      <SiteHeader activePage={activePage} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 lg:px-8 lg:py-14">
        {children}
      </main>
      <footer className="bg-brand-deep px-5 py-7 text-center text-sm text-pink-100">
        <p className="font-bold text-white">Smart Campus AI</p>
        <p className="mt-2">{t.footer}</p>
      </footer>
    </div>
  );
}
