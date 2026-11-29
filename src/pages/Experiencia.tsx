import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { IconCup, IconChevronDown, IconExternal, IconWave } from "@/components/Icons";
import { useGuide } from "@/hooks/use-guide";
import { guia } from "@/config/guia";

const Experiencia = () => {
  const { t, tl, time } = useGuide();
  const [open, setOpen] = useState<number | null>(0);

  const breakfastFrom = time(8, 30);
  const breakfastTo = time(11, 0);
  const barRange = t("experiencia.range", { from: time(12, 0), to: time(16, 0) });
  const cavernaFrom = t("experiencia.from", { time: time(19, 0) });
  const poolRange = t("experiencia.range", { from: time(10, 0), to: time(18, 0) });
  const gymRange = t("experiencia.range", { from: time(7, 0), to: time(22, 0) });

  const gardenItems = tl<string[]>("experiencia.gardens.items");
  const specialItems = tl<string[]>("experiencia.special.items");
  const rooms = tl<{ lavanda: string; florestal: string }>("experiencia.rooms");

  const experiences = [
    {
      title: t("experiencia.breakfast.title"),
      tag: t("experiencia.breakfast.tag"),
      content: (
        <div className="space-y-3">
          <p className="font-body text-sm leading-relaxed text-earth">
            {t("experiencia.breakfast.p1", { from: breakfastFrom, to: breakfastTo })}
          </p>
          <p className="font-body text-sm leading-relaxed text-earth">
            {t("experiencia.breakfast.p2")}
          </p>
          <div className="rounded-lg border border-border/50 bg-background/40 px-4 py-3">
            <p className="font-body text-xs text-muted-foreground">
              <span className="font-semibold text-primary/70">{t("experiencia.breakfast.punctualityLabel")}</span>
              {t("experiencia.breakfast.punctuality")}
            </p>
          </div>
          <p className="font-body text-sm leading-relaxed text-earth">
            {t("experiencia.breakfast.p3")}
          </p>
        </div>
      ),
    },
    {
      title: t("experiencia.bar.title"),
      tag: t("experiencia.bar.tag"),
      content: (
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2">
            <span className="font-display text-lg font-medium text-primary">{barRange}</span>
            <span className="font-body text-xs text-muted-foreground">{t("experiencia.friToSun")}</span>
          </div>
          <p className="font-body text-sm leading-relaxed text-earth">
            {t("experiencia.bar.text")}
          </p>
          {guia.menuPiscinaUrl && (
            <Button asChild variant="outline" size="lg" className="h-auto min-h-11 w-full whitespace-normal px-4 py-3 text-center font-body text-sm">
              <a href={guia.menuPiscinaUrl} target="_blank" rel="noopener noreferrer">
                {t("experiencia.bar.cta")}
                <IconExternal aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>
      ),
    },
    {
      title: t("experiencia.caverna.title"),
      tag: t("experiencia.caverna.tag"),
      content: (
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2">
            <span className="font-display text-lg font-medium text-primary">{cavernaFrom}</span>
            <span className="font-body text-xs text-muted-foreground">{t("experiencia.friToSun")}</span>
          </div>
          <p className="font-body text-sm leading-relaxed text-earth">
            {t("experiencia.caverna.text")}
          </p>
          {guia.menuCavernaUrl && (
            <Button asChild variant="outline" size="lg" className="h-auto min-h-11 w-full whitespace-normal px-4 py-3 text-center font-body text-sm">
              <a href={guia.menuCavernaUrl} target="_blank" rel="noopener noreferrer">
                {t("experiencia.caverna.cta")}
                <IconExternal aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>
      ),
    },
    {
      title: t("experiencia.tub.title"),
      tag: t("experiencia.tub.tag"),
      content: (
        <div className="space-y-3">
          <p className="font-body text-sm leading-relaxed text-earth">{t("experiencia.tub.p1")}</p>
          <p className="font-body text-sm leading-relaxed text-earth">{t("experiencia.tub.p2")}</p>
          <div className="rounded-lg border border-border/50 bg-background/40 px-4 py-3">
            <p className="font-body text-xs text-muted-foreground">
              <span className="font-semibold text-primary/70">{t("experiencia.tub.availLabel")}</span>
              {t("experiencia.tub.availPre")}
              <strong className="text-primary/80">{rooms.lavanda}</strong>
              {t("experiencia.tub.availAnd")}
              <strong className="text-primary/80">{rooms.florestal}</strong>.
            </p>
          </div>
          <div className="rounded-lg border border-border/50 bg-background/40 px-4 py-3">
            <p className="font-body text-xs text-muted-foreground">
              <span className="font-semibold text-primary/70">{t("experiencia.tub.includedLabel")}</span>
              {t("experiencia.tub.included")}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: t("experiencia.gardens.title"),
      tag: t("experiencia.gardens.tag"),
      content: (
        <div className="space-y-3">
          <p className="font-body text-sm leading-relaxed text-earth">{t("experiencia.gardens.text")}</p>
          <div className="space-y-2">
            {gardenItems.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                <p className="font-body text-sm text-earth">{item}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: t("experiencia.pool.title"),
      tag: t("experiencia.pool.tag"),
      content: (
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2">
            <span className="font-display text-lg font-medium text-primary">{poolRange}</span>
            <span className="font-body text-xs text-muted-foreground">{t("experiencia.daily")}</span>
          </div>
          <p className="font-body text-sm leading-relaxed text-earth">{t("experiencia.pool.text")}</p>
          <div className="rounded-lg border border-border/50 bg-background/40 px-4 py-3">
            <p className="font-body text-xs text-muted-foreground">
              <span className="font-semibold text-primary/70">{t("experiencia.pool.towelsLabel")}</span>
              {t("experiencia.pool.towels")}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: t("experiencia.gym.title"),
      tag: t("experiencia.gym.tag"),
      content: (
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2">
            <span className="font-display text-lg font-medium text-primary">{gymRange}</span>
            <span className="font-body text-xs text-muted-foreground">{t("experiencia.daily")}</span>
          </div>
          <p className="font-body text-sm leading-relaxed text-earth">{t("experiencia.gym.text")}</p>
        </div>
      ),
    },
    {
      title: t("experiencia.special.title"),
      tag: t("experiencia.special.tag"),
      content: (
        <div className="space-y-3">
          <p className="font-body text-sm leading-relaxed text-earth">{t("experiencia.special.text")}</p>
          <div className="space-y-2">
            {specialItems.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-terracotta/60" />
                <p className="font-body text-sm text-earth">{item}</p>
              </div>
            ))}
          </div>
          <p className="font-body text-xs text-muted-foreground">{t("experiencia.special.note")}</p>
        </div>
      ),
    },
  ];

  return (
    <PageLayout title={t("experiencia.title")} subtitle={t("experiencia.subtitle")} icon={<IconCup className="h-full w-full" />}>
      <div className="px-5 py-8 space-y-6">
        <div className="animate-fade-up rounded-lg border border-border/60 bg-card/50 px-6 py-6">
          <div className="mb-4 flex justify-center">
            <IconWave className="h-10 w-10 text-primary/30" />
          </div>
          <p className="text-center font-body text-sm leading-relaxed text-earth">
            {t("experiencia.intro")}
          </p>
        </div>

        {guia.menuUrl && (
          <a
            href={guia.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("experiencia.menusButton")} ${t("common.newTab")}`}
            className="animate-fade-up delay-50 flex items-center justify-center gap-2.5 rounded-lg border border-primary/25 bg-primary px-6 py-4 font-body text-sm font-semibold tracking-wide text-primary-foreground transition-all duration-200 hover:bg-primary/90 active:scale-[0.98]"
          >
            <IconCup className="h-5 w-5" />
            {t("experiencia.menusButton")}
            <IconExternal className="h-4 w-4 opacity-70" />
          </a>
        )}

        <div className="animate-fade-up delay-100 divide-y divide-border/50 rounded-lg border border-border/60 overflow-hidden">
          {experiences.map(({ title, tag, content }, i) => {
            const isOpen = open === i;
            const panelId = `exp-panel-${i}`;
            return (
              <div key={title}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-start justify-between gap-4 bg-card/40 px-5 py-4 text-left transition-colors hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 min-h-[3.5rem]"
                >
                  <div>
                    <p className="font-body text-[9px] font-semibold uppercase tracking-[0.25em] text-terracotta/80 mb-0.5">{tag}</p>
                    <p className="font-body text-sm font-semibold text-primary">{title}</p>
                  </div>
                  <IconChevronDown className={`mt-1 h-4 w-4 shrink-0 text-primary/50 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <div
                  id={panelId}
                  role="region"
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <div className="bg-background/40 px-5 py-5">{content}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageLayout>
  );
};

export default Experiencia;
