import { QRCodeSVG } from "qrcode.react";
import logo from "@/assets/villa-bichinho-logo.svg";
import { guia } from "@/config/guia";
import { useGuide } from "@/hooks/use-guide";

const QrCard = () => {
  const { t } = useGuide();
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 p-6 print:p-0 print:block">
      <style>{`@media print { @page { size: A6; margin: 0; } body { background: white; } .no-print { display: none !important; } }`}</style>
      <div className="flex h-[148mm] w-[105mm] flex-col items-center justify-between rounded-lg border border-border bg-background p-[8mm] text-center shadow-card print:rounded-none print:border-0 print:shadow-none">
        <img src={logo} alt="Villa Bichinho" className="h-24 w-24 object-contain" />
        <div className="rounded-lg border border-terracotta/40 bg-card p-3">
          <QRCodeSVG value={guia.publicUrl} size={170} fgColor="hsl(108 28% 29%)" bgColor="transparent" title={t("qr.qrAlt")} />
        </div>
        <div>
          <p className="font-display text-lg text-primary">{t("qr.scanPt")}</p>
          <p className="font-body text-xs italic text-earth">{t("qr.scanEn")}</p>
        </div>
        <div className="w-full border-t border-terracotta/30 pt-3 font-body text-xs text-earth">
          <p>Wi-Fi: <strong className="text-primary">{guia.wifiNetwork}</strong></p>
          <p>Senha / Password: <strong className="text-primary">{guia.wifiPassword}</strong></p>
        </div>
      </div>
      <button onClick={() => window.print()} className="no-print min-h-11 rounded-lg bg-primary px-5 py-3 font-body text-sm font-semibold text-primary-foreground">{t("qr.print")}</button>
      <p className="no-print font-body text-xs text-muted-foreground">{t("qr.hint")}</p>
    </div>
  );
};
export default QrCard;
