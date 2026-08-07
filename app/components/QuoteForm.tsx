"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Locale, PHONE_DISPLAY, PHONE_TEL, smsHref } from "../lib/site-data";

type FormStatus = "idle" | "sending" | "success" | "error";

const copy = {
  en: {
    eyebrow: "Fast quote request",
    title: "Tell us what needs to go.",
    subtitle: "Share the basics now. After submitting, text your photos to RRC for the fastest review.",
    name: "Your name",
    phone: "Mobile number",
    city: "City or ZIP code",
    service: "What do you need?",
    choose: "Choose a service",
    description: "Items, access and timing",
    descriptionPlaceholder: "Example: sofa and mattress in a first-floor garage; hoping for pickup Friday.",
    date: "Preferred date (optional)",
    consent: `I agree that RRC may call or text me about this request at the number provided. Message and data rates may apply. Consent is not a condition of purchase.`,
    submit: "Request my quote",
    sending: "Sending…",
    privacy: "Your information is used only to respond to your service request.",
    privacyLink: "Privacy",
    termsLink: "Terms",
    successTitle: "Request received.",
    successBody: "Now text your photos so RRC can review the job faster.",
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
    city: "Ciudad o código ZIP",
    service: "¿Qué servicio necesitas?",
    choose: "Escoge un servicio",
    description: "Artículos, acceso y fecha",
    descriptionPlaceholder: "Ejemplo: sofá y colchón en el garaje del primer piso; quisiera recogerlos el viernes.",
    date: "Fecha preferida (opcional)",
    consent: `Acepto que RRC me llame o envíe mensajes sobre esta solicitud al número proporcionado. Pueden aplicar cargos de mensajes y datos. El consentimiento no es condición de compra.`,
    submit: "Solicitar cotización",
    sending: "Enviando…",
    privacy: "Tu información se usa únicamente para responder a tu solicitud.",
    privacyLink: "Privacidad",
    termsLink: "Términos",
    successTitle: "Recibimos tu solicitud.",
    successBody: "Ahora envía tus fotos por texto para que RRC pueda revisar el trabajo más rápido.",
    textPhotos: `Enviar fotos al ${PHONE_DISPLAY}`,
    callInstead: "Llamar a RRC",
    error: `No pudimos enviar el formulario. Llama o manda texto al ${PHONE_DISPLAY}.`,
  },
};

const serviceOptions = {
  en: [
    "Junk removal / hauling",
    "Property or rental cleanout",
    "Furniture or appliance removal",
    "Yard debris removal",
    "Property Reset for a rental",
    "Minor property maintenance",
    "Not sure yet",
  ],
  es: [
    "Retiro / hauling",
    "Limpieza de propiedad o renta",
    "Retiro de muebles o electrodomésticos",
    "Retiro de residuos de jardín",
    "Property Reset para una renta",
    "Mantenimiento menor",
    "Todavía no estoy seguro",
  ],
};

export default function QuoteForm({ language }: { language: Locale }) {
  const t = copy[language];
  const [status, setStatus] = useState<FormStatus>("idle");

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
          city: formData.get("city"),
          service: formData.get("service"),
          details: formData.get("details"),
          preferredDate: formData.get("preferredDate"),
          consent: formData.get("consent") === "on",
          companyWebsite: formData.get("companyWebsite"),
          language,
          sourceUrl: window.location.href,
        }),
      });

      if (!response.ok) throw new Error("Request failed");
      form.reset();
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
            minLength={10}
            maxLength={24}
            aria-describedby="quote-form-status"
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
        <label className="form-wide date-field">
          <span>{t.date}</span>
          <input name="preferredDate" type="date" />
        </label>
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
