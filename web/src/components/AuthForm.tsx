"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useAuth, useLanguage } from "@/components/AppProviders";
import { api } from "@/lib/api";
import { translations } from "@/lib/translations";

export default function AuthForm({
  mode,
}: {
  mode: "login" | "signup";
}) {
  const { language } = useLanguage();
  const { refresh } = useAuth();
  const t = translations[language];
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    try {
      if (mode === "signup") {
        const role = formData.get("role");
        if (role !== "student" && role !== "professor" && role !== "staff") {
          throw new Error(t.unexpectedError);
        }
        await api.register({
          full_name: String(formData.get("full_name") ?? "").trim(),
          university_email: String(formData.get("university_email") ?? "")
            .trim()
            .toLowerCase(),
          password: String(formData.get("password") ?? ""),
          role,
        });
        setSuccess(true);
        return;
      }

      await api.login({
        university_email: String(formData.get("university_email") ?? "")
          .trim()
          .toLowerCase(),
        password: String(formData.get("password") ?? ""),
      });
      await refresh();
      const requestedPath = new URLSearchParams(window.location.search).get(
        "next",
      );
      const nextPath =
        requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
          ? requestedPath
          : "/dashboard";
      router.replace(nextPath);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : t.unexpectedError,
      );
    } finally {
      setPending(false);
    }
  }

  const isSignup = mode === "signup";

  return (
    <section className="mx-auto max-w-xl rounded-3xl border border-pink-100 bg-white p-6 shadow-xl shadow-pink-100/70 sm:p-9">
      <div className="mb-7">
        <p className="text-xs font-extrabold tracking-[3px] text-brand-pink">
          SMART CAMPUS AI
        </p>
        <h1 className="mt-3 text-3xl font-black text-brand-deep">
          {isSignup ? t.signupTitle : t.loginTitle}
        </h1>
        <p className="mt-3 leading-7 text-slate-600">
          {isSignup ? t.signupDescription : t.loginDescription}
        </p>
      </div>

      {success ? (
        <div className="rounded-2xl border border-[#B8E5D8] bg-[#F0FAF7] p-5">
          <p className="font-semibold text-[#0B6654]" role="status">
            {t.signupSuccess}
          </p>
          <Link
            className="mt-4 inline-flex rounded-xl bg-brand-pink px-5 py-3 font-bold text-white transition-opacity hover:opacity-90"
            href="/login"
          >
            {t.goLogin}
          </Link>
        </div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit}>
          {isSignup && (
            <label className="block text-sm font-semibold text-brand-deep">
              {t.fullName}
              <input
                autoComplete="name"
                className="mt-2 w-full rounded-xl border border-pink-200 px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
                maxLength={100}
                minLength={2}
                name="full_name"
                required
                type="text"
              />
            </label>
          )}

          <label className="block text-sm font-semibold text-brand-deep">
            {t.email}
            <input
              autoComplete="email"
              className="mt-2 w-full rounded-xl border border-pink-200 px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
              name="university_email"
              required
              type="email"
            />
          </label>

          <label className="block text-sm font-semibold text-brand-deep">
            {t.password}
            <input
              autoComplete={isSignup ? "new-password" : "current-password"}
              className="mt-2 w-full rounded-xl border border-pink-200 px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
              minLength={isSignup ? 8 : undefined}
              name="password"
              required
              type="password"
            />
          </label>

          {isSignup && (
            <label className="block text-sm font-semibold text-brand-deep">
              {t.role}
              <select
                className="mt-2 w-full rounded-xl border border-pink-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-pink-100"
                defaultValue="student"
                name="role"
              >
                <option value="student">{t.student}</option>
                <option value="professor">{t.professor}</option>
                <option value="staff">{t.staff}</option>
              </select>
            </label>
          )}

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
            {pending ? t.loading : isSignup ? t.signupSubmit : t.loginSubmit}
          </button>
        </form>
      )}

      {!success && (
        <p className="mt-6 text-center text-sm text-slate-600">
          {isSignup ? t.haveAccount : t.noAccount}{" "}
          <Link
            className="font-bold text-brand-pink hover:underline"
            href={isSignup ? "/login" : "/signup"}
          >
            {isSignup ? t.goLogin : t.goSignup}
          </Link>
        </p>
      )}
    </section>
  );
}
