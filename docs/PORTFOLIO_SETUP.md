# Personal portfolio website

This dedicated portfolio repository includes the source of **M. Maarij Iqbal's personal portfolio** in the root of the \`docs/\` directory:

- \`docs/index.html\` — semantic website with real featured project links
- \`docs/portfolio.css\` — responsive layout, dark/light theme and motion
- \`docs/portfolio.js\` — theme switcher, mobile navigation and filters
- \`docs/favicon.svg\` — site icon
- \`docs/tests/portfolio-smoke.mjs\` — Playwright desktop/mobile checks

The site avoids exposing private contact information or claiming unverified certificates or production-ready apps.

## Publish through GitHub Pages (repository owner action)

**The repository is public, but adding site files is not the same as activating hosting.**

1. Open the repository's [Pages settings](https://github.com/maarijiqbal/maarij-iqbal-portfolio/settings/pages).
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch **\`main\`** and folder **\`/docs\`**.
4. Click **Save**.
5. Check the displayed deployed URL and open it in a private/incognito tab.

Once Pages reports a successful deployment, the expected URL is:

**https://maarijiqbal.github.io/maarij-iqbal-portfolio/**

Do **not** place this address on LinkedIn until it loads the site successfully. Repository renames or a new user-site repository will affect the expected URL.

## Link the live portfolio to LinkedIn

After verifying the published URL:

- On LinkedIn, open **Me → View Profile → Contact info → Edit → Add website**.
- Add the working site URL with website type **Portfolio** (if available).
- Add StudyMate AI, Smart Result Manager and Life Care Pharmacy under **Add profile section → Projects** with repository links using **Add media → Add link** when the option is available.
- Add the portfolio to **Featured** only if LinkedIn provides that feature for your account/plan.
- The current connected LinkedIn integration is for **profile search/lookup**, not direct edits; profile changes must be saved in LinkedIn.

## Preview and verify before sharing

Use a local file preview by opening \`docs/index.html\`, or serve it with:

\`\`\`bash
cd docs
python -m http.server 8000
\`\`\`

Open http://localhost:8000 and check desktop/mobile widths. The site has no external JavaScript dependencies or tracking.

Automated checks are defined in \`.github/workflows/portfolio-qa.yml\`. They require GitHub Actions to be enabled for the repository.

## Add your documents and profile picture

The supplied portrait, details of three completed certificates, and a one-page [ATS-friendly public résumé](assets/maarij-iqbal-resume.pdf) are now in the public site. The résumé was generated from the uploaded source document and omits the phone number for privacy. It can be rebuilt from [the generator](../scripts/build_resume.py); its publishing workflow lives in [GitHub Actions](../.github/workflows/publish-resume.yml). The original certificate PDFs are not in the public website folder. See the [asset guide](ASSET_UPLOAD_GUIDE.md).

## Future updates

- Add verified credential titles, issuers, dates and verification links for Coursera and NDG Linux Essentials.
- Add the correct public LinkedIn profile URL once confirmed.
- Replace CSS mockups with privacy-safe screenshots only after validating each application.
- Consider a dedicated \`username.github.io\` repository or a custom domain later if you want a shorter address.

## Google search discovery

Your GitHub username is now `maarijiqbal`. The portfolio page has SEO metadata, a canonical link and a [sitemap](sitemap.xml). For steps to request indexing on Google, see [SEO_SETUP.md](SEO_SETUP.md). Google indexing and search ranking are not guaranteed.
