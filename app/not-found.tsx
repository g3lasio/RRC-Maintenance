import type { Metadata } from "next";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL, smsHref } from "./lib/site-data";

// A missing URL should never be indexed, and it must not dilute the canonical
// set the sitemap already declares.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div>
        <p className="eyebrow eyebrow-gold">RRC MAINTENANCE &amp; HAULING</p>
        <h1>That page has been cleared out.</h1>
        <p>
          The address may have changed. Head back to the main site, browse the
          services, or call RRC for help.
        </p>
        <div className="hero-actions">
          <Link className="button button-gold" href="/">Back to home</Link>
          <a className="button button-outline" href={PHONE_TEL}>
            Call {PHONE_DISPLAY}
          </a>
          <a className="button button-outline" href={smsHref("en")}>
            Text job photos
          </a>
        </div>
        <p className="not-found-links">
          <Link href="/services">Services</Link>
          {" · "}
          <Link href="/areas">Service area</Link>
          {" · "}
          <Link href="/es">Español</Link>
        </p>
      </div>
    </main>
  );
}
