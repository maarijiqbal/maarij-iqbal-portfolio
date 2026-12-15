import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const base = pathToFileURL(path.resolve("docs/index.html")).href;
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--no-sandbox"] });
const collected = [];
async function checkPage(label, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  page.on("pageerror", err => collected.push(label + ": " + err.message));
  await page.goto(base, { waitUntil: "load" });
  assert.match(await page.title(), /Maarij Iqbal/);
  assert.match(await page.title(), /Maarij Iqbal Portfolio/);
  const canonicalUrl = "https://maarijiqbal.github.io/maarij-iqbal-portfolio/";
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), canonicalUrl);
  assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"), canonicalUrl);
  assert.match(await page.locator('meta[name="description"]').getAttribute("content"), /maarijiqbal/i);
  assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /index/);
  const schemaText = await page.locator('script[type="application/ld+json"]').textContent();
  const structuredData = JSON.parse(schemaText);
  const entries = structuredData["@graph"];
  assert.equal(entries.find(item => item["@type"] === "WebSite").alternateName, "maarijiqbal portfolio");
  assert.equal(entries.find(item => item["@type"] === "Person").name, "Muhammad Maarij Iqbal");
  assert.equal(entries.find(item => item["@type"] === "Person").sameAs[0], "https://github.com/maarijiqbal");
  const sitemap = await import("node:fs/promises").then(fs => fs.readFile("docs/sitemap.xml", "utf8"));
  assert.match(sitemap, /https:\/\/maarijiqbal\.github\.io\/maarij-iqbal-portfolio\//);
  assert.equal((await page.content()).includes("L1F24BSCS0236"), false, "Old GitHub username should not occur in site HTML");
  assert.equal(await page.locator(".project-card:visible").count(), 4);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator(".portfolio-highlights .highlight-card").count(), 3, "CGPA, featured projects, and certificate statistics must be visible");
  assert.match(await page.locator(".portfolio-highlights").innerText(), /3\.55/);
  assert.match(await page.locator(".portfolio-highlights").innerText(), /Application projects/);
  assert.equal(await page.locator(".brand-logo svg").count(), 1, "Professional MI brand logo must render");
  const motion = await page.locator(".hero-visual").evaluate(el => getComputedStyle(el).animationName);
  assert.equal(motion, "none", "Hero must not animate automatically");

  assert.equal(await page.locator(".brand-logo").count(), 1, "Monogram logo must appear in navigation");
  assert.match(await page.locator(".metrics").innerText(), /3\.55/);
  assert.match(await page.locator(".metrics").innerText(), /04/);
  const portraitStyle = await page.locator(".hero-portrait").evaluate(el => getComputedStyle(el).animationName);
  assert.equal(portraitStyle, "none", "Hero portrait should not auto-zoom or animate");
  assert.deepEqual(
    await page.locator(".hero-skills span").allTextContents(),
    ["Python", "SQL", "Artificial Intelligence", "C++", "C"],
    "Core skills should be visible and accurately labeled"
  );
  assert.equal(await page.locator("#resume").count(), 1, "Résumé section must exist");
  const resumeLink = page.locator('#resume a[href="assets/maarij-iqbal-resume.pdf"]');
  assert.equal(await resumeLink.count(), 1, "Downloadable résumé link must exist");
  assert.equal(await resumeLink.getAttribute("download"), "Muhammad_Maarij_Iqbal_Resume.pdf");
  const resumeFile = await import("node:fs/promises").then(fs => fs.readFile("docs/assets/maarij-iqbal-resume.pdf"));
  assert.ok(resumeFile.subarray(0, 5).toString() === "%PDF-", "Download must reference a PDF");
  const portrait = page.locator(".hero-portrait");
  assert.equal(await portrait.count(), 1, "Uploaded portrait must be displayed");
  assert.equal(await portrait.getAttribute("src"), "assets/profile-photo.jpg?v=20261215");
  const portraitLoaded = await portrait.evaluate(img => img.complete && img.naturalWidth > 0 && img.naturalHeight > 0);
  assert.equal(portraitLoaded, true, "Portrait image must load");
  assert.equal(await page.locator("#certifications .credentials-card").count(), 3, "All three uploaded certificate entries must appear");
  assert.equal(await page.locator('a[href="https://coursera.org/verify/PMPDWAF1VI0P"]').count(), 1, "AI For Everyone credential link missing");
  assert.equal(await page.locator('a[href="https://coursera.org/verify/9TAWSCCCEK1R"]').count(), 1, "Prompt Engineering credential link missing");
  assert.equal(await page.getByRole("heading", { name: "Linux Essentials" }).count(), 1);
  assert.equal(await page.getByRole("heading", { name: "AI For Everyone" }).count(), 1);
  assert.equal(await page.getByRole("heading", { name: "Prompt Engineering for ChatGPT" }).count(), 1);

  await page.getByRole("button", { name: /Web/ }).click();
  assert.equal(await page.locator(".project-card:visible").count(), 2);
  await page.getByRole("button", { name: /All projects/ }).click();
  assert.equal(await page.locator(".project-card:visible").count(), 4);

  const initial = await page.locator("html").getAttribute("data-theme");
  await page.locator("#theme-button").click();
  const changed = await page.locator("html").getAttribute("data-theme");
  assert.notEqual(changed, initial);
  await page.locator("#theme-button").click();

  if (width <= 760) {
    await page.locator("#menu-button").click();
    assert.equal(await page.locator("#menu-button").getAttribute("aria-expanded"), "true");
    await page.locator("#navigation a[href='#projects']").click();
    assert.equal(await page.locator("#menu-button").getAttribute("aria-expanded"), "false");
  }
  const dimensions = await page.evaluate(() => ({ body: document.body.scrollWidth, viewport: document.documentElement.clientWidth }));
  assert.ok(dimensions.body <= dimensions.viewport + 1, label + " has horizontal overflow " + JSON.stringify(dimensions));
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(1100); // Let entrance transitions settle before visual QA.
  await page.screenshot({ path: "portfolio-" + label + ".png", fullPage: true });
  await page.close();
  console.log("PASS " + label + ": headings, project filters, theme, responsive width and screenshot");
}

try {
  await checkPage("desktop", 1440, 900);
  await checkPage("mobile", 390, 844);
  assert.deepEqual(collected, [], "Browser runtime errors: " + collected.join(" | "));
  console.log("All portfolio browser checks passed.");
} finally {
  await browser.close();
}
