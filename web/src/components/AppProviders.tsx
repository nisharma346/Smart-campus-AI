"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ApiError, api, type User } from "@/lib/api";
import type { Language } from "@/lib/translations";

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
}

interface AuthContextValue {
  user: User | null;
  status: "loading" | "authenticated" | "unauthenticated" | "error";
  error: string | null;
  refresh: () => Promise<User>;
  logout: () => Promise<void>;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const AuthContext = createContext<AuthContextValue | null>(null);
const languageChangeEvent = "smart-campus:language-change";

function getSavedLanguage(): Language {
  if (typeof window === "undefined") {
    return "en";
  }
  return window.localStorage.getItem("smart-campus-language") === "hi"
    ? "hi"
    : "en";
}

function subscribeToLanguage(listener: () => void) {
  window.addEventListener(languageChangeEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(languageChangeEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>{children}</AuthProvider>
    </LanguageProvider>
  );
}

function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getSavedLanguage,
    (): Language => "en",
  );
  const setLanguage = useCallback((nextLanguage: Language) => {
    window.localStorage.setItem("smart-campus-language", nextLanguage);
    window.dispatchEvent(new Event(languageChangeEvent));
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] =
    useState<AuthContextValue["status"]>("loading");
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  const refresh = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setStatus("loading");
    setError(null);
    try {
      const currentUser = await api.me();
      if (currentRequestId === requestId.current) {
        setUser(currentUser);
        setStatus("authenticated");
      }
      return currentUser;
    } catch (caughtError) {
      if (currentRequestId === requestId.current) {
        setUser(null);
        if (caughtError instanceof ApiError && caughtError.status === 401) {
          setStatus("unauthenticated");
        } else {
          setStatus("error");
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Unable to verify your sign-in.",
          );
        }
      }
      throw caughtError;
    }
  }, []);

  const logout = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    await api.logout();
    if (currentRequestId === requestId.current) {
      setUser(null);
      setError(null);
      setStatus("unauthenticated");
    }
  }, []);

  useEffect(() => {
    let active = true;
    const currentRequestId = ++requestId.current;
    api
      .me()
      .then((currentUser) => {
        if (active && currentRequestId === requestId.current) {
          setUser(currentUser);
          setStatus("authenticated");
        }
      })
      .catch((caughtError: unknown) => {
        if (active && currentRequestId === requestId.current) {
          setUser(null);
          if (caughtError instanceof ApiError && caughtError.status === 401) {
            setStatus("unauthenticated");
          } else {
            setStatus("error");
            setError(
              caughtError instanceof Error
                ? caughtError.message
                : "Unable to verify your sign-in.",
            );
          }
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleExpiredSession = () => {
      void refresh().catch(() => undefined);
    };
    window.addEventListener("smart-campus:session-expired", handleExpiredSession);
    return () => {
      window.removeEventListener(
        "smart-campus:session-expired",
        handleExpiredSession,
      );
    };
  }, [refresh]);

  return (
    <AuthContext.Provider value={{ user, status, error, refresh, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within AppProviders.");
  }
  return context;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AppProviders.");
  }
  return context;
}
