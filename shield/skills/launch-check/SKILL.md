---
name: launch-check
description: Pre-launch audit of a web app against 34 checks: security (auth, secrets, injection, XSS, CSRF, CORS, CSP, cookies, rate limits, uploads, server-side validation, exposed files, directory listing, git history, debug mode, test accounts, dependencies) and reliability/performance (timeouts on external calls, background jobs, pagination, modern image formats, loading states), then fixes what fails, tests the fixes and reports. Use before launching or deploying an app, especially a vibe-coded one, or when the user says "launch check", "shield", "security checklist", "is my app safe to launch", "harden my app".
---

# Launch check

Audit the app in the current project against the 34 checks below, fix what fails, test every fix, and end with a report. Work from the code, not from assumptions.

## 1. Map the app first

Before checking anything, find out:
- Stack and framework (Next.js, Express, Django, Rails, Supabase, Firebase...), where the server code is, where the client code is.
- How users sign in, where data is stored, which third-party APIs and keys are used.
- How it is deployed (Vercel, Netlify, Docker, a VPS...) and where env vars live.

If the project is not a web app with a backend, say which checks don't apply instead of forcing them.

## 2. The 34 checks

For each check record: **pass**, **fail**, **n/a** (and why), or **can't tell** (what would settle it, e.g. a hosting setting outside the repo). Cite evidence as `file:line`.

**Accounts and access**
1. **Secure sign-in.** Use a maintained auth library or provider, not hand-rolled sessions or tokens. Sessions expire; logout invalidates them.
2. **Passwords hashed.** bcrypt, scrypt or argon2 with a salt. Never plain text, never fast hashes (MD5, SHA-1/256 alone).
3. **Row-level access.** Every query and endpoint returns only rows the signed-in user owns or may see (e.g. Supabase/Postgres RLS on every table, or an owner check on every handler). Try reading another user's record by changing an ID.
4. **Admin pages for admins only.** Role checked on the server for every admin route and API, not just hidden in the UI.
5. **Password reset links expire** within minutes (15–60), are single-use, and are random and unguessable.
6. **Failed logins logged and alerted.** Failed attempts are logged (without passwords) and repeated failures trigger an alert or lockout.
7. **Rate limits** on login, sign-up, password reset and the public API (429 when exceeded).

**Secrets**
8. **API keys stay on the server.** No secret keys in client bundles, browser code or mobile apps; the browser calls your server, which calls the API.
9. **No secrets in public env vars.** Nothing secret behind client-exposed prefixes (`NEXT_PUBLIC_`, `VITE_`, `REACT_APP_`, `EXPO_PUBLIC_`, `PUBLIC_`).
10. **Git history scanned for leaked keys.** Search the whole history, not only the current tree (e.g. `git log -p` grep for key patterns, or gitleaks/trufflehog if installed). `.env` files are in `.gitignore`.
11. **Leaked keys rotated.** Any key that was ever committed or exposed must be revoked and replaced at the provider. Deleting it from git is not enough. You can't rotate keys yourself: list them for the user.
12. **No private files served.** `/.env`, `/.git/`, backups (`*.sql`, `*.zip`, `*.bak`), source maps with secrets, and config files are not reachable from the public site or static folder.

**Input and output**
13. **Every form and API input validated on the server** (types, ranges, lengths; e.g. negative quantities rejected). Client-side checks are for UX only.
14. **Prices, totals, discounts and permissions computed on the server,** never trusted from the request.
15. **Parameterized queries / ORM only.** No SQL, NoSQL or shell commands built by string concatenation with user input.
16. **Output escaped to block XSS.** No `dangerouslySetInnerHTML`, `v-html`, `innerHTML` or unescaped templates on user content without sanitizing (e.g. DOMPurify).
17. **File uploads limited** by type (checked on content, not just extension), size and count; stored outside the web root or in object storage, never executed.

**Browser protections**
18. **HTTPS everywhere.** HTTP redirects to HTTPS; HSTS header set; no mixed content.
19. **Strict Content-Security-Policy** header (no `unsafe-inline`/`unsafe-eval` for scripts where avoidable).
20. **CORS only from your own origins.** No `*` with credentials, no reflecting any Origin.
21. **Session cookies** `HttpOnly`, `Secure`, `SameSite=Lax` or `Strict`.
22. **CSRF protection** on every state-changing form and endpoint that uses cookie auth (token or SameSite plus origin check).

**Production hygiene**
23. **Debug mode off in production.** No stack traces, verbose errors or debug endpoints shown to users.
24. **Unused packages removed;** known-vulnerable ones updated (`npm audit`, `pip-audit`, etc.).
25. **Security headers** beyond CSP: `X-Content-Type-Options: nosniff`, `Referrer-Policy`, frame protection (`frame-ancestors` or `X-Frame-Options`).
26. **Error and access logging** exists for the server, without logging passwords, tokens or full card data.
27. **Automated security review.** Run Claude Code's `/security-review` (or equivalent) on the changes and fold its findings in.
28. **Directory listing off.** Folders like `/uploads/` or `/static/` return 403/404, not a file index (web server, static host or framework config).
29. **Test accounts, seed data and debug flags removed** from production: no `test@example.com`/admin demo users, default passwords, `DEBUG_FLAG=true`-style feature flags, backdoor routes or fixture data shipped or seeded in prod.

**Reliability and performance**
30. **Timeouts on every external call** (payment, email, AI and other third-party APIs, webhooks, DB): explicit timeout, sensible retry with backoff where safe, and a clear error or fallback instead of a request that hangs.
31. **Slow work off the request.** Sending emails, generating files/images, AI calls, imports and other long tasks run in a background queue or job (with retries), and the request returns quickly.
32. **Long lists paginated.** Every list endpoint and page that can grow (orders, users, posts, search results) is paginated or limited on the server, never "select all".
33. **Images in a modern format** (WebP/AVIF), sized for their display, compressed and lazy-loaded below the fold (e.g. the framework's image component).
34. **Loading states.** Pages and components that wait on data show a skeleton or placeholder (and an error state), not a blank screen or layout jump.

## 3. Fix

- Fix every **fail** in the code, smallest change that fully closes the hole. Prefer the framework's built-in mechanism over custom code.
- Ask before changes that alter user-visible behavior a lot (forcing logout of all users, new auth provider, schema migrations) or need things outside the repo (hosting settings, provider dashboards, key rotation). List those as manual steps instead.
- Never print secret values in the chat or the report; refer to them by name and location.

## 4. Test every fix

For each fix, show it works: run the existing tests, add a focused test where the project has a test setup, or demonstrate with a request (e.g. the 429 after N logins, the 403 on another user's record, the rejected negative quantity). Say plainly which fixes could not be tested and why.

## 5. Report

End with:
- A table: `# | check | result (pass / fixed / fail / n/a / can't tell) | evidence or fix (file:line)`.
- A score line: `X/34 passing` (n/a counts as passing; say how many were n/a).
- **Manual steps for the user**: key rotations, hosting settings, provider dashboard changes, anything you couldn't do.
- Anything you couldn't verify.
- One closing line: this is a starting list, not a promise the app is safe or bug-free.

Keep the report plain: one line per check, no padding.
