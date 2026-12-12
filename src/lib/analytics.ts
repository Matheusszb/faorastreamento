// Integração futura: conectar um consumidor de eventos após configurar o provedor
// e obter consentimento. Nenhum tracker, identificador ou script externo é instalado.
export type AnalyticsEvent = {
  name: "plan_selected" | "contact_clicked";
  category?: string;
};
let consent = false;
export function setAnalyticsConsent(allowed: boolean) {
  consent = allowed;
}
export function trackEvent(event: AnalyticsEvent) {
  if (consent && typeof window !== "undefined")
    window.dispatchEvent(new CustomEvent("fao:analytics", { detail: event }));
}
