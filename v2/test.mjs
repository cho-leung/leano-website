import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import { build } from "vite";
import { content, names } from "./.render/render.js";
const endpoint = fs
  .readFileSync("../script.js", "utf8")
  .match(/https:\/\/script.google.com[^']+/)[0];
const origin = "https://review.invalid";
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const ctx = await browser.newContext({
    serviceWorkers: "block",
    permissions: ["clipboard-read", "clipboard-write"]
  });
  let root = "dist",
    posts = [],
    errors = [];
  // Serve every byte from disk. Never fall through to the network, including redirects.
  await ctx.route("**/*", route => {
    const req = route.request(),
      u = new URL(req.url());
    if (req.method() === "POST") {
      posts.push([req.url(), new URLSearchParams(req.postData())]);
      return route.fulfill({ status: 200, body: "mock" });
    }
    if (u.origin !== origin) return route.abort();
    const path =
      root + u.pathname + (u.pathname.endsWith("/") ? "index.html" : "");
    return fs.existsSync(path) ? route.fulfill({ path }) : route.abort();
  });
  const page = await ctx.newPage();
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => {
    if (m.type() === "error") errors.push(m.text());
  });
  fs.mkdirSync("review", { recursive: true });
  for (const l of Object.keys(names)) {
    const path = l === "en" ? "/" : "/" + l + "/",
      t = content(l);
    const html = fs.readFileSync("dist" + path + "index.html", "utf8");
    for (const s of [
      t.title,
      t.items.quote,
      'hreflang="x-default"',
      "application/ld+json",
      "selected-rfq-work",
      'rel="canonical"'
    ])
      assert(html.includes(s), s);
    for (const d of ["A", "B", "C"]) {
      await page.goto(origin + path + "?lang=" + l + "&design=" + d);
      await page.locator(".site." + d).waitFor();
      assert.equal(await page.locator("html").getAttribute("lang"), t.locale);
      assert(await page.locator("form button").isDisabled());
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({
          width,
          height: width === 1440 ? 960 : 844
        });
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth
          ),
          l + d + width
        );
        if ([390, 1440].includes(width)) {
          // Capture one painted viewport to avoid repeated tiles in tall Chrome screenshots.
          await page.setViewportSize({width,height:await page.evaluate(()=>document.documentElement.scrollHeight)});
          await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
          await page.screenshot({
            path: "review/" + d + "-" + l + "-" + width + ".jpg",
            quality: 84,
            fullPage: false
          });
        }
      }
    }
  }
  console.log("5 static pages, 60 layout checks, 30 captures");
  await page.fill("[name=company]", "Fixture");
  await page.selectOption("select", "zh");
  assert.equal(await page.inputValue("[name=company]"), "Fixture");
  await page.locator("#rfq summary").click();
  await page.locator("#rfq details button").click();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    content("zh").template
  );
  assert.equal(posts.length, 0);
  // Exercise native submission only inside the intercepted context, in a separate build.
  await build({
    define: { "import.meta.env.VITE_RFQ_MODE": JSON.stringify("production") },
    build: { outDir: ".render/mock" }
  });
  root = ".render/mock";
  for (const l of Object.keys(names)) {
    await page.goto(
      origin +
        "/?lang=" +
        l +
        "&utm_campaign=fixture&utm_source=local&controlled_test=1"
    );
    await page.waitForSelector("form button:enabled", { timeout: 4000 });
    assert.equal(await page.locator("form").getAttribute("action"), endpoint);
    assert.equal(
      await page.locator("form").evaluate(f => f.checkValidity()),
      false
    );
    for (const [k, v] of Object.entries({
      company: "Fixture",
      email: "test@example.invalid",
      requirement: "规格 & A+B",
      destination: "Test"
    }))
      await page.fill("[name=" + k + "]", v);
    await Promise.all([
      page.waitForURL(endpoint),
      page.locator("form button").click()
    ]);
    const [url, data] = posts.at(-1);
    assert.equal(url, endpoint);
    assert.deepEqual(
      [...data.keys()].sort(),
      "company email name phone requirement quantity destination deadline additional_requirements language source_page referrer campaign outreach_source submission_type"
        .split(" ")
        .sort()
    );
    for (const [k, v] of Object.entries({
      language: l,
      requirement: "规格 & A+B",
      campaign: "fixture",
      outreach_source: "local",
      submission_type: "controlled_test"
    }))
      assert.equal(data.get(k), v);
  }
  assert.equal(posts.length, 5);
  assert.deepEqual(errors, []);
  console.log(
    "PASS language switch, clipboard, validation, five intercepted POSTs, no browser errors"
  );
} finally {
  await browser.close();
}
