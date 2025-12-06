import { useLanguageContext } from "../context/languageContext";

export default function useLocale() {
    return useLanguageContext();
}
