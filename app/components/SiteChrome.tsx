import Image from "next/image";
import Link from "next/link";
import { Locale, PHONE_DISPLAY, PHONE_TEL, smsHref } from "../lib/site-data";

const navCopy = {
  en: {
    services: "Services",
    partners: "Property Pros",
    areas: "Service Area",
    results: "Before & After",
    quote: "Get a Quote",
    text: "Text Photos",
    languageLabel: "Ver sitio en español",
    call: "Call",
    local: "Serving Greater Sacramento",
    bilingual: "English & Spanish service",
  },
  es: {
    services: "Servicios",
    partners: "Profesionales",
    areas: "Área de servicio",
    results: "Antes y después",
    quote: "Cotización",
    text: "Enviar fotos",
    languageLabel: "View website in English",
    call: "Llamar",
    local: "Sirviendo el área de Sacramento",
    bilingual: "Servicio en English y español",
  },
};

export function SiteHeader({ language, alternateHref }: { language: Locale; alternateHref?: string }) {
  const t = navCopy[language];
  const htmlLang = language === "es" ? "es-US" : "en-US";
  const home = language === "es" ? "/es" : "/";
  const languageHref = alternateHref ?? (language === "es" ? "/" : "/es");
  const servicesHref = language === "es" ? "/es/servicios" : "/services";
  const areasHref = language === "es" ? "/es/areas" : "/areas";

  return (
    <>
      <div className="utility-bar" lang={htmlLang}>
        <div className="container utility-inner">
          <span>{t.local}</span>
          <span>{t.bilingual}</span>
        </div>
      </div>
      <header className="site-header" lang={htmlLang}>
        <div className="container header-inner">
          <Link className="brand" href={home} aria-label="RRC Maintenance & Hauling home">
            <Image
              src="/images/rrc-logo.png"
              width={1465}
              height={521}
              alt="RRC Maintenance & Hauling"
              priority
              unoptimized
            />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href={servicesHref}>{t.services}</Link>
            <Link href={`${home}#property-managers`}>{t.partners}</Link>
            <Link href={areasHref}>{t.areas}</Link>
            <Link href={`${home}#results`}>{t.results}</Link>
          </nav>
          <div className="header-actions">
            <a
              className="language-toggle"
              href={languageHref}
              aria-label={t.languageLabel}
              title={t.languageLabel}
            >
              <span className={language === "en" ? "is-active" : undefined}>EN</span>
              <span className={language === "es" ? "is-active" : undefined}>ES</span>
            </a>
            <a
              className="button button-call header-call"
              href={PHONE_TEL}
              aria-label={`${t.call} RRC ${PHONE_DISPLAY}`}
            >
              <span className="call-label">{t.call}</span>
              <span className="call-number">{PHONE_DISPLAY}</span>
            </a>
            <Link className="button button-dark header-quote" href={`${home}#quote`}>
              {t.quote}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

const footerCopy = {
  en: {
    body: "Hauling, property cleanouts and practical property support across Greater Sacramento.",
    contact: "Call or text",
    services: "Services",
    areas: "Areas",
    quote: "Quote",
    privacy: "Privacy",
    terms: "Terms",
    legal: "RRC Maintenance & Hauling LLC. Hauling availability depends on address, material type and local requirements. RRC is not currently a licensed contractor; painting, selective tear-out and maintenance are limited to work legally permitted without a contractor license or permit. No hazardous waste.",
  },
  es: {
    body: "Hauling, limpieza de propiedades y apoyo práctico en el área de Sacramento.",
    contact: "Llama o manda texto",
    services: "Servicios",
    areas: "Ciudades",
    quote: "Cotización",
    privacy: "Privacidad",
    terms: "Términos",
    legal: "RRC Maintenance & Hauling LLC. La disponibilidad de hauling depende de la dirección, el material y las reglas locales. RRC actualmente no es un contratista con licencia; la pintura, el tear-out selectivo y el mantenimiento se limitan a trabajo legalmente permitido sin licencia ni permiso. No se aceptan residuos peligrosos.",
  },
};

export function SiteFooter({ language }: { language: Locale }) {
  const t = footerCopy[language];
  const htmlLang = language === "es" ? "es-US" : "en-US";
  const home = language === "es" ? "/es" : "/";
  const servicesHref = language === "es" ? "/es/servicios" : "/services";
  const areasHref = language === "es" ? "/es/areas" : "/areas";
  const privacyHref = language === "es" ? "/es/privacidad" : "/privacy";
  const termsHref = language === "es" ? "/es/terminos" : "/terms";

  return (
    <footer className="site-footer" lang={htmlLang}>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/images/rrc-logo.png" width={1465} height={521} alt="RRC Maintenance & Hauling" unoptimized />
          <p>{t.body}</p>
        </div>
        <div className="footer-links">
          <p className="footer-label">{t.contact}</p>
          <a className="footer-phone" href={PHONE_TEL}>
            {PHONE_DISPLAY}
          </a>
          <a href={smsHref(language)}>{language === "es" ? "Enviar fotos por texto" : "Text job photos"}</a>
        </div>
        <div className="footer-links">
          <p className="footer-label">RRC</p>
          <Link href={servicesHref}>{t.services}</Link>
          <Link href={areasHref}>{t.areas}</Link>
          <Link href={`${home}#quote`}>{t.quote}</Link>
          <Link href={privacyHref}>{t.privacy}</Link>
          <Link href={termsHref}>{t.terms}</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} RRC Maintenance & Hauling</p>
        <p>{t.legal}</p>
      </div>
    </footer>
  );
}

export function MobileActionBar({ language }: { language: Locale }) {
  return (
    <div
      className="mobile-action-bar"
      lang={language === "es" ? "es-US" : "en-US"}
      aria-label={language === "es" ? "Acciones rápidas" : "Quick actions"}
    >
      <a href={PHONE_TEL}>{language === "es" ? "Llamar" : "Call"}</a>
      <a href={smsHref(language)}>{language === "es" ? "Enviar fotos" : "Text photos"}</a>
      <a href={`${language === "es" ? "/es" : "/"}#quote`}>{language === "es" ? "Cotizar" : "Get quote"}</a>
    </div>
  );
}
