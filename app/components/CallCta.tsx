"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL } from "../lib/site-data";

const copy = {
  en: { label: "Call RRC", aria: `Call RRC Maintenance & Hauling at ${PHONE_DISPLAY}` },
  es: { label: "Llamar a RRC", aria: `Llamar a RRC Maintenance & Hauling al ${PHONE_DISPLAY}` },
};

// Roughly one viewport in. Before that the hero's own call button is on screen,
// so showing this too would just be a second copy of the same offer.
const REVEAL_OFFSET = 700;

export default function CallCta() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const isSpanish = pathname?.startsWith("/es") ?? false;
  const t = isSpanish ? copy.es : copy.en;

  useEffect(() => {
    function update() {
      setVisible(window.scrollY > REVEAL_OFFSET);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Nothing is rendered until the visitor scrolls, which also keeps the server
  // markup and the first client render identical.
  if (!visible) return null;

  return (
    <a
      className="floating-call"
      href={PHONE_TEL}
      lang={isSpanish ? "es-US" : "en-US"}
      aria-label={t.aria}
    >
      <span className="floating-call-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.3 2.2Z" />
        </svg>
      </span>
      <span className="floating-call-copy">
        <small>{t.label}</small>
        <strong>{PHONE_DISPLAY}</strong>
      </span>
    </a>
  );
}
