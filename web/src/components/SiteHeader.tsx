"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth, useLanguage } from "@/components/AppProviders";
import { translations } from "@/lib/translations";

export default function SiteHeader({
  activePage,
}: {
  activePage?: "home" | "items";
}) {
  const { language, setLanguage } = useLanguage();
  const { user, status, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const router = useRouter();
  const t = translations[language];

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
      setMobileMenuOpen(false);
      router.push("/");
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : t.unexpectedError,
      );
    }
  }

  const links = [
    { href: "/", label: t.navHome, id: "home" },
    { href: "/#how-it-works", label: t.navHow, id: "how" },
    { href: "/items", label: t.navBrowse, id: "items" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-pink-100 bg-brand-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link aria-label="Smart Campus AI home" className="flex items-center gap-3" href="/">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-pink text-2xl text-white shadow-lg shadow-pink-200">
            ✦
          </span>
          <span>
            <span className="block text-lg font-extrabold tracking-tight text-brand-deep">
              Smart Campus <span className="text-brand-pink">AI</span>
            </span>
            <span className="block text-[10px] font-semibold tracking-[2px] text-slate-500">
              LOST &amp; FOUND PLATFORM
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              className={`text-sm font-semibold transition-colors hover:text-brand-pink ${
                link.id === activePage ? "text-brand-pink" : "text-slate-600"
              }`}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label={t.language}
            className="rounded-xl border border-pink-200 px-3 py-2 text-sm font-bold text-brand-deep transition-colors hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink"
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            type="button"
          >
            {language === "en" ? "हिंदी" : "English"}
          </button>
          {status === "authenticated" && user ? (
            <>
              <Link
                className="hidden rounded-xl bg-brand-deep px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-pink sm:block"
                href="/dashboard"
              >
                {t.navDashboard}
              </Link>
              <button
                className="hidden rounded-xl border border-pink-200 px-4 py-2.5 text-sm font-bold text-brand-deep transition-colors hover:bg-brand-light sm:block"
                onClick={handleLogout}
                type="button"
              >
                {t.logout}
              </button>
            </>
          ) : status === "loading" ? (
            <span aria-label={t.loading} className="hidden h-10 w-20 animate-pulse rounded-xl bg-pink-100 sm:block" />
          ) : (
            <>
              <Link
                className="hidden rounded-xl px-3 py-2.5 text-sm font-bold text-brand-deep transition-colors hover:text-brand-pink sm:block"
                href="/login"
              >
                {t.login}
              </Link>
              <Link
                className="hidden rounded-xl bg-brand-pink px-4 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 sm:block"
                href="/signup"
              >
                {t.signup}
              </Link>
            </>
          )}
          <button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.closeMenu : t.menu}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-200 text-brand-deep transition-colors hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
          >
            <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {logoutError && (
        <p aria-live="polite" className="mx-auto max-w-7xl px-5 pb-3 text-sm text-red-700" role="alert">
          {logoutError}
        </p>
      )}

      {mobileMenuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-pink-100 bg-white px-5 py-3 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <Link
                className="rounded-lg px-3 py-3 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-light hover:text-brand-pink"
                href={link.href}
                key={link.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {status === "authenticated" ? (
              <>
                <Link
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-brand-deep hover:bg-brand-light"
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.navDashboard}
                </Link>
                <button
                  className="rounded-lg px-3 py-3 text-left text-sm font-semibold text-brand-deep hover:bg-brand-light"
                  onClick={handleLogout}
                  type="button"
                >
                  {t.logout}
                </button>
              </>
            ) : status !== "loading" ? (
              <>
                <Link
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-brand-deep hover:bg-brand-light"
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.login}
                </Link>
                <Link
                  className="rounded-lg bg-brand-pink px-3 py-3 text-sm font-bold text-white"
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.signup}
                </Link>
              </>
            ) : null}
          </div>
        </nav>
      )}
    </header>
  );
}
