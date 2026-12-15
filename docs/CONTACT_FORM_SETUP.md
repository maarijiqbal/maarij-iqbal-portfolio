# Portfolio contact form — Formspree integration

The portfolio is hosted on GitHub Pages and sends contact submissions through **Formspree**. The previous FormSubmit integration has been removed.

- Public website: https://maarijiqbal.github.io/maarij-iqbal-portfolio/#contact
- Form endpoint (configured): **https://formspree.io/f/maejjzov**
- Contact email: **maarijiqbal40@gmail.com** (set as the notification recipient in Formspree's dashboard)
- Free plan information: https://formspree.io/plans/
- Help center: https://help.formspree.io/

## Current status

**The website's HTML and JavaScript are wired to the form endpoint.** The owner must still confirm the recipient email in Formspree and perform a real submission before inbox delivery can be called verified.

On December 15, 2026, the owner's Gmail inbox contained an email titled **"Verify new email address for Formspree"**. Open it and confirm the address as directed. The GitHub deployment and automated browser tests alone cannot prove that Formspree delivered a notification into Gmail.

## Check that messages actually arrive

1. Open Gmail for `maarijiqbal40@gmail.com`. Find **Verify new email address for Formspree** in Inbox or search `in:anywhere from:formspree.io`. Confirm your email through its link.
2. Sign in at https://formspree.io/ and open the `maejjzov` contact form. Under its settings / workflow, confirm the notification email destination is `maarijiqbal40@gmail.com` and enabled.
3. Open the [published contact section](https://maarijiqbal.github.io/maarij-iqbal-portfolio/#contact) in a browser and submit a **single real test message** with your name, an email you can reply to, and a brief message.
4. Look for the submission in your Formspree dashboard's **Submissions** list. Check Gmail Inbox, Updates and Spam for the notification.
5. If the dashboard shows the submission but Gmail has no notification, check Formspree's recipient verification, notification settings and spam/folder filters. If the dashboard has no submission, check the error message on the portfolio and Formspree's response in the browser network panel.

## How it works

- HTML: `docs/index.html`, with `method="POST"` and BOTH `action` and `data-formspree-endpoint` set to the assigned URL.
- Form fields: `name`, `email`, `message`, hidden `subject` and `source`, plus the Formspree `_gotcha` spam trap.
- JavaScript: `docs/portfolio.js` submits `FormData` with `Accept: application/json`, and shows accessible success/error feedback. It disables the send button while a request is pending and retains entered text on failure.
- The form only reports when Formspree **accepts** a submission; it does not falsely claim inbox receipt.
- Without JavaScript, the standard HTML POST uses the same real endpoint.
- A separate **Use my email app** button still opens an ordinary email draft to `maarijiqbal40@gmail.com`; the visitor must click Send in their mail app.

## Tests and privacy

The [Playwright QA script](tests/portfolio-smoke.mjs) checks desktop/mobile form fields, the exact real endpoint and mocked success/error responses, but **does not send an actual form submission**. Browser tests do not replace the inbox verification above.

Form messages are processed by Formspree, a third party. Visitors should not enter passwords or confidential information. The form ID is an intended public submission URL, not an admin token; do not publish your Formspree login information or private API keys.
