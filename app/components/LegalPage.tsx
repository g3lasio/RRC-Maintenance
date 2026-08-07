import Link from "next/link";
import JsonLd from "./JsonLd";
import { MobileActionBar, SiteFooter, SiteHeader } from "./SiteChrome";
import { Locale, PHONE_DISPLAY, PHONE_TEL } from "../lib/site-data";
import { absoluteUrl, breadcrumbSchema } from "../lib/seo";

type LegalType = "privacy" | "terms";

const legalCopy = {
  en: {
    updated: "Effective August 7, 2026",
    privacy: {
      title: "Privacy Policy",
      intro: "This policy explains how RRC Maintenance & Hauling LLC collects and uses information when you request service, call, text or use the website chat.",
      sections: [
        ["Information we collect", "We may collect your name, phone number, city or ZIP code, service address when you provide it, requested service, job description, preferred date, photos you send by text, chat messages and technical information such as page URL, device type and basic usage data."],
        ["How we use information", "We use information to respond to requests, prepare and confirm quotes, schedule work, send service updates, document completion, provide customer support, prevent fraud, improve the website and comply with legal obligations."],
        ["Service providers", "Information may be processed by vendors that support the website, hosting, LeadPrime lead management, chat, phone and text messaging. They may use information only to provide those services to RRC. We do not sell personal information."],
        ["Calls and text messages", `When you submit a request and provide consent, RRC may call or text you at the number provided about that request. Message frequency varies and message or data rates may apply. Reply STOP to opt out of nonessential texts or call ${PHONE_DISPLAY} for help. Consent is not a condition of purchase.`],
        ["Cookies and the chat widget", "The website and embedded LeadPrime chat may use browser storage, cookies or similar technology to operate the chat, remember preferences, measure basic activity and protect against abuse. You can limit cookies in your browser, although some features may not work as expected."],
        ["Retention and security", "We retain information for as long as reasonably needed for service, business records, dispute prevention and legal requirements. RRC uses reasonable safeguards, but no internet or storage system can be guaranteed completely secure."],
        ["Your choices", `You may ask to review, correct or delete information associated with your request, subject to records RRC must retain. California residents may have additional rights under applicable law. Call ${PHONE_DISPLAY} to make a request.`],
      ],
    },
    terms: {
      title: "Website & Service Terms",
      intro: "These terms apply to this website and to service requests submitted to RRC. A written quote or service agreement may include additional job-specific terms.",
      sections: [
        ["Quotes and scope", "Online or photo-based estimates depend on the accuracy and completeness of the information provided. RRC may confirm the items, access, weight, material and final scope before loading. No work begins until the scope and price are accepted."],
        ["Service availability", "Submitting a request does not guarantee service. Availability depends on scheduling, distance, access, material type, disposal options and local collection or transportation requirements. RRC may decline or refer a request that cannot be performed safely or lawfully."],
        ["Customer responsibility", "The customer confirms that they own the items or have authority to remove them, provides lawful access to the property and identifies hazards, stairs, restricted access, unusually heavy items and regulated material before arrival."],
        ["Items not accepted", "RRC does not accept asbestos, hazardous chemicals, fuel, wet paint, medical waste, unknown liquids or other hazardous or regulated material. Batteries, tires, refrigerants, concrete, soil and unusually heavy material require advance confirmation."],
        ["Maintenance limitations", "RRC is not a licensed contractor. Any maintenance is limited to minor work legally permitted without a contractor license or permit. RRC does not offer plumbing, electrical, HVAC, roofing, structural work or other work requiring a license."],
        ["Scheduling, cancellation and payment", "Arrival windows, rescheduling terms, payment method and any cancellation charge will be stated in the accepted quote or service confirmation. Customers should notify RRC as soon as possible if access or timing changes."],
        ["Website information", "RRC tries to keep the website accurate, but service descriptions, availability and coverage may change. Representative images are not photographs of completed RRC jobs and do not promise a particular crew, vehicle or result."],
        ["Liability and law", "To the extent allowed by law, RRC is not responsible for indirect or consequential loss arising from use of the website. Job-specific responsibilities are governed by the accepted quote or service agreement. These terms are governed by California law."],
      ],
    },
    contact: "Questions about these terms? Call RRC.",
    back: "Back to home",
  },
  es: {
    updated: "Vigente desde el 7 de agosto de 2026",
    privacy: {
      title: "Política de privacidad",
      intro: "Esta política explica cómo RRC Maintenance & Hauling LLC recopila y usa información cuando solicitas servicio, llamas, envías texto o utilizas el chat del sitio.",
      sections: [
        ["Información que recopilamos", "Podemos recopilar tu nombre, teléfono, ciudad o ZIP, dirección cuando la proporcionas, servicio solicitado, descripción del trabajo, fecha preferida, fotos enviadas por texto, mensajes de chat e información técnica como URL, tipo de dispositivo y datos básicos de uso."],
        ["Cómo usamos la información", "Usamos la información para responder, preparar y confirmar cotizaciones, agendar, enviar actualizaciones, documentar el resultado, brindar soporte, prevenir fraude, mejorar el sitio y cumplir obligaciones legales."],
        ["Proveedores de servicio", "La información puede ser procesada por proveedores de hosting, LeadPrime, chat, llamadas y mensajes. Solo pueden usarla para brindar esos servicios a RRC. No vendemos información personal."],
        ["Llamadas y mensajes", `Al enviar una solicitud y dar consentimiento, RRC puede llamarte o enviarte mensajes relacionados con esa solicitud. La frecuencia varía y pueden aplicar cargos. Responde STOP para dejar de recibir textos no esenciales o llama al ${PHONE_DISPLAY} para ayuda. El consentimiento no es condición de compra.`],
        ["Cookies y chat", "El sitio y el chat de LeadPrime pueden usar cookies, almacenamiento del navegador o tecnologías similares para operar el chat, recordar preferencias, medir actividad básica y prevenir abuso. Puedes limitar cookies en tu navegador, aunque algunas funciones podrían no trabajar correctamente."],
        ["Retención y seguridad", "Conservamos información durante el tiempo razonablemente necesario para brindar servicio, mantener registros, prevenir disputas y cumplir la ley. RRC aplica medidas razonables, pero ningún sistema de internet o almacenamiento es completamente seguro."],
        ["Tus opciones", `Puedes pedir revisar, corregir o eliminar información relacionada con tu solicitud, sujeto a los registros que RRC deba conservar. Los residentes de California pueden tener derechos adicionales. Llama al ${PHONE_DISPLAY} para solicitarlo.`],
      ],
    },
    terms: {
      title: "Términos del sitio y servicio",
      intro: "Estos términos aplican al sitio y a las solicitudes enviadas a RRC. Una cotización o acuerdo escrito puede incluir términos adicionales para el trabajo.",
      sections: [
        ["Cotizaciones y alcance", "Los estimados por internet o fotos dependen de la información proporcionada. RRC puede confirmar artículos, acceso, peso, material y alcance final antes de cargar. El trabajo no comienza hasta aceptar el alcance y precio."],
        ["Disponibilidad del servicio", "Enviar una solicitud no garantiza servicio. La disponibilidad depende de agenda, distancia, acceso, material, disposición y reglas locales de recolección o transporte. RRC puede rechazar o referir un trabajo que no pueda realizarse legalmente o con seguridad."],
        ["Responsabilidad del cliente", "El cliente confirma que es dueño de los artículos o tiene autoridad para retirarlos, proporciona acceso legal e informa sobre peligros, escaleras, acceso restringido, artículos pesados y materiales regulados antes de la llegada."],
        ["Artículos no aceptados", "RRC no acepta asbestos, químicos peligrosos, combustible, pintura mojada, desechos médicos, líquidos desconocidos u otros materiales regulados. Baterías, llantas, refrigerantes, concreto, tierra y material muy pesado requieren confirmación previa."],
        ["Límites de mantenimiento", "RRC no es un contratista con licencia. El mantenimiento se limita a trabajos menores permitidos sin licencia ni permiso. No se ofrece plomería, electricidad, HVAC, roofing, trabajo estructural u otros trabajos que requieren licencia."],
        ["Agenda, cancelación y pago", "Los horarios, cambios de cita, forma de pago y cualquier cargo de cancelación se indicarán en la cotización o confirmación aceptada. El cliente debe avisar lo antes posible si cambia el acceso o la fecha."],
        ["Información del sitio", "RRC procura mantener el sitio correcto, pero servicios, disponibilidad y cobertura pueden cambiar. Las imágenes representativas no son fotografías de trabajos realizados por RRC y no prometen una cuadrilla, vehículo o resultado específico."],
        ["Responsabilidad y ley", "Hasta donde la ley lo permite, RRC no responde por pérdidas indirectas derivadas del uso del sitio. Las responsabilidades del trabajo se definen en la cotización o acuerdo aceptado. Estos términos se rigen por las leyes de California."],
      ],
    },
    contact: "¿Tienes preguntas sobre estos términos? Llama a RRC.",
    back: "Regresar al inicio",
  },
};

export default function LegalPage({ language, type }: { language: Locale; type: LegalType }) {
  const t = legalCopy[language];
  const page = t[type];
  const home = language === "es" ? "/es" : "/";
  const alternateHref = type === "privacy"
    ? language === "es" ? "/privacy" : "/es/privacidad"
    : language === "es" ? "/terms" : "/es/terminos";
  const pagePath = type === "privacy"
    ? language === "es" ? "/es/privacidad" : "/privacy"
    : language === "es" ? "/es/terminos" : "/terms";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl(pagePath)}#webpage`,
        url: absoluteUrl(pagePath),
        name: page.title,
        description: page.intro,
        inLanguage: language === "es" ? "es-US" : "en-US",
      },
      breadcrumbSchema([
        { name: language === "es" ? "Inicio" : "Home", path: home },
        { name: page.title, path: pagePath },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} id={`rrc-${type}-schema-${language}`} />
      <SiteHeader language={language} alternateHref={alternateHref} />
      <main lang={language === "es" ? "es-US" : "en-US"}>
        <section className="legal-hero">
          <div className="container">
            <p className="eyebrow eyebrow-gold">RRC MAINTENANCE & HAULING</p>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
            <small>{t.updated}</small>
          </div>
        </section>
        <section className="legal-content section">
          <div className="container legal-grid">
            <aside>
              <Link href={home}>← {t.back}</Link>
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            </aside>
            <article>
              {page.sections.map(([title, body], index) => (
                <section key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h2>{title}</h2><p>{body}</p></div>
                </section>
              ))}
              <div className="legal-contact"><strong>{t.contact}</strong><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></div>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter language={language} />
      <MobileActionBar language={language} />
    </>
  );
}
