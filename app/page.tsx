"use client";

import PublicPage from "./(public)/page";

// import LanguageSwitcher from "../components/languageSwitcher";
// import useTranslation from "../hooks/useTranslation";
// import { translations } from "../i18n";

export default function Home() {
  // const { t } = useTranslation();

  // ✅ Récupérer dynamiquement toutes les clés "quoteX"
  /*
  const quoteKeys = Object.keys(translations["fr"]).filter((key) =>
    key.startsWith("quote")
  );
  */

  return  <PublicPage />
}
