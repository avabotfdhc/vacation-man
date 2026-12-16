import { cabins, site } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${site.legalName}

> ${site.tagline}. ${site.description}

## Properties
- [${cabins.name}](${cabins.url}): ${cabins.summary} ${cabins.address.street}, ${cabins.address.city}, ${cabins.address.region} ${cabins.address.postalCode}. Opening ${cabins.opening}. Bookings via Airbnb.
- More Northern Michigan rentals are planned.

## Pages
- [Home](${site.url}/)
- [Properties](${site.url}/properties)
- [About](${site.url}/about)
- [List your property](${site.url}/list-your-property)
- [Contact](${site.url}/contact)

Contact: ${site.email}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
