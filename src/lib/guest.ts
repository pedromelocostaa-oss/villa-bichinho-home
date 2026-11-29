export const SUPPORTED_LANGS = ["pt", "en", "es", "fr", "it", "de"] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

/** Aceita só letras (com acentos) e espaços, até 30 caracteres. */
export function sanitizeName(raw: string | null | undefined): string {
  if (!raw) return "";
  const cleaned = raw.replace(/[^\p{L}\s]/gu, "").replace(/\s+/g, " ").trim();
  return cleaned.slice(0, 30).trim();
}

export function normalizeLang(raw: string | null | undefined): Lang | null {
  if (!raw) return null;
  const base = raw.toLowerCase().split(/[-_]/)[0];
  return (SUPPORTED_LANGS as readonly string[]).includes(base) ? (base as Lang) : null;
}

/** Prioridade: ?lang= → localStorage → navegador → pt */
export function resolveLang(param: string | null, stored: string | null, browser: readonly string[]): Lang {
  return (
    normalizeLang(param) ??
    normalizeLang(stored) ??
    browser.map(normalizeLang).find((l): l is Lang => !!l) ??
    "pt"
  );
}

/** Horário no padrão de cada idioma: pt 14h00 · en 2:00 PM · fr 14 h 00 · demais 14:00 */
export function formatTime(h: number, m: number, lang: string): string {
  const mm = String(m).padStart(2, "0");
  switch (lang) {
    case "pt":
      return `${h}h${mm}`;
    case "en": {
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return `${h12}:${mm} ${h < 12 ? "AM" : "PM"}`;
    }
    case "fr":
      return `${h} h ${mm}`;
    default:
      return `${String(h).padStart(2, "0")}:${mm}`;
  }
}

/** Mantém apenas ?nome e ?lang ao navegar. */
export function keepParams(path: string, search: string): string {
  const cur = new URLSearchParams(search);
  const next = new URLSearchParams();
  for (const k of ["nome", "lang"]) {
    const v = cur.get(k);
    if (v) next.set(k, v);
  }
  const q = next.toString();
  return q ? `${path}?${q}` : path;
}
