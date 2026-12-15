# Portfolio contact form — Formspree setup

The website is hosted on **GitHub Pages**, which cannot send email directly from HTML/JavaScript without a form service. The old FormSubmit integration has been removed because messages were not reaching the inbox.

**Selected replacement: Formspree.** The free plan currently allows 50 submissions per month, an email notification action, and access to recent submissions through the Formspree dashboard.

- Formspree website: https://formspree.io/
- Pricing: https://formspree.io/plans/
- Form documentation: https://help.formspree.io/articles/building-your-form/building-an-html-form/
- AJAX documentation: https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/

## Current deployment status

The source is ready to use Formspree, but **there is no Formspree account-issued form ID yet**. An ID cannot be guessed or fabricated. Until it is added, the **Send Message** button opens an email draft in the visitor's mail app addressed to **maarijiqbal40@gmail.com**. The visitor must click Send in their own email application; this is not automatic delivery.

No message is silently posted to an invalid endpoint. The contact page explicitly explains this fallback.

## Finish connecting email delivery

1. Sign up or log in at https://formspree.io/register using the email account you want to receive portfolio inquiries at.
2. Create a project named `Maarij Iqbal Portfolio` and a form named `Portfolio Contact` with **name**, **email** and **message** fields.
3. In the form's workflow/notifications, configure email notifications to **maarijiqbal40@gmail.com**. Verify any address Formspree asks you to verify.
4. Open the form's **Integration** page and copy its exact endpoint, which looks like `https://formspree.io/f/abcdefgh`.
5. In `docs/index.html`, find `<form id="contact-form"` and replace BOTH:
   - `action="#contact"` with `action="https://formspree.io/f/YOUR_REAL_FORM_ID"`.
   - `data-formspree-endpoint=""` with `data-formspree-endpoint="https://formspree.io/f/YOUR_REAL_FORM_ID"`.
   Do not leave a placeholder, copy a dashboard URL, or publish someone else's form ID.
6. Commit the change and let GitHub Pages deploy. Test from the live contact form with a different sending email address. Look in the Formspree **Submissions** dashboard and your Gmail inbox (also Spam/Promotions).
7. If the form appears in Formspree's dashboard but no email arrives, check the email notification action and recipient verification in Formspree. If it does not appear in the dashboard, inspect the browser's network response for Formspree form errors.

You can instead send the endpoint in chat and have ChatGPT put it in the GitHub file and run the automated tests.

## How the replacement works

- Form URL: `https://formspree.io/f/<id>` (assigned by Formspree).
- Method: `POST`, with `name`, `email`, `message`, and a hidden `subject`.
- Anti-spam field: Formspree's documented `_gotcha` honeypot.
- With JavaScript: submits the form as `FormData` with `Accept: application/json`, displays errors, keeps typed text on failure, and prevents duplicate clicks.
- Without JavaScript, after the valid URL is configured: the same form's normal POST action works.
- Before configuration, **Send Message** opens the visitor's own email app rather than pretending Formspree received anything.
- Even when Formspree reports acceptance, the page does **not** claim that an email was confirmed delivered into the Gmail inbox.
- Browser QA mocks responses and never sends a real email. The site requires one real inbox test after activation.

## Privacy and security

Formspree is a third-party processor for form messages. The form asks only for the sender's name, email and message, and warns users not to send passwords or sensitive material. The destination email address is intentionally listed publicly elsewhere on the portfolio for direct contact. Do not commit account passwords, login tokens, or private API keys to GitHub.

**Important:** Formspree's standard form ID is a public submission endpoint, *not* an account or admin API key. A real owner-account setup is still required; the contact site itself cannot create the form or verify mailbox delivery.
