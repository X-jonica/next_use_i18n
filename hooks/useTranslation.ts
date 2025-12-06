"use client"

import { translations } from "../i18n";
import useLocale from "./useLocale";

export default function useTranslation() {
    const { locale } = useLocale();

    //! est une fonction qu’on appelle en i18n (internationalisation) une fonction de traduction
    const t = (key: keyof (typeof translations)[typeof locale]): string => {
        return translations[locale][key] || key;
    };

    return { t };
}
