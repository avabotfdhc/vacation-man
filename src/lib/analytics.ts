"use client";

import { track } from "@vercel/analytics";

type Params = Record<string, string | number | boolean>;
type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/**
 * Send a conversion event to Google Analytics 4 (if NEXT_PUBLIC_GA_ID is set; events queue in
 * dataLayer until gtag.js finishes its lazy load) and to Vercel Analytics custom events.
 */
export function trackEvent(name: string, params: Params = {}) {
  try {
    const w = window as GtagWindow;
    if (process.env.NEXT_PUBLIC_GA_ID) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = w.gtag || function gtag() {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
      w.gtag("event", name, params);
    }
    track(name, params);
  } catch {
    // analytics must never break a form
  }
}
