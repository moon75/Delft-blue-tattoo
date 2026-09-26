"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  Fragment,
  type ReactNode,
} from "react";
import { dictionary, type Locale } from "./dictionary";
import { sanityClient } from "./sanity";

type LocaleContextType = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  t: (key: string) => string;
};

const LocaleContext = createContext<LocaleContextType | null>(null);
const STORAGE_KEY = "delftblue-locale";

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  // "Website text" document from the Studio: same shape as the dictionary, with { en, nl } leaves
  const [cmsText, setCmsText] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    sanityClient
      .fetch<Record<string, unknown> | null>(`*[_id == "siteText"][0]`)
      .then(setCmsText)
      .catch(() => {});
  }, []);

  // Hydrate from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored === "en" || stored === "nl") {
      setLocaleState(stored);
      document.documentElement.lang = stored;
    }
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem(STORAGE_KEY, l);
    document.documentElement.lang = l;
  };

  const toggleLocale = () => setLocale(locale === "en" ? "nl" : "en");

  const t = (key: string) => {
    const keys = key.split(".");
    const edited = lookup(cmsText, [...keys, locale]);
    if (typeof edited === "string" && edited.trim()) return edited;
    let value: unknown = dictionary[locale];
    for (const k of keys) {
      if (value && typeof value === "object" && k in (value as Record<string, unknown>)) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }
    return typeof value === "string" ? value : key;
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

function lookup(source: unknown, keys: string[]): unknown {
  let value = source;
  for (const k of keys) {
    if (!value || typeof value !== "object") return undefined;
    value = (value as Record<string, unknown>)[k];
  }
  return value;
}

/** Replaces {name} placeholders in a text with elements, e.g. a link or a phone number. */
export function withSlots(text: string, slots: Record<string, ReactNode>): ReactNode {
  return text.split(/\{(\w+)\}/).map((part, i) =>
    i % 2 === 1 && part in slots ? <Fragment key={i}>{slots[part]}</Fragment> : part,
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
