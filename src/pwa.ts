/** Modo offline ainda não ativado: por enquanto só remove registros antigos. */
export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => {
    if (r.active?.scriptURL.endsWith("/sw.js")) r.unregister();
  })).catch(() => {});
}
