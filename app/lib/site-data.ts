export const PHONE_DISPLAY = "(916) 775-5412";
export const PHONE_E164 = "+19167755412";
export const PHONE_TEL = "tel:+19167755412";

export function smsHref(language: "en" | "es" = "en") {
  const message =
    language === "es"
      ? "Hola RRC, necesito una cotización. Tengo fotos del trabajo."
      : "Hi RRC, I need a quote. I have photos of the job.";
  return `sms:${PHONE_E164}?body=${encodeURIComponent(message)}`;
}

export type Locale = "en" | "es";

// The exact opt-in language shown next to the quote form's consent checkbox.
// It lives here, not in the client component, because the quote route forwards
// it to LeadPrime as the A2P 10DLC consent record: the stored text has to be the
// text the visitor actually saw, and the server must not take the browser's word
// for what that was.
export const CONSENT_TEXT: Record<Locale, string> = {
  en: "I agree that RRC may call or text me about this request at the number provided. Message and data rates may apply. Consent is not a condition of purchase.",
  es: "Acepto que RRC me llame o envíe mensajes sobre esta solicitud al número proporcionado. Pueden aplicar cargos de mensajes y datos. El consentimiento no es condición de compra.",
};

export type Service = {
  slug: string;
  shortTitle: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  details: Record<Locale, string[]>;
  image: string;
  imageAlt: Record<Locale, string>;
};

export const services: Service[] = [
  {
    slug: "junk-removal-hauling",
    shortTitle: { en: "Junk Removal & Hauling", es: "Retiro y hauling" },
    title: {
      en: "Junk Removal & Hauling in Greater Sacramento",
      es: "Retiro de artículos y hauling en el área de Sacramento",
    },
    summary: {
      en: "From a single bulky item to a full load, get unwanted household items removed without the stress.",
      es: "Desde un artículo grande hasta una carga completa, retiramos lo que ya no necesitas sin complicaciones.",
    },
    details: {
      en: [
        "Bulky household items and general clutter",
        "Garage, storage and move-out pickups",
        "Clear scope and price confirmation before loading",
        "Final sweep of the cleared work area",
      ],
      es: [
        "Artículos grandes del hogar y objetos acumulados",
        "Retiros de garajes, bodegas y mudanzas",
        "Alcance y precio confirmados antes de cargar",
        "Barrido final del área despejada",
      ],
    },
    image: "/images/rrc-hero-hauling-v2.webp",
    imageAlt: {
      en: "Professional hauling crew loading household items at a Sacramento-area home",
      es: "Equipo profesional retirando artículos de una casa del área de Sacramento",
    },
  },
  {
    slug: "property-cleanouts",
    shortTitle: { en: "Move-Out & Property Cleanouts", es: "Cleanouts de mudanza y propiedad" },
    title: {
      en: "Move-Out, Eviction & Property Cleanouts",
      es: "Cleanouts por mudanza, desalojo y de propiedades",
    },
    summary: {
      en: "A coordinated cleanout for move-outs, abandoned rental items, estates, garages and homes that need a clean handoff.",
      es: "Un cleanout coordinado para mudanzas, artículos abandonados en rentas, estates, garajes y casas que necesitan una entrega limpia.",
    },
    details: {
      en: [
        "Move-outs, abandoned rental items and turnover cleanouts",
        "Estate, garage and storage cleanouts",
        "Before-and-after completion photos upon request",
        "Recurring scheduling for property professionals",
      ],
      es: [
        "Mudanzas, artículos abandonados y entregas entre inquilinos",
        "Estates, garajes y espacios de almacenamiento",
        "Fotos de antes y después cuando se soliciten",
        "Servicio recurrente para profesionales de propiedades",
      ],
    },
    image: "/images/rrc-property-cleanout.webp",
    imageAlt: {
      en: "Residential garage cleanout in progress",
      es: "Limpieza residencial de garaje en proceso",
    },
  },
  {
    slug: "commercial-cleanouts",
    shortTitle: { en: "Commercial Cleanouts", es: "Cleanouts comerciales" },
    title: {
      en: "Small Commercial & Office Cleanouts",
      es: "Cleanouts de oficinas y espacios comerciales pequeños",
    },
    summary: {
      en: "Clear approved furniture, shelving, boxes and tenant-left items from offices, backrooms and small commercial spaces.",
      es: "Retiramos muebles, estantes, cajas y artículos permitidos que quedaron en oficinas, bodegas y espacios comerciales pequeños.",
    },
    details: {
      en: [
        "Office, backroom and small retail cleanouts",
        "Approved furniture, shelving, boxes and loose items",
        "Completion photos available upon request",
        "Address, access and material confirmed before scheduling",
      ],
      es: [
        "Cleanouts de oficinas, bodegas y locales pequeños",
        "Muebles, estantes, cajas y artículos permitidos",
        "Fotos del resultado disponibles cuando se soliciten",
        "Dirección, acceso y material confirmados antes de agendar",
      ],
    },
    image: "/images/results/commercial-cleanout-before-after.webp",
    imageAlt: {
      en: "Representative commercial backroom shown before and after a cleanout",
      es: "Bodega comercial representativa mostrada antes y después de un cleanout",
    },
  },
  {
    slug: "furniture-appliance-removal",
    shortTitle: { en: "Furniture & Appliances", es: "Muebles y electrodomésticos" },
    title: {
      en: "Furniture & Appliance Removal",
      es: "Retiro de muebles y electrodomésticos",
    },
    summary: {
      en: "A practical pickup option for sofas, mattresses, tables, appliances and other difficult-to-move items.",
      es: "Una solución práctica para sofás, colchones, mesas, electrodomésticos y otros artículos difíciles de mover.",
    },
    details: {
      en: [
        "Sofas, mattresses, tables and shelving",
        "Common household appliances",
        "Careful removal from accessible areas",
        "Quote based on photos, access and item count",
      ],
      es: [
        "Sofás, colchones, mesas y estantes",
        "Electrodomésticos comunes del hogar",
        "Retiro cuidadoso desde áreas accesibles",
        "Cotización según fotos, acceso y cantidad",
      ],
    },
    image: "/images/furniture-appliance-removal.webp",
    imageAlt: {
      en: "Crew carefully loading unwanted furniture",
      es: "Equipo cargando muebles con cuidado",
    },
  },
  {
    slug: "yard-debris-removal",
    shortTitle: { en: "Yard Debris", es: "Residuos de jardín" },
    title: {
      en: "Yard Debris & Outdoor Cleanup Hauling",
      es: "Retiro de residuos de jardín y limpieza exterior",
    },
    summary: {
      en: "Clear branches, bagged leaves and approved outdoor debris so the property feels usable again.",
      es: "Retiramos ramas, hojas embolsadas y residuos exteriores permitidos para recuperar el espacio.",
    },
    details: {
      en: [
        "Trimmed branches and bagged yard material",
        "Outdoor furniture and approved bulky items",
        "One-time or turnover-related cleanup",
        "Material acceptance confirmed before scheduling",
      ],
      es: [
        "Ramas cortadas y material de jardín embolsado",
        "Muebles exteriores y artículos grandes permitidos",
        "Limpieza única o relacionada con turnover",
        "Confirmación del material antes de agendar",
      ],
    },
    image: "/images/rrc-yard-debris-hauling.webp",
    imageAlt: {
      en: "Yard debris being loaded safely for hauling",
      es: "Residuos de jardín cargados de forma segura",
    },
  },
  {
    slug: "property-reset",
    shortTitle: { en: "Property Reset", es: "Property Reset" },
    title: {
      en: "Property Reset for Rentals & Real Estate",
      es: "Property Reset para rentas y bienes raíces",
    },
    summary: {
      en: "Removal, a final sweep and documented completion for landlords, property managers, Realtors and investors.",
      es: "Retiro, barrido final y documentación del resultado para landlords, property managers, Realtors e inversionistas.",
    },
    details: {
      en: [
        "One point of contact from quote to completion",
        "Before-and-after documentation upon request",
        "Final sweep of the cleared area",
        "Minor permitted punch-list items coordinated separately",
      ],
      es: [
        "Un solo contacto desde la cotización hasta terminar",
        "Documentación de antes y después cuando se solicite",
        "Barrido final del área despejada",
        "Pendientes menores permitidos coordinados por separado",
      ],
    },
    image: "/images/rrc-property-cleanout.webp",
    imageAlt: {
      en: "Cleared rental property ready for its next use",
      es: "Propiedad despejada y lista para su siguiente uso",
    },
  },
  {
    slug: "minor-property-maintenance",
    shortTitle: { en: "Additional Property Services", es: "Servicios adicionales" },
    title: {
      en: "Additional Property Services",
      es: "Servicios adicionales para propiedades",
    },
    summary: {
      en: "Painting touch-ups and selective non-structural tear-out may be reviewed alongside a cleanout when the scope is legally permitted.",
      es: "Podemos revisar retoques de pintura y demolición selectiva no estructural junto con un cleanout cuando el alcance sea legalmente permitido.",
    },
    details: {
      en: [
        "Basic final cleanup and yard cleanup",
        "Interior and exterior paint touch-ups after scope review",
        "Selective non-structural tear-out after utility and material review",
        "Every scope reviewed for permit and license requirements before scheduling",
        "No plumbing, electrical, HVAC, roofing, hazardous-material or structural work",
      ],
      es: [
        "Limpieza final básica y limpieza de patio",
        "Retoques de pintura interior y exterior después de revisar el alcance",
        "Tear-out selectivo no estructural después de revisar servicios y materiales",
        "Cada alcance se revisa por requisitos de permiso y licencia antes de agendar",
        "No se ofrece plomería, electricidad, HVAC, roofing, materiales peligrosos ni trabajo estructural",
      ],
    },
    image: "/images/rrc-property-cleanout.webp",
    imageAlt: {
      en: "Clean property interior prepared for minor finishing work",
      es: "Interior limpio listo para detalles menores",
    },
  },
];

export type City = {
  slug: string;
  name: string;
  zone: "Core" | "Growth" | "Extended";
  intro: Record<Locale, string>;
  localNeeds: Record<Locale, string[]>;
  nearby: string[];
};

export const cities: City[] = [
  {
    slug: "sacramento",
    name: "Sacramento",
    zone: "Core",
    intro: {
      en: "Flexible hauling and property cleanout coordination for homes, rentals and property professionals across Sacramento, subject to address and material availability.",
      es: "Coordinación de hauling y limpieza de propiedades para casas, rentas y profesionales en Sacramento, sujeto a disponibilidad por dirección y material.",
    },
    localNeeds: {
      en: ["Rental turnover cleanouts", "Small commercial and office cleanouts", "Furniture and bulky-item removal"],
      es: ["Cleanouts de turnovers", "Cleanouts de oficinas y espacios comerciales pequeños", "Retiro de muebles y artículos grandes"],
    },
    nearby: ["South Sacramento", "Pocket-Greenhaven", "North Natomas", "Arden-Arcade"],
  },
  {
    slug: "elk-grove",
    name: "Elk Grove",
    zone: "Core",
    intro: {
      en: "Convenient pickup and cleanout support for Elk Grove households, rental properties and real estate transitions.",
      es: "Apoyo práctico para retiros y limpiezas de hogares, rentas y transiciones inmobiliarias en Elk Grove.",
    },
    localNeeds: {
      en: ["Household decluttering", "Move-in and move-out removal", "Yard debris and outdoor items"],
      es: ["Despeje del hogar", "Retiros por mudanza", "Residuos de jardín y artículos exteriores"],
    },
    nearby: ["Laguna", "Sheldon", "Franklin", "Wilton"],
  },
  {
    slug: "rancho-cordova",
    name: "Rancho Cordova",
    zone: "Core",
    intro: {
      en: "Property cleanouts and hauling for Rancho Cordova homes, rentals, garages and renovation-ready spaces.",
      es: "Limpieza de propiedades y hauling para casas, rentas, garajes y espacios por renovar en Rancho Cordova.",
    },
    localNeeds: {
      en: ["Rental and garage cleanouts", "Small office and commercial cleanouts", "Property Reset documentation"],
      es: ["Cleanouts de rentas y garajes", "Cleanouts de oficinas y locales pequeños", "Documentación de Property Reset"],
    },
    nearby: ["Mather", "Gold River", "Anatolia", "Rosemont"],
  },
  {
    slug: "citrus-heights",
    name: "Citrus Heights",
    zone: "Growth",
    intro: {
      en: "Scheduled hauling for household items, estate cleanouts and property turnover needs in Citrus Heights.",
      es: "Hauling programado para artículos del hogar, estates y turnovers de propiedades en Citrus Heights.",
    },
    localNeeds: {
      en: ["Estate and household cleanouts", "Furniture and appliance removal", "Garage and shed clearing"],
      es: ["Limpieza de estates y hogares", "Retiro de muebles y electrodomésticos", "Despeje de garajes y sheds"],
    },
    nearby: ["Orangevale", "Antelope", "Foothill Farms", "Fair Oaks"],
  },
  {
    slug: "roseville",
    name: "Roseville",
    zone: "Growth",
    intro: {
      en: "Photo-based quotes and organized cleanouts for Roseville residents, landlords and real estate professionals.",
      es: "Cotizaciones por fotos y limpiezas organizadas para residentes, landlords y profesionales inmobiliarios de Roseville.",
    },
    localNeeds: {
      en: ["Move-out and sale preparation", "Bulky-item pickup", "Recurring property support"],
      es: ["Preparación para mudanza o venta", "Retiro de artículos grandes", "Apoyo recurrente a propiedades"],
    },
    nearby: ["West Roseville", "Maidu", "Granite Bay", "Antelope"],
  },
  {
    slug: "folsom",
    name: "Folsom",
    zone: "Growth",
    intro: {
      en: "Clean, appointment-based hauling for Folsom households, garages and property transitions.",
      es: "Hauling limpio y con cita para hogares, garajes y transiciones de propiedades en Folsom.",
    },
    localNeeds: {
      en: ["Garage and storage cleanouts", "Furniture removal", "Pre-sale property clearing"],
      es: ["Limpieza de garajes y bodegas", "Retiro de muebles", "Despeje antes de una venta"],
    },
    nearby: ["Broadstone", "Empire Ranch", "Orangevale", "El Dorado Hills"],
  },
  {
    slug: "west-sacramento",
    name: "West Sacramento",
    zone: "Core",
    intro: {
      en: "Responsive hauling and rental cleanout coordination for West Sacramento homes and investment properties.",
      es: "Coordinación ágil de hauling y limpieza de rentas para hogares y propiedades de inversión en West Sacramento.",
    },
    localNeeds: {
      en: ["Rental turnover cleanouts", "Furniture and appliance pickup", "Small commercial cleanouts"],
      es: ["Cleanouts de turnovers", "Retiro de muebles y electrodomésticos", "Cleanouts comerciales pequeños"],
    },
    nearby: ["Southport", "Broderick", "Bryte", "Clarksburg"],
  },
  {
    slug: "davis",
    name: "Davis",
    zone: "Growth",
    intro: {
      en: "Scheduled move-out pickups and property cleanouts for Davis households, rentals and student housing transitions.",
      es: "Retiros por mudanza y limpieza de propiedades con cita para hogares, rentas y transiciones estudiantiles en Davis.",
    },
    localNeeds: {
      en: ["Move-out item removal", "Rental and garage cleanouts", "Furniture and mattress pickup"],
      es: ["Retiro de artículos por mudanza", "Limpieza de rentas y garajes", "Retiro de muebles y colchones"],
    },
    nearby: ["Central Davis", "South Davis", "Woodland", "West Sacramento"],
  },
  {
    slug: "woodland",
    name: "Woodland",
    zone: "Growth",
    intro: {
      en: "Practical cleanout and hauling support for Woodland homes, estates, rentals and outdoor spaces.",
      es: "Apoyo práctico de limpieza y hauling para casas, estates, rentas y espacios exteriores en Woodland.",
    },
    localNeeds: {
      en: ["Estate and garage cleanouts", "Yard debris removal", "Bulky household pickups"],
      es: ["Limpieza de estates y garajes", "Retiro de residuos de jardín", "Retiros grandes del hogar"],
    },
    nearby: ["Spring Lake", "Downtown Woodland", "Davis", "Knights Landing"],
  },
  {
    slug: "rocklin",
    name: "Rocklin",
    zone: "Extended",
    intro: {
      en: "Planned cleanouts and larger hauling jobs for Rocklin households and property professionals, with minimums based on distance.",
      es: "Limpiezas programadas y trabajos de hauling de mayor tamaño en Rocklin, con mínimos según la distancia.",
    },
    localNeeds: {
      en: ["Larger household cleanouts", "Pre-sale and move-out clearing", "Property manager scheduling"],
      es: ["Limpiezas grandes de hogares", "Despeje por venta o mudanza", "Programación para property managers"],
    },
    nearby: ["Whitney Ranch", "Stanford Ranch", "Loomis", "Roseville"],
  },
];

// Shared by the home page (visible copy + FAQPage structured data) and by
// /llms-full.txt, so an assistant quoting RRC repeats the same answers a visitor
// reads. Structured data that does not match visible content is a Google
// rich-result violation, so these must stay a single source.
export const faqs: Record<Locale, Array<[string, string]>> = {
  en: [
    ["How is a hauling quote calculated?", "Quotes consider the amount and type of material, disposal cost, access, stairs, labor and travel. Photos help RRC review the job before scheduling."],
    ["Can I send photos instead of waiting for an in-person estimate?", "Yes. Text wide photos of everything that needs to go, plus the path to the truck or trailer. RRC may still confirm the final scope on arrival."],
    ["What items are not accepted?", "RRC does not accept hazardous or regulated materials such as asbestos, chemicals, fuel, wet paint, medical waste or unknown liquids. Ask before scheduling batteries, tires, refrigerants, concrete or very heavy material."],
    ["Do you serve locations outside Sacramento?", "Yes, service may be available across a roughly 50-mile area. Longer trips can require a larger job minimum and are confirmed by address."],
    ["Do you offer painting or demolition too?", "Painting touch-ups and selective non-structural tear-out may be reviewed as separate services. RRC is not currently a licensed contractor, so only work legally permitted without a contractor license or permit is accepted. Plumbing, electrical, HVAC, roofing, hazardous-material and structural work are not offered."],
  ],
  es: [
    ["¿Cómo se calcula una cotización?", "Se considera la cantidad y tipo de material, costo de disposición, acceso, escaleras, mano de obra y distancia. Las fotos ayudan a revisar el trabajo antes de agendar."],
    ["¿Puedo enviar fotos en lugar de esperar un estimado en persona?", "Sí. Envía fotos amplias de todo lo que se va, además del camino hacia el truck o trailer. RRC puede confirmar el alcance final al llegar."],
    ["¿Qué artículos no se aceptan?", "RRC no acepta materiales peligrosos o regulados como asbestos, químicos, combustible, pintura mojada, desechos médicos o líquidos desconocidos. Pregunta antes de agendar baterías, llantas, refrigerantes, concreto o material muy pesado."],
    ["¿Trabajan fuera de Sacramento?", "Sí, puede haber servicio dentro de aproximadamente 50 millas. Los viajes largos pueden requerir un mínimo mayor y se confirman por dirección."],
    ["¿También ofrecen pintura o demolición?", "Los retoques de pintura y el tear-out selectivo no estructural pueden revisarse como servicios separados. RRC actualmente no es un contratista con licencia, así que solo acepta trabajo legalmente permitido sin licencia ni permiso. No se ofrece plomería, electricidad, HVAC, roofing, materiales peligrosos ni trabajo estructural."],
  ],
};

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}
