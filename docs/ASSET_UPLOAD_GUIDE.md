# Portfolio uploads — photo, résumé and certificates

The public portfolio now contains a **cropped copy of the supplied portrait** and accurate descriptions of **three uploaded certificates**, with the Coursera links printed on those documents. The original certificate PDFs were *not* uploaded to the public repository. A résumé PDF has **not yet been provided**.

## 1. Profile photograph — added

**Published site asset:** `docs/assets/profile-photo.jpg`.

- A privacy-preserving, optimized square crop of the supplied portrait was created and added to the public portfolio.
- Original photo metadata is not copied into the optimized image.
- The `.portrait-initials` image element now displays the real portrait with an accessible text alternative.
- Review the photo at desktop and mobile sizes before sharing broadly.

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

## 3. Coursera and NDG Linux Essentials — documented

The three supplied one-page PDFs were reviewed for the exact course names, issuers, dates and link annotations:

| Certificate | Issuing organization / platform | Completion date | Official URL printed on certificate |
| --- | --- | --- | --- |
| AI For Everyone | DeepLearning.AI / Coursera | June 21, 2025 | https://coursera.org/verify/PMPDWAF1VI0P |
| Prompt Engineering for ChatGPT | Vanderbilt University / Coursera | June 21, 2025 | https://coursera.org/verify/9TAWSCCCEK1R |
| Linux Essentials | NDG / Cisco Networking Academy | October 11, 2026 | No public URL stated on uploaded document |

The original certificate PDFs are not in the public repository. The website links to the supplied Coursera verification pages. No claim is made that the Coursera website independently confirmed the credentials during this review.

## 4. GitHub Pages & safety

The expected deployment URL is `https://l1f24bscs0236.github.io/maarij-iqbal-portfolio/` after **Settings → Pages → Deploy from a branch → main /docs** is enabled.

GitHub Pages publishes `docs/` to the public internet. Anything in `docs/assets/` may be accessible to everyone, even if not linked in the page.

## 5. Before marking the site ready

- Check portrait crop at desktop and mobile sizes.
- Verify the résumé download opens the **latest** reviewed PDF.
- Open every official credential URL.
- Run portfolio browser QA in GitHub Actions after changes.
- Update profile README and LinkedIn once the live site works.
