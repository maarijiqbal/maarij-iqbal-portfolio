<div align="center">

<img src="docs/assets/profile-banner.svg" alt="M. Maarij Iqbal — developer portfolio" width="100%" />

<img src="docs/assets/profile-photo.jpg" alt="M. Maarij Iqbal portrait" width="120" />

# M. Maarij Iqbal · Developer Portfolio

**A separate, responsive personal portfolio showcasing Android development, AI integration, and modern web projects.**

![Portfolio quality checks](https://github.com/L1F24BSCS0236/maarij-iqbal-portfolio/actions/workflows/portfolio-qa.yml/badge.svg)

[View website files](docs/index.html) · [Browse projects](#featured-projects) · [Hosting instructions](docs/PORTFOLIO_SETUP.md)

</div>

## Overview

A custom HTML/CSS/JavaScript portfolio for **M. Maarij Iqbal**, a BS Computer Science student at the University of Central Punjab, Lahore, Pakistan. It showcases real coursework and applications without claiming unverified work experience or completed certifications.

**Current website source:** [`docs/index.html`](docs/index.html)

**Expected GitHub Pages link, after Pages is activated:**
`https://l1f24bscs0236.github.io/maarij-iqbal-portfolio/`

> The URL above is the expected Pages address, **not a confirmed live deployment**. Enable Pages from the `main` branch and the `/docs` folder, then verify the website loads before sharing it on LinkedIn. [Full setup guide](docs/PORTFOLIO_SETUP.md).

## Featured projects

| Project | Focus | Repository |
| --- | --- | --- |
| **StudyMate AI** | Android productivity app with Gemini-assisted studying | [Study-Mate-AI-App](https://github.com/L1F24BSCS0236/Study-Mate-AI-App) |
| **Smart Result Manager** | Student records, grading and exam result workflows | [School-student-record-management-app](https://github.com/L1F24BSCS0236/School-student-record-management-app) |
| **Life Care Pharmacy** | React/TypeScript inventory and billing prototype | [Life-Care-pharmacy-app](https://github.com/L1F24BSCS0236/Life-Care-pharmacy-app) |

## Technical skills

The portfolio highlights **Python, SQL, Artificial Intelligence, C++, and C**, alongside Kotlin, Jetpack Compose, React and TypeScript. Skills are described at a level supported by coursework and portfolio projects.

## Profile image, résumé & certificates

The website now displays the supplied profile photo and three accurately documented credentials: **AI For Everyone** (DeepLearning.AI / Coursera, June 21, 2025), **Prompt Engineering for ChatGPT** (Vanderbilt University / Coursera, June 21, 2025), and **Linux Essentials** (Cisco Networking Academy / NDG, October 11, 2026). Official Coursera credential URLs appear on the site; the Linux certificate did not contain a public verification URL.

A downloadable **résumé remains pending**, so no broken résumé link is displayed. The original certificate PDF files have not been copied into the public repository; only certificate details and references are shown.

See the **[photo / résumé / certificate upload guide](docs/ASSET_UPLOAD_GUIDE.md)** for recommended filenames, privacy checks and integration instructions.

## Completed courses and credentials

| Certificate | Issuer | Completion date | Credential |
| --- | --- | --- | --- |
| **AI For Everyone** | DeepLearning.AI / Coursera | June 21, 2025 | [Coursera certificate](https://coursera.org/verify/PMPDWAF1VI0P) |
| **Prompt Engineering for ChatGPT** | Vanderbilt University / Coursera | June 21, 2025 | [Coursera certificate](https://coursera.org/verify/9TAWSCCCEK1R) |
| **Linux Essentials** | NDG / Cisco Networking Academy | October 11, 2026 | Certificate ID recorded on the portfolio site |

Course titles, dates and verification URLs are transcribed from the supplied certificates; the Coursera pages were not independently accessible during this review. The original PDF files are not published in this public repository.

## Website features

- Responsive desktop and mobile design
- Accessible navigation with skip link and keyboard support
- Dark/light theme toggle with browser-local preference
- Smooth but optional decorative animations; reduced-motion support
- Interactive Android/web project category filters
- Skills, education, and future certifications sections
- Project links pointing to the **original project repositories**, not copies of their application code
- No analytics or unnecessary JavaScript dependencies

## File structure

```text
maarij-iqbal-portfolio/
├── README.md
├── docs/
│   ├── index.html
│   ├── portfolio.css
│   ├── portfolio.js
│   ├── favicon.svg
│   ├── assets/
│   │   └── profile-banner.svg
│   ├── profile-readme.md        # Prepared GitHub profile text
│   ├── PORTFOLIO_SETUP.md
│   └── tests/
│       └── portfolio-smoke.mjs
└── .github/
    └── workflows/
        └── portfolio-qa.yml
```

## Local preview

```bash
git clone https://github.com/L1F24BSCS0236/maarij-iqbal-portfolio.git
cd maarij-iqbal-portfolio/docs
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). No framework build step is required to serve the site.

## Verification

The [GitHub Actions workflow](.github/workflows/portfolio-qa.yml) checks JavaScript syntax and uses Playwright/Chromium to test desktop and mobile layout, project filtering, theme switching, and navigation. Its latest run status appears in GitHub Actions.

## Publishing

Go to **[Settings → Pages](https://github.com/L1F24BSCS0236/maarij-iqbal-portfolio/settings/pages)** and select **Deploy from a branch → `main` → `/docs` → Save**.

When the deployed URL opens successfully, add it to LinkedIn's contact info or Featured section. The provided [publishing guide](docs/PORTFOLIO_SETUP.md) has details.

## Credentials and future updates

The certifications section is reserved for verified **Coursera** and **NDG Linux Essentials** certificate information. Course titles, issuers, dates, and links will only be added after verification.

## Credit

Website design and development for an academic software portfolio. Project repositories and third-party technologies are linked and described accurately; demo/prototype limitations are acknowledged.

---

<div align="center"><sub>Build · Test · Improve</sub></div>
