// legal-ready: SessionStart / SubagentStart hook. Adds rules against 6 common
// legal traps to Claude's context so they are avoided while code is written.
const event = process.argv.includes('subagent') ? 'SubagentStart' : 'SessionStart';

const rules = `LEGAL-READY rules (always on). Apply these whenever you build or change sign-up, third-party scripts, emails, checkout or user uploads in an app, without being asked. Mention one only when you deviate or the user must act; note once that it is not legal advice when it matters.
- Sign-up: include an age question or "I am at least N" confirmation (no pre-ticked box); minimum age 13 (US/COPPA) and 13-16 in the EU depending on the country (16 in NL, HU, DE) unless parental consent is handled. Apps aimed at children: tell the user to get a lawyer.
- Fonts and embeds: self-host fonts (next/font, @fontsource or local files); never load fonts.googleapis.com/fonts.gstatic.com. Don't load trackers, maps or video embeds that send personal data before consent.
- Session replay/analytics recording (Hotjar, FullStory, LogRocket, Clarity, PostHog, Sentry Replay): off by default; only after opt-in consent, with all inputs masked.
- Marketing emails: every one has a working unsubscribe link (plus List-Unsubscribe header) and a postal address; only send to users who opted in; keep marketing out of transactional emails.
- Subscriptions: renewal terms (renews automatically, price, billing period, how to cancel) right next to the subscribe button; button text that says it means paying; confirmation email with terms and cancel link; easy cancel in account settings.
- User uploads/posts: a "report content" option, a takedown/copyright page with contact details, and a way to remove content fast. Remind the user to register a DMCA agent (US) themselves.
Before an app launches, suggest /legal-ready:legal-check for the full check and manual steps.`;

process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: event, additionalContext: rules },
}));
