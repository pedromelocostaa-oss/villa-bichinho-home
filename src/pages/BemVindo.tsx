import { PageLayout } from "@/components/PageLayout";
import { IconLeaf } from "@/components/Icons";
import { useGuide } from "@/hooks/use-guide";

type Value = { word: string; desc: string };

const BemVindo = () => {
  const { t, tl } = useGuide();
  const values = tl<Value[]>("bemvindo.values");

  return (
    <PageLayout
      title={t("bemvindo.title")}
      subtitle={t("bemvindo.subtitle")}
      icon={<IconLeaf className="h-full w-full" />}
    >
      <div className="px-5 py-8 space-y-8">

        <div className="animate-fade-up rounded-lg border border-border/60 bg-card/50 px-6 py-8">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta mb-4">
            {t("bemvindo.kicker")}
          </p>
          <h2 className="font-display text-3xl font-medium text-primary leading-snug mb-5">
            {t("bemvindo.heading")}
          </h2>
          <p className="font-body text-sm leading-relaxed text-earth mb-4">{t("bemvindo.p1")}</p>
          <p className="font-body text-sm leading-relaxed text-earth mb-4">{t("bemvindo.p2")}</p>
          <p className="font-body text-sm leading-relaxed text-earth">{t("bemvindo.p3")}</p>
        </div>

        <div className="animate-fade-up delay-100">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary/50 mb-4 px-1">
            {t("bemvindo.valuesTitle")}
          </p>
          <div className="space-y-2">
            {values.map(({ word, desc }) => (
              <div
                key={word}
                className="flex gap-4 rounded-lg border border-border/50 bg-card/40 px-5 py-4"
              >
                <div className="mt-0.5 h-5 w-5 shrink-0 text-primary/40">
                  <IconLeaf className="h-full w-full" />
                </div>
                <div>
                  <p className="font-display text-base font-medium text-primary leading-none mb-1">
                    {word}
                  </p>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fade-up delay-400 rounded-lg border border-primary/15 bg-primary/5 px-6 py-6">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary/50 mb-3">
            {t("bemvindo.aboutTitle")}
          </p>
          <p className="font-body text-sm leading-relaxed text-earth">{t("bemvindo.about1")}</p>
          <p className="mt-3 font-body text-sm leading-relaxed text-earth">{t("bemvindo.about2")}</p>
        </div>

        <div className="animate-fade-up delay-500 text-center py-4">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-border" />
            <IconLeaf className="h-5 w-5 text-primary/30" />
            <div className="h-px w-12 bg-border" />
          </div>
          <p className="font-display text-lg italic text-primary/50">
            {t("bemvindo.closing")}
          </p>
        </div>

      </div>
    </PageLayout>
  );
};

export default BemVindo;
