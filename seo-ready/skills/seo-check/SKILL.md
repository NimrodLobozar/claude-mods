---
name: seo-check
description: Technical SEO launch check for a website against 10 steps (domain and brand name, mobile-first, HTTPS and no intrusive pop-ups, robots.txt and crawler access including AI crawlers, XML sitemap, internal links, product structured data, Organization structured data, original content, Search Console), then fixes what it can in the code and lists the rest. Use before launching a website or when the user asks "is my site SEO ready", "SEO check", "why isn't Google finding my site", "get my site indexed".
---

# SEO check

Check the website in the current project against the 10 steps below, fix what can be fixed in code, and end with a report. Work from the code and the built output, not assumptions. Google says new sites can take weeks to be noticed; these steps make sure nothing blocks it.

## 1. Map the site first

Find the framework (Next.js, Astro, Nuxt, plain HTML, WordPress theme, Shopify theme...), how pages and routes are generated, where `<head>` tags are set, where static files (robots.txt, sitemap) are served from, and the production domain. If it is not a public website (internal tool, API, app behind login), say so and stop.

## 2. The 10 steps

For each record **pass**, **fail**, **n/a**, or **can't tell** (what would settle it), with `file:line` evidence.

1. **Domain and brand name.** Pick a brandable name; keywords in the domain barely matter for ranking. In code: the brand name is consistent across the `<title>` pattern, `og:site_name`, logo alt text and the Organization data (step 8). One canonical host: `www` vs non-`www` and `http` vs `https` redirect to a single version; every page has a self-referencing `<link rel="canonical">`.
2. **Mobile first.** Google ranks the mobile version. `<meta name="viewport" content="width=device-width, initial-scale=1">`; responsive layout with no horizontal scroll; tap targets and text readable on a phone; the mobile version has the same content, headings, links and structured data as desktop (nothing important hidden on mobile).
3. **HTTPS, no pop-up walls.** Every page on HTTPS with HTTP redirecting (301) to it; no mixed content. No intrusive interstitials that cover the main content on load (newsletter or discount walls, "wait, don't go" modals); cookie banners and legally required notices are fine.
4. **Let crawlers in (robots.txt).** `/robots.txt` exists, does not `Disallow: /` in production (a leftover staging block is the classic launch bug), and links the sitemap (`Sitemap: https://.../sitemap.xml`). No `noindex` meta tag or `X-Robots-Tag` header on pages meant to rank. Decide on AI crawlers on purpose: allowing `OAI-SearchBot` lets pages appear in ChatGPT search; `GPTBot`, `Google-Extended`, `ClaudeBot` etc. control training use. Ask the user if unsure.
5. **XML sitemap.** `/sitemap.xml` (or an index) is generated automatically from real routes, lists only canonical, indexable 200 pages with absolute HTTPS URLs, and updates when content changes. Submitting it in Search Console is a manual step.
6. **Internal links ("hallways").** Every important page is reachable by normal `<a href>` links from the menu or other pages (home → category → product/article), not only via search, JS click handlers or the sitemap. Descriptive anchor text, no orphan pages, no broken internal links.
7. **Product structured data ("product labels").** For shop or product pages: JSON-LD `Product` with `name`, `image`, `description`, `offers` (`price`, `priceCurrency`, `availability`) and shipping/return info where known, matching what the page shows. For non-shop pages use the fitting type (`Article`, `LocalBusiness`, `BreadcrumbList`) or mark n/a. Mention Google Merchant Center as a manual step for shops.
8. **Organization data ("ID card").** JSON-LD `Organization` (or `LocalBusiness`) on the home page with `name`, `url`, `logo`, `sameAs` (social profiles), and contact details if public.
9. **Content only you can write.** Generic "commodity" content (the 7-tips article anyone could write) rarely ranks. Check each key page has a unique `<title>` and meta description, one clear `<h1>`, and real substance: first-hand experience, own photos and data, specifics. You can't invent the user's experience; flag thin or generic pages and suggest what to add.
10. **Google Search Console.** Manual: verify the domain (DNS TXT or the HTML tag/file, which you can add to the code), submit the sitemap, request indexing of key pages, then watch the Pages and Performance reports. Some changes show in hours, others take months.

**Not needed:** an `llms.txt` file. Google Search ignores it; don't add one for SEO reasons.

Also check while you are there: no `404`/`500` on key pages, image `alt` text, image sizes and lazy-loading, and that the main content is in the server-rendered HTML (not only rendered client-side after load).

## 3. Fix

- Fix every **fail** that lives in the code: canonical tags, redirects, viewport, robots.txt, sitemap generation, `noindex` leftovers, structured data, titles/descriptions/h1, internal links, the Search Console verification tag (once the user gives it).
- Use the framework's own mechanisms (e.g. Next.js `metadata`, `robots.ts`, `sitemap.ts`; Astro `@astrojs/sitemap`) over hand-written files.
- Don't write marketing copy or invent business facts (prices, addresses, reviews, experience). Ask or leave a clear TODO.

## 4. Verify

Build or run the site and check the real output: fetch `/robots.txt`, `/sitemap.xml`, and a few pages' HTML for canonical, title, description, h1, viewport and JSON-LD (validate the JSON parses; suggest Google's Rich Results Test for the rest). Say plainly what could not be verified.

## 5. Report

- Table: `# | step | result (pass / fixed / fail / n/a / can't tell) | evidence or fix`.
- Score: `X/10 ready`.
- **Manual steps for the user:** Search Console verification and sitemap submission, Merchant Center, AI-crawler choice, content to write, anything needing the hosting or DNS settings.
- Reminder that indexing takes time: from hours to months.
