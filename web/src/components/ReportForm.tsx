"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import RequireAuth from "@/components/RequireAuth";
import { useLanguage } from "@/components/AppProviders";
import { api, type Item, type ItemInput } from "@/lib/api";
import { getSafeHttpUrl } from "@/lib/items";
import { translations } from "@/lib/translations";

export default function ReportForm({ status }: { status: Item["status"] }) {
  const { language } = useLanguage();
  const t = translations[language];
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [createdItem, setCreatedItem] = useState<Item | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim();
    const location = String(formData.get("location") ?? "").trim();
    const rawImageUrl = String(formData.get("image_url") ?? "").trim();
    const imageUrl = rawImageUrl ? getSafeHttpUrl(rawImageUrl) : null;

    const validationError =
      title.length < 2 || title.length > 150
        ? t.titleRequired
        : description.length < 5
          ? t.descriptionRequired
          : category.length < 2 || category.length > 100
            ? t.categoryRequired
            : location.length < 2 || location.length > 255
              ? t.locationRequired
              : "";

    if (validationError) {
      setError(validationError);
      return;
    }

    if (rawImageUrl && !imageUrl) {
      setError(t.imageUrlInvalid);
      return;
    }

    const payload: ItemInput = {
      title,
      description,
      category,
      location,
      image_url: imageUrl,
      status,
    };

    setPending(true);
    try {
      const item = await api.createItem(payload);
      setCreatedItem(item);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : t.reportError,
      );
    } finally {
      setPending(false);
    }
  }

  const isLost = status === "lost";

  return (
    <RequireAuth>
      <section className="mx-auto max-w-2xl rounded-3xl border border-pink-100 bg-white p-6 shadow-xl shadow-pink-100/70 sm:p-9">
        <p className="text-xs font-extrabold tracking-[3px] text-brand-pink">
          SMART CAMPUS AI
        </p>
        <h1 className="mt-3 text-3xl font-black text-brand-deep">
          {isLost ? t.lostReportTitle : t.foundReportTitle}
        </h1>
        <p className="mt-3 leading-7 text-slate-600">
          {isLost ? t.lostReportIntro : t.foundReportIntro}
        </p>

        {createdItem ? (
          <div className="mt-7 rounded-2xl border border-[#B8E5D8] bg-[#F0FAF7] p-5">
            <p className="font-semibold text-[#0B6654]" role="status">
              {t.reportCreated}
            </p>
            <p className="mt-2 font-bold text-brand-deep">
              {createdItem.title}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                className="rounded-xl bg-brand-pink px-5 py-3 font-bold text-white transition-opacity hover:opacity-90"
                href={`/items/${createdItem.id}`}
              >
                {t.itemDetails}
              </Link>
              <Link
                className="rounded-xl border border-pink-200 px-5 py-3 font-bold text-brand-deep transition-colors hover:bg-brand-light"
                href="/items"
              >
                {t.viewItems}
              </Link>
            </div>
          </div>
        ) : (
          <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-semibold text-brand-deep">
              {t.itemTitle}
              <input
                className="mt-2 w-full rounded-xl border border-pink-200 px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
                maxLength={150}
                minLength={2}
                name="title"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-brand-deep">
              {t.itemDescription}
              <textarea
                className="mt-2 min-h-32 w-full resize-y rounded-xl border border-pink-200 px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
                minLength={5}
                name="description"
                required
                rows={4}
              />
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-brand-deep">
                {t.category}
                <input
                  className="mt-2 w-full rounded-xl border border-pink-200 px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
                  maxLength={100}
                  minLength={2}
                  name="category"
                  required
                />
              </label>
              <label className="block text-sm font-semibold text-brand-deep">
                {t.location}
                <input
                  className="mt-2 w-full rounded-xl border border-pink-200 px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
                  maxLength={255}
                  minLength={2}
                  name="location"
                  required
                />
              </label>
            </div>

            <label className="block text-sm font-semibold text-brand-deep">
              {t.imageUrl}
              <input
                className="mt-2 w-full rounded-xl border border-pink-200 px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
                maxLength={500}
                name="image_url"
                type="url"
              />
            </label>

            {error && (
              <p
                aria-live="polite"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                role="alert"
              >
                {error}
              </p>
            )}

            <button
              className="w-full rounded-xl bg-brand-pink px-5 py-3.5 font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={pending}
              type="submit"
            >
              {pending ? t.loading : t.submitReport}
            </button>
          </form>
        )}
      </section>
    </RequireAuth>
  );
}
