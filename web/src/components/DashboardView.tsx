"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import ItemCard from "@/components/ItemCard";
import RequireAuth from "@/components/RequireAuth";
import { useAuth, useLanguage } from "@/components/AppProviders";
import { api, type Item } from "@/lib/api";
import { translations } from "@/lib/translations";

export default function DashboardView() {
  const { user, status } = useAuth();
  const { language } = useLanguage();
  const t = translations[language];
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (status !== "authenticated" || !user) {
      return;
    }
    let active = true;

    api
      .listItems()
      .then((response) => {
        if (active && user) {
          setItems(
            response.filter((item) => item.reported_by === user.id),
          );
        }
      })
      .catch((caughtError: unknown) => {
        if (active) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : t.unexpectedError,
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [reloadKey, status, t.unexpectedError, user]);

  return (
    <AppShell>
      <RequireAuth>
        <div>
          <div className="rounded-3xl bg-brand-light p-6 sm:p-9">
            <p className="text-xs font-extrabold tracking-[3px] text-brand-pink">
              {t.account}
            </p>
            <h1 className="mt-3 text-3xl font-black text-brand-deep sm:text-4xl">
              {t.dashboardTitle}
            </h1>
            <p className="mt-3 text-slate-700">
              {user?.full_name ? `${user.full_name} — ` : ""}
              {t.dashboardIntro}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                className="rounded-xl bg-brand-pink px-5 py-3 font-bold text-white transition-opacity hover:opacity-90"
                href="/report/lost"
              >
                {t.reportLost}
              </Link>
              <Link
                className="rounded-xl border border-pink-200 bg-white px-5 py-3 font-bold text-brand-deep transition-colors hover:border-brand-pink"
                href="/report/found"
              >
                {t.reportFound}
              </Link>
              <Link
                className="rounded-xl border border-pink-200 bg-white px-5 py-3 font-bold text-brand-deep transition-colors hover:border-brand-pink"
                href="/items"
              >
                {t.viewItems}
              </Link>
            </div>
          </div>

          <section className="mt-10">
            <h2 className="text-2xl font-black text-brand-deep">
              {t.yourReports}
            </h2>
            {error && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
                {error}
                <button
                  className="ml-3 font-bold underline"
                  onClick={() => {
                    setLoading(true);
                    setError("");
                    setReloadKey((key) => key + 1);
                  }}
                  type="button"
                >
                  {t.retry}
                </button>
              </div>
            )}
            {error ? null : loading ? (
              <p aria-live="polite" className="py-12 text-center text-slate-600">
                {t.loading}
              </p>
            ) : !items.length ? (
              <div className="mt-5 rounded-2xl border border-dashed border-pink-200 bg-white px-6 py-12 text-center">
                <p className="font-semibold text-brand-deep">{t.noReports}</p>
              </div>
            ) : (
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <ItemCard item={item} key={item.id} />
                ))}
              </div>
            )}
          </section>
        </div>
      </RequireAuth>
    </AppShell>
  );
}
