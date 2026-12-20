"use client";

import { useEffect } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/**
 * Google Analytics 4, privacy-friendly and off the critical path:
 * - renders nothing (and loads nothing) unless NEXT_PUBLIC_GA_ID is set;
 * - gtag.js loads only after the first scroll/tap/key or 4 seconds of idle time, so it never
 *   competes with the first paint;
 * - ads features, Google signals and ad personalization are off; IP is not stored (GA4 default).
 */
export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const w = window as GtagWindow;
    w.dataLayer = w.dataLayer || [];
    w.gtag = w.gtag || function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", GA_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
      document.head.appendChild(s);
      events.forEach((e) => window.removeEventListener(e, load));
    };
    const events = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    const idle = window.setTimeout(load, 4000);
    return () => {
      window.clearTimeout(idle);
      events.forEach((e) => window.removeEventListener(e, load));
    };
  }, []);
  return null;
}
