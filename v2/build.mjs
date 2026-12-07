import { build } from "vite";
import fs from "node:fs";
await build();
await build({
  build: { ssr: "src/render.tsx", outDir: ".render", emptyOutDir: true }
});
const { render, names, content, brand } = await import("./.render/render.js");
const template = fs.readFileSync("dist/index.html", "utf8");
const keys = Object.keys(names),
  path = l => (l === "en" ? "" : l + "/"),
  url = l => brand.origin + path(l);
const links =
  keys
    .map(
      l =>
        `<link rel="alternate" hreflang="${content(l).locale}" href="${url(
          l
        )}">`
    )
    .join("") +
  `<link rel="alternate" hreflang="x-default" href="${url("en")}">`;
for (const l of keys) {
  const t = content(l),
    schema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: brand.name,
      url: url(l),
      description: t.lead,
      inLanguage: t.locale
    };
  const html = template
    .replace('lang="en"', `lang="${t.locale}"`)
    .replace(
      'content=""',
      `content="${t.lead.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}"`
    )
    .replace(
      "<title>Leano</title>",
      `<title>${brand.name} — ${
        t.label
      }</title><link rel="canonical" href="${url(
        l
      )}">${links}<script type="application/ld+json">${JSON.stringify(
        schema
      ).replaceAll("<", "\\u003c")}</script>`
    )
    .replace(
      '<div id="root"></div>',
      () => `<div id="root" data-lang="${l}">${render(l)}</div>`
    );
  fs.mkdirSync("dist/" + path(l), { recursive: true });
  fs.writeFileSync("dist/" + path(l) + "index.html", html);
}
for (const f of [
  "robots.txt",
  "CNAME",
  ".nojekyll",
  "google14279477a9153202.html"
])
  fs.copyFileSync("../" + f, "dist/" + f);
fs.writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    keys.map(l => "<url><loc>" + url(l) + "</loc></url>").join("") +
    "</urlset>"
);
