import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { MotionProvider } from "@/components/animation/motion-provider";
import { MobileActions } from "@/components/layout/mobile-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { seo } from "@/config/clinic";
import { clinicJsonLd, JsonLd } from "@/lib/json-ld";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-dm-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: "%s | Enrich Dental Care" },
  description: seo.description,
};

export const viewport: Viewport = { themeColor: "#174c43" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a href="#main" className="sr-only z-50 bg-background px-5 py-3 text-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
          <MobileActions />
        </MotionProvider>
        <JsonLd data={clinicJsonLd} />
      </body>
    </html>
  );
}
