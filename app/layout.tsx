import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rrc-maintenance-hauling.g3lasio.chatgpt.site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RRC Maintenance & Hauling",
    template: "%s | RRC Maintenance & Hauling",
  },
  description:
    "Hauling, property cleanouts and practical property support across Greater Sacramento.",
  applicationName: "RRC Maintenance & Hauling",
  keywords: [
    "Sacramento hauling",
    "junk removal Sacramento",
    "property cleanouts",
    "rental cleanout",
    "furniture removal",
    "yard debris removal",
  ],
  formatDetection: {
    email: false,
    address: false,
    telephone: true,
  },
  other: {
    "codex-preview": "development",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_US"],
    siteName: "RRC Maintenance & Hauling",
    title: "RRC Maintenance & Hauling",
    description: "Hauling, junk removal and property cleanouts across Greater Sacramento.",
    images: [{ url: "/images/rrc-hero-hauling.webp", width: 1536, height: 1024, alt: "RRC hauling service in Greater Sacramento" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RRC Maintenance & Hauling",
    description: "Hauling, junk removal and property cleanouts across Greater Sacramento.",
    images: ["/images/rrc-hero-hauling.webp"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
              "@id": `${siteUrl}/#business`,
              name: "RRC Maintenance & Hauling",
              url: siteUrl,
              telephone: "+1-916-775-5412",
              image: `${siteUrl}/images/rrc-hero-hauling.webp`,
              logo: `${siteUrl}/images/rrc-logo.png`,
              description: "Hauling, junk removal, property cleanouts and minor property support in Greater Sacramento.",
              priceRange: "$$",
              areaServed: ["Sacramento", "Elk Grove", "Rancho Cordova", "West Sacramento", "Citrus Heights", "Roseville", "Folsom", "Rocklin", "Davis", "Woodland"].map((name) => ({ "@type": "City", name })),
              knowsLanguage: ["English", "Spanish"],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-916-775-5412",
                contactType: "customer service",
                availableLanguage: ["English", "Spanish"],
              },
            }),
          }}
        />
        <script
          src="https://leadprime.chyrris.com/api/widget/embed.js"
          data-token="lp_wid_7c6eba12d71608084e7147734368398423c5da64"
          data-position="bottom-right"
          data-color="#d6a531"
          data-theme="dark"
          data-agent-name="RRC Assistant"
          data-trigger="time:18"
          defer
        />
      </body>
    </html>
  );
}
