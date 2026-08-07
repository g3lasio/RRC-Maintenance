import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CallCta from "./components/CallCta";
import {
  absoluteUrl,
  LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_PATH,
} from "./lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Hauling, property cleanouts and practical property support across Greater Sacramento.",
  applicationName: SITE_NAME,
  authors: [{ name: LEGAL_NAME, url: SITE_URL }],
  creator: LEGAL_NAME,
  publisher: LEGAL_NAME,
  category: "Hauling and property cleanouts",
  keywords: [
    "Sacramento hauling",
    "junk removal Sacramento",
    "property cleanouts",
    "rental cleanout",
    "move out cleanout Sacramento",
    "eviction cleanout Sacramento",
    "commercial cleanout Sacramento",
    "furniture removal",
    "yard debris removal",
  ],
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      "en-US": absoluteUrl("/"),
      "es-US": absoluteUrl("/es"),
      "x-default": absoluteUrl("/"),
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description:
      "Hauling, property cleanouts and practical property support across Greater Sacramento.",
    url: SITE_URL,
    locale: "en_US",
    alternateLocale: ["es_US"],
    images: [
      {
        url: absoluteUrl(SOCIAL_IMAGE_PATH),
        width: 1672,
        height: 941,
        alt: "Representative RRC Maintenance & Hauling service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "Hauling and property cleanouts across Greater Sacramento.",
    images: [absoluteUrl(SOCIAL_IMAGE_PATH)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    email: false,
    address: false,
    telephone: true,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": [process.env.BING_SITE_VERIFICATION] }
      : undefined,
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/favicon.png",
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://leadprime.chyrris.com" />
        <link rel="dns-prefetch" href="https://leadprime.chyrris.com" />
        {/* Points AI crawlers and agents at the plain-text site summary. */}
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM-readable site summary"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <CallCta />
        <script
          src="https://leadprime.chyrris.com/api/widget/embed.js"
          data-token="lp_wid_7c6eba12d71608084e7147734368398423c5da64"
          data-position="bottom-right"
          data-color="#d6a531"
          data-theme="dark"
          data-agent-name="RRC Assistant"
          data-lang="auto"
          data-greeting="Need a quote? Tell us what needs to go. ¿Necesitas cotización? Cuéntanos qué necesitas retirar."
          data-trigger="time:120"
          referrerPolicy="strict-origin-when-cross-origin"
          defer
        />
      </body>
    </html>
  );
}
