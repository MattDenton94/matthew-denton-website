import type { APIRoute } from 'astro';
import { servicePages } from '../data/services';
import { agencyName, contact, services, extraServices, projects, faqs, takeoverPackages, oneOffNote } from '../data/site';

/* /llms.txt: a plain summary of the site for AI search engines. Built from site.ts, so it stays current. */
export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).toString();
  const body = `# ${agencyName}

> ${agencyName} builds custom websites, booking systems and CRMs, and runs Meta (Facebook and Instagram) ads and social media management for businesses. Founded by ${contact.name}, based in ${contact.city}, ${contact.countryName}, working with clients in South Africa, the US and the UK.

## Services

${servicePages.map((s) => `- [${s.name}](${url('/services/' + s.slug)}): ${s.lede}`).join('\n')}
- Also: ${extraServices.join(', ')}.

## Packages

${takeoverPackages.map((p) => `- ${p.name} (${p.price} per month): ${p.description}`).join('\n')}
- ${oneOffNote}

## Work

${projects.map((p) => `- [${p.name}](${url('/work/' + p.slug)}): ${p.kind}. ${p.summary}`).join('\n')}

## Pages

- [Home](${url('/')})
- [Work](${url('/work')})
- [Book a free discovery call](${url('/book')})
- [Contact](${url('/contact')})

## FAQ

${faqs.map((f) => `- ${f.q} ${f.a}`).join('\n')}

## Contact

- Email: ${contact.email}
- WhatsApp: ${contact.whatsappDisplay}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
