import { PageLayout } from "@/components/PageLayout";
import { IconCompass } from "@/components/Icons";
import { useGuide } from "@/hooks/use-guide";

type MomentKey = "almoco" | "doce" | "jantar" | "vinho";
type PlaceEntry = {
  key: string;
  defaultName: string;
  moment: MomentKey;
};

const places: PlaceEntry[] = [
  { key: "angela", defaultName: "Tempero da Ângela", moment: "almoco" },
  { key: "gelados", defaultName: "Gelados da Villa", moment: "doce" },
  { key: "doces", defaultName: "Doces Vitorianos", moment: "doce" },
  { key: "restaurante", defaultName: "Restaurante da Villa Bichinho", moment: "jantar" },
  { key: "tragaluz", defaultName: "Tragaluz", moment: "jantar" },
  { key: "pacco", defaultName: "Pacco & Bacco", moment: "jantar" },
  { key: "destra", defaultName: "La Villa Trattoria", moment: "jantar" },
  { key: "viradas", defaultName: "Viradas do Largo", moment: "jantar" },
  { key: "trindade", defaultName: "Vinícola Trindade", moment: "vinho" },
];

type FavCardProps = {
  name: string;
  desc: string;
  special: string;
  occasion: string;
};

const FavCard = ({ name, desc, special, occasion }: FavCardProps) => (
  <div className="rounded-lg border border-border/50 bg-card/40 px-5 py-5 transition-all duration-200 hover:border-primary/20 hover:bg-card/60">
    <h3 className="font-display text-lg font-medium text-primary leading-tight mb-2">{name}</h3>
    <p className="font-body text-sm leading-relaxed text-earth mb-3">{desc}</p>
    <p className="font-body text-xs leading-relaxed text-muted-foreground mb-3 italic">{special}</p>
    <div className="inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-background/50 px-3 py-1">
      <div className="h-1 w-1 rounded-full bg-primary/30" />
      <span className="font-body text-[10px] font-medium text-primary/60 tracking-wide">{occasion}</span>
    </div>
  </div>
);

const FavoritosVilla = () => {
  const { t, tl } = useGuide();
  const moments = tl<Record<MomentKey, string>>("guia.moments");

  const order: MomentKey[] = ["almoco", "doce", "jantar", "vinho"];

  return (
    <PageLayout title={t("guia.title")} subtitle={t("guia.subtitle")} icon={<IconCompass className="h-full w-full" />}>
      <div className="px-5 py-8 space-y-8">

        <div className="animate-fade-up rounded-lg border border-border/60 bg-card/50 px-6 py-6">
          <p className="font-display text-xl font-medium text-primary leading-snug mb-3">
            {t("guia.introTitle")}
          </p>
          <p className="font-body text-sm leading-relaxed text-earth">
            {t("guia.intro")}
          </p>
        </div>

        {order.map((moment, i) => {
          const items = places.filter((p) => p.moment === moment);
          return (
            <div key={moment} className={`animate-fade-up delay-${(i + 1) * 100}`}>
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary/50 mb-3 px-1">
                {moments[moment]}
              </p>
              <div className="space-y-3">
                {items.map((p) => {
                  const base = `guia.places.${p.key}`;
                  const name = t(`${base}.name`, { defaultValue: p.defaultName });
                  const desc = t(`${base}.desc`);
                  const special = t(`${base}.special`);
                  const occasion = t(`${base}.occasion`);
                  return <FavCard key={p.key} name={name} desc={desc} special={special} occasion={occasion} />;
                })}
              </div>
            </div>
          );
        })}

        <div className="animate-fade-up delay-400 rounded-lg border border-primary/10 bg-primary/5 px-5 py-5">
          <p className="font-display text-base font-medium text-primary mb-2">{t("guia.ctaTitle")}</p>
          <p className="font-body text-sm leading-relaxed text-earth">{t("guia.cta")}</p>
        </div>

      </div>
    </PageLayout>
  );
};

export default FavoritosVilla;
