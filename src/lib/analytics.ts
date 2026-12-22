type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    dataLayer?: unknown[];
  }
}

/**
 * Fire a GA4 event if analytics has been configured.
 * No-ops safely on the server and when GA4 is not installed.
 */
export function trackEvent(action: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", action, params ?? {});
    }
  } catch {
    // Never let analytics break the user experience.
  }
}
