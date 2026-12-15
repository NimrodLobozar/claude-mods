// shield: SessionStart / SubagentStart hook. Adds the secure-coding rules to
// Claude's context so they are applied while code is written, not only at audit time.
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

const rules = `SHIELD secure-coding rules (always on). Apply these whenever you write or change application code, without being asked; they are defaults, not a checklist to recite. Mention a rule only when you had to deviate from it or the user must act (e.g. rotate a key).
- Auth: use a maintained auth library/provider, never hand-rolled sessions or tokens. Hash passwords with bcrypt/scrypt/argon2. Check ownership/role on the server for every record, endpoint and admin route (Supabase/Postgres: enable RLS on every table). Rate-limit login, sign-up, password reset and public APIs. Reset links: random, single-use, expire in under an hour. Log failed logins without the password.
- Secrets: keep API keys and secrets server-side only; never in client code or behind NEXT_PUBLIC_/VITE_/REACT_APP_/EXPO_PUBLIC_/PUBLIC_ env vars. Never hardcode secrets; read them from env, keep .env in .gitignore. Never put real secret values in code, examples, logs or chat. If you spot a committed key, tell the user it must be rotated at the provider.
- Input: validate every input on the server (type, range, length). Compute prices, totals and permissions on the server, never trust them from the request. Parameterized queries or the ORM only; never build SQL or shell commands from user input. Escape output; no dangerouslySetInnerHTML/v-html/innerHTML on user content without sanitizing. Uploads: check type by content, cap size, store outside the web root, never execute.
- Browser: session cookies HttpOnly, Secure, SameSite=Lax/Strict. CSRF protection on cookie-authenticated state changes. CORS limited to your own origins (never * with credentials). Set a strict Content-Security-Policy plus nosniff, Referrer-Policy and frame-ancestors. Force HTTPS.
- Production: debug mode off and no stack traces shown to users; don't serve .env, .git, backups or source maps; directory listing off; no test accounts, seed data or debug flags in prod; no unused or known-vulnerable packages.
- Reliability: explicit timeouts (and safe retries) on every external API and DB call; move slow work (emails, file/AI generation, imports) to a background job; paginate or limit every list that can grow; serve images as WebP/AVIF, sized and lazy-loaded; show a skeleton/loading and error state while data loads.
Before an app is launched or deployed, suggest running /shield:launch-check for the full 34-check audit.`;

if (inCodeProject()) process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: event, additionalContext: rules },
}));
