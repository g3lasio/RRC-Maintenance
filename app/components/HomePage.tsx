import Image from "next/image";
import Link from "next/link";
import JsonLd from "./JsonLd";
import QuoteForm from "./QuoteForm";
import { MobileActionBar, SiteFooter, SiteHeader } from "./SiteChrome";
import {
  cities,
  Locale,
  PHONE_DISPLAY,
  PHONE_TEL,
  services,
  smsHref,
} from "../lib/site-data";
import {
  absoluteUrl,
  LEGAL_NAME,
  SITE_NAME,
} from "../lib/seo";

const pageCopy = {
  en: {
    heroEyebrow: "Sacramento hauling • Cleanouts • English & Spanish",
    heroTitle: "Hauling and cleanouts that leave the space ready.",
    heroBody:
      "Send photos, get a clear scope and choose a preferred service window. RRC loads approved items, sweeps the cleared area and keeps you updated from quote to completion.",
    textPhotos: "Get an estimate from photos",
    call: `Call ${PHONE_DISPLAY}`,
    availability: "Appointments across Greater Sacramento • Service confirmed by address and material",
    proof: [
      ["01", "Send photos", "Show us the items and access."],
      ["02", "Confirm the scope", "Know what is included before loading."],
      ["03", "Choose date + time", "Request a preferred service window."],
      ["04", "Reclaim the space", "We load and sweep the cleared area."],
    ],
    resultsEyebrow: "See what changes",
    resultsTitle: "The result should be easy to picture before you book.",
    resultsBody:
      "These representative examples show the kind of handoff RRC is built around: permitted items removed, the cleared area swept and the next step made easier.",
    before: "Before",
    after: "After",
    results: [
      [
        "Commercial cleanout",
        "Backroom and small commercial spaces",
        "Clear abandoned fixtures, furniture, boxes and approved debris before a turnover, renovation or new tenant.",
        "Representative commercial backroom shown before and after a cleanout",
      ],
      [
        "Move-out & eviction cleanout",
        "Rentals that need a clean handoff",
        "Coordinate removal of abandoned household items, then document the cleared and swept space when requested.",
        "Representative apartment living room shown before and after a move-out cleanout",
      ],
      [
        "Garage reset",
        "Make a crowded space usable again",
        "Remove accumulated household items and approved yard material without turning the process into another project.",
        "Representative residential garage shown before and after a cleanout",
      ],
    ],
    resultsNote:
      "Representative scenes created to explain the service. They are not customer project photos or a guarantee of identical results.",
    resultsCta: "Show RRC my job",
    servicesEyebrow: "What RRC handles",
    servicesTitle: "Start with what needs to go.",
    servicesBody:
      "Residential pickup is only the beginning. RRC also helps landlords, property managers, Realtors and investors move a property forward.",
    explore: "View service",
    additionalEyebrow: "Additional property services",
    additionalTitle: "Ask RRC about the next step, too.",
    additionalBody:
      "Painting and selective demolition may be reviewed as separate add-ons for a turnover, cleanup or property refresh.",
    additionalServices: [
      [
        "Painting & turnover touch-ups",
        "Interior or exterior paint touch-ups may be available after the surface, materials, project size and licensing requirements are reviewed.",
        "Ask about painting",
      ],
      [
        "Selective demolition & tear-out",
        "Non-structural tear-out may be available after utilities, materials, disposal, permits and licensing requirements are reviewed.",
        "Ask about demolition",
      ],
    ],
    additionalNotice:
      "RRC is not currently a licensed contractor. These services are accepted only when the confirmed scope is legally permitted without a contractor license or permit.",
    propertyEyebrow: "The RRC difference",
    propertyTitle: "More than a pickup. A cleaner handoff.",
    propertyBody:
      "Property Reset combines removal, a final sweep and completion documentation when requested. It is built for people who need the space ready to rent, sell, renovate or use again.",
    propertyList: [
      "Photo-based job review",
      "Clear scope before loading",
      "Final sweep of the cleared area",
      "Before-and-after photos upon request",
      "Organized follow-up through LeadPrime",
      "Painting, touch-up and selective tear-out scopes reviewed separately",
    ],
    propertyCta: "Request a Property Reset",
    partnersEyebrow: "For property professionals",
    partnersTitle: "One reliable contact when the clock is already running.",
    partnersBody:
      "Vacant units and project delays cost money. RRC helps coordinate cleanouts, documents completion and keeps the next step moving.",
    partnerCards: [
      ["Property managers", "Turnovers, abandoned items, recurring cleanouts and organized completion photos."],
      ["Realtors & investors", "Pre-sale clearing, estate cleanouts and spaces prepared for showing or renovation."],
      ["Contractors", "Approved jobsite material pickup and cleanup coordination based on local requirements."],
    ],
    partnerCta: "Talk about recurring service",
    areasEyebrow: "Up to about 50 miles",
    areasTitle: "Built around Greater Sacramento.",
    areasBody:
      "Nearby jobs receive priority. Longer-distance service may require a larger job minimum. Every address and material type is confirmed before scheduling.",
    core: "Core service area",
    growth: "Scheduled service area",
    extended: "Larger jobs by appointment",
    areaCta: "Check my address",
    aboutEyebrow: "Local and straightforward",
    aboutTitle: "Clear communication is part of the service.",
    aboutBody:
      "RRC Maintenance & Hauling is a Sacramento-based, locally operated company focused on respectful service, practical solutions and a clean handoff. You get one direct number for questions, photos, scheduling and updates.",
    aboutPoints: ["English & Spanish", "Call or text the same number", "Residential and property-professional service"],
    aboutStats: [
      ["1", "direct number from quote to completion"],
      ["2", "languages: English and Spanish"],
      ["~50", "miles considered for scheduled jobs"],
    ],
    faqEyebrow: "Common questions",
    faqTitle: "Know what to expect before pickup day.",
    faqs: [
      ["How is a hauling quote calculated?", "Quotes consider the amount and type of material, disposal cost, access, stairs, labor and travel. Photos help RRC review the job before scheduling."],
      ["Can I send photos instead of waiting for an in-person estimate?", "Yes. Text wide photos of everything that needs to go, plus the path to the truck or trailer. RRC may still confirm the final scope on arrival."],
      ["What items are not accepted?", "RRC does not accept hazardous or regulated materials such as asbestos, chemicals, fuel, wet paint, medical waste or unknown liquids. Ask before scheduling batteries, tires, refrigerants, concrete or very heavy material."],
      ["Do you serve locations outside Sacramento?", "Yes, service may be available across a roughly 50-mile area. Longer trips can require a larger job minimum and are confirmed by address."],
      ["Do you offer painting or demolition too?", "Painting touch-ups and selective non-structural tear-out may be reviewed as separate services. RRC is not currently a licensed contractor, so only work legally permitted without a contractor license or permit is accepted. Plumbing, electrical, HVAC, roofing, hazardous-material and structural work are not offered."],
    ],
    quoteEyebrow: "Ready when you are",
    quoteTitle: "Start with a few details. Finish with a clearer space.",
    quoteBody: "Request a quote online, call directly or text photos of the job.",
  },
  es: {
    heroEyebrow: "Hauling en Sacramento • Cleanouts • English & Spanish",
    heroTitle: "Hauling y cleanouts que dejan el espacio listo.",
    heroBody:
      "Envía fotos, recibe un alcance claro y solicita la fecha y horario que prefieres. RRC carga artículos permitidos, barre el área despejada y te mantiene informado hasta terminar.",
    textPhotos: "Cotizar con mis fotos",
    call: `Llamar al ${PHONE_DISPLAY}`,
    availability: "Citas en el área de Sacramento • Servicio confirmado por dirección y material",
    proof: [
      ["01", "Envía fotos", "Muéstranos los artículos y el acceso."],
      ["02", "Confirma el alcance", "Sabrás qué incluye antes de cargar."],
      ["03", "Escoge fecha + hora", "Solicita el horario que prefieres."],
      ["04", "Recupera el espacio", "Cargamos y barremos el área despejada."],
    ],
    resultsEyebrow: "Mira lo que cambia",
    resultsTitle: "El resultado debe ser fácil de imaginar antes de contratar.",
    resultsBody:
      "Estos ejemplos representativos muestran la entrega que busca RRC: retirar artículos permitidos, barrer el área despejada y facilitar el siguiente paso.",
    before: "Antes",
    after: "Después",
    results: [
      [
        "Cleanout comercial",
        "Bodegas y espacios comerciales pequeños",
        "Retiro de mobiliario, cajas y residuos permitidos antes de entregar el local, remodelarlo o recibir a un nuevo inquilino.",
        "Bodega comercial representativa mostrada antes y después de un cleanout",
      ],
      [
        "Cleanout por mudanza o desalojo",
        "Rentas que necesitan una entrega limpia",
        "Coordinamos el retiro de artículos abandonados y documentamos el espacio despejado y barrido cuando se solicita.",
        "Sala de apartamento representativa mostrada antes y después de un cleanout por mudanza",
      ],
      [
        "Cleanout de garaje",
        "Recupera un espacio lleno",
        "Retiramos artículos acumulados y material de jardín permitido sin convertirlo en otro proyecto para ti.",
        "Garaje residencial representativo mostrado antes y después de un cleanout",
      ],
    ],
    resultsNote:
      "Escenas representativas creadas para explicar el servicio. No son fotos de clientes ni garantizan resultados idénticos.",
    resultsCta: "Mostrarle mi trabajo a RRC",
    servicesEyebrow: "Lo que RRC resuelve",
    servicesTitle: "Empieza con lo que necesitas retirar.",
    servicesBody:
      "El retiro residencial es apenas el comienzo. RRC también ayuda a landlords, property managers, Realtors e inversionistas a avanzar una propiedad.",
    explore: "Ver servicio",
    additionalEyebrow: "Servicios adicionales para propiedades",
    additionalTitle: "También pregúntale a RRC por el siguiente paso.",
    additionalBody:
      "La pintura y la demolición selectiva pueden revisarse como servicios separados para turnovers, limpiezas o mejoras de una propiedad.",
    additionalServices: [
      [
        "Pintura y retoques para turnovers",
        "Puede haber disponibilidad para pintura interior o exterior después de revisar superficies, materiales, tamaño y requisitos de licencia.",
        "Preguntar por pintura",
      ],
      [
        "Demolición selectiva y tear-out",
        "Puede haber disponibilidad para tear-out no estructural después de revisar servicios, materiales, disposición, permisos y requisitos de licencia.",
        "Preguntar por demolición",
      ],
    ],
    additionalNotice:
      "RRC actualmente no es un contratista con licencia. Estos servicios se aceptan únicamente cuando el alcance confirmado sea legalmente permitido sin licencia ni permiso.",
    propertyEyebrow: "La diferencia de RRC",
    propertyTitle: "Más que recoger. Una entrega más limpia.",
    propertyBody:
      "Property Reset combina retiro, barrido final y documentación del resultado cuando se solicita. Está pensado para dejar el espacio listo para rentar, vender, renovar o volver a utilizar.",
    propertyList: [
      "Revisión del trabajo por fotos",
      "Alcance claro antes de cargar",
      "Barrido final del área despejada",
      "Fotos de antes y después cuando se soliciten",
      "Seguimiento organizado con LeadPrime",
      "Pintura, retoques y tear-out selectivo revisados por separado",
    ],
    propertyCta: "Solicitar un Property Reset",
    partnersEyebrow: "Para profesionales de propiedades",
    partnersTitle: "Un contacto confiable cuando el tiempo ya está corriendo.",
    partnersBody:
      "Una unidad vacía y los retrasos cuestan dinero. RRC coordina la limpieza, documenta el resultado y ayuda a mover el siguiente paso.",
    partnerCards: [
      ["Property managers", "Turnovers, artículos abandonados, limpiezas recurrentes y fotos organizadas al terminar."],
      ["Realtors e inversionistas", "Despeje antes de vender, estates y espacios listos para mostrar o renovar."],
      ["Contratistas", "Retiro de materiales permitidos y coordinación de cleanup según las reglas locales."],
    ],
    partnerCta: "Hablar de servicio recurrente",
    areasEyebrow: "Hasta aproximadamente 50 millas",
    areasTitle: "Construido alrededor de Sacramento.",
    areasBody:
      "Los trabajos cercanos tienen prioridad. Las distancias mayores pueden requerir un mínimo más alto. Cada dirección y material se confirma antes de agendar.",
    core: "Área principal",
    growth: "Servicio programado",
    extended: "Trabajos grandes con cita",
    areaCta: "Revisar mi dirección",
    aboutEyebrow: "Local y directo",
    aboutTitle: "La comunicación clara también es parte del servicio.",
    aboutBody:
      "RRC Maintenance & Hauling es una compañía local con base en Sacramento, enfocada en servicio respetuoso, soluciones prácticas y una entrega limpia. Usas un solo número para preguntas, fotos, citas y actualizaciones.",
    aboutPoints: ["English & Spanish", "Llamadas y textos al mismo número", "Servicio residencial y para profesionales"],
    aboutStats: [
      ["1", "número directo desde cotización hasta terminar"],
      ["2", "idiomas: inglés y español"],
      ["~50", "millas consideradas para trabajos programados"],
    ],
    faqEyebrow: "Preguntas frecuentes",
    faqTitle: "Sabrás qué esperar antes del día del retiro.",
    faqs: [
      ["¿Cómo se calcula una cotización?", "Se considera la cantidad y tipo de material, costo de disposición, acceso, escaleras, mano de obra y distancia. Las fotos ayudan a revisar el trabajo antes de agendar."],
      ["¿Puedo enviar fotos en lugar de esperar un estimado en persona?", "Sí. Envía fotos amplias de todo lo que se va, además del camino hacia el truck o trailer. RRC puede confirmar el alcance final al llegar."],
      ["¿Qué artículos no se aceptan?", "RRC no acepta materiales peligrosos o regulados como asbestos, químicos, combustible, pintura mojada, desechos médicos o líquidos desconocidos. Pregunta antes de agendar baterías, llantas, refrigerantes, concreto o material muy pesado."],
      ["¿Trabajan fuera de Sacramento?", "Sí, puede haber servicio dentro de aproximadamente 50 millas. Los viajes largos pueden requerir un mínimo mayor y se confirman por dirección."],
      ["¿También ofrecen pintura o demolición?", "Los retoques de pintura y el tear-out selectivo no estructural pueden revisarse como servicios separados. RRC actualmente no es un contratista con licencia, así que solo acepta trabajo legalmente permitido sin licencia ni permiso. No se ofrece plomería, electricidad, HVAC, roofing, materiales peligrosos ni trabajo estructural."],
    ],
    quoteEyebrow: "Cuando estés listo",
    quoteTitle: "Empieza con algunos detalles. Termina con un espacio más limpio.",
    quoteBody: "Solicita en línea, llama directamente o envía fotos por texto.",
  },
};

const resultImages = [
  "/images/results/commercial-cleanout-before-after.webp",
  "/images/results/moveout-cleanout-before-after.webp",
  "/images/results/garage-cleanout-before-after.webp",
];

export default function HomePage({ language }: { language: Locale }) {
  const t = pageCopy[language];
  const homePath = language === "es" ? "/es" : "/";
  const pageUrl = absoluteUrl(homePath);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": absoluteUrl("/#business"),
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/images/rrc-logo.png"),
        image: [
          absoluteUrl("/images/rrc-hero-hauling-v2.webp"),
          absoluteUrl("/images/rrc-property-cleanout.webp"),
          absoluteUrl("/images/rrc-yard-debris-hauling.webp"),
          ...resultImages.map((image) => absoluteUrl(image)),
        ],
        telephone: "+1-916-775-5412",
        description: t.heroBody,
        areaServed: cities.map((city) => ({
          "@type": "City",
          name: `${city.name}, California`,
        })),
        knowsLanguage: ["en", "es"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+1-916-775-5412",
          contactType: "customer service",
          areaServed: "US-CA",
          availableLanguage: ["English", "Spanish"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Hauling and property-ready services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.shortTitle[language],
              url: absoluteUrl(
                language === "es"
                  ? `/es/servicios/${service.slug}`
                  : `/services/${service.slug}`,
              ),
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl("/"),
        name: SITE_NAME,
        publisher: { "@id": absoluteUrl("/#business") },
        inLanguage: ["en-US", "es-US"],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.heroTitle,
        description: t.heroBody,
        isPartOf: { "@id": absoluteUrl("/#website") },
        about: { "@id": absoluteUrl("/#business") },
        inLanguage: language === "es" ? "es-US" : "en-US",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: t.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} id={`rrc-home-schema-${language}`} />
      <SiteHeader language={language} />
      <main lang={language === "es" ? "es-US" : "en-US"}>
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
            <Image src="/images/rrc-hero-hauling-v2.webp" alt="" fill priority unoptimized sizes="(max-width: 900px) 100vw, 58vw" />
            <div className="hero-media-shade" />
          </div>
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">{t.heroEyebrow}</p>
              <h1>{t.heroTitle}</h1>
              <p className="hero-body">{t.heroBody}</p>
              <div className="hero-actions">
                <a className="button button-gold" href={smsHref(language)}>
                  {t.textPhotos}
                </a>
                <a className="button button-outline" href={PHONE_TEL}>
                  {t.call}
                </a>
              </div>
              <p className="hero-availability"><span />{t.availability}</p>
            </div>
          </div>
          <div className="hero-photo-note">{language === "es" ? "Imagen representativa" : "Representative service image"}</div>
        </section>

        <section className="proof-strip" id="process">
          <div className="container proof-grid">
            {t.proof.map(([number, title, body]) => (
              <article key={number}>
                <span>{number}</span>
                <div>
                  <h2>{title}</h2>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section results-section" id="results">
          <div className="container">
            <div className="section-heading split-heading results-heading">
              <div>
                <p className="eyebrow">{t.resultsEyebrow}</p>
                <h2>{t.resultsTitle}</h2>
              </div>
              <div className="results-heading-copy">
                <p>{t.resultsBody}</p>
                <a className="text-link" href="#quote">
                  {t.resultsCta} <span>→</span>
                </a>
              </div>
            </div>
            <div className="results-grid">
              {t.results.map(([title, subtitle, body, alt], index) => (
                <article className={`result-card ${index === 0 ? "result-card-featured" : ""}`} key={title}>
                  <div className="result-card-image">
                    <Image
                      src={resultImages[index]}
                      alt={alt}
                      fill
                      unoptimized
                      sizes={index === 0 ? "(max-width: 760px) 100vw, 1180px" : "(max-width: 760px) 100vw, 580px"}
                    />
                    <div className="result-divider" aria-hidden="true" />
                    <span className="result-label result-label-before">{t.before}</span>
                    <span className="result-label result-label-after">{t.after}</span>
                  </div>
                  <div className="result-card-copy">
                    <div>
                      <p>{subtitle}</p>
                      <h3>{title}</h3>
                    </div>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="results-note">{t.resultsNote}</p>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">{t.servicesEyebrow}</p>
                <h2>{t.servicesTitle}</h2>
              </div>
              <p>{t.servicesBody}</p>
            </div>
            <div className="service-grid">
              {services.slice(0, 4).map((service, index) => (
                <article className={`service-card service-card-${index + 1}`} key={service.slug}>
                  <div className="service-card-image">
                    <Image
                      src={service.image}
                      alt={service.imageAlt[language]}
                      fill
                      unoptimized
                      sizes="(max-width: 760px) 100vw, 50vw"
                    />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="service-card-copy">
                    <h3>{service.shortTitle[language]}</h3>
                    <p>{service.summary[language]}</p>
                    <Link href={language === "es" ? `/es/servicios/${service.slug}` : `/services/${service.slug}`}>
                      {t.explore} <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="secondary-services">
              <div className="secondary-services-heading">
                <div>
                  <p className="eyebrow">{t.additionalEyebrow}</p>
                  <h3>{t.additionalTitle}</h3>
                </div>
                <p>{t.additionalBody}</p>
              </div>
              <div className="secondary-service-grid">
                {t.additionalServices.map(([title, body, cta], index) => (
                  <article key={title}>
                    <span className="secondary-service-number">0{index + 1}</span>
                    <div>
                      <h4>{title}</h4>
                      <p>{body}</p>
                      <a className="text-link" href="#quote">{cta} <span>→</span></a>
                    </div>
                  </article>
                ))}
              </div>
              <p className="secondary-service-notice">{t.additionalNotice}</p>
            </div>
          </div>
        </section>

        <section className="property-reset" id="property-managers">
          <div className="container reset-grid">
            <div className="reset-copy">
              <p className="eyebrow eyebrow-gold">{t.propertyEyebrow}</p>
              <h2>{t.propertyTitle}</h2>
              <p>{t.propertyBody}</p>
              <ul>
                {t.propertyList.map((item) => (
                  <li key={item}><span>✓</span>{item}</li>
                ))}
              </ul>
              <a className="button button-gold" href="#quote">
                {t.propertyCta}
              </a>
            </div>
            <div className="reset-visual">
              <Image
                src="/images/rrc-property-cleanout.webp"
                alt={services[1].imageAlt[language]}
                fill
                unoptimized
                sizes="(max-width: 900px) 100vw, 45vw"
              />
              <div className="reset-caption">
                <strong>PROPERTY RESET</strong>
                <span>{language === "es" ? "Retiro • Barrido • Documentación" : "Removal • Sweep • Documentation"}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section partners-section">
          <div className="container partners-grid">
            <div className="partner-intro">
              <p className="eyebrow">{t.partnersEyebrow}</p>
              <h2>{t.partnersTitle}</h2>
              <p>{t.partnersBody}</p>
              <a href={smsHref(language)} className="text-link">
                {t.partnerCta} <span>→</span>
              </a>
            </div>
            <div className="partner-cards">
              {t.partnerCards.map(([title, body], index) => (
                <article key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section areas-section" id="areas">
          <div className="container areas-grid">
            <div className="area-copy">
              <p className="eyebrow">{t.areasEyebrow}</p>
              <h2>{t.areasTitle}</h2>
              <p>{t.areasBody}</p>
              <a className="button button-dark" href="#quote">
                {t.areaCta}
              </a>
            </div>
            <div className="city-zones">
              {(["Core", "Growth", "Extended"] as const).map((zone) => (
                <div className="city-zone" key={zone}>
                  <p>{zone === "Core" ? t.core : zone === "Growth" ? t.growth : t.extended}</p>
                  <div>
                    {cities
                      .filter((city) => city.zone === zone)
                      .map((city) => (
                        <Link href={language === "es" ? `/es/areas/${city.slug}` : `/areas/${city.slug}`} key={city.slug}>
                          {city.name}
                        </Link>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-band" id="about">
          <div className="container about-grid">
            <div className="about-stats" aria-label={language === "es" ? "Datos del servicio" : "Service facts"}>
              {t.aboutStats.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div>
              <p className="eyebrow eyebrow-gold">{t.aboutEyebrow}</p>
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutBody}</p>
              <div className="about-points">
                {t.aboutPoints.map((point) => <span key={point}>✓ {point}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-grid">
            <div className="faq-heading">
              <p className="eyebrow">{t.faqEyebrow}</p>
              <h2>{t.faqTitle}</h2>
              <a className="text-link" href={PHONE_TEL}>{t.call} →</a>
            </div>
            <div className="faq-list">
              {t.faqs.map(([question, answer], index) => (
                <details key={question} open={index === 0}>
                  <summary>{question}<span>+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-section" id="quote">
          <div className="container quote-grid">
            <div className="quote-intro">
              <p className="eyebrow eyebrow-gold">{t.quoteEyebrow}</p>
              <h2>{t.quoteTitle}</h2>
              <p>{t.quoteBody}</p>
              <div className="quote-direct">
                <a href={PHONE_TEL}><small>{language === "es" ? "Llama ahora" : "Call now"}</small>{PHONE_DISPLAY}</a>
                <a href={smsHref(language)}><small>{language === "es" ? "O manda" : "Or send"}</small>{language === "es" ? "Fotos por texto" : "Job photos by text"}</a>
              </div>
            </div>
            <QuoteForm language={language} />
          </div>
        </section>
      </main>
      <SiteFooter language={language} />
      <MobileActionBar language={language} />
    </>
  );
}
