import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { IconKey, IconChevronDown } from "@/components/Icons";
import { useGuide } from "@/hooks/use-guide";

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

const AccordionSection = ({ items }: { items: AccordionItem[] }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border/50 rounded-lg border border-border/60 overflow-hidden">
      {items.map(({ title, content }, i) => {
        const isOpen = open === i;
        const panelId = `acc-panel-${i}-${title.replace(/\s+/g, "-")}`;
        return (
          <div key={title}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 bg-card/40 px-5 py-4 text-left transition-colors hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 min-h-[3.25rem]"
            >
              <span className="font-body text-sm font-semibold text-primary">{title}</span>
              <IconChevronDown className={`h-4 w-4 shrink-0 text-primary/50 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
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
  );
};

const CheckIn = () => {
  const { t, tl, time } = useGuide();
  const inTime = time(14, 0);
  const outTime = time(12, 0);
  const arrivalSteps = tl<string[]>("checkin.arrivalSteps");
  const bring = tl<string[]>("checkin.bring");
  const outSteps = tl<string[]>("checkin.outSteps");

  const checkInItems: AccordionItem[] = [
    {
      title: t("checkin.inTimeTitle"),
      content: (
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2">
            <span className="font-display text-2xl font-medium text-primary">{inTime}</span>
            <span className="font-body text-xs text-muted-foreground">{t("checkin.inTimeSuffix")}</span>
          </div>
          <p className="font-body text-sm leading-relaxed text-earth">
            {t("checkin.inTimeText", { time: inTime })}
          </p>
        </div>
      ),
    },
    {
      title: t("checkin.arrivalTitle"),
      content: (
        <div className="space-y-3">
          {arrivalSteps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/8">
                <span className="font-body text-[10px] font-bold text-primary">{i + 1}</span>
              </div>
              <p className="font-body text-sm leading-relaxed text-earth">{step}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: t("checkin.bringTitle"),
      content: (
        <div className="space-y-2">
          {bring.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
              <p className="font-body text-sm leading-relaxed text-earth">{item}</p>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const checkOutItems: AccordionItem[] = [
    {
      title: t("checkin.outTimeTitle"),
      content: (
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2">
            <span className="font-display text-2xl font-medium text-primary">{outTime}</span>
            <span className="font-body text-xs text-muted-foreground">{t("checkin.outTimeSuffix")}</span>
          </div>
          <p className="font-body text-sm leading-relaxed text-earth">{t("checkin.outTimeText")}</p>
        </div>
      ),
    },
    {
      title: t("checkin.outStepsTitle"),
      content: (
        <div className="space-y-3">
          {outSteps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/8">
                <span className="font-body text-[10px] font-bold text-primary">{i + 1}</span>
              </div>
              <p className="font-body text-sm leading-relaxed text-earth">{step}</p>
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <PageLayout title={t("checkin.title")} subtitle={t("checkin.subtitle")} icon={<IconKey className="h-full w-full" />}>
      <div className="px-5 py-8 space-y-6">
        <div className="animate-fade-up">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary/50 mb-3 px-1">{t("checkin.arrival")}</p>
          <AccordionSection items={checkInItems} />
        </div>
        <div className="animate-fade-up delay-100">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary/50 mb-3 px-1">{t("checkin.departure")}</p>
          <AccordionSection items={checkOutItems} />
        </div>
        <div className="animate-fade-up delay-200 rounded-lg border border-primary/15 bg-primary/5 px-5 py-5">
          <p className="font-body text-xs font-semibold text-primary mb-2">{t("checkin.noteTitle")}</p>
          <p className="font-body text-sm leading-relaxed text-earth">{t("checkin.note")}</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default CheckIn;
