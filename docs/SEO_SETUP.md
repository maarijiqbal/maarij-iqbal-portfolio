# Make "maarijiqbal portfolio" discoverable in Google

This repository is the official source of **Muhammad Maarij Iqbal's portfolio** at:

**https://maarijiqbal.github.io/maarij-iqbal-portfolio/**

**Important:** Google controls indexing and ranking. A sitemap, metadata, and a submission request **do not guarantee** that the website will appear for a specific search or reach the first result.

## SEO improvements already included in the portfolio

- Descriptive, brand-focused HTML page title: **Maarij Iqbal Portfolio | Software Developer & AI Projects**.
- Search-friendly summary identifying **Muhammad Maarij Iqbal** and **maarijiqbal**.
- Visible introduction mentioning the GitHub handle naturally.
- Canonical URL and Open Graph URL pointing at the new GitHub Pages address.
- `Person`, `WebSite`, and `WebPage` JSON-LD structured data.
- `docs/sitemap.xml`, published at `https://maarijiqbal.github.io/maarij-iqbal-portfolio/sitemap.xml`.
- Updated GitHub, portfolio, graphic-card, and résumé links after the username change.
- Explicit indexing allowed. No `noindex` tag is used.

This is a *project* GitHub Pages website under `/maarij-iqbal-portfolio/`. A `robots.txt` stored in `docs/` would **not** be the host-wide `https://maarijiqbal.github.io/robots.txt`; use the sitemap and Search Console instead.

## Request indexing with Google Search Console

1. Open **https://search.google.com/search-console/welcome** with a Google account.
2. Choose **URL prefix** (not Domain) and enter this exact URL:
   `https://maarijiqbal.github.io/maarij-iqbal-portfolio/`
3. Verify that you control the site. A practical approach is **HTML file verification**: download Google's uniquely named verification HTML file and add it unchanged at the root of the repository's `docs/` directory. Commit and let GitHub Pages deploy; check that the verification URL is public; then click **Verify** in Search Console. The verification filename and contents must come from your own Google account, not from another person.
4. In **Sitemaps**, submit:
   `https://maarijiqbal.github.io/maarij-iqbal-portfolio/sitemap.xml`
   (or `sitemap.xml` if the form asks for a relative path).
5. Open **URL inspection**, enter
   `https://maarijiqbal.github.io/maarij-iqbal-portfolio/`, select **Test live URL**, then **Request indexing** if available.
6. Inspect Search Console's **Page indexing** and **Performance** reports later to diagnose any discovery, crawl, or canonical problems.

Google can take **days to weeks** to crawl and process a new or renamed site. Google says a crawl request or sitemap does not guarantee indexing or a particular ranking.

## Help Google discover the portfolio

- Put the same current website URL in your GitHub profile's **Website** field.
- Link to the portfolio from your GitHub profile README and LinkedIn's profile/Featured section.
- Keep projects and the site public, descriptive, and accurate; link to real software artifacts and maintain them.
- Search for `site:maarijiqbal.github.io/maarij-iqbal-portfolio/` to check for indexed pages and try `maarijiqbal portfolio` after indexing.
- Avoid keyword stuffing, fake backlinks, and repeated daily requests to index the same unchanged page.
- Keep the old username out of canonical links after the GitHub rename; validate the live URL and source code after changes.

## Sources

- Google Search Central, [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- Google Search Central, [Ask Google to recrawl URLs](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- Google Search Console, [Getting started](https://support.google.com/webmasters/answer/10267942)
