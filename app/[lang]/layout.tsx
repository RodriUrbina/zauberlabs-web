import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import SiteAnalytics from "@/components/SiteAnalytics";
import ConfiguratorClickTracker from "@/components/ConfiguratorClickTracker";
import VisitFromTracker from "@/components/VisitFromTracker";
import ScreenTracker from "@/components/ScreenTracker";
import { dictionaries, isLocale, LOCALES, type Locale } from "@/lib/i18n";
import { SITE_OG_IMAGE } from "@/lib/blog-og";
import "../globals.css";

// Self-hosted (SIL Open Font License) — no requests to Google, which keeps the GDPR story simple.
const archivo = localFont({
  src: [
    { path: "../fonts/archivo-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/archivo-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/archivo-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/archivo-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/archivo-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-archivo",
  display: "swap",
});
const instrument = localFont({
  src: [
    { path: "../fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "../fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dictionaries[lang];
  return {
    metadataBase: new URL("https://www.zauberlabs.de"),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: `/${lang}`, languages: { de: "/de", en: "/en" } },
    openGraph: { title: t.meta.ogTitle, description: t.meta.ogDescription, images: [{ url: SITE_OG_IMAGE, width: 1200, height: 630, alt: dictionaries[lang as Locale].hero.ogAlt }], locale: lang === "de" ? "de_DE" : "en_US", type: "website" },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${archivo.variable} ${instrument.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {/* Vercel Web Analytics (BL-008, PO decision 2026-10-02): cookieless page-view counting by Vercel; no cookies,
            no cross-site tracking, visitor hash reset daily. Described in app/[lang]/datenschutz (Abschnitt "Reichweitenmessung").
            Collects nothing until Web Analytics is enabled in the Vercel dashboard (project → Analytics → Enable).
            BL-039: devices carrying the zl_internal marker (the PO's own) are excluded — see components/SiteAnalytics.tsx.
            BL-082: the same component renders Vercel Speed Insights (load speed, layout stability, responsiveness; no cookies),
            described in Abschnitt 5 too; collects nothing until Speed Insights is enabled in the Vercel dashboard. */}
        <SiteAnalytics />
        {/* BL-050: "configurator_click" custom event ({ configurator: "e46" }, since BL-116 with { from, place }) — needs Vercel Pro to show up. */}
        <ConfiguratorClickTracker />
        {/* BL-119: "visit_from" { from: "instagram", page } once per landing from our Instagram profile (?from=instagram). */}
        <VisitFromTracker />
        {/* T-415: "screen" { band, dpr } once per visit (screen width band and pixel density only). */}
        <ScreenTracker />
      </body>
    </html>
  );
}
