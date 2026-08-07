"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import {
  CONSENT_TEXT,
  Locale,
  PHONE_DISPLAY,
  PHONE_TEL,
  smsHref,
} from "../lib/site-data";

type FormStatus = "idle" | "sending" | "success" | "error";

const copy = {
  en: {
    eyebrow: "Fast quote request",
    title: "Tell us what needs to go.",
    subtitle: "Share the basics now. After submitting, text your photos to RRC for the fastest review.",
    name: "Your name",
    phone: "Mobile number",
    phonePlaceholder: "(916) 555-0123",
    email: "Email (optional)",
    city: "City or ZIP code",
    service: "What do you need?",
    choose: "Choose a service",
    description: "Items and access",
    descriptionPlaceholder: "Example: sofa and mattress in a first-floor garage; hoping for pickup Friday.",
    date: "Preferred date (optional)",
    time: "Preferred arrival window (optional)",
    timeChoose: "Choose a time window",
    timeOptions: ["8:00–11:00 AM", "11:00 AM–2:00 PM", "2:00–5:00 PM", "Flexible / any time"],
    scheduleNote: "Your date and time are a request. RRC confirms availability by call or text before the appointment.",
    consent: CONSENT_TEXT.en,
    submit: "Request date & quote",
    sending: "Sending…",
    privacy: "Your information is used only to respond to your service request.",
    privacyLink: "Privacy",
    termsLink: "Terms",
    successTitle: "Request received.",
    successBody: "RRC will review your requested service window. Now text your photos so the job can be reviewed faster.",
    textPhotos: `Text photos to ${PHONE_DISPLAY}`,
    callInstead: "Call RRC instead",
    error: `We couldn't send the form. Please call or text ${PHONE_DISPLAY}.`,
  },
  es: {
    eyebrow: "Solicitud de cotización",
    title: "Cuéntanos qué necesitas retirar.",
    subtitle: "Comparte los detalles básicos. Al enviar, podrás mandar tus fotos por texto para una revisión más rápida.",
    name: "Tu nombre",
    phone: "Número móvil",
    phonePlaceholder: "(916) 555-0123",
    email: "Correo electrónico (opcional)",
    city: "Ciudad o código ZIP",
    service: "¿Qué servicio necesitas?",
    choose: "Escoge un servicio",
    description: "Artículos y acceso",
    descriptionPlaceholder: "Ejemplo: sofá y colchón en el garaje del primer piso; quisiera recogerlos el viernes.",
    date: "Fecha preferida (opcional)",
    time: "Horario de llegada preferido (opcional)",
    timeChoose: "Escoge un horario",
    timeOptions: ["8:00–11:00 AM", "11:00 AM–2:00 PM", "2:00–5:00 PM", "Flexible / cualquier hora"],
    scheduleNote: "La fecha y hora son una solicitud. RRC confirma disponibilidad por llamada o texto antes de la cita.",
    consent: CONSENT_TEXT.es,
    submit: "Solicitar fecha y cotización",
    sending: "Enviando…",
    privacy: "Tu información se usa únicamente para responder a tu solicitud.",
    privacyLink: "Privacidad",
    termsLink: "Términos",
    successTitle: "Recibimos tu solicitud.",
    successBody: "RRC revisará el horario solicitado. Ahora envía tus fotos por texto para revisar el trabajo más rápido.",
    textPhotos: `Enviar fotos al ${PHONE_DISPLAY}`,
    callInstead: "Llamar a RRC",
    error: `No pudimos enviar el formulario. Llama o manda texto al ${PHONE_DISPLAY}.`,
  },
};

const serviceOptions = {
  en: [
    "Junk removal / hauling",
    "Move-out / eviction cleanout",
    "Commercial / office cleanout",
    "Furniture or appliance removal",
    "Yard debris removal",
    "Property Reset for a rental",
    "Minor property maintenance",
    "Painting / touch-ups (scope review)",
    "Selective demolition / tear-out (scope review)",
    "Not sure yet",
  ],
  es: [
    "Retiro / hauling",
    "Limpieza por mudanza / desalojo",
    "Limpieza comercial / de oficina",
    "Retiro de muebles o electrodomésticos",
    "Retiro de residuos de jardín",
    "Property Reset para una renta",
    "Mantenimiento menor",
    "Pintura / retoques (sujeto a revisión)",
    "Demolición selectiva / tear-out (sujeto a revisión)",
    "Todavía no estoy seguro",
  ],
};

const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
  "msclkid",
] as const;

const ATTRIBUTION_STORAGE_KEY = "rrc:attribution";

// Campaign parameters land on the page the visitor arrives at, which is rarely
// the page they submit from. Stashing them for the session keeps paid-search and
// social attribution attached to the lead after they browse to a service page.
function readAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const fromUrl: Record<string, string> = {};

  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) fromUrl[key] = value.slice(0, 200);
  }

  try {
    if (Object.keys(fromUrl).length > 0) {
      window.sessionStorage.setItem(
        ATTRIBUTION_STORAGE_KEY,
        JSON.stringify(fromUrl),
      );
      return fromUrl;
    }

    const stored = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Record<string, string>) : {};
  } catch {
    // Private browsing and storage-blocking extensions throw here. Attribution
    // is a nice-to-have; never let it stop the visitor from sending the lead.
    return fromUrl;
  }
}

export function formatUsPhone(value: string) {
  const rawDigits = value.replace(/\D/g, "");
  const digits = (rawDigits.startsWith("1") ? rawDigits.slice(1) : rawDigits).slice(0, 10);

  if (!digits) return "";
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function QuoteForm({ language }: { language: Locale }) {
  const t = copy[language];
  const [status, setStatus] = useState<FormStatus>("idle");
  const [phone, setPhone] = useState("");

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    setPhone(formatUsPhone(event.target.value));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          city: formData.get("city"),
          service: formData.get("service"),
          details: formData.get("details"),
          preferredDate: formData.get("preferredDate"),
          preferredTime: formData.get("preferredTime"),
          consent: formData.get("consent") === "on",
          companyWebsite: formData.get("companyWebsite"),
          language,
          sourceUrl: window.location.href,
          attribution: readAttribution(),
        }),
      });

      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setPhone("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="quote-success" role="status" aria-live="polite">
        <div className="success-mark">✓</div>
        <p className="eyebrow eyebrow-gold">{t.eyebrow}</p>
        <h3>{t.successTitle}</h3>
        <p>{t.successBody}</p>
        <div className="success-actions">
          <a className="button button-gold" href={smsHref(language)}>
            {t.textPhotos}
          </a>
          <a className="button button-ghost-dark" href={PHONE_TEL}>
            {t.callInstead}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <div className="quote-form-heading">
        <p className="eyebrow eyebrow-gold">{t.eyebrow}</p>
        <h3>{t.title}</h3>
        <p>{t.subtitle}</p>
      </div>

      <div className="form-grid">
        <label>
          <span>{t.name}</span>
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          <span>{t.phone}</span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={14}
            placeholder={t.phonePlaceholder}
            pattern="\([0-9]{3}\) [0-9]{3}-[0-9]{4}"
            value={phone}
            onChange={handlePhoneChange}
            aria-describedby="quote-form-status"
          />
        </label>
        <label>
          <span>{t.email}</span>
          <input
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
          />
        </label>
        <label>
          <span>{t.city}</span>
          <input name="city" autoComplete="postal-code" required maxLength={100} />
        </label>
        <label>
          <span>{t.service}</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>
              {t.choose}
            </option>
            {serviceOptions[language].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="form-wide">
          <span>{t.description}</span>
          <textarea
            name="details"
            rows={4}
            required
            maxLength={1600}
            placeholder={t.descriptionPlaceholder}
          />
        </label>
        <label>
          <span>{t.date}</span>
          <input name="preferredDate" type="date" aria-describedby="schedule-note" />
        </label>
        <label>
          <span>{t.time}</span>
          <select name="preferredTime" defaultValue="" aria-describedby="schedule-note">
            <option value="">{t.timeChoose}</option>
            {t.timeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <p className="form-wide schedule-note" id="schedule-note">{t.scheduleNote}</p>
      </div>

      <label className="honeypot" aria-hidden="true">
        <span>Website</span>
        <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="consent-row">
        <input name="consent" type="checkbox" required />
        <span>{t.consent}</span>
      </label>

      <button className="button button-gold submit-button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.submit}
      </button>
      <p
        className="form-privacy"
        id="quote-form-status"
        role={status === "error" ? "alert" : undefined}
        aria-live="polite"
      >
        {status === "error" ? t.error : (
          <>
            {t.privacy}{" "}
            <Link href={language === "es" ? "/es/privacidad" : "/privacy"}>{t.privacyLink}</Link>
            {" · "}
            <Link href={language === "es" ? "/es/terminos" : "/terms"}>{t.termsLink}</Link>
          </>
        )}
      </p>
    </form>
  );
}
