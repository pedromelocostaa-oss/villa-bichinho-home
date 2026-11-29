import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import pt from "./pt";
import en from "./en";
import es from "./es";
import fr from "./fr";
import it from "./it";
import de from "./de";
import { resolveLang } from "@/lib/guest";

export const LANG_KEY = "villa-lang";

const safeStored = () => {
  try { return localStorage.getItem(LANG_KEY); } catch { return null; }
};

const initial = resolveLang(
  new URLSearchParams(window.location.search).get("lang"),
  safeStored(),
  navigator.languages ?? [navigator.language],
);

const HTML_LANG: Record<string, string> = { pt: "pt-BR", en: "en", es: "es", fr: "fr", it: "it", de: "de" };

export function applyDocumentLang(lng: string) {
  document.documentElement.lang = HTML_LANG[lng] ?? lng;
  document.title = i18n.t("meta.title");
  const desc = i18n.t("meta.description");
  document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')
    .forEach((m) => m.setAttribute("content", desc));
}

i18n.use(initReactI18next).init({
  resources: {
    pt: { translation: pt }, en: { translation: en }, es: { translation: es },
    fr: { translation: fr }, it: { translation: it }, de: { translation: de },
  },
  lng: initial,
  fallbackLng: "pt",
  interpolation: { escapeValue: false },
  returnObjects: true,
});

applyDocumentLang(initial);
i18n.on("languageChanged", (lng) => {
  applyDocumentLang(lng);
  try { localStorage.setItem(LANG_KEY, lng); } catch { /* ignore */ }
});

export default i18n;
