import { SITE, LINKEDIN, INSTAGRAM } from './site';
import type { Work } from './work';
// What search engines read. Every line here is also said on the page.
const me = { '@id': `${SITE}/#aashif` };
export const site = { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Aashif Sajah', alternateName: 'aashifbuilds', inLanguage: 'en', publisher: me };
export const person = {
  '@type': 'Person', ...me, name: 'Aashif Sajah', alternateName: 'aashifbuilds', url: `${SITE}/`, image: `${SITE}/share.jpg`,
  description: "Software engineering undergraduate who fixes fitness coaches' LinkedIn and Instagram and sets up systems that answer their enquiries.",
  sameAs: [LINKEDIN, INSTAGRAM],
  knowsAbout: ['Personal branding for fitness coaches', 'LinkedIn profiles', 'Instagram profiles', 'WhatsApp replies and lead follow-up', 'Websites and online stores'],
};
export const service = {
  '@type': 'Service', '@id': `${SITE}/#service`, name: 'Online presence and enquiry system for fitness coaches', serviceType: 'Personal branding and lead follow-up', provider: me, url: `${SITE}/`,
  audience: { '@type': 'Audience', audienceType: 'Fitness coaches and personal trainers' }, areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
  description: 'LinkedIn and Instagram profiles rewritten, a page where people can book, and WhatsApp replies that go out while the coach is training.',
  offers: { '@type': 'Offer', name: 'Free 15-minute audit on Google Meet', price: 0, priceCurrency: 'AED', url: `${SITE}/#book` },
};
const crumbs = (name: string, path: string) => ({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Aashif', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name, item: `${SITE}${path}` }] });
export const workPage = (w: Work) => [
  { '@type': 'WebPage', '@id': `${SITE}/work/${w.slug}/`, url: `${SITE}/work/${w.slug}/`, name: w.name, description: w.intro, inLanguage: 'en', isPartOf: { '@id': site['@id'] }, author: me },
  crumbs(w.name, `/work/${w.slug}/`), person,
];
export const questionsPage = [{ '@type': 'WebPage', url: `${SITE}/questions/`, name: 'Questions coaches ask', inLanguage: 'en', isPartOf: { '@id': site['@id'] }, author: me }, crumbs('Questions', '/questions/'), person];
