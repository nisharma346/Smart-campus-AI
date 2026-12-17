
"use client";

import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState<"en" | "hi">("en");

  const content = {
    en: {
      nav1: "Home",
      nav2: "How it works",
      nav3: "Browse items",
      login: "Sign in",
      signup: "Get started",
      badge: "SMART CAMPUS • AI POWERED",
      title1: "Lost something?",
      title2: "Let's find it",
      title3: "together.",
      description:
        "A smarter way to reconnect students, faculty and staff with their lost belongings across campus.",
      lost: "I lost something",
      found: "I found something",
      search: "Search lost or found items...",
      searchButton: "Search",
      trusted: "Built for a safer, smarter campus",
      sectionBadge: "SIMPLE. SMART. CONNECTED.",
      sectionTitle: "Finding lost things, made easier.",
      sectionDescription:
        "Our AI-powered platform helps connect lost and found reports using intelligent matching.",
      feature1: "Report an item",
      feature1d: "Tell us what you lost or found. Add a description and photo.",
      feature2: "AI finds matches",
      feature2d: "Our AI compares descriptions and identifies potential matches.",
      feature3: "Reconnect safely",
      feature3d: "Review possible matches and verify ownership before handover.",
      recent: "Campus activity",
      recentTitle: "A smarter campus starts here.",
      recentDescription:
        "Every report brings a lost belonging one step closer to its owner.",
      cta: "Have you lost or found something?",
      ctaDescription:
        "Don't wait. Submit a report and let Smart Campus AI help.",
      ctaButton: "Report an item",
      footer: "Making campus life a little easier, one reunion at a time.",
    },
    hi: {
      nav1: "होम",
      nav2: "यह कैसे काम करता है",
      nav3: "वस्तुएँ देखें",
      login: "लॉग इन",
      signup: "शुरू करें",
      badge: "स्मार्ट कैंपस • AI आधारित",
      title1: "कुछ खो गया है?",
      title2: "आइए उसे",
      title3: "मिलकर खोजें।",
      description:
        "कैंपस में छात्रों, शिक्षकों और कर्मचारियों को उनकी खोई हुई वस्तुओं से दोबारा जोड़ने का एक स्मार्ट तरीका।",
      lost: "मेरी वस्तु खो गई",
      found: "मुझे वस्तु मिली",
      search: "खोई या मिली वस्तु खोजें...",
      searchButton: "खोजें",
      trusted: "एक सुरक्षित और स्मार्ट कैंपस के लिए",
      sectionBadge: "आसान। स्मार्ट। जुड़ा हुआ।",
      sectionTitle: "खोई हुई वस्तु खोजना अब आसान।",
      sectionDescription:
        "हमारा AI प्लेटफॉर्म विवरणों का मिलान करके खोई और मिली वस्तुओं को जोड़ने में मदद करता है।",
      feature1: "वस्तु की जानकारी दें",
      feature1d: "बताएँ कि आपने क्या खोया या पाया। विवरण और फोटो जोड़ें।",
      feature2: "AI मिलान खोजेगा",
      feature2d: "हमारा AI विवरणों की तुलना करके संभावित मिलान खोजता है।",
      feature3: "सुरक्षित रूप से वापस पाएँ",
      feature3d: "संभावित मिलान देखें और वस्तु लेने से पहले मालिकाना सत्यापित करें।",
      recent: "कैंपस गतिविधियाँ",
      recentTitle: "स्मार्ट कैंपस की शुरुआत यहाँ से।",
      recentDescription:
        "हर नई रिपोर्ट खोई हुई वस्तु को उसके मालिक के करीब लाती है।",
      cta: "क्या आपने कुछ खोया या पाया है?",
      ctaDescription:
        "इंतज़ार न करें। रिपोर्ट दर्ज करें और Smart Campus AI की मदद लें।",
      ctaButton: "वस्तु की रिपोर्ट करें",
      footer: "हर पुनर्मिलन के साथ कैंपस जीवन को थोड़ा आसान बनाते हुए।",
    },
  };

  const t = content[language];

  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-2xl text-white shadow-lg shadow-blue-200">
              ✦
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight">
                Smart Campus <span className="text-blue-600">AI</span>
              </h1>
              <p className="text-[10px] font-semibold tracking-[2px] text-slate-400">
                LOST & FOUND PLATFORM
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-semibold text-blue-600">{t.nav1}</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-600">{t.nav2}</a>
            <a href="#activity" className="text-sm font-medium text-slate-600 hover:text-blue-600">{t.nav3}</a>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              {language === "en" ? "हिंदी" : "English"}
            </button>
            <a
              href="http://127.0.0.1:8000/docs"
              target="_blank"
              className="hidden rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 sm:block"
            >
              {t.login}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#eef4ff]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-extrabold tracking-wider text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              {t.badge}
            </div>

            <h2 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              {t.title1}
              <br />
              {t.title2}
              <br />
              <span className="text-blue-600">{t.title3}</span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              {t.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#report"
                className="rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                ↗ {t.lost}
              </a>
              <a
                href="#report"
                className="rounded-xl border border-slate-300 bg-white px-6 py-4 font-bold text-slate-800 transition hover:-translate-y-1 hover:border-blue-400"
              >
                + {t.found}
              </a>
            </div>

            <div className="mt-9 flex items-center gap-3 text-sm font-medium text-slate-500">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-700">✓</span>
              {t.trusted}
            </div>
          </div>

          {/* Illustration */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-blue-200/60 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-400">SMART MATCHING</p>
                  <h3 className="mt-1 text-xl font-extrabold">AI Match Center</h3>
                </div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">● Active</span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-blue-50 p-5">
                  <div className="text-4xl">🎒</div>
                  <p className="mt-4 text-sm font-bold">Lost item</p>
                  <p className="mt-1 text-xs text-slate-500">Black backpack</p>
                  <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700">Reported</span>
                </div>
                <div className="rounded-2xl bg-orange-50 p-5">
                  <div className="text-4xl">🎒</div>
                  <p className="mt-4 text-sm font-bold">Found item</p>
                  <p className="mt-1 text-xs text-slate-500">Black college bag</p>
                  <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-orange-700">Found</span>
                </div>
              </div>

              <div className="my-5 flex items-center justify-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-blue-200">✦ AI MATCH</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">Potential match</span>
                  <span className="text-sm font-extrabold text-green-700">82.9%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-green-100">
                  <div className="h-full w-[82.9%] rounded-full bg-green-500" />
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-500">
                  Illustrative example only. A similarity score is not proof of ownership.
                </p>
              </div>
            </div>

            <div className="absolute -right-3 -top-5 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-right-7">
              <span className="text-xl">✨</span>
              <span className="ml-2 text-sm font-bold">AI Powered</span>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="relative z-10 mx-auto -mt-8 max-w-5xl px-5">
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70 sm:flex-row sm:items-center sm:p-5">
          <span className="px-2 text-2xl">⌕</span>
          <input
            type="search"
            placeholder={t.search}
            className="min-w-0 flex-1 rounded-lg px-2 py-3 text-sm outline-none placeholder:text-slate-400"
          />
          <a href="#activity" className="rounded-xl bg-blue-600 px-7 py-3.5 text-center text-sm font-bold text-white hover:bg-blue-700">
            {t.searchButton} →
          </a>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold tracking-[3px] text-blue-600">{t.sectionBadge}</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{t.sectionTitle}</h2>
          <p className="mt-5 leading-7 text-slate-500">{t.sectionDescription}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: "📝", number: "01", title: t.feature1, desc: t.feature1d, color: "bg-blue-50" },
            { icon: "✦", number: "02", title: t.feature2, desc: t.feature2d, color: "bg-purple-50" },
            { icon: "🤝", number: "03", title: t.feature3, desc: t.feature3d, color: "bg-green-50" },
          ].map((feature) => (
            <div key={feature.number} className="rounded-3xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl">
              <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${feature.color}`}>
                {feature.icon}
              </div>
              <p className="mt-7 text-xs font-extrabold tracking-widest text-blue-600">STEP {feature.number}</p>
              <h3 className="mt-3 text-xl font-extrabold">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Activity / CTA */}
      <section id="activity" className="bg-slate-900 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[3px] text-blue-300">{t.recent}</p>
          <div className="mt-4 grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-black sm:text-4xl">{t.recentTitle}</h2>
              <p className="mt-5 max-w-lg leading-7 text-slate-300">{t.recentDescription}</p>
            </div>
            <div id="report" className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <div className="text-3xl">🔎</div>
              <h3 className="mt-4 text-2xl font-extrabold">{t.cta}</h3>
              <p className="mt-3 leading-7 text-slate-300">{t.ctaDescription}</p>
              <a href="http://127.0.0.1:8000/docs" target="_blank" className="mt-6 inline-flex rounded-xl bg-blue-500 px-6 py-3.5 font-bold text-white transition hover:bg-blue-400">
                {t.ctaButton} →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-5 py-8 text-center text-sm text-slate-400">
        <p className="font-bold text-white">Smart Campus AI</p>
        <p className="mt-2">{t.footer}</p>
        <p className="mt-4 text-xs">© 2026 Smart Campus AI. All rights reserved.</p>
      </footer>
    </main>
  );
}
