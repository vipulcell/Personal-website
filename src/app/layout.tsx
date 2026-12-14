import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactProvider } from "@/components/contact/ContactProvider";
import { ContactCard } from "@/components/contact/ContactCard";
import { EnquireButton } from "@/components/contact/EnquireButton";
import { AnalyticsGate } from "@/components/consent/AnalyticsGate";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { Header } from "@/components/layout/Header";
import { CompactBar } from "@/components/layout/CompactBar";
import { MenuProvider } from "@/components/layout/MenuProvider";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Footer } from "@/components/layout/Footer";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.defaultTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  verification: { google: site.googleVerification },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: site.themeColor };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <ContactProvider>
          <MenuProvider>
            <CompactBar />
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <EnquireButton label="Contact" className="btn tab" />
            <MobileMenu />
            <ContactCard />
          </MenuProvider>
        </ContactProvider>
        <AnalyticsGate />
        <ConsentBanner />
      </body>
    </html>
  );
}
