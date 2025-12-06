"use client"

import React, { createContext, useContext, useEffect, useState } from "react";
import { defaultLanguage, Language, languages } from "../i18n/confg";

type LanguageContextValue = {
    locale: Language;
    changeLocale: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
    undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [locale, setLocale] = useState<Language>(defaultLanguage);

    useEffect(() => {
        try {
            if (typeof window !== "undefined") {
                const saved = localStorage.getItem("locale") as Language | null;
                if (saved && languages.includes(saved)) {
                    setLocale(saved);
                }
            }
        } catch (error) {
            console.log("LocalStorage access error!", error);
        }
    }, []);

    const changeLocale = (lang: Language) => {
        setLocale(lang);
        if (typeof window !== "undefined") {
            localStorage.setItem("locale", lang);
        }
    };

    return (
        <LanguageContext.Provider
            value={{ locale, changeLocale }}
      >
        {children}
        </LanguageContext.Provider>
    );
}

export function useLanguageContext() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguageContext must be used inside LanguageProvider");
  }
  return ctx;
}