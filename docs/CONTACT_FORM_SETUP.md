# Portfolio contact form — Formspree integration

The portfolio is hosted on GitHub Pages and sends contact submissions through **Formspree**. The previous FormSubmit integration has been removed.

- Public website: https://maarijiqbal.github.io/maarij-iqbal-portfolio/#contact
- Form endpoint (configured): **https://formspree.io/f/maejjzov**
- Contact email: **maarijiqbal40@gmail.com** (set as the notification recipient in Formspree's dashboard)
- Free plan information: https://formspree.io/plans/
- Help center: https://help.formspree.io/

## Current status

**The website uses Formspree's standard HTML form POST endpoint with no custom AJAX interception.** The owner must still confirm the recipient email in Formspree and perform a real submission before inbox delivery can be called verified.

On December 15, 2026, the owner's Gmail inbox contained an email titled **"Verify new email address for Formspree"**. Open it and confirm the address as directed. The GitHub deployment and automated browser tests alone cannot prove that Formspree delivered a notification into Gmail.

## Check that messages actually arrive

1. Open Gmail for `maarijiqbal40@gmail.com`. Find **Verify new email address for Formspree** in Inbox or search `in:anywhere from:formspree.io`. Confirm your email through its link.
2. Sign in at https://formspree.io/ and open the `maejjzov` contact form. Under its settings / workflow, confirm the notification email destination is `maarijiqbal40@gmail.com` and enabled.
3. Open the [published contact section](https://maarijiqbal.github.io/maarij-iqbal-portfolio/#contact) in a browser and submit a **single real test message** with your name, an email you can reply to, and a brief message.
4. Look for the submission in your Formspree dashboard's **Submissions** list. Check Gmail Inbox, Updates and Spam for the notification.
5. If the dashboard shows the submission but Gmail has no notification, verify the recipient email and make sure the Workflow email-notification action is enabled. If the dashboard has no submission, inspect the confirmation/error page shown by Formspree after submitting.

## How it works

- HTML: `docs/index.html`, with `method="POST"` and `action="https://formspree.io/f/maejjzov"`.
- Form fields: `name`, `email`, `message`, hidden `subject` and `source`, plus the Formspree `_gotcha` spam trap.
- With JavaScript enabled, the form sends a POST containing `FormData` with `Accept: application/json`. It requires Formspree to reply with `ok: true`, then displays an accessible **"Message sent successfully!"** dialog. Visitors stay on the portfolio page, and the form resets only after success.
- If Formspree rejects a message, responds unexpectedly, rate-limits, or the network fails, the pop-up does not appear. Instead the form displays an error and retains the visitor's text.
- Without JavaScript, a normal HTML POST submits to the same Formspree endpoint and displays Formspree's native result page.
- The email input is `type="email"` with **no domain whitelist**. Gmail, Outlook, Yahoo, educational and business addresses can all submit (subject to Formspree's own anti-abuse rules).
- Important: In Formspree, ensure **Require work email** is **disabled** on the email field; otherwise its server-side setting can reject personal email providers. See https://help.formspree.io/articles/building-your-form/require-work-email-validation/.
- A confirmed Formspree submission means the service accepted it; this alone does not independently prove inbox delivery.
- A separate **Use my email app** button still opens an ordinary email draft to `maarijiqbal40@gmail.com`; the visitor must click Send in their mail app.

## Tests and privacy

The [Playwright QA script](tests/portfolio-smoke.mjs) checks desktop/mobile form fields, email addresses from several domains, success-dialog behavior, and provider rejection handling with **mocked network responses**. Tests do not send real email. Browser tests do not replace an actual inbox-delivery check.

Form messages are processed by Formspree, a third party. Visitors should not enter passwords or confidential information. The form ID is an intended public submission URL, not an admin token; do not publish your Formspree login information or private API keys.
