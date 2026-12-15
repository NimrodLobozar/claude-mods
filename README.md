# claude-mods

My own mods for Claude Code. Each folder is one mod; `.claude-plugin/marketplace.json` lists them all, so this repository works as a plugin marketplace.

## Mods

| Mod | What it does |
| --- | --- |
| [usage-timer](usage-timer) | A side pane with a session timer, a live timer for the running turn, the context window's fill (bar, tokens used and left), the session's cost and rate-limit usage. Opens at session start in a wide terminal, otherwise with your first prompt; `/usage-timer` reopens it. |
| [work-buddy](work-buddy) | An animated character in the band right above the prompt (terminal and desktop app, any width): ⚙ working (thinking or running a tool), ⏳ waiting (a permission prompt, a question, or your reply) and 💤 resting (idle for 2 minutes). Vector art (SVG) in the desktop app, pixel art in the terminal. In VS Code and mobile, which have no band, it opens its own pane; `/work-buddy` opens that pane anywhere. |

## Install

At the prompt of a terminal Claude Code session:

```
/plugin install usage-timer --marketplace NimrodLobozar/claude-mods
```

```
/plugin install work-buddy --marketplace NimrodLobozar/claude-mods
```

Answer `y` to add the marketplace, then pick the user scope with Enter.

From a shell:

```bash
claude plugin install usage-timer --marketplace NimrodLobozar/claude-mods
claude plugin install work-buddy --marketplace NimrodLobozar/claude-mods
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `NimrodLobozar/claude-mods`, then Add plugin.

This repository is public, so anyone can install from it; no GitHub account or login is needed.

## Changing work-buddy's art

The pictures are `work-buddy/art/claude-working.svg`, `claude-waiting.svg` and `claude-sleeping.svg` (resting), each an SVG wrapping one PNG; `work-buddy/art/parts-sheet.webp` is the sheet of separate parts they were drawn from.

In the desktop app, VS Code and mobile each pose is animated part by part: the PNG is cut into layers (body, hair, hands, eyes, the laptop's stripes and glow, the speech bubble and its dots, the Z's) and each layer moves on its own, with no bounce and no status pill. Three Python scripts do the cutting and write `work-buddy/hooks/working-art.ts`, `waiting-art.ts` and `sleeping-art.ts`:

```bash
pip install pillow numpy scipy
python work-buddy/art/build-working.py
python work-buddy/art/build-waiting.py
python work-buddy/art/build-sleeping.py
```

The desktop app restarts the picture about once a second while usage-timer's pane ticks, so every steady motion repeats exactly every second (a restart then lands on the same frame). An occasional moment, such as a blink, starts after a few still seconds, so it never shows while those restarts happen and nothing jumps.

The terminal's pixel art (and the fallback for the desktop) comes from `work-buddy/hooks/art.ts`; rebuild it after replacing the pictures:

```bash
npm install --no-save sharp
node work-buddy/art/build.cjs
```

## Adding a mod

Put the mod in its own folder (`<mod>/.claude-plugin/plugin.json`, `<mod>/hooks/...`) and add an entry to `.claude-plugin/marketplace.json` with `"source": "./<mod>"`.

## shield

Two parts. **Always on:** a `SessionStart`/`SubagentStart` hook (`shield/hooks/secure-rules.js`) loads short secure-coding rules into every session and subagent, so new code follows them while it is written (about 650 tokens per session, only in code project folders). **Before launch:** a skill (`/shield:launch-check`) that audits a web app before launch against 34 checks: security (sign-in, password hashing, row-level access, secrets in the client or git history, injection, XSS, CSRF, CORS, CSP, cookies, rate limits, uploads, server-side validation, exposed files, directory listing, debug mode, test accounts, dependencies) and reliability/performance (timeouts, background jobs, pagination, modern images, loading states), fixes what fails, tests the fixes and ends with a pass/fail report plus the manual steps left for you.

## seo-ready

Two parts, like shield. **Always on:** a `SessionStart`/`SubagentStart` hook (`seo-ready/hooks/seo-rules.js`) loads technical-SEO rules (titles, canonicals, mobile, robots.txt, sitemap, internal links, JSON-LD) so public websites are built search-ready (about 450 tokens per session, only in code project folders). **Before launch:** `/seo-ready:seo-check` checks the site against 10 steps (brand name and canonical host, mobile first, HTTPS without pop-up walls, robots.txt and AI crawlers, sitemap, internal links, Product and Organization structured data, original content, Search Console), fixes what lives in the code and lists the manual steps.

## cv-ready

`/cv-ready:ats-check` reads a CV the way an applicant tracking system does: whether two columns get mixed, what is lost in photos, icons, tables, text boxes and headers, and which words from the job ad are missing or written differently (e.g. the ad asks for "Excel", the CV only says "ECDL"). Then it makes a one-column, plain-text version if you want, and checks that it reads cleanly. Answers in your language; never invents experience.

## legal-ready

Two parts, like shield. **Always on:** a `SessionStart`/`SubagentStart` hook (`legal-ready/hooks/legal-rules.js`) loads rules so new sign-ups, fonts, trackers, emails, checkouts and uploads avoid these traps while the code is written (about 400 tokens per session, only in code project folders). **Before launch:** `/legal-ready:legal-check` checks an app for 6 legal traps that AI-built apps often have: no age gate at sign-up, Google Fonts loaded from Google's servers, session replay recording what users type, marketing emails without unsubscribe link or postal address, subscriptions without renewal terms next to the button, and user uploads without a takedown process (DMCA agent / EU notice-and-action). Covers both US and EU rules, fixes what lives in the code and lists the manual steps. Not legal advice.

### When the always-on rules load

The shield, seo-ready and legal-ready hooks only add their rules when the session's folder, or a parent folder below your home folder, contains a project file: `package.json`, `deno.json`, `pyproject.toml`, `requirements.txt`, `setup.py`, `Pipfile`, `go.mod`, `Cargo.toml`, `Gemfile`, `composer.json`, `pom.xml`, `build.gradle(.kts)`, `pubspec.yaml`, `mix.exs`, `Package.swift`, `index.html`, `wp-config.php`, `theme.liquid`, or a `.csproj`/`.fsproj`/`.sln`. In other folders they add nothing. A brand-new empty folder gets the rules from the next session (or after `/clear`) once the first project file exists.

## napkin

The [napkin](https://github.com/blader/napkin) skill by blader (MIT, see `napkin/LICENSE`), packaged here unchanged because the original repo has no plugin manifest. Claude keeps a curated runbook of recurring mistakes and their fixes in each repo's `.claude/napkin.md` and reads it at the start of work, so it stops making the same mistake twice. Commit or gitignore that file as you prefer.

## design-md

`/design-md:design-md` builds a site in the style of a well-known product (Notion, Linear, Vercel, Stripe and about 130 more). It downloads the matching `DESIGN.md` from [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT) into the project and builds from its colors, type, spacing and component rules, using your own name, text and images instead of the brand's.

## design-bridge

Connects [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (install it separately: `claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`, then `claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill`) to the rest of the design work. A `SessionStart`/`SubagentStart` hook (`design-bridge/hooks/bridge.js`, about 400 tokens) tells Claude to run UI/UX Pro Max's design-system search when a design skill is used (`design:*`, `design-md`, or its own design/slides/brand/banner skills) or when it builds a page, design, deck or dashboard as an artifact, and to check the result against its UX priority list and pre-delivery checklist. A brand `DESIGN.md`, your own brand or an existing design system wins over the search result. The hook loads in every folder, since artifacts are made anywhere, and adds nothing if UI/UX Pro Max isn't installed. UI/UX Pro Max's search tool needs Python 3.

## Synced settings

`settings/settings.json` is a copy of `~/.claude/settings.json` (plugins, marketplaces, model settings, hooks), shared between devices. It is public, so keep secrets out of it.

A `SessionStart` hook in those settings runs `settings/sync-settings.cjs` whenever a session starts, resumes, is cleared or is compacted. It pulls this repo and then:

- pushes your local file if only it changed since the last sync,
- copies the repo's file over yours (old one kept as `settings.json.bak`) if only the repo changed,
- does nothing and says so if both changed. Settle it by hand with `push` or `pull`.

Settings pulled at session start take full effect in the next session. Needs Node and git.

New device (once):

```bash
git clone https://github.com/NimrodLobozar/claude-mods.git ~/claude-mods
node ~/claude-mods/settings/sync-settings.cjs pull
```
