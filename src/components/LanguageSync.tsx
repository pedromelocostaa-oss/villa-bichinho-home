import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import i18n from "@/i18n";
import { normalizeLang } from "@/lib/guest";

/** Aplica ?lang= sempre que a URL mudar. */
export const LanguageSync = () => {
  const { search } = useLocation();
  useEffect(() => {
    const l = normalizeLang(new URLSearchParams(search).get("lang"));
    if (l && l !== i18n.language) i18n.changeLanguage(l);
  }, [search]);
  return null;
};
