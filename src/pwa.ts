import { registerSW } from "virtual:pwa-register";

/** Registra o service worker gerado pelo vite-plugin-pwa (modo autoUpdate). */
export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  try {
    registerSW({ immediate: true });
  } catch {
    /* silencioso em dev/testes */
  }
}
