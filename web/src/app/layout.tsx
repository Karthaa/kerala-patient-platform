import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { JsonLd } from "@/components/json-ld";
import { MobileCta } from "@/components/mobile-cta";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { CONTACT_EMAIL } from "@/lib/contact";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["opsz", "SOFT"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { siteName: "CareShore", type: "website", locale: "en" },
  title: { default: "CareShore | Your shore of care in Kerala", template: "%s | CareShore" },
  description:
    "Independent coordination for international patients travelling to Kerala for treatment: hospital estimates, stay, transport and language support.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-[76px] font-sans lg:pb-0">
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
        <MobileCta />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: "CareShore", url: SITE_URL, logo: `${SITE_URL}/icon.svg`, email: CONTACT_EMAIL, description: "Independent, non-clinical coordination for international patients and families travelling to Kerala, India for treatment.", areaServed: "Kerala, India" }} />
        <Analytics />
      </body>
    </html>
  );
}
