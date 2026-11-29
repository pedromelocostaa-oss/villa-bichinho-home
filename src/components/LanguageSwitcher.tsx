import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGS } from "@/lib/guest";
import { cn } from "@/lib/utils";

export const LanguageSwitcher = ({ className }: { className?: string }) => {
  const { t, i18n } = useTranslation();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  const choose = (l: string) => {
    i18n.changeLanguage(l);
    const p = new URLSearchParams(search);
    p.set("lang", l);
    navigate(`${pathname}?${p.toString()}`, { replace: true });
  };

  return (
    <div role="group" aria-label={t("common.langAria")} className={cn("flex items-center font-body text-[11px] tracking-[0.12em]", className)}>
      {SUPPORTED_LANGS.map((l, i) => {
        const active = i18n.language === l;
        return (
          <span key={l} className="flex items-center">
            {i > 0 && <span className="text-border" aria-hidden="true">|</span>}
            <button
              type="button"
              lang={l}
              onClick={() => choose(l)}
              aria-pressed={active}
              className={cn(
                "min-h-9 min-w-8 rounded px-1.5 font-semibold uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                active ? "text-terracotta" : "text-primary/45 hover:text-primary",
              )}
            >
              {l}
            </button>
          </span>
        );
      })}
    </div>
  );
};
