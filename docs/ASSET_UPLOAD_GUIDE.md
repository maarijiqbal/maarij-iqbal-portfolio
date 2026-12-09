# Portfolio uploads — photo, résumé and certificates

The portfolio source now includes **styled placeholders** for a portrait, résumé and verified credentials. No personal image, PDF résumé or certificate has been uploaded or published yet.

## 1. Profile photograph

**Recommended file:** `docs/assets/profile-photo.jpg` (or `.png` / `.webp`).

- Prefer a clear, front-facing portrait with a simple background.
- A square source of at least 600 × 600 pixels is helpful.
- Remove unnecessary EXIF/location metadata before making the image public.
- The current hero uses an initials placeholder (MI), not a fake photograph.
- After an image is provided, place it in `docs/assets/` and replace the inner initials text of `.portrait-initials` in `docs/index.html` with `<img src="assets/profile-photo.jpg" alt="Portrait of M. Maarij Iqbal" loading="eager" width="48" height="48">`. The CSS already supports images inside this element.

## 2. Résumé PDF

**Recommended file:** `docs/assets/maarij-iqbal-resume.pdf`.

Before uploading to a public GitHub repository, review the résumé for home address, personal phone, email, IDs, student roll number, or other details you do not intend to publish.

After the PDF is supplied and reviewed, replace the pending badge in the `#resume` card of `docs/index.html` with:

```html
<a class="resume-download" href="assets/maarij-iqbal-resume.pdf"
   target="_blank" rel="noopener noreferrer" download>
  Download résumé (PDF) ↗
</a>
```

Do not add this link until the PDF actually exists.

## 3. Coursera and NDG Linux Essentials certificates

**Suggested location:** `docs/assets/certificates/`.

For each certificate, record:

| Field | What to use |
| --- | --- |
| Certificate name | Exact title shown on the certificate |
| Issuing organization | Exactly as stated by the credential |
| Completion / issue date | Date shown on the document |
| Verification link | Official credential link, if provided |
| Certificate image or PDF | Share only if it contains no unwanted personal information |

Once you send certificates, update `#certifications` in `docs/index.html` with verified course names and public links or carefully cropped privacy-safe images. **Do not invent titles, dates, credential IDs or verification URLs.** No credential status should be shown as independently verified without checking the source.

## 4. GitHub Pages & safety

The expected deployment URL is `https://l1f24bscs0236.github.io/maarij-iqbal-portfolio/` after **Settings → Pages → Deploy from a branch → main /docs** is enabled.

GitHub Pages publishes `docs/` to the public internet. Anything in `docs/assets/` may be accessible to everyone, even if not linked in the page.

## 5. Before marking the site ready

- Check portrait crop at desktop and mobile sizes.
- Verify the résumé download opens the **latest** reviewed PDF.
- Open every official credential URL.
- Run portfolio browser QA in GitHub Actions after changes.
- Update profile README and LinkedIn once the live site works.
