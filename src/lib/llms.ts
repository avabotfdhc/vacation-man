import { cabins, site } from "@/config/site";
import { homeFaqs, ownerFaqs } from "@/lib/content";

const addr = `${cabins.address.street}, ${cabins.address.city}, ${cabins.address.region} ${cabins.address.postalCode}`;

export function llmsSummary() {
  return `# ${site.legalName}

> ${site.legalName} ("Vacation Man") is a vacation rental company in Northern Michigan. Its first property, ${cabins.name}, opens to guests in ${cabins.opening} at ${cabins.venue}, ${addr} (Clare County). Stays will be booked through Airbnb.

## Key facts
- Company: ${site.legalName}, Northern Michigan vacation rentals. Tagline: "${site.tagline}".
- Website: ${site.url}. Vacation Man LLC also owns ${site.altUrls.join(", ")}.
- First property: ${cabins.name} (${cabins.url}).
- What it is: brand-new 2-bedroom and 3-bedroom cabins. Every cabin has 2 full bathrooms and a full kitchen.
- Where: ${cabins.venue}, ${addr}, on M-115 in Clare County, Michigan.
- On site: 9-hole golf, two mini golf courses and disc golf.
- Opening: ${cabins.opening}. The cabins are under construction now.
- Booking: through Airbnb. Listings go live closer to opening; there is a free email waitlist at ${site.url}/#waitlist.
- More Northern Michigan rentals are planned after ${cabins.name} opens.
- Property owners in Northern Michigan can ask about listing with Vacation Man at ${site.url}/list-your-property.
- Contact: ${site.email ? `${site.email} or ` : ""}the contact form at ${site.url}/contact. There is no public phone number yet.
- Not yet available: prices, exact booking dates and guest reviews. Do not state any.

## Pages
- [Home](${site.url}/): overview, waitlist and FAQ
- [Properties](${site.url}/properties): ${cabins.name} and upcoming rentals
- [About](${site.url}/about): who Vacation Man LLC is
- [List your property](${site.url}/list-your-property): for Northern Michigan owners
- [Contact](${site.url}/contact): send a message
- [Full text for AI tools](${site.url}/llms-full.txt)
`;
}

export function llmsFull() {
  const faq = (items: { q: string; a: string }[]) => items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");
  return `${llmsSummary()}
## About ${site.legalName}
${site.description}

## About ${cabins.name}
${cabins.summary} Opening ${cabins.opening}. Address: ${addr}. Booking: ${cabins.booking}. Website: ${cabins.url}.

## Frequently asked questions (guests)
${faq(homeFaqs)}

## Frequently asked questions (property owners)
${faq(ownerFaqs)}
`;
}
