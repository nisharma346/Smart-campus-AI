"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth, useLanguage } from "@/components/AppProviders";
import { translations } from "@/lib/translations";

export default function RequireAuth({ children }: { children: ReactNode }) {
  const { status, error, refresh } = useAuth();
  const { language } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const t = translations[language];

  useEffect(() => {
    if (status === "unauthenticated") {
      const requestedPath = `${pathname}${window.location.search}`;
      router.replace(`/login?next=${encodeURIComponent(requestedPath)}`);
    }
  }, [pathname, router, status]);

  if (status === "loading") {
    return (
      <p aria-live="polite" className="py-16 text-center text-slate-600">
        {t.loading}
      </p>
    );
  }

  if (status === "error") {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-7 text-center shadow-sm">
        <p className="font-semibold text-red-800" role="alert">
          {error ?? t.authUnavailable}
        </p>
        <button
          className="mt-5 rounded-xl bg-brand-pink px-5 py-3 font-bold text-white transition-opacity hover:opacity-90"
          onClick={() => {
            void refresh().catch(() => undefined);
          }}
          type="button"
        >
          {t.retry}
        </button>
      </div>
    );
  }

  if (status !== "authenticated") {
    return null;
  }

  return children;
}
