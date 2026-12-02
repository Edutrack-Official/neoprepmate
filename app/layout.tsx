import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { Intro } from "@/components/intro";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { site } from "@/lib/site";
import "./globals.css";

/* Brand fonts, bundled (Baloo Thambi 2 = display, Noto Sans = body, Noto Sans Mono = labels). */
const baloo = localFont({
  src: [
    { path: "./fonts/baloo-thambi-2-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/baloo-thambi-2-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/baloo-thambi-2-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/baloo-thambi-2-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-baloo-latin",
  display: "swap",
});
const noto = localFont({
  src: [
    { path: "./fonts/noto-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/noto-sans-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/noto-sans-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/noto-sans-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-noto",
  display: "swap",
});
const mono = localFont({ src: "./fonts/noto-sans-mono-latin-500-normal.woff2", weight: "500", variable: "--font-mono-noto", display: "swap" });

const title = `${site.name} — NEET preparation, 20 minutes a day`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  keywords: ["NEET preparation app", "NEET mock test", "NEET daily practice", "NEET coaching app", "NEET doubt solving", "NEET video lectures", "NEET study material", "Class 11 NEET", "Class 12 NEET", "NEET repeater"],
  openGraph: { title, description: site.description, siteName: site.name, locale: "en_IN", type: "website", images: ["/img/og.png"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#071a19", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  description: site.description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR", description: "Free plan" },
  publisher: { "@type": "Organization", name: site.company.legalName, url: "https://neotechmate.in", email: site.company.email, telephone: site.company.tel },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${baloo.variable} ${noto.variable} ${mono.variable}`}>
      <head>
        <style>{`:root{--font-baloo:var(--font-baloo-latin);}`}</style>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only rounded-lg bg-marigold px-4 py-2 font-bold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[400]">
          Skip to content
        </a>
        <Intro />
        <Providers>
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
