# 📘 README — Implémentation d’un système i18n simple dans Next.js (App Router)

Ce projet montre comment mettre en place un système d’internationalisation (**i18n**) simple dans une application **Next.js App Router**, sans librairie externe, en utilisant :

✅ des fichiers JSON pour les traductions
✅ un `LanguageContext` pour partager la langue
✅ un hook `useLocale()`
✅ un hook `useTranslation()`
✅ un `LanguageSwitcher`
✅ un affichage dynamique des citations

L’objectif est d’avoir un système **léger, propre et facile à maintenir**, idéal pour un petit projet ou un backoffice.

---

# ✅ 1. Structure du projet

Nous avons ajouté une structure minimale pour gérer l’i18n :

```
src/
 ├─ i18n/
 │   ├─ config.ts
 │   ├─ index.ts
 │   ├─ locales/
 │   │   ├─ fr.json
 │   │   └─ en.json
 │
 ├─ context/
 │   └─ languageContext.tsx
 │
 ├─ hooks/
 │   ├─ useLocale.ts
 │   └─ useTranslation.ts
 │
 ├─ components/
 │   └─ languageSwitcher.tsx
 │
 └─ app/
     ├─ layout.tsx
     └─ page.tsx
```

---

# ✅ 2. Création des fichiers de traduction

Nous avons créé deux fichiers JSON simples :

### `fr.json`
```json
{
  "title": "Citations inspirantes",
  "quote1": "La vie est un mystère qu'il faut vivre, et non un problème à résoudre.",
  "quote2": "Le succès est la somme de petits efforts répétés jour après jour.",
  "quote3": "Le plus grand risque est de ne prendre aucun risque.",
  "quote4": "Commence là où tu es, utilise ce que tu as, fais ce que tu peux.",
  "quote5": "Le bonheur n'est pas quelque chose de prêt à l'emploi. Il vient de vos propres actions."
}
```

### `en.json`
```json
{
  "title": "Inspiring Quotes",
  "quote1": "Life is a mystery to be lived, not a problem to be solved.",
  "quote2": "Success is the sum of small efforts repeated day after day.",
  "quote3": "The greatest risk is not taking any risk.",
  "quote4": "Start where you are, use what you have, do what you can.",
  "quote5": "Happiness is not something ready-made. It comes from your own actions."
}
```

---

# ✅ 3. Configuration i18n

### `i18n/config.ts`
Définition des langues supportées :

```ts
export const languages = ["fr", "en"] as const;
export type Language = (typeof languages)[number];

export const defaultLanguage: Language = "fr";
```

### `i18n/index.ts`
Chargement des traductions :

```ts
import fr from "./locales/fr.json";
import en from "./locales/en.json";

export const translations = {
  fr,
  en,
};
```

---

# ✅ 4. Mise en place du LanguageContext

Pour partager la langue dans toute l’application :

### `context/languageContext.tsx`
```tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { defaultLanguage, Language, languages } from "../i18n/config";

type LanguageContextValue = {
  locale: Language;
  changeLocale: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Language>(defaultLanguage);

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Language | null;
    if (saved && languages.includes(saved)) {
      setLocale(saved);
    }
  }, []);

  const changeLocale = (lang: Language) => {
    setLocale(lang);
    localStorage.setItem("locale", lang);
  };

  return (
    <LanguageContext.Provider value={{ locale, changeLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguageContext() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguageContext must be used inside LanguageProvider");
  return ctx;
}
```

---

# ✅ 5. Hook `useLocale()`

Un simple wrapper autour du contexte :

### `hooks/useLocale.ts`
```ts
"use client";

import { useLanguageContext } from "../context/languageContext";

export default function useLocale() {
  return useLanguageContext();
}
```

---

# ✅ 6. Hook `useTranslation()`

Fonction `t()` pour traduire une clé :

### `hooks/useTranslation.ts`
```ts
"use client";

import { translations } from "../i18n";
import useLocale from "./useLocale";

export default function useTranslation() {
  const { locale } = useLocale();

  const t = (key: keyof (typeof translations)[typeof locale]): string => {
    return translations[locale][key] || key;
  };

  return { t };
}
```

---

# ✅ 7. Composant LanguageSwitcher

### `components/languageSwitcher.tsx`
```tsx
"use client";

import useLocale from "../hooks/useLocale";
import { languages } from "../i18n/config";

export default function LanguageSwitcher() {
  const { locale, changeLocale } = useLocale();

  return (
    <select
      value={locale}
      onChange={(e) => changeLocale(e.target.value as "fr" | "en")}
      className="border px-2 py-1 rounded"
    >
      {languages.map((lang) => (
        <option key={lang} value={lang}>
          {lang.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
```

---

# ✅ 8. Intégration du Provider dans le layout

### `app/layout.tsx`
```tsx
"use client";

import { LanguageProvider } from "../context/languageContext";

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
```

---

# ✅ 9. Page Home — affichage dynamique des citations

### `app/page.tsx`
```tsx
"use client";

import LanguageSwitcher from "../components/languageSwitcher";
import useTranslation from "../hooks/useTranslation";
import { translations } from "../i18n";

export default function Home() {
  const { t } = useTranslation();

  const quoteKeys = Object.keys(translations["fr"]).filter((key) =>
    key.startsWith("quote")
  ) as Array<keyof typeof translations["fr"]>;

  return (
    <div className="px-4 container mx-auto sm:px-20">
      <header className="w-full flex justify-between py-2">
        <h1 className="text-lg font-semibold">Next i18n</h1>
        <LanguageSwitcher />
      </header>

      <main className="mt-8 max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          {t("title")}
        </h1>

        <ul className="space-y-4">
          {quoteKeys.map((key) => (
            <li key={key} className="bg-white p-4 rounded-xl shadow">
              <blockquote className="text-gray-700 text-lg italic">
                “{t(key)}”
              </blockquote>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
```

---

# ✅ 10. Résultat final

Tu obtiens :

✅ un système i18n simple et propre
✅ un switch FR/EN
✅ un hook `t()` minimaliste
✅ un affichage dynamique des citations
✅ aucune librairie externe
✅ architecture claire et scalable
