import type { Metadata, Viewport } from "next";
import { inter, lora } from "@/lib/fonts";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/layout/page-shell";
import { site } from "@/data/site";
import { collegeJsonLd, defaultDescription, siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}, Akluj`,
    template: `%s · ${site.shortName} Akluj`,
  },
  description: defaultDescription,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "GFCCT",
    "Greenfingers College of Computer and Technology",
    "Akluj college",
    "BCA Akluj",
    "BSc ECS Akluj",
    "MSc Computer Science Solapur",
    "computer college Maharashtra",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: site.name,
    title: `${site.name}, Akluj`,
    description: defaultDescription,
    images: [{ url: "/images/campus-exterior.jpg", width: 1400, height: 800, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}, Akluj`,
    description: defaultDescription,
    images: ["/images/campus-exterior.jpg"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#072b27",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${lora.variable}`}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>

        <PageShell>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </PageShell>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collegeJsonLd()) }}
        />
      </body>
    </html>
  );
}
