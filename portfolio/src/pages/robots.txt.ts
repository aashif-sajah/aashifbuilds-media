import { SITE } from '../data/site';
// Everyone may read the site, AI search included. While the site is not live, each page carries noindex instead:
// a crawler has to be able to open the page to see it.
const ai = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended'];
export const GET = () => new Response(`User-agent: *\nAllow: /\n\n${ai.map((a) => `User-agent: ${a}`).join('\n')}\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
