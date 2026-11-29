import { PageLayout } from "@/components/PageLayout";
import { IconPhone, IconExternal } from "@/components/Icons";
import { useGuide } from "@/hooks/use-guide";
import { guia, whatsappUrl, telUrl } from "@/config/guia";

type Faq = { question: string; answer: string };

type HealthEntry = {
  label: string;
  name: string;
  phone: string;
  mapsUrl: string;
};

const Contato = () => {
  const { t, tl, time } = useGuide();
  const faqs = tl<Faq[]>("contato.faqs");
  const checkInTime = time(14, 0);

  const contacts = [
    {
      label: t("contato.whatsLabel"),
      value: guia.whatsappDisplay,
      desc: t("contato.whatsDesc"),
      url: whatsappUrl(t("common.whatsappMsg")),
      cta: t("contato.whatsCta"),
      primary: true,
    },
    {
      label: t("contato.emailLabel"),
      value: guia.email,
      desc: t("contato.emailDesc"),
      url: `mailto:${guia.email}`,
      cta: t("contato.emailCta"),
      primary: false,
    },
  ];

  const emergencyNumbers: { label: string; number: string }[] = [
    { label: t("contato.samu"), number: "192" },
    { label: t("contato.firefighters"), number: "193" },
    { label: t("contato.police"), number: "190" },
  ];

  const health: HealthEntry[] = [
    {
      label: t("contato.hospital"),
      name: guia.hospitalName,
      phone: guia.hospitalPhone,
      mapsUrl: guia.hospitalMapsUrl,
    },
    {
      label: t("contato.pharmacy"),
      name: guia.pharmacyName,
      phone: guia.pharmacyPhone,
      mapsUrl: guia.pharmacyMapsUrl,
    },
  ].filter((h) => h.name || h.phone || h.mapsUrl);

  return (
    <PageLayout title={t("contato.title")} subtitle={t("contato.subtitle")} icon={<IconPhone className="h-full w-full" />}>
      <div className="px-5 py-8 space-y-6">

        <div className="animate-fade-up rounded-lg border border-border/60 bg-card/50 px-6 py-6">
          <p className="font-display text-xl font-medium text-primary leading-snug mb-3">
            {t("contato.introTitle")}
          </p>
          <p className="font-body text-sm leading-relaxed text-earth">
            {t("contato.intro")}
          </p>
        </div>

        <div className="animate-fade-up delay-100 space-y-3">
          {contacts.map(({ label, value, desc, url, cta, primary }) => (
            <div key={label} className={`rounded-lg border px-5 py-5 ${primary ? "border-primary/25 bg-primary/5" : "border-border/60 bg-card/40"}`}>
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-1">{label}</p>
              <p className="font-display text-lg font-medium text-primary mb-1">{value}</p>
              <p className="font-body text-xs text-muted-foreground mb-4">{desc}</p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-body text-xs font-semibold tracking-wide transition-all duration-200 active:scale-[0.98] ${
                  primary ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border/60 bg-background/60 text-primary hover:bg-sand"
                }`}
              >
                {cta}
                <IconExternal className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          ))}
        </div>

        <div className="animate-fade-up delay-200 rounded-lg border border-red-200/60 bg-red-50/30 px-5 py-5">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-red-600/70 mb-2">{t("contato.emergencies")}</p>
          <p className="font-body text-sm leading-relaxed text-earth mb-3">{t("contato.emergencyIntro")}</p>
          <div className="space-y-1.5">
            {emergencyNumbers.map(({ label, number }) => (
              <a key={label} href={`tel:${number}`} className="flex items-center justify-between rounded border border-red-200/40 bg-background/60 px-3 py-2 transition-colors hover:bg-red-50/40">
                <span className="font-body text-sm text-earth">{label}</span>
                <span className="font-display text-base font-medium text-primary">{number}</span>
              </a>
            ))}
          </div>

          {health.length > 0 && (
            <div className="mt-4 space-y-2">
              {health.map((h) => (
                <div key={h.label} className="rounded-lg border border-red-200/40 bg-background/60 px-4 py-3">
                  <p className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-red-600/70 mb-1">{h.label}</p>
                  {h.name && <p className="font-display text-base font-medium text-primary leading-tight mb-2">{h.name}</p>}
                  <div className="flex flex-wrap gap-2">
                    {h.phone && (
                      <a
                        href={telUrl(h.phone)}
                        aria-label={t("contato.callAria", { name: h.name || h.label })}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded border border-primary/30 bg-background/70 px-3 py-1.5 font-body text-xs font-semibold text-primary hover:bg-sand"
                      >
                        {t("contato.call")}
                        <span className="font-body text-xs font-normal text-earth">{h.phone}</span>
                      </a>
                    )}
                    {h.mapsUrl && (
                      <a
                        href={h.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1.5 rounded border border-border/60 bg-background/70 px-3 py-1.5 font-body text-xs font-semibold text-primary hover:bg-sand"
                      >
                        {t("contato.seeMap")}
                        <IconExternal className="h-3 w-3 opacity-60" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="animate-fade-up delay-300">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary/50 mb-3 px-1">{t("contato.faqTitle")}</p>
          <div className="space-y-2">
            {faqs.map(({ question, answer }, i) => (
              <div key={i} className="rounded-lg border border-border/50 bg-card/30 px-5 py-4">
                <p className="font-body text-sm font-semibold text-primary mb-1">
                  {i === 0 ? question.replace(/\{\{time\}\}/g, checkInTime) : question}
                </p>
                <p className="font-body text-xs leading-relaxed text-muted-foreground">{answer}</p>
              </div>
            ))}
          </div>
        </div>

        {guia.depoimentos.length > 0 && (
          <div className="animate-fade-up delay-400">
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary/50 mb-3 px-1">{t("contato.testimonialsTitle")}</p>
            <div className="space-y-3">
              {guia.depoimentos.map(({ name, origin, text }) => (
                <div key={name} className="rounded-lg border border-border/60 bg-card/40 px-5 py-5">
                  <p className="font-display text-sm italic leading-relaxed text-earth mb-4">
                    "{text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-px w-6 bg-primary/30" />
                    <div>
                      <p className="font-body text-xs font-semibold text-primary leading-tight">{name}</p>
                      <p className="font-body text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-0.5">{origin}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </PageLayout>
  );
};

export default Contato;
