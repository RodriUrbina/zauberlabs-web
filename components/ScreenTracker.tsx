"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { whenAnalyticsReady } from "@/lib/analytics-ready";
import { hasInternalMarker } from "@/lib/internal-mode-client";
import { SCREEN_EVENT, screenEvent } from "@/lib/screen-band";

/**
 * T-415 — sends "screen" { band, dpr } once per visit (see lib/screen-band.ts). Mounted once in the layout, so it runs on full
 * page loads only. The PO's own devices (zl_internal) send nothing, here and again in SiteAnalytics' beforeSend.
 */
export default function ScreenTracker() {
  useEffect(() => {
    try {
      if (hasInternalMarker(document.cookie)) return;
      const props = screenEvent(window.innerWidth, window.devicePixelRatio, document.referrer, location.host);
      if (!props) return;
      return whenAnalyticsReady(() => track(SCREEN_EVENT, props));
    } catch {
      // never break the page for a count
    }
  }, []);
  return null;
}
