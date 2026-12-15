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
  assert.equal(await page.locator('a[href="https://www.linkedin.com/in/maarij-iqbal-6b0426332"]').count() >= 3, true, "LinkedIn should appear in the hero, contact section, and footer");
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
  // Homepage closely follows the reference while remaining real, interactive HTML.
  assert.equal(await page.locator(".hero-reference h1").count(), 1);
  const headingSize = Number.parseFloat(await page.locator(".hero-reference h1").evaluate(el => getComputedStyle(el).fontSize));
  assert.ok(headingSize >= (width <= 600 ? 38 : 50) && headingSize <= (width <= 600 ? 62 : 94), "Hero heading should stay balanced: " + headingSize);
  assert.match(await page.locator(".hero-reference h1").innerText(), /Muhammad\s+Maarij Iqbal/);
  assert.equal(await page.locator(".hero-stat-cards .hero-stat-card").count(), 2);
  assert.match(await page.locator(".hero-stat-cards").innerText(), /3\.55/);
  assert.match(await page.locator(".hero-stat-cards").innerText(), /4 Featured/);
  assert.match(await page.locator(".hero-education").innerText(), /UCP Lahore/);
  assert.equal(await page.locator(".brand-logo").count(), 1, "Logo in header");
  assert.equal(await page.locator(".header-cta").count(), 1, "Top-right portfolio action");
  assert.equal(await page.locator('.hero-buttons a[href="#projects"]').count(), 1);
  assert.equal(await page.locator('.hero-extra-actions a[href="#certifications"]').count(), 1);
  assert.equal(await page.locator('.hero-extra-actions a[href^="https://www.linkedin.com"]').count(), 1);
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  const animation = await page.locator(".hero-portrait-scene").evaluate(el => getComputedStyle(el).animationName);
  assert.equal(animation, "none", "Hero image must not auto-zoom or auto-animate");
  const skillsText = await page.locator("#skills").innerText();
  for (const skill of ["Python","SQL","C++","Kotlin","Artificial Intelligence"]) {
    assert.ok(skillsText.includes(skill), "Missing skill: " + skill);
  }
  assert.equal(await page.locator("#resume").count(), 1, "Résumé section must exist");
  const resumeLink = page.locator('#resume a[href="assets/maarij-iqbal-resume.pdf"]');
  assert.equal(await resumeLink.count(), 1, "Downloadable résumé link must exist");
  assert.equal(await resumeLink.getAttribute("download"), "Muhammad_Maarij_Iqbal_Resume.pdf");
  const resumeFile = await import("node:fs/promises").then(fs => fs.readFile("docs/assets/maarij-iqbal-resume.pdf"));
  assert.ok(resumeFile.subarray(0, 5).toString() === "%PDF-", "Download must reference a PDF");
  const portrait = page.locator(".hero-portrait-scene");
  assert.equal(await portrait.count(), 1, "Reference artwork must be displayed");
  assert.equal(await portrait.getAttribute("src"), "assets/hero-portrait-scene.webp");
  assert.equal(await portrait.evaluate(img => img.complete && img.naturalWidth > 0 && img.naturalHeight > 0), true, "Reference hero image must load");
  const realPhoto = await import("node:fs/promises").then(fs => fs.readFile("docs/assets/profile-photo.jpg"));
  assert.ok(realPhoto.subarray(0,3).equals(Uint8Array.from([0xff,0xd8,0xff])), "Profile JPEG must be present");
  const heroArt = await import("node:fs/promises").then(fs => fs.readFile("docs/assets/hero-portrait-scene.webp"));
  assert.equal(heroArt.toString("ascii", 0, 4), "RIFF");
  assert.equal(heroArt.toString("ascii", 8, 12), "WEBP");
  assert.equal(await page.locator("#certifications .credentials-card").count(), 3, "All three uploaded certificate entries must appear");
  assert.equal(await page.locator('a[href="https://coursera.org/verify/PMPDWAF1VI0P"]').count(), 1, "AI For Everyone credential link missing");
  assert.equal(await page.locator('a[href="https://coursera.org/verify/9TAWSCCCEK1R"]').count(), 1, "Prompt Engineering credential link missing");
  assert.equal(await page.getByRole("heading", { name: "Linux Essentials" }).count(), 1);
  assert.equal(await page.locator("#certifications #linux-essentials-credential").count(), 1, "The Linux certificate card must appear in the portfolio Certifications section");
  assert.equal(await page.locator("#linux-essentials-credential .credential-verify-button").count(), 1, "The Linux certificate should have a verification button");
  const buttons = page.locator("#certifications .credentials-card .credential-link");
  assert.equal(await buttons.count(), 3, "Each certificate should have its own verification button");
  const buttonStyles = await buttons.evaluateAll(elements => elements.map(element => {
    const style = getComputedStyle(element);
    return [style.backgroundColor, style.color, style.borderRadius, style.padding, style.minHeight].join("|");
  }));
  assert.ok(buttonStyles.every(style => style === buttonStyles[0]), "All three certificate buttons must use the same styling");
  const linuxVerify = page.locator('#certifications a[href="https://www.netacad.com/recognitions/verify/80d3bb0b-646e-43d7-825f-685e7dd27dbd"]');
  assert.equal(await linuxVerify.count(), 1, "Official QR-encoded Cisco Linux Essentials verification link missing");
  assert.equal(await linuxVerify.getAttribute("target"), "_blank", "Verification should open in a new tab");
  const linuxCardText = await page.locator("#linux-essentials-credential").innerText();
  assert.match(linuxCardText, /Completed the NDG Linux Essentials course through Cisco Networking Academy/);
  assert.doesNotMatch(linuxCardText, /Certificate ID|80d3bb0b|Issued to Maarij Iqbal/, "Do not display certificate ID or extra metadata on the card");
  assert.match(linuxCardText, /October 11, 2026/, "Completion date must be visible");
  assert.match(linuxCardText, /Verify Certificate/, "Verification call-to-action must be visible");
  assert.equal(await page.locator("#linux-essentials-credential .credential-id").count(), 0, "Certificate ID must not be displayed");
  assert.equal(await page.locator('#linux-essentials-credential time[datetime="2026-10-11"]').count(), 1, "Linux Essentials completion date should match the certificate");

  assert.equal(await page.getByRole("heading", { name: "AI For Everyone" }).count(), 1);
  assert.equal(await page.getByRole("heading", { name: "Prompt Engineering for ChatGPT" }).count(), 1);

  await page.getByRole("button", { name: /Web/ }).click();
  assert.equal(await page.locator(".project-card:visible").count(), 2);
  await page.getByRole("button", { name: /All projects/ }).click();
  assert.equal(await page.locator(".project-card:visible").count(), 4);

  // Contact form: accept all valid email domains; only show pop-up after
  // Formspree confirms acceptance. No test sends any real external request.
  const contactForm = page.locator("#contact-form");
  const successDialog = page.locator("#contact-success-dialog");
  assert.equal(await contactForm.count(), 1);
  assert.equal(await contactForm.getAttribute("method"), "POST");
  assert.equal(await contactForm.getAttribute("action"), "https://formspree.io/f/maejjzov");
  assert.equal(await contactForm.locator("#contact-email").getAttribute("type"), "email");
  assert.equal(await contactForm.locator("#contact-email").getAttribute("pattern"), null,
    "Do not restrict accepted sender domains");
  assert.equal(await contactForm.locator('[name="_gotcha"]').count(), 1);
  assert.equal(await contactForm.locator('[name="subject"]').inputValue(),
    "New portfolio contact message");
  for (const field of ["name", "email", "message"]) {
    assert.equal(await contactForm.locator('[name="' + field + '"]').getAttribute("required"), "");
  }
  assert.equal(await successDialog.count(), 1);
  assert.equal(await successDialog.getAttribute("aria-labelledby"), "contact-success-title");
  assert.equal(await page.locator("#contact-success-close").count(), 1);
  assert.equal(await page.locator("#contact-mailto-button").count(), 1);
  assert.equal(await page.locator("#contact .contact-social-linkedin").getAttribute("href"),
    "https://www.linkedin.com/in/maarij-iqbal-6b0426332");

  await contactForm.locator("#contact-submit").click();
  assert.equal(await contactForm.locator("#contact-name").evaluate(el => el.validity.valueMissing), true);
  assert.equal(await successDialog.evaluate(el => el.open), false);

  await page.evaluate(() => {
    window.__contactRequests = [];
    window.fetch = async (url, options) => {
      window.__contactRequests.push({
        url:String(url),
        method:options.method,
        accept:options.headers.Accept,
        data:Object.fromEntries(options.body.entries())
      });
      return {ok:true,status:200,json:async()=>({ok:true,next:"/thanks"})};
    };
  });
  for (const sender of ["visitor@yahoo.com", "friend@outlook.com", "recruiter@example.org", "maarijiqbal40@gmail.com"]) {
    await contactForm.locator("#contact-name").fill("Test Sender");
    await contactForm.locator("#contact-email").fill(sender);
    await contactForm.locator("#contact-message").fill("Hello, this is a safe browser integration test message.");
    await contactForm.locator("#contact-submit").click();
    await page.waitForFunction(() => document.querySelector("#contact-success-dialog")?.open === true);
    assert.match(await successDialog.innerText(), /Message sent successfully!/);
    assert.equal(await contactForm.locator("#contact-name").inputValue(), "", "Reset after success");
    assert.equal(await contactForm.locator("#contact-submit").isEnabled(), true);
    await page.locator("#contact-success-close").click();
    assert.equal(await successDialog.evaluate(el => el.open), false, "Close success pop-up");
    const recorded = await page.evaluate(() => window.__contactRequests);
    assert.equal(recorded.at(-1).url,"https://formspree.io/f/maejjzov");
    assert.equal(recorded.at(-1).method,"POST");
    assert.equal(recorded.at(-1).accept,"application/json");
    assert.equal(recorded.at(-1).data.email,sender, "Form should forward any valid sender address");
    assert.equal(recorded.at(-1).data._gotcha,"");
  }
  assert.equal(await page.evaluate(() => window.__contactRequests.length),4);

  // The submit button should not display a successful pop-up on service error.
  await page.evaluate(() => {
    window.fetch = async () => ({
      ok:false,status:422,json:async()=>({ok:false,errors:[{message:"Service rejected this message"}]})
    });
  });
  await contactForm.locator("#contact-name").fill("Rejected Sender");
  await contactForm.locator("#contact-email").fill("sender@proton.me");
  await contactForm.locator("#contact-message").fill("This text should remain on a provider error.");
  await contactForm.locator("#contact-submit").click();
  await page.waitForFunction(() => document.querySelector("#contact-form-status")?.textContent.includes("Service rejected"));
  assert.equal(await successDialog.evaluate(el => el.open), false, "No false success pop-up");
  assert.equal(await contactForm.locator("#contact-name").inputValue(),"Rejected Sender");
  assert.equal(await contactForm.locator("#contact-form-status")
    .evaluate(el => el.classList.contains("is-error")),true);
  assert.equal(await contactForm.locator("#contact-submit").isEnabled(),true);

  // Even an HTTP 200 must not show success unless the provider says ok=true.
  await page.evaluate(() => {
    window.fetch = async () => ({
      ok:true,status:200,json:async()=>({ok:false,error:"Submission not accepted"})
    });
  });
  await contactForm.locator("#contact-submit").click();
  await page.waitForFunction(() => document.querySelector("#contact-form-status")?.textContent.includes("Submission not accepted"));
  assert.equal(await successDialog.evaluate(el => el.open),false, "Do not show success on API rejection");

  // No real external messages were sent by these browser tests.

  // Fixed dark theme is intentional: it matches the selected design mockup.
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  if (width <= 760) {
    await page.locator("#menu-button").click();
    assert.equal(await page.locator("#menu-button").getAttribute("aria-expanded"), "true");
    await page.locator("#navigation a[href='#projects']").click();
    assert.equal(await page.locator("#menu-button").getAttribute("aria-expanded"), "false");
  }
  const dimensions = await page.evaluate(() => ({ body: document.body.scrollWidth, viewport: document.documentElement.clientWidth }));
  assert.ok(dimensions.body <= dimensions.viewport + 1, label + " has horizontal overflow " + JSON.stringify(dimensions));
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(300); // Give images time to settle for visual QA.
  await page.screenshot({ path: "portfolio-" + label + ".png", fullPage: true });
  await page.close();
  console.log("PASS " + label + ": screenshot-aligned hero, assets, links, project filters, responsive width");
}

try {
  await checkPage("desktop", 1440, 900);
  await checkPage("mobile", 390, 844);
  assert.deepEqual(collected, [], "Browser runtime errors: " + collected.join(" | "));
  console.log("All portfolio browser checks passed.");
} finally {
  await browser.close();
}
