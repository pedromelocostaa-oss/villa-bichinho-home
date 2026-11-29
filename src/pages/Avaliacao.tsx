import { PageLayout } from "@/components/PageLayout";
import { IconStar, IconWhatsApp, IconExternal } from "@/components/Icons";
import { useGuide } from "@/hooks/use-guide";
import { guia, whatsappUrl } from "@/config/guia";

const Avaliacao = () => {
  const { t } = useGuide();
  const platforms = [
    { name: "Google", url: guia.reviewGoogleUrl },
    { name: "Booking.com", url: guia.reviewBookingUrl },
    { name: "Airbnb", url: guia.reviewAirbnbUrl },
  ].filter((p) => p.url);
  return (
    <PageLayout title={t("avaliacao.title")} subtitle={t("avaliacao.subtitle")} icon={<IconStar className="h-full w-full" />}>
      <div className="px-5 py-8 space-y-6">
        <div className="animate-fade-up rounded-lg border border-border/60 bg-card/50 px-6 py-6">
          <p className="font-body text-sm leading-relaxed text-earth">{t("avaliacao.intro")}</p>
        </div>
        <div className="animate-fade-up delay-100 rounded-lg border border-primary/25 bg-primary/5 px-6 py-6">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-1">{t("avaliacao.privateKicker")}</p>
          <p className="font-display text-2xl font-medium text-primary mb-2">{t("avaliacao.privateTitle")}</p>
          <p className="font-body text-sm text-earth mb-5">{t("avaliacao.privateText")}</p>
          <a href={whatsappUrl(t("avaliacao.privateMsg"))} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-primary px-5 py-3 font-body text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            <IconWhatsApp className="h-4 w-4" />{t("avaliacao.privateCta")}
          </a>
        </div>
        <div className="animate-fade-up delay-200 rounded-lg border border-border/60 bg-card/40 px-6 py-6">
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-terracotta mb-1">{t("avaliacao.publicKicker")}</p>
          <p className="font-display text-xl font-medium text-primary mb-2">{t("avaliacao.publicTitle")}</p>
          <p className="font-body text-sm text-earth mb-5">{t("avaliacao.publicText")}</p>
          <div className="space-y-2">
            {platforms.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-between rounded-lg border border-border/60 bg-background/60 px-4 py-3 font-body text-sm font-semibold text-primary hover:bg-sand">
                {t("avaliacao.reviewOn", { platform: p.name })}
                <IconExternal className="h-3.5 w-3.5 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};
export default Avaliacao;
