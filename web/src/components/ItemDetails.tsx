"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import RequireAuth from "@/components/RequireAuth";
import { useAuth, useLanguage } from "@/components/AppProviders";
import { api, type Item, type ItemMatchesResponse } from "@/lib/api";
import { getSafeHttpUrl } from "@/lib/items";
import { translations } from "@/lib/translations";

export default function ItemDetails({ id }: { id: number }) {
  const { user, status } = useAuth();
  const { language } = useLanguage();
  const t = translations[language];
  const [item, setItem] = useState<Item | null>(null);
  const [matches, setMatches] = useState<ItemMatchesResponse | null>(null);
  const [loadingItem, setLoadingItem] = useState(true);
  const [loadingMatches, setLoadingMatches] = useState(true);
  const [itemError, setItemError] = useState("");
  const [matchError, setMatchError] = useState("");
  const [matchRetry, setMatchRetry] = useState(0);

  useEffect(() => {
    if (status !== "authenticated") {
      return;
    }
    let active = true;

    api
      .getItem(id)
      .then((response) => {
        if (active) {
          setItem(response);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setItemError(
            error instanceof Error ? error.message : t.unexpectedError,
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoadingItem(false);
        }
      });

    api
      .getMatches(id)
      .then((response) => {
        if (active) {
          setMatches(response);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setMatchError(
            error instanceof Error ? error.message : t.matchingUnavailable,
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoadingMatches(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id, matchRetry, status, t.matchingUnavailable, t.unexpectedError]);

  const imageUrl = getSafeHttpUrl(item?.image_url ?? null);
  const date = item
    ? new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-US", {
        dateStyle: "long",
        timeStyle: "short",
      }).format(new Date(item.created_at))
    : "";

  return (
    <RequireAuth>
      {loadingItem ? (
          <p aria-live="polite" className="py-16 text-center text-slate-600">
            {t.loading}
          </p>
        ) : itemError || !item ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-pink-100 bg-white p-8 text-center">
            <p className="font-semibold text-brand-deep" role="alert">
              {itemError || t.itemNotFound}
            </p>
            <Link
              className="mt-5 inline-flex rounded-xl bg-brand-pink px-5 py-3 font-bold text-white"
              href="/items"
            >
              {t.viewItems}
            </Link>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl">
            <Link
              className="mb-6 inline-flex font-semibold text-brand-pink hover:underline"
              href="/items"
            >
              ← {t.viewItems}
            </Link>

            <article className="overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm">
              {imageUrl && (
                <div
                  aria-hidden="true"
                  className="h-64 bg-cover bg-center sm:h-80"
                  style={{ backgroundImage: `url("${imageUrl}")` }}
                />
              )}
              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      item.status === "lost"
                        ? "bg-blue-50 text-[#205F9D]"
                        : "bg-[#E4F5F0] text-[#0B6654]"
                    }`}
                  >
                    {item.status === "lost" ? t.statusLost : t.statusFound}
                  </span>
                  <time className="text-sm text-slate-500" dateTime={item.created_at}>
                    {t.reported}: {date}
                  </time>
                  {user?.id === item.reported_by && (
                    <span className="text-sm font-semibold text-[#0B6654]">
                      {t.byYou}
                    </span>
                  )}
                </div>
                <h1 className="mt-5 text-3xl font-black text-brand-deep sm:text-4xl">
                  {item.title}
                </h1>
                <p className="mt-4 leading-7 text-slate-700">
                  {item.description}
                </p>
                <dl className="mt-7 grid gap-4 rounded-2xl bg-brand-light p-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-slate-600">
                      {t.category}
                    </dt>
                    <dd className="mt-1 font-semibold text-brand-deep">
                      {item.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-slate-600">
                      {t.location}
                    </dt>
                    <dd className="mt-1 font-semibold text-brand-deep">
                      {item.location}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>

            <section className="mt-9">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-light text-xl text-brand-pink">
                  ✦
                </span>
                <div>
                  <p className="text-xs font-extrabold tracking-[2px] text-brand-pink">
                    SMART CAMPUS AI
                  </p>
                  <h2 className="mt-1 text-2xl font-black text-brand-deep">
                    {t.matchCenter}
                  </h2>
                </div>
              </div>

              <p className="mt-4 rounded-xl border border-[#B8E5D8] bg-[#F0FAF7] p-4 text-sm leading-6 text-[#0B6654]">
                {t.similarityWarning}
              </p>

              {matchError && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" role="status">
                  <p>{matchError}</p>
                  <button
                    className="mt-2 font-bold underline"
                    onClick={() => {
                      setLoadingMatches(true);
                      setMatchError("");
                      setMatchRetry((retry) => retry + 1);
                    }}
                    type="button"
                  >
                    {t.retry}
                  </button>
                </div>
              )}

              {loadingMatches ? (
                <p aria-live="polite" className="py-8 text-center text-slate-600">
                  {t.loading}
                </p>
              ) : matchError ? null : matches?.matches.length ? (
                <div className="mt-5 space-y-3">
                  {matches.matches.map((match) => {
                    const isPromising = match.similarity_score >= 70;
                    return (
                      <article
                        className="flex flex-col gap-3 rounded-2xl border border-pink-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                        key={match.item_id}
                      >
                        <div>
                          <span
                            className={`mb-2 inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                              match.status === "lost"
                                ? "bg-blue-50 text-[#205F9D]"
                                : "bg-[#E4F5F0] text-[#0B6654]"
                            }`}
                          >
                            {match.status === "lost"
                              ? t.statusLost
                              : t.statusFound}
                          </span>
                          <Link
                            className="font-bold text-brand-deep hover:text-brand-pink hover:underline"
                            href={`/items/${match.item_id}`}
                          >
                            {match.title}
                          </Link>
                          <p className="mt-1 text-sm text-slate-600">
                            {match.category} · {match.location}
                          </p>
                          <p className="mt-2 text-xs text-slate-500">
                            {match.result ===
                            "Candidate match for further verification"
                              ? t.matchExplanation
                              : match.result}
                          </p>
                        </div>
                        <div
                          className={`shrink-0 rounded-xl px-4 py-2 text-center ${
                            isPromising
                              ? "bg-[#E4F5F0] text-[#0B6654]"
                              : "bg-brand-light text-brand-deep"
                          }`}
                        >
                          <p className="text-lg font-extrabold">
                            {match.similarity_score.toFixed(1)}%
                          </p>
                          <p className="text-xs font-semibold">
                            {isPromising ? t.promisingMatch : t.matchCandidate}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-dashed border-pink-200 bg-white px-6 py-10 text-center">
                  <h3 className="font-bold text-brand-deep">{t.noMatches}</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {t.noMatchesHint}
                  </p>
                </div>
              )}
            </section>
          </div>
        )}
    </RequireAuth>
  );
}
