// seo-ready: SessionStart / SubagentStart hook. Adds technical-SEO rules to
// Claude's context so public websites are built search-ready from the start.
// Only add the rules in a code project: the session folder (or a parent below
// the home folder) holds a project manifest or an index.html.
const fs = require('fs');
const os = require('os');
const path = require('path');
const MARKERS = new Set(['package.json', 'deno.json', 'pyproject.toml', 'requirements.txt', 'setup.py', 'Pipfile',
  'go.mod', 'Cargo.toml', 'Gemfile', 'composer.json', 'pom.xml', 'build.gradle', 'build.gradle.kts',
  'pubspec.yaml', 'mix.exs', 'Package.swift', 'index.html', 'wp-config.php', 'theme.liquid']);
function inCodeProject() {
  let dir;
  try { dir = JSON.parse(fs.readFileSync(0, 'utf8')).cwd; } catch {}
  const home = path.resolve(os.homedir());
  for (let d = path.resolve(dir || process.cwd()); d !== home; d = path.dirname(d)) {
    try {
      if (fs.readdirSync(d).some((n) => MARKERS.has(n) || /\.(csproj|fsproj|sln)$/.test(n))) return true;
    } catch {}
    if (path.dirname(d) === d) break;
  }
  return false;
}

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

if (inCodeProject()) process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: event, additionalContext: rules },
}));
