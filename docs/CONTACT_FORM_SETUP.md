# Portfolio contact form — email delivery setup

The live portfolio at **https://maarijiqbal.github.io/maarij-iqbal-portfolio/#contact** now includes a contact form for a visitor's **name, email address, and message**, plus direct LinkedIn and email links.

## How messages reach the portfolio owner

- The site is hosted on GitHub Pages, which cannot run a server-side mail handler. The form uses **FormSubmit.co** to forward submitted messages to the email already specified in the public CV, **maarijiqbal40@gmail.com**.
- The HTML form's action is `https://formsubmit.co/maarijiqbal40@gmail.com` with `method="POST"`. This remains the fallback if JavaScript is unavailable.
- With JavaScript enabled, the site sends JSON to `https://formsubmit.co/ajax/maarijiqbal40@gmail.com` and displays an accessible on-page status. A provider-accepted submission is not proof that email arrived in the recipient inbox. The code explicitly checks `success === "true"` or boolean `true` to avoid falsely reporting errors as success.
- The form includes required fields, maximum lengths and an invisible honeypot to reduce basic spam. It does not collect passwords or attach files. The submitted data is processed by FormSubmit, a third-party service.

## Required one-time owner activation

**Email forwarding is not active until the owner confirms the recipient address with FormSubmit.**

1. Open the [live contact form](https://maarijiqbal.github.io/maarij-iqbal-portfolio/#contact).
2. Submit **one test message using your own name and email address**. FormSubmit should send an activation email to **maarijiqbal40@gmail.com** if that address has not previously been confirmed.
3. In that mailbox, open the FormSubmit activation email and click **Activate Form**. Check Spam/Junk if it does not arrive. Do not share an activation token with visitors or commit it to GitHub.
4. Submit a **second test message** through the portfolio and verify that it is delivered to your inbox. Confirm that replying goes to the email address the visitor entered.
5. If email delivery remains unavailable, use the visible LinkedIn and direct-email fallbacks until it is resolved.

These steps require access to the owner's email inbox. Updating GitHub alone cannot complete the activation; deployment success and automated browser tests do **not** confirm actual email delivery.

## If no email arrives

1. Make sure you can receive mail at the exact recipient configured in both form endpoints: **maarijiqbal40@gmail.com**. Send yourself a normal email from another account to rule out a Gmail delivery problem.
2. In Gmail, search **in:anywhere FormSubmit** (this includes Spam and Trash), and check Promotions and Updates. Find the FormSubmit **Activate Form** email and click its activation link.
3. If there is no activation message, fill in the [live contact form](https://maarijiqbal.github.io/maarij-iqbal-portfolio/#contact) and click **Try FormSubmit's direct form** underneath Send Message. This sends the entered details using FormSubmit's standard HTML POST instead of the AJAX request, and takes you to FormSubmit's own response page. Follow any activation instructions you see there. FormSubmit states that unconfirmed forms trigger an activation message when submissions arrive.
4. If you activated already, check Spam and Gmail filters and submit another test. If nothing appears, contact [FormSubmit support](https://formsubmit.co/support) and include your website address and timestamp, but do **not** share account passwords.
5. A new **Open message in your email app** fallback lets visitors compose the same form message through their own configured email application. A draft is *not* sent until the visitor clicks Send inside their email app.
6. If delivery remains unreliable, set up a dedicated form service under an account you control (Formspree/Web3Forms/EmailJS) and replace the current endpoint only after you have its verified form ID or access key.


**Important:** The direct-form option sends a real submission and navigates to FormSubmit's page. The normal **Send Message** button retains the on-page AJAX form. Neither method can bypass the recipient's required one-time activation.

Provider help: [FormSubmit FAQ](https://formsubmit.co/help).

## Testing and troubleshooting

- The [browser smoke test](tests/portfolio-smoke.mjs) covers desktop and mobile form fields, invalid input, a mocked successful AJAX response, a mocked activation-error response and three matching credential buttons. Tests **do not send real email**.
- A real submission should be attempted from the **live HTTPS site**, not an opened `file://` HTML file.
- If a real AJAX request returns an error, the site reports that it **was not confirmed as sent** and keeps the visitor's entered fields in place. Even when the service accepts a request, the page explicitly says inbox delivery **cannot be verified** from the browser.
- See the [FormSubmit documentation](https://formsubmit.co/documentation) and [AJAX examples](https://formsubmit.co/ajax-documentation). FormSubmit may require its own spam-prevention checks and can change how submissions are handled.

## Privacy and spam

Do not ask visitors for passwords, private documents or sensitive personal information. Static HTML exposes the destination address in its source; the provider offers an opaque endpoint after activation if you decide to use it later. Keep the honeypot field and watch the mailbox for spam.
