/**
 * T-415 (PO 2026-12-21, "Yes, both sites"; same spec as E46BUILD) — which screen sizes visitors use, for design: one Vercel Web
 * Analytics custom event "screen" { band, dpr } per visit, nothing else (no exact pixels, no user agent, no device model).
 *   band: window.innerWidth in CSS pixels → 'xs' < 375 · 'phone' 375–429 · 'phone-l' 430–767 · 'tablet' 768–1023 ·
 *         'laptop' 1024–1439 · 'desktop' 1440+
 *   dpr:  devicePixelRatio → '1' (≤ 1.4) · '2' (≤ 2.4) · '3+'
 * "Once per visit" without storing anything in the browser (as visit_from, BL-119; Datenschutz § 5 says nothing is stored
 * there): sent on a full page load only, and not when the visitor came from one of our own pages.
 */
export const SCREEN_EVENT = "screen";

export type ScreenBand = "xs" | "phone" | "phone-l" | "tablet" | "laptop" | "desktop";
export type DprClass = "1" | "2" | "3+";

export function screenBand(width: number): ScreenBand {
  if (width < 375) return "xs";
  if (width < 430) return "phone";
  if (width < 768) return "phone-l";
  if (width < 1024) return "tablet";
  if (width < 1440) return "laptop";
  return "desktop";
}

export function dprClass(dpr: number): DprClass {
  if (!(dpr > 0) || dpr <= 1.4) return "1";
  if (dpr <= 2.4) return "2";
  return "3+";
}

/** The event's properties, or null when the visitor came from one of our own pages (already counted on the first load). */
export function screenEvent(width: number, dpr: number, referrer: string, ownHost: string): { band: ScreenBand; dpr: DprClass } | null {
  try {
    if (referrer && new URL(referrer).host === ownHost) return null;
  } catch {
    // an unreadable referrer counts as "not ours"
  }
  return { band: screenBand(width), dpr: dprClass(dpr) };
}
