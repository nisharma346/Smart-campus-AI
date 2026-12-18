"use client";

import { useEffect, useMemo, useState } from "react";
import ItemCard from "@/components/ItemCard";
import RequireAuth from "@/components/RequireAuth";
import { useAuth, useLanguage } from "@/components/AppProviders";
import { api, type Item } from "@/lib/api";
import { translations } from "@/lib/translations";

type StatusFilter = "all" | Item["status"];

export default function ItemsBrowser({
  initialQuery,
}: {
  initialQuery: string;
}) {
  const { status } = useAuth();
  const { language } = useLanguage();
  const t = translations[language];
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState(initialQuery);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (status !== "authenticated") {
      return;
    }
    let active = true;

    api
      .listItems(filter === "all" ? undefined : filter)
      .then((response) => {
        if (active) {
          setItems(response);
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
  }, [filter, reloadKey, status, t.unexpectedError]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(
      language === "hi" ? "hi-IN" : "en-US",
    );
    if (!normalizedQuery) {
      return items;
    }
    return items.filter((item) =>
      [item.title, item.description, item.category, item.location]
        .join(" ")
        .toLocaleLowerCase(language === "hi" ? "hi-IN" : "en-US")
        .includes(normalizedQuery),
    );
  }, [items, language, query]);

  return (
    <RequireAuth>
      <div>
          <div className="mb-9">
            <p className="text-xs font-extrabold tracking-[3px] text-brand-pink">
              SMART CAMPUS AI
            </p>
            <h1 className="mt-3 text-3xl font-black text-brand-deep sm:text-4xl">
              {t.browseTitle}
            </h1>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              {t.browseIntro}
            </p>
          </div>

          <div className="mb-7 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <label className="sr-only" htmlFor="item-search">
              {t.search}
            </label>
            <input
              className="w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-brand-deep outline-none placeholder:text-slate-400 focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
              id="item-search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.search}
              type="search"
              value={query}
            />
            <label className="sr-only" htmlFor="status-filter">
              {t.allStatuses}
            </label>
            <select
              className="rounded-xl border border-pink-200 bg-white px-4 py-3 font-semibold text-brand-deep outline-none focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
              id="status-filter"
              onChange={(event) => {
                const nextFilter = event.target.value;
                if (
                  nextFilter === "all" ||
                  nextFilter === "lost" ||
                  nextFilter === "found"
                ) {
                  setLoading(true);
                  setError("");
                  setFilter(nextFilter);
                }
              }}
              value={filter}
            >
              <option value="all">{t.allStatuses}</option>
              <option value="lost">{t.lostItems}</option>
              <option value="found">{t.foundItems}</option>
            </select>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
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
            <p aria-live="polite" className="py-16 text-center text-slate-600">
              {t.loading}
            </p>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-pink-200 bg-white px-6 py-14 text-center">
              <h2 className="text-xl font-bold text-brand-deep">{t.noItems}</h2>
              <p className="mt-2 text-slate-600">{t.noItemsHint}</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <ItemCard item={item} key={item.id} />
              ))}
            </div>
          )}
      </div>
    </RequireAuth>
  );
}
