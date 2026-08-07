import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div>
        <p className="eyebrow eyebrow-gold">RRC MAINTENANCE & HAULING</p>
        <h1>That page has been cleared out.</h1>
        <p>The address may have changed. Head back to the main site or call RRC for help.</p>
        <div className="hero-actions">
          <Link className="button button-gold" href="/">Back to home</Link>
          <a className="button button-outline" href="tel:+19167755412">Call (916) 775-5412</a>
        </div>
      </div>
    </main>
  );
}
