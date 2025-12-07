"use client";

import { translations } from "../i18n";
import useLocale from "./useLocale";

export default function useTranslation() {
  const { locale } = useLocale();

  const t = (key: string): string => {
    const parts = key.split(".");
    let value: any = translations[locale];

    for (const part of parts) {
      value = value?.[part];
      if (value === undefined) return key; // fallback si clé introuvable
    }

    return value;
  };

  return { t };
}
