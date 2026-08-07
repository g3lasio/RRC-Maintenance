import { cities, services } from "../lib/site-data";

export function GET() {
  const serviceList = services.map((service) => `- ${service.shortTitle.en}: /services/${service.slug}`).join("\n");
  const cityList = cities.map((city) => `- ${city.name}, California: /areas/${city.slug}`).join("\n");
  const body = `# RRC Maintenance & Hauling\n\nRRC provides hauling, junk removal, property cleanouts, furniture and appliance removal, yard debris removal, Property Reset services and legally permitted minor property maintenance across Greater Sacramento.\n\n## Contact\n- Phone and SMS: +1-916-775-5412\n- Quote form: /#quote\n- Languages: English and Spanish\n\n## Services\n${serviceList}\n\n## Primary service areas\n${cityList}\n\n## Important service notes\n- Availability depends on the service address, material type and local requirements.\n- No hazardous waste.\n- Maintenance is limited to work legally permitted without a contractor license.\n- Customers can call, text photos or submit the website quote form.\n\n## Spanish\nThe Spanish website starts at /es.\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
