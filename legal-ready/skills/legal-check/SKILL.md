---
name: legal-check
description: Pre-launch check of a web app for 6 common legal traps in AI-built apps - no age gate (COPPA / GDPR child consent), Google Fonts loaded from Google (GDPR), session replay recording input (CIPA wiretapping / GDPR consent), marketing emails without unsubscribe or postal address (CAN-SPAM / EU opt-in), subscription checkout without renewal terms (California auto-renewal law / EU consumer rules), user uploads without a DMCA agent or EU notice-and-action - then fixes what lives in the code and walks the user through the rest. Use before launching an app, or when the user says "legal check", "am I compliant", "GDPR check", "can I get sued".
---

# Legal check

Check the app in the current project for the 6 traps below, fix what can be fixed in code, and walk the user through the steps outside the code. The fines in these laws are counted **per** child, visitor, session or email, which is how an app with zero sales can owe a lot.

**This is not legal advice.** Say so once in the report, and recommend a lawyer for anything uncertain or high-stakes. Don't present amounts as certain: they change and depend on the case.

## 1. Map the app first

Find: who it is for and where users are (US, California, EU/EEA, UK, elsewhere) - ask if unclear, since that decides which rules apply; how sign-up works; which third-party scripts load (fonts, analytics, session replay, chat widgets, ads); how marketing or product emails are sent; whether there are paid subscriptions and where checkout is; whether users can upload or post content.

## 2. The 6 traps

For each record **ok**, **risk** (with `file:line`), **n/a** (why), or **can't tell**.

1. **No age gate.** Sign-up never asks age or confirms the user is old enough.
   - US: COPPA applies to services directed at children under 13 or that knowingly collect their data; penalties are counted per child.
   - EU: GDPR Art. 8 sets the age for consenting to online services at 13–16 depending on the country (e.g. 16 in the Netherlands, Hungary and Germany); below it, parental consent is needed.
   - Fix: an age question or "I am at least N" confirmation at sign-up (no pre-ticked box), block or route under-age users to parental consent, and state the minimum age in the terms. If the app is aimed at children, stop and recommend a lawyer.
2. **Google Fonts loaded from Google's servers.** `fonts.googleapis.com` / `fonts.gstatic.com` links or `@import` send every visitor's IP address to Google without consent; a Munich court (LG München I, 2022) ordered a site to pay a visitor €100 for this under GDPR.
   - Fix: self-host the fonts (e.g. `next/font`, `@fontsource/*`, or download the files into the project) and remove the Google requests. Also check other third-party embeds that load before consent (maps, YouTube, CDNs with personal data) and list them.
3. **Session replay on by default.** Tools like Hotjar, FullStory, LogRocket, Microsoft Clarity, PostHog or Sentry Replay recording what users type.
   - US: recording keystrokes and sessions can count as wiretapping under California's CIPA (statutory damages around $5,000 per violation in lawsuits).
   - EU: needs prior opt-in consent under GDPR/ePrivacy.
   - Fix: turn it off, or load it only after consent from a proper consent banner, and mask all inputs (`maskAllInputs` or the tool's equivalent) and sensitive text. Disclose it in the privacy policy.
4. **Marketing emails without unsubscribe or postal address.** "We launched" or newsletter emails.
   - US: CAN-SPAM requires a working unsubscribe link (honoured within 10 business days), a valid physical postal address, and honest From/Subject lines; penalties are per email.
   - EU: marketing email generally needs prior opt-in consent (soft opt-in only for existing customers and similar products), plus an unsubscribe link in every email.
   - Fix: add unsubscribe link and postal address to every marketing email template, a one-click unsubscribe (`List-Unsubscribe` header), store consent and unsubscribes, and don't email users who never opted in. Transactional emails (receipts, password resets) are different; don't add marketing to them.
5. **Subscription checkout without renewal terms by the button.**
   - US: California's automatic renewal law requires clear renewal terms (that it renews, price, billing frequency, how to cancel) close to the subscribe button, affirmative consent, an acknowledgment email, and easy online cancellation; otherwise renewals can be treated as an unconditional gift the customer can keep without paying.
   - EU: clear price and renewal info before purchase, a button that says it means paying ("Order with obligation to pay" / "Subscribe and pay"), the 14-day withdrawal right for online purchases where it applies, and an easy cancellation path.
   - Fix: put the renewal terms right next to the button, make the button text explicit, send a confirmation email with the terms and cancel link, and add a cancel option in the account settings.
6. **User uploads without a takedown process.**
   - US: without a designated DMCA agent registered with the US Copyright Office (the online registration fee is $6) and a takedown policy, you can lose safe-harbor protection for user uploads; statutory damages can reach $150,000 per work for wilful infringement.
   - EU: the Digital Services Act requires hosting services to offer a notice-and-action mechanism for reporting illegal content and a point of contact.
   - Fix in code: a "Report content" option on uploads and a copyright/takedown page with the agent's contact details, and a way for you to remove content quickly. Registering the DMCA agent is manual: walk the user through it at copyright.gov (DMCA Designated Agent Directory); you cannot register it for them.

Also note in passing if you see them, without a full audit: no privacy policy or one copied from somewhere that doesn't match what the app actually does (list the real data flows you found so they can fix it), no terms of service, no cookie consent while non-essential cookies or trackers are used.

## 3. Fix

- Make the code fixes above with the smallest change that closes each risk; use the app's existing email, auth and payment providers' built-in features (e.g. Stripe's subscription terms and customer portal, the email provider's unsubscribe handling).
- Ask before changes that affect existing users or revenue (blocking under-age accounts, emailing the list, changing checkout).
- Don't write legal texts (privacy policy, terms) as if they were reviewed by a lawyer; draft them only if asked, marked as a draft to check.

## 4. Verify

Show each fix works: no requests to `fonts.googleapis.com`/`fonts.gstatic.com` in the built pages, session replay not loading before consent and inputs masked, email templates containing unsubscribe and address, renewal terms rendered next to the button, the age step in sign-up, the report link on uploads. Say what you couldn't verify.

## 5. Report

- Table: `# | trap | result (ok / fixed / risk / n/a / can't tell) | evidence or fix`.
- **Manual steps for the user:** registering a DMCA agent (US), postal address for emails, legal texts to review, consent banner settings, anything needing a lawyer.
- One line: this is not legal advice; talk to a lawyer about your specific situation.
