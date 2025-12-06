"use client"

import useLocale from "../hooks/useLocale";
import { languages } from "../i18n/confg";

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
