"use client";

import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/components/AppProviders";
import { translations } from "@/lib/translations";

function BackpackIllustration({
  color,
  label,
}: {
  color: string;
  label: string;
}) {
  return (
    <svg
      aria-label={label}
      className="h-14 w-14"
      fill="none"
      role="img"
      viewBox="0 0 64 64"
    >
      <path
        d="M22 18v-3a10 10 0 0 1 20 0v3"
        stroke={color}
        strokeLinecap="round"
        strokeWidth="5"
      />
      <path
        d="M16 23a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6l4 28a6 6 0 0 1-6 7H18a6 6 0 0 1-6-7l4-28Z"
        fill={color}
      />
      <path
        d="M20 36a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4v-9Z"
        fill="white"
        fillOpacity=".18"
        stroke="white"
        strokeOpacity=".8"
        strokeWidth="2"
      />
      <path
        d="M28 39h8"
        stroke="white"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      <SiteHeader activePage="home" />
      <main className="min-h-screen bg-brand-white text-brand-deep" id="top">
        <section className="relative overflow-hidden bg-brand-light">
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/70 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-pink-200/50 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-4 py-2 text-xs font-extrabold tracking-wider text-brand-deep shadow-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#16A085]"
                />
                {t.badge}
              </div>

              <h1 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight text-brand-deep sm:text-6xl lg:text-7xl">
                {t.title1}
                <br />
                {t.title2}
                <br />
                <span className="text-brand-pink">{t.title3}</span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-700">
                {t.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  className="rounded-xl bg-brand-pink px-6 py-4 font-bold text-white shadow-lg shadow-pink-200 transition duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
                  href="/report/lost"
                >
                  ↗ {t.lost}
                </Link>
                <Link
                  className="rounded-xl border border-pink-200 bg-white px-6 py-4 font-bold text-brand-deep transition duration-200 hover:-translate-y-0.5 hover:border-brand-pink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink"
                  href="/report/found"
                >
                  + {t.found}
                </Link>
              </div>

              <div className="mt-9 flex items-center gap-3 text-sm font-medium text-slate-600">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E4F5F0] font-bold text-[#0B6654]">
                  ✓
                </span>
                {t.trusted}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-pink-200/70 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-slate-500">
                      {t.smartMatching}
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-brand-deep">
                      {t.matchCenter}
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#E4F5F0] px-3 py-1 text-xs font-bold text-[#0B6654]">
                    <span aria-hidden="true" className="mr-1">
                      ●
                    </span>
                    {t.active}
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-blue-50 p-4 sm:p-5">
                    <BackpackIllustration
                      color="#2878C8"
                      label={t.blueLostBagAlt}
                    />
                    <p className="mt-4 text-sm font-bold text-brand-deep">
                      {t.lostItem}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {t.blackBackpack}
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#2878C8]">
                      {t.reportedLabel}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 p-4 sm:p-5">
                    <BackpackIllustration
                      color="#16856B"
                      label={t.tealFoundBagAlt}
                    />
                    <p className="mt-4 text-sm font-bold text-brand-deep">
                      {t.foundItem}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {t.blackCollegeBag}
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#16856B]">
                      {t.foundLabel}
                    </span>
                  </div>
                </div>

                <div className="my-5 flex items-center justify-center gap-3">
                  <div className="h-px flex-1 bg-pink-100" />
                  <span className="rounded-full bg-brand-pink px-4 py-2 text-xs font-bold text-white shadow-md shadow-pink-200">
                    ✦ {t.aiMatch}
                  </span>
                  <div className="h-px flex-1 bg-pink-100" />
                </div>

                <div className="rounded-2xl border border-[#B8E5D8] bg-[#F0FAF7] p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-brand-deep">
                      {t.potentialMatch}
                    </span>
                    <span className="text-sm font-extrabold text-[#0B6654]">
                      82.9%
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#D4EFE6]">
                    <div className="h-full w-[82.9%] rounded-full bg-[#16A085]" />
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-600">
                    {t.matchDisclaimer}
                  </p>
                </div>
              </div>

              <div className="absolute -right-3 -top-5 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-right-7">
                <span aria-hidden="true" className="text-xl">
                  ✦
                </span>
                <span className="ml-2 text-sm font-bold text-brand-deep">
                  {t.aiPowered}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label={t.searchItems}
          className="relative z-10 mx-auto -mt-8 max-w-5xl px-5"
        >
          <form
            action="/items"
            className="flex flex-col gap-3 rounded-2xl border border-pink-100 bg-white p-4 shadow-xl shadow-pink-100/80 sm:flex-row sm:items-center sm:p-5"
            method="get"
          >
            <span aria-hidden="true" className="px-2 text-2xl text-brand-pink">
              ⌕
            </span>
            <input
              aria-label={t.search}
              className="min-w-0 flex-1 rounded-lg px-2 py-3 text-sm text-brand-deep outline-none placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-brand-pink"
              name="q"
              placeholder={t.search}
              type="search"
            />
            <button
              className="rounded-xl bg-brand-pink px-7 py-3.5 text-center text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
              type="submit"
            >
              {t.searchButton} →
            </button>
          </form>
        </section>

        <section
          className="mx-auto max-w-7xl px-5 py-24 lg:px-8"
          id="how-it-works"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold tracking-[3px] text-brand-pink">
              {t.sectionBadge}
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-brand-deep sm:text-4xl">
              {t.sectionTitle}
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              {t.sectionDescription}
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: "01", number: "01", title: t.feature1, desc: t.feature1d },
              { icon: "✦", number: "02", title: t.feature2, desc: t.feature2d },
              { icon: "✓", number: "03", title: t.feature3, desc: t.feature3d },
            ].map((feature) => (
              <div
                className="rounded-3xl border border-pink-100 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-100/80"
                key={feature.number}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-2xl font-black text-brand-pink">
                  {feature.icon}
                </div>
                <p className="mt-7 text-xs font-extrabold tracking-widest text-brand-pink">
                  {t.stepLabel} {feature.number}
                </p>
                <h3 className="mt-3 text-xl font-extrabold text-brand-deep">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-brand-deep px-5 py-20 text-white" id="activity">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-bold tracking-[3px] text-pink-200">
              {t.recent}
            </p>
            <div className="mt-4 grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="text-3xl font-black sm:text-4xl">
                  {t.recentTitle}
                </h2>
                <p className="mt-5 max-w-lg leading-7 text-pink-100">
                  {t.recentDescription}
                </p>
              </div>
              <div
                className="rounded-3xl border border-white/15 bg-white/10 p-7 shadow-xl shadow-black/10"
                id="report"
              >
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl text-pink-200"
                >
                  ⌕
                </div>
                <h3 className="mt-4 text-2xl font-extrabold">{t.cta}</h3>
                <p className="mt-3 leading-7 text-pink-100">
                  {t.ctaDescription}
                </p>
                <Link
                  className="mt-6 inline-flex rounded-xl bg-brand-pink px-6 py-3.5 font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href="/report/lost"
                >
                  {t.ctaButton} →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-deep px-5 py-8 text-center text-sm text-pink-100">
        <p className="font-bold text-white">Smart Campus AI</p>
        <p className="mt-2">{t.footer}</p>
        <p className="mt-4 text-xs text-pink-200">
          © 2026 Smart Campus AI. All rights reserved.
        </p>
      </footer>
    </>
  );
}
