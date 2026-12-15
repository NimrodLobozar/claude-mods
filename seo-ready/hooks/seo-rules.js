// seo-ready: SessionStart / SubagentStart hook. Adds technical-SEO rules to
// Claude's context so public websites are built search-ready from the start.
const event = process.argv.includes('subagent') ? 'SubagentStart' : 'SessionStart';

const rules = `SEO-READY rules (always on). Apply these whenever you build or change a public website's pages, routing, layout or head tags, without being asked. Skip them for apps behind login, APIs and internal tools. Mention a rule only when you deviate from it or the user must act.
- Every page: unique <title> and meta description, one clear <h1>, self-referencing <link rel="canonical"> on one canonical host (https, www or not, redirects to it), viewport meta tag, main content present in the server-rendered HTML.
- Mobile first: responsive with no horizontal scroll; mobile shows the same content, links and structured data as desktop.
- HTTPS everywhere; no intrusive pop-ups or interstitials covering content on load (cookie/legal notices are fine).
- Generate robots.txt (never Disallow: / or noindex in production; link the sitemap) and an auto-generated sitemap.xml of canonical, indexable pages, using the framework's built-in mechanism where it has one. Ask the user before blocking or allowing AI crawlers (OAI-SearchBot, GPTBot, Google-Extended, ClaudeBot).
- Link every important page from the menu or other pages with normal <a href> links and descriptive anchor text; no orphan pages.
- JSON-LD: Organization (name, url, logo, sameAs) on the home page; Product with offers (price, currency, availability) on product pages; Article/LocalBusiness/BreadcrumbList where they fit. Data must match what the page shows. Never invent business facts; leave a TODO.
- Images: descriptive alt text, sized and lazy-loaded below the fold. Don't add llms.txt for SEO; Google ignores it.
Before a site launches, suggest /seo-ready:seo-check for the full 10-step check and the manual steps (Search Console, sitemap submission).`;

process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: event, additionalContext: rules },
}));
