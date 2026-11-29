import { PageLayout } from "@/components/PageLayout";
import { IconHands } from "@/components/Icons";
import { useGuide } from "@/hooks/use-guide";

type Item = { title: string; desc: string };

const Convivencia = () => {
  const { t, tl, time } = useGuide();
  const silenceTime = time(22, 0);
  const items = tl<Item[]>("convivencia.items").map((it, i) =>
    i === 0 ? { ...it, desc: it.desc.replace(/\{\{time\}\}/g, silenceTime) } : it,
  );

  return (
    <PageLayout title={t("convivencia.title")} subtitle={t("convivencia.subtitle")} icon={<IconHands className="h-full w-full" />}>
      <div className="px-5 py-8 space-y-6">
        <div className="animate-fade-up rounded-lg border border-border/60 bg-card/50 px-6 py-6">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta mb-3">{t("convivencia.kicker")}</p>
          <p className="font-body text-sm leading-relaxed text-earth">{t("convivencia.intro")}</p>
        </div>
        <div className="animate-fade-up delay-100 space-y-2">
          {items.map(({ title, desc }) => (
            <div key={title} className="flex gap-4 rounded-lg border border-border/50 bg-card/35 px-5 py-4">
              <div className="mt-1 h-4 w-4 shrink-0">
                <div className="h-4 w-4 rounded-full border border-primary/25 bg-primary/8" />
              </div>
              <div>
                <p className="font-body text-sm font-semibold text-primary mb-1">{title}</p>
                <p className="font-body text-xs leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="animate-fade-up delay-400 rounded-lg border border-primary/15 bg-primary/5 px-6 py-5">
          <p className="font-body text-sm leading-relaxed text-earth italic">{t("convivencia.quote")}</p>
          <p className="mt-3 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary/50">{t("convivencia.signature")}</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Convivencia;
