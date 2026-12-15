---
name: design-md
description: Use when the user wants a website, app or page to look like a well-known product or brand ("make it look like Notion / Linear / Vercel / Stripe"), asks for a DESIGN.md, or wants a design system to build from. Fetches the matching DESIGN.md from VoltAgent/awesome-design-md and builds with it.
---

# design-md

DESIGN.md files describe a product's visual system (colors, type, spacing, components, layout) in a form an agent can build from. Source: https://github.com/VoltAgent/awesome-design-md (MIT, by VoltAgent).

## Steps

1. **Pick the style.** Match the user's request to a name in the list below. If they named none, suggest 3 that fit the project and let them choose. If the brand isn't listed, say so and offer the closest ones.
2. **Fetch it.** Download `https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/<name>/DESIGN.md` (curl, or your fetch tool). Save it as `DESIGN.md` in the project root (ask before overwriting an existing one). It is 20-40 KB; read it fully before writing UI.
3. **Build with it.** Use its color tokens, type scale, spacing, radius and component rules as the source of truth. Put the tokens into the project's own system (CSS variables, Tailwind config or theme file) instead of hard-coding values in components.
4. **Keep it yours.** Take the design principles, not the brand: never copy logos, product names, trademarked illustrations or marketing text. Use the user's own name, copy and images. Fonts that are proprietary (for example a brand's custom typeface) get the open alternative the file names, or a close Google/system font.
5. **Check.** When the page renders, compare it to the file's rules (colors, spacing, hover/focus states, dark mode if the file defines it) and fix differences.

## Available styles

1win airbnb airtable algolia aljazeera anthropic apple arc basecamp binance bitbucket bmw-m bmw bugatti cal character chase circleci claude clay clickhouse cohere coinbase composio cursor databricks deepseek dell-1996 deloitte dji docker dribbble elevenlabs expo ferrari figma framer gamma gemini ghost gitbook github gitlab hashicorp hp huggingface ibm intercom jenkins jobright kraken lamborghini langchain linear.app loom lovable mastercard mckinsey mercury meta midjourney minimax mintlify miro mistral.ai mixpanel monday mongodb mydealz nerdwallet netlify nike nintendo-2001 notion nuxt nvidia ollama openai opencode.ai oracle oura palantir paypal perplexity pinterest planetscale playstation posthog prisma ramp raycast renault replicate replit resend retool revolut runwayml sanity sap sentry shopify sketch slack snowflake spacex spotify squareup starbucks storybook stripe suno supabase superhuman svelte tailwindcss tesla theverge threads todoist together.ai uber v0 vercel vite vodafone voltagent warp webflow wired wise x.ai ysl zapier
