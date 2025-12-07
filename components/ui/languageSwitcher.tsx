"use client";

import useLocale from "../../hooks/useLocale";
import { languages } from "../../i18n/confg";

export default function LanguageSwitcher() {
    const { locale, changeLocale } = useLocale();

    return (
        <select
            value={locale}
            onChange={(e) => changeLocale(e.target.value as "fr" | "en")}
            className="select  select-sm"
        >
            {languages.map((lang) => (
                <option key={lang} value={lang}>
                    {lang.toUpperCase()}
                </option>
            ))}
        </select>
    );
}
