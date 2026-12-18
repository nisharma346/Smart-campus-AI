"use client";

import Link from "next/link";
import { useLanguage } from "@/components/AppProviders";
import type { Item } from "@/lib/api";
import { getSafeHttpUrl } from "@/lib/items";
import { translations } from "@/lib/translations";

export default function ItemCard({ item }: { item: Item }) {
  const { language } = useLanguage();
  const t = translations[language];
  const imageUrl = getSafeHttpUrl(item.image_url);

  const date = new Intl.DateTimeFormat(
    language === "hi" ? "hi-IN" : "en-US",
    { dateStyle: "medium" },
  ).format(new Date(item.created_at));

  return (
    <article className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink-100/70">
      {imageUrl ? (
        <div
          aria-hidden="true"
          className="h-44 bg-cover bg-center"
          style={{ backgroundImage: `url("${imageUrl}")` }}
        />
      ) : (
        <div
          aria-hidden="true"
          className={`flex h-44 items-center justify-center ${
            item.status === "lost" ? "bg-blue-50 text-[#2878C8]" : "bg-emerald-50 text-[#16856B]"
          }`}
        >
          <svg aria-hidden="true" className="h-16 w-16" fill="none" viewBox="0 0 64 64">
            <path
              d="M22 18v-3a10 10 0 0 1 20 0v3"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="5"
            />
            <path
              d="M16 23a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6l4 28a6 6 0 0 1-6 7H18a6 6 0 0 1-6-7l4-28Z"
              fill="currentColor"
            />
            <path
              d="M20 36a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4v-9Z"
              fill="white"
              fillOpacity=".2"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
        </div>
      )}
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              item.status === "lost"
                ? "bg-blue-50 text-[#205F9D]"
                : "bg-[#E4F5F0] text-[#0B6654]"
            }`}
          >
            {item.status === "lost" ? t.statusLost : t.statusFound}
          </span>
          <time className="text-xs text-slate-500" dateTime={item.created_at}>
            {date}
          </time>
        </div>
        <h2 className="mt-4 line-clamp-1 text-lg font-extrabold text-brand-deep">
          {item.title}
        </h2>
        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-slate-600">
          {item.description}
        </p>
        <p className="mt-4 text-sm font-semibold text-slate-700">
          {item.category} <span aria-hidden="true">·</span> {item.location}
        </p>
        <Link
          className="mt-5 inline-flex rounded-xl border border-pink-200 px-4 py-2.5 text-sm font-bold text-brand-pink transition-colors hover:bg-brand-light"
          href={`/items/${item.id}`}
        >
          {t.itemDetails} →
        </Link>
      </div>
    </article>
  );
}
