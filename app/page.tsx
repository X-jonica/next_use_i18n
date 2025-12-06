"use client";

import LanguageSwitcher from "../components/languageSwitcher";
import useTranslation from "../hooks/useTranslation";
import { translations } from "../i18n";

export default function Home() {
  const { t } = useTranslation();

  // ✅ Récupérer dynamiquement toutes les clés "quoteX"
  const quoteKeys = Object.keys(translations["fr"]).filter((key) =>
    key.startsWith("quote")
  );

  return (
    <div className="px-4 container mx-auto sm:px-20">
      <header className="w-full border-b-3 border-gray-700 flex justify-between py-2">
        <h1 className="text-lg font-semibold">Next i18n</h1>
        <LanguageSwitcher />
      </header>

      <main className="mt-8 max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          {t("title")}
        </h1>

        <ul className="space-y-4">
          {quoteKeys.map((key) => (
            <li
              key={key}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <blockquote className="text-gray-700 text-lg italic">
                “{t(key as keyof (typeof translations)["fr"])}”
              </blockquote>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
