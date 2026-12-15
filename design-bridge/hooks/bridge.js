// design-bridge: SessionStart / SubagentStart hook. Tells Claude to use UI/UX Pro Max
// together with the design skills and when building artifacts. Loads in every folder
// (artifacts are made anywhere), but only when the ui-ux-pro-max plugin is installed.
const fs = require('fs'); const os = require('os'); const path = require('path');
const event = process.argv[2] === 'subagent' ? 'SubagentStart' : 'SessionStart';
const base = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'plugins', 'cache', 'ui-ux-pro-max-skill', 'ui-ux-pro-max');
let skill = null;
try {
  const v = fs.readdirSync(base).filter((n) => /^\d/.test(n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).pop();
  const d = v && path.join(base, v, '.claude', 'skills', 'ui-ux-pro-max');
  if (d && fs.existsSync(path.join(d, 'scripts', 'search.py'))) skill = d;
} catch {}
if (!skill) process.exit(0);
const py = process.platform === 'win32' ? 'python (or py -3)' : 'python3';
const rules = `UI/UX Pro Max is installed (skill ui-ux-pro-max:ui-ux-pro-max, folder "${skill}"). Use it with design work:
- When you use a design skill (design:design-system, design:design-critique, design:design-handoff, design:accessibility-review, design:ux-copy, design-md:design-md, or the ui-ux-pro-max design/slides/brand/banner skills), or build a page, design, deck, dashboard or app as an artifact: first get a design direction with \`${py} "${skill}/scripts/search.py" "<product type> <industry> <style keywords>" --design-system\` (add --stack <stack> when one is known; --domain ux|color|typography|chart for one concern).
- Apply its colors, fonts, style and anti-patterns as tokens/CSS variables. A brand DESIGN.md from design-md, a user's own brand, or an existing design system wins over the search result; the artifact server's own guide rules win over both.
- For critiques, accessibility reviews and before handing over any UI or artifact, check it against the skill's priority list (accessibility, touch, performance, style, layout, type/color, animation, forms, navigation, charts) and its pre-delivery checklist in references/pro-rules.md.
- Never paste search output into the page as text and never write files with --persist unless the user wants a design-system folder in their project.`;
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: event, additionalContext: rules } }));
