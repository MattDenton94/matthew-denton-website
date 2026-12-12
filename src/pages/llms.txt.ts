import type { APIRoute } from 'astro';
import { servicePages } from '../data/services';
import { agencyName, contact, extraServices, projects, faqs, takeoverPackages, pipelineOffer, buildOffers } from '../data/site';

/* /llms.txt: a plain summary of the site for AI search engines. Built from site.ts, so it stays current. */
export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).toString();
  const body = `# ${agencyName}

> ${agencyName} builds the systems that bring businesses customers: Meta ads, lead generation for sales teams, custom websites, booking systems and CRMs. Founded by ${contact.name}. A remote team working with clients in the US, the UK and worldwide.

## Services

${servicePages.map((s) => `- [${s.name}](${url('/services/' + s.slug)}): ${s.lede}`).join('\n')}
- Also: ${extraServices.join(', ')}.

## Packages

${takeoverPackages.map((p) => `- ${p.name} (${p.price} ${p.per}): ${p.description}`).join('\n')}
- [${pipelineOffer.name}](${url('/pipeline')}) for sales teams (${pipelineOffer.price} per month, ${pipelineOffer.setup}): ${pipelineOffer.description}
${buildOffers.map((b) => `- ${b.name} (${b.price}): ${b.description}`).join('\n')}

## Work

${projects.map((p) => `- [${p.name}](${url('/work/' + p.slug)}): ${p.kind}. ${p.summary}`).join('\n')}

## Pages

- [Home](${url('/')})
- [Pipeline Engine for sales teams](${url('/pipeline')})
- [Work](${url('/work')})
- [Book a free discovery call](${url('/book')})
- [Contact](${url('/contact')})

## FAQ

${faqs.map((f) => `- ${f.q} ${f.a}`).join('\n')}

## Contact

- Email: ${contact.email}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
