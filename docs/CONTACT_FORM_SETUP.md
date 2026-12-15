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
- Submission: the browser sends a normal HTML POST and navigates to Formspree's own confirmation/error page. The website no longer intercepts the request with custom fetch/AJAX, so provider errors are visible.
- Client-side JavaScript is only used for navigation, presentation, and the optional email-app fallback. The normal form works without JavaScript.
- The provider's response shows whether the submission was accepted; that alone does not establish inbox delivery.
- A separate **Use my email app** button still opens an ordinary email draft to `maarijiqbal40@gmail.com`; the visitor must click Send in their mail app.

## Tests and privacy

The [Playwright QA script](tests/portfolio-smoke.mjs) checks desktop/mobile form fields, validation, the native POST destination, and whether client code leaves submission unobstructed. It intercepts the submit event locally so **no real test email is sent**. Browser tests do not replace inbox verification.

Form messages are processed by Formspree, a third party. Visitors should not enter passwords or confidential information. The form ID is an intended public submission URL, not an admin token; do not publish your Formspree login information or private API keys.
