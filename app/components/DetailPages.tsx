import Image from "next/image";
import Link from "next/link";
import JsonLd from "./JsonLd";
import QuoteForm from "./QuoteForm";
import { MobileActionBar, SiteFooter, SiteHeader } from "./SiteChrome";
import {
  cities,
  City,
  Locale,
  PHONE_DISPLAY,
  PHONE_TEL,
  Service,
  services,
  smsHref,
} from "../lib/site-data";
import {
  absoluteUrl,
  breadcrumbSchema,
  businessReference,
} from "../lib/seo";

const shared = {
  en: {
    home: "Home",
    services: "Services",
    serviceAreas: "Service areas",
    call: `Call ${PHONE_DISPLAY}`,
    textPhotos: "Text job photos",
    quote: "Request a quote",
    representative: "Representative service image",
    included: "What this service can include",
    processTitle: "Start with photos. Get a clear next step.",
    process: [
      ["Send photos", "Show the items, amount of material and access path."],
      ["Confirm details", "Share the address, preferred date, stairs and any heavy items."],
      ["Review the scope", "RRC confirms availability, inclusions and price before loading."],
      ["Request a service window", "Choose a preferred date and arrival window; RRC confirms availability by phone or text."],
    ],
    cityTitle: "Service around Sacramento",
    cityBody: "Nearby work receives priority. Longer-distance appointments can require a larger job minimum.",
    notAcceptedTitle: "Please ask before scheduling special materials",
    notAccepted:
      "Hazardous or regulated material is not accepted, including asbestos, chemicals, fuel, wet paint, medical waste and unknown liquids. Batteries, tires, refrigerants, concrete and very heavy materials require advance confirmation.",
    maintenanceNotice:
      "RRC is not currently a licensed contractor. Painting and selective tear-out are accepted only after scope review and only when the work is legally permitted without a contractor license or permit. Plumbing, electrical, HVAC, roofing, hazardous-material and structural work are not offered.",
    areaIntro: "Hauling and cleanout support in",
    commonNeeds: "Common requests in this area",
    nearbyCommunities: "Nearby communities",
    distanceCore: "Core service area. Appointment availability is confirmed by address and material.",
    distanceGrowth: "Scheduled service area. A higher job minimum may apply based on distance.",
    distanceExtended: "Larger jobs by appointment. Trip minimums are confirmed before scheduling.",
    areaServices: "Services available by request",
    availabilityNote:
      "Hauling availability depends on the exact address, material type and local collection requirements. RRC confirms eligibility before accepting the job.",
    areasOverviewTitle: "Greater Sacramento service area",
    areasOverviewBody:
      "RRC coordinates hauling and property cleanouts across a roughly 50-mile area. Use the city pages below to see common services and request address-specific availability.",
    zoneCore: "Core area",
    zoneGrowth: "Scheduled area",
    zoneExtended: "Extended area",
    viewCity: "View city service page",
  },
  es: {
    home: "Inicio",
    services: "Servicios",
    serviceAreas: "Ciudades",
    call: `Llamar al ${PHONE_DISPLAY}`,
    textPhotos: "Enviar fotos por texto",
    quote: "Solicitar cotización",
    representative: "Imagen representativa del servicio",
    included: "Lo que puede incluir este servicio",
    processTitle: "Empieza con fotos. Recibe un siguiente paso claro.",
    process: [
      ["Envía fotos", "Muestra los artículos, la cantidad y el camino de acceso."],
      ["Confirma detalles", "Comparte la dirección, fecha preferida, escaleras y artículos pesados."],
      ["Revisa el alcance", "RRC confirma disponibilidad, inclusiones y precio antes de cargar."],
      ["Solicita un horario", "Escoge fecha y horario preferidos; RRC confirma disponibilidad por teléfono o texto."],
    ],
    cityTitle: "Servicio alrededor de Sacramento",
    cityBody: "Los trabajos cercanos tienen prioridad. Las distancias mayores pueden requerir un mínimo más alto.",
    notAcceptedTitle: "Pregunta antes de agendar materiales especiales",
    notAccepted:
      "No se aceptan materiales peligrosos o regulados, incluyendo asbestos, químicos, combustible, pintura mojada, desechos médicos y líquidos desconocidos. Baterías, llantas, refrigerantes, concreto y materiales muy pesados requieren confirmación previa.",
    maintenanceNotice:
      "RRC actualmente no es un contratista con licencia. La pintura y el tear-out selectivo se aceptan únicamente después de revisar el alcance y cuando el trabajo sea legalmente permitido sin licencia ni permiso. No se ofrece plomería, electricidad, HVAC, roofing, materiales peligrosos ni trabajo estructural.",
    areaIntro: "Hauling y limpieza de propiedades en",
    commonNeeds: "Solicitudes comunes en esta área",
    nearbyCommunities: "Comunidades cercanas",
    distanceCore: "Área principal. La cita se confirma según dirección y material.",
    distanceGrowth: "Área con servicio programado. Puede aplicar un mínimo mayor por distancia.",
    distanceExtended: "Trabajos grandes con cita. El mínimo de viaje se confirma antes de agendar.",
    areaServices: "Servicios disponibles por solicitud",
    availabilityNote:
      "La disponibilidad de hauling depende de la dirección exacta, el tipo de material y las reglas locales de recolección. RRC confirma elegibilidad antes de aceptar el trabajo.",
    areasOverviewTitle: "Área de servicio de Sacramento",
    areasOverviewBody:
      "RRC coordina hauling y limpieza de propiedades dentro de aproximadamente 50 millas. Revisa las páginas por ciudad y solicita disponibilidad para tu dirección.",
    zoneCore: "Área principal",
    zoneGrowth: "Área programada",
    zoneExtended: "Área extendida",
    viewCity: "Ver servicio en esta ciudad",
  },
};

function pagePaths(language: Locale) {
  return {
    home: language === "es" ? "/es" : "/",
    services: language === "es" ? "/es/servicios" : "/services",
    areas: language === "es" ? "/es/areas" : "/areas",
    service: (slug: string) => (language === "es" ? `/es/servicios/${slug}` : `/services/${slug}`),
    city: (slug: string) => (language === "es" ? `/es/areas/${slug}` : `/areas/${slug}`),
  };
}

function Breadcrumbs({ language, current, parent }: { language: Locale; current: string; parent: "services" | "areas" }) {
  const t = shared[language];
  const paths = pagePaths(language);
  return (
    <nav className="breadcrumbs" aria-label={language === "es" ? "Ruta de navegación" : "Breadcrumbs"}>
      <Link href={paths.home}>{t.home}</Link><span>/</span>
      <Link href={parent === "services" ? paths.services : paths.areas}>{parent === "services" ? t.services : t.serviceAreas}</Link><span>/</span>
      <strong>{current}</strong>
    </nav>
  );
}

function DetailProcess({ language }: { language: Locale }) {
  const t = shared[language];
  return (
    <section className="detail-process section">
      <div className="container">
        <div className="section-heading centered-heading">
          <p className="eyebrow">RRC PROCESS</p>
          <h2>{t.processTitle}</h2>
        </div>
        <div className="process-line">
          {t.process.map(([title, body], index) => (
            <article key={title}>
              <div className="process-number">{index + 1}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DetailQuote({ language, heading }: { language: Locale; heading: string }) {
  const t = shared[language];
  return (
    <section className="quote-section" id="quote">
      <div className="container quote-grid">
        <div className="quote-intro">
          <p className="eyebrow eyebrow-gold">{t.quote}</p>
          <h2>{heading}</h2>
          <p>{language === "es" ? "Llama, envía fotos o completa el formulario para comenzar." : "Call, text photos or complete the form to get started."}</p>
          <div className="quote-direct">
            <a href={PHONE_TEL}><small>{language === "es" ? "Llama ahora" : "Call now"}</small>{PHONE_DISPLAY}</a>
            <a href={smsHref(language)}><small>{language === "es" ? "O manda" : "Or send"}</small>{t.textPhotos}</a>
          </div>
        </div>
        <QuoteForm language={language} />
      </div>
    </section>
  );
}

export function ServiceDetailPage({ language, service }: { language: Locale; service: Service }) {
  const t = shared[language];
  const paths = pagePaths(language);
  const pagePath = paths.service(service.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${absoluteUrl(pagePath)}#service`,
        url: absoluteUrl(pagePath),
        name: service.title[language],
        description: service.summary[language],
        serviceType: service.shortTitle[language],
        provider: businessReference(),
        areaServed: cities.map((city) => ({
          "@type": "City",
          name: `${city.name}, California`,
        })),
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: {
            "@type": "ContactPoint",
            telephone: "+1-916-775-5412",
            availableLanguage: ["English", "Spanish"],
          },
        },
        inLanguage: language === "es" ? "es-US" : "en-US",
      },
      breadcrumbSchema([
        { name: t.home, path: paths.home },
        { name: t.services, path: paths.services },
        { name: service.shortTitle[language], path: pagePath },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} id={`rrc-service-schema-${language}-${service.slug}`} />
      <SiteHeader language={language} alternateHref={language === "es" ? `/services/${service.slug}` : `/es/servicios/${service.slug}`} />
      <main lang={language === "es" ? "es-US" : "en-US"}>
        <section className="detail-hero">
          <div className="container detail-hero-grid">
            <div className="detail-hero-copy">
              <Breadcrumbs language={language} current={service.shortTitle[language]} parent="services" />
              <p className="eyebrow eyebrow-gold">RRC MAINTENANCE & HAULING</p>
              <h1>{service.title[language]}</h1>
              <p>{service.summary[language]}</p>
              <div className="hero-actions">
                <a className="button button-gold" href={smsHref(language)}>{t.textPhotos}</a>
                <a className="button button-outline" href={PHONE_TEL}>{t.call}</a>
              </div>
            </div>
            <div className="detail-hero-image">
              <Image src={service.image} alt={service.imageAlt[language]} fill priority unoptimized sizes="(max-width: 900px) 100vw, 48vw" />
              <span>{t.representative}</span>
            </div>
          </div>
        </section>

        <section className="section service-inclusions">
          <div className="container inclusion-grid">
            <div>
              <p className="eyebrow">{t.included}</p>
              <h2>{service.shortTitle[language]}</h2>
            </div>
            <ul>
              {service.details[language].map((item) => <li key={item}><span>✓</span>{item}</li>)}
            </ul>
          </div>
          <div className="container material-alert">
            <div>
              <strong>{service.slug === "minor-property-maintenance" ? (language === "es" ? "Límite del servicio" : "Service limitation") : t.notAcceptedTitle}</strong>
              <p>{service.slug === "minor-property-maintenance" ? t.maintenanceNotice : t.notAccepted}</p>
            </div>
          </div>
        </section>

        <DetailProcess language={language} />

        <section className="section service-city-links">
          <div className="container">
            <div className="section-heading split-heading">
              <div><p className="eyebrow">{t.serviceAreas}</p><h2>{t.cityTitle}</h2></div>
              <p>{t.cityBody}</p>
            </div>
            <div className="city-link-grid">
              {cities.map((city) => (
                <Link href={paths.city(city.slug)} key={city.slug}><span>{city.name}</span><small>{city.zone}</small><b>→</b></Link>
              ))}
            </div>
          </div>
        </section>
        <DetailQuote language={language} heading={language === "es" ? `Cotiza ${service.shortTitle[language].toLowerCase()}` : `Get a quote for ${service.shortTitle[language].toLowerCase()}`} />
      </main>
      <SiteFooter language={language} />
      <MobileActionBar language={language} />
    </>
  );
}

export function CityDetailPage({ language, city }: { language: Locale; city: City }) {
  const t = shared[language];
  const paths = pagePaths(language);
  const distance = city.zone === "Core" ? t.distanceCore : city.zone === "Growth" ? t.distanceGrowth : t.distanceExtended;
  const pagePath = paths.city(city.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${absoluteUrl(pagePath)}#service`,
        url: absoluteUrl(pagePath),
        name:
          language === "es"
            ? `Hauling y limpieza de propiedades en ${city.name}`
            : `Hauling and property cleanouts in ${city.name}`,
        provider: businessReference(),
        areaServed: {
          "@type": "City",
          name: `${city.name}, California`,
        },
        description: city.intro[language],
        serviceType: ["Hauling", "Junk removal", "Property cleanouts"],
        inLanguage: language === "es" ? "es-US" : "en-US",
      },
      breadcrumbSchema([
        { name: t.home, path: paths.home },
        { name: t.serviceAreas, path: paths.areas },
        { name: city.name, path: pagePath },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} id={`rrc-area-schema-${language}-${city.slug}`} />
      <SiteHeader language={language} alternateHref={language === "es" ? `/areas/${city.slug}` : `/es/areas/${city.slug}`} />
      <main lang={language === "es" ? "es-US" : "en-US"}>
        <section className="city-hero">
          <div className="container city-hero-inner">
            <Breadcrumbs language={language} current={city.name} parent="areas" />
            <p className="eyebrow eyebrow-gold">{t.areaIntro}</p>
            <h1>{city.name}, California</h1>
            <p>{city.intro[language]}</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#quote">{t.quote}</a>
              <a className="button button-outline" href={PHONE_TEL}>{t.call}</a>
              <a className="button button-outline" href={smsHref(language)}>{t.textPhotos}</a>
            </div>
            <div className="city-zone-note"><span>{city.zone}</span><p>{distance}</p></div>
          </div>
        </section>

        <section className="section city-content">
          <div className="container city-content-grid">
            <div className="city-photo">
              <Image src={city.slug === "woodland" ? "/images/rrc-yard-debris-hauling.webp" : "/images/rrc-property-cleanout.webp"} alt={language === "es" ? `Imagen representativa de hauling en ${city.name}` : `Representative hauling service near ${city.name}`} fill priority unoptimized sizes="(max-width: 900px) 100vw, 44vw" />
              <span>{t.representative}</span>
            </div>
            <div className="city-needs">
              <p className="eyebrow">{t.commonNeeds}</p>
              <h2>{language === "es" ? `Trabajos que RRC puede coordinar en ${city.name}` : `Jobs RRC can coordinate in ${city.name}`}</h2>
              <ul>{city.localNeeds[language].map((need) => <li key={need}><span>✓</span>{need}</li>)}</ul>
              <div className="availability-card"><strong>{language === "es" ? "Disponibilidad por dirección" : "Address-specific availability"}</strong><p>{t.availabilityNote}</p></div>
            </div>
          </div>
        </section>

        <section className="section area-service-cards">
          <div className="container">
            <div className="section-heading split-heading">
              <div><p className="eyebrow">{t.areaServices}</p><h2>{language === "es" ? `Soluciones para propiedades en ${city.name}` : `Property-ready solutions in ${city.name}`}</h2></div>
              <p>{language === "es" ? "Cada trabajo se cotiza según fotos, acceso, material, disposición y distancia." : "Every job is quoted based on photos, access, material, disposal and travel."}</p>
            </div>
            <div className="area-services-grid">
              {services.slice(0, 5).map((service) => (
                <Link href={paths.service(service.slug)} key={service.slug}>
                  <h3>{service.shortTitle[language]}</h3><p>{service.summary[language]}</p><span>→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="nearby-band">
          <div className="container nearby-inner">
            <div><p className="eyebrow eyebrow-gold">{t.nearbyCommunities}</p><h2>{city.name}</h2></div>
            <div>{city.nearby.map((place) => <span key={place}>{place}</span>)}</div>
          </div>
        </section>

        <DetailProcess language={language} />
        <DetailQuote language={language} heading={language === "es" ? `¿Tienes un trabajo en ${city.name}?` : `Have a job in ${city.name}?`} />
      </main>
      <SiteFooter language={language} />
      <MobileActionBar language={language} />
    </>
  );
}

export function AreasOverviewPage({ language }: { language: Locale }) {
  const t = shared[language];
  const paths = pagePaths(language);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: t.areasOverviewTitle,
        itemListElement: cities.map((city, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${city.name}, California`,
          url: absoluteUrl(paths.city(city.slug)),
        })),
      },
      breadcrumbSchema([
        { name: t.home, path: paths.home },
        { name: t.serviceAreas, path: paths.areas },
      ]),
    ],
  };
  return (
    <>
      <JsonLd data={schema} id={`rrc-areas-schema-${language}`} />
      <SiteHeader language={language} alternateHref={language === "es" ? "/areas" : "/es/areas"} />
      <main lang={language === "es" ? "es-US" : "en-US"}>
        <section className="city-hero areas-overview-hero">
          <div className="container city-hero-inner">
            <Breadcrumbs language={language} current={t.serviceAreas} parent="areas" />
            <p className="eyebrow eyebrow-gold">RRC SERVICE AREA</p>
            <h1>{t.areasOverviewTitle}</h1>
            <p>{t.areasOverviewBody}</p>
            <div className="hero-actions"><a className="button button-gold" href="#quote">{t.quote}</a><a className="button button-outline" href={PHONE_TEL}>{t.call}</a></div>
          </div>
        </section>
        <section className="section areas-directory">
          <div className="container">
            {(["Core", "Growth", "Extended"] as const).map((zone) => (
              <div className="area-directory-zone" key={zone}>
                <div><p className="eyebrow">{zone === "Core" ? t.zoneCore : zone === "Growth" ? t.zoneGrowth : t.zoneExtended}</p><h2>{zone}</h2></div>
                <div className="city-link-grid">
                  {cities.filter((city) => city.zone === zone).map((city) => (
                    <Link href={paths.city(city.slug)} key={city.slug}><span>{city.name}</span><small>{t.viewCity}</small><b>→</b></Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <DetailQuote language={language} heading={language === "es" ? "Confirma tu dirección con RRC" : "Confirm your address with RRC"} />
      </main>
      <SiteFooter language={language} />
      <MobileActionBar language={language} />
    </>
  );
}

export function ServicesOverviewPage({ language }: { language: Locale }) {
  const t = shared[language];
  const paths = pagePaths(language);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name:
          language === "es"
            ? "Servicios de RRC Maintenance & Hauling"
            : "RRC Maintenance & Hauling services",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.shortTitle[language],
          url: absoluteUrl(paths.service(service.slug)),
        })),
      },
      breadcrumbSchema([
        { name: t.home, path: paths.home },
        { name: t.services, path: paths.services },
      ]),
    ],
  };
  return (
    <>
      <JsonLd data={schema} id={`rrc-services-schema-${language}`} />
      <SiteHeader language={language} alternateHref={language === "es" ? "/services" : "/es/servicios"} />
      <main lang={language === "es" ? "es-US" : "en-US"}>
        <section className="city-hero areas-overview-hero">
          <div className="container city-hero-inner">
            <Breadcrumbs language={language} current={t.services} parent="services" />
            <p className="eyebrow eyebrow-gold">RRC SERVICES</p>
            <h1>{language === "es" ? "Hauling y soluciones para dejar la propiedad lista" : "Hauling and property-ready solutions"}</h1>
            <p>{language === "es" ? "Escoge el servicio más cercano a tu necesidad o envía fotos para que RRC te ayude a definir el alcance." : "Choose the service closest to your needs, or text photos and RRC will help define the scope."}</p>
            <div className="hero-actions">
              <a className="button button-gold" href={PHONE_TEL}>{t.call}</a>
              <a className="button button-outline" href={smsHref(language)}>{t.textPhotos}</a>
            </div>
          </div>
        </section>
        <section className="section services-directory">
          <div className="container service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.slug}>
                <div className="service-card-image"><Image src={service.image} alt={service.imageAlt[language]} fill unoptimized sizes="(max-width: 760px) 100vw, 50vw" /><span>{String(index + 1).padStart(2, "0")}</span></div>
                <div className="service-card-copy"><h2>{service.shortTitle[language]}</h2><p>{service.summary[language]}</p><Link href={paths.service(service.slug)}>{language === "es" ? "Ver detalles" : "View details"} <span>→</span></Link></div>
              </article>
            ))}
          </div>
        </section>
        <DetailQuote language={language} heading={language === "es" ? "¿No sabes cuál servicio escoger?" : "Not sure which service fits?"} />
      </main>
      <SiteFooter language={language} />
      <MobileActionBar language={language} />
    </>
  );
}
