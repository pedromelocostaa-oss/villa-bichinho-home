import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { formatTime, keepParams, sanitizeName } from "@/lib/guest";

/** Tradução + horários no idioma + links que preservam ?nome e ?lang. */
export function useGuide() {
  const { t, i18n } = useTranslation();
  const { search } = useLocation();
  const lang = i18n.language;
  return {
    t,
    lang,
    tl: <T,>(key: string) => t(key, { returnObjects: true }) as unknown as T,
    time: (h: number, m = 0) => formatTime(h, m, lang),
    to: (path: string) => keepParams(path, search),
    name: sanitizeName(new URLSearchParams(search).get("nome")),
  };
}
