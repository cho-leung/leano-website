// Self-contained review files work from disk and never enable the production form.
import fs from "node:fs";
const html = fs.readFileSync("dist/index.html", "utf8");
if (!html.includes("/__review_only__"))
  throw Error("Review requires a disabled form");
const inline = html
  .replace(
    /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/,
    (_, p) =>
      '<script type="module">' +
      fs.readFileSync("dist" + p, "utf8").replaceAll("</script", "<\\/script") +
      "</script>"
  )
  .replace(
    /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,
    (_, p) => "<style>" + fs.readFileSync("dist" + p, "utf8") + "</style>"
  );
fs.mkdirSync("review", { recursive: true });
for (const design of "ABC")
  fs.writeFileSync(
    "review/" + design + ".html",
    inline.replace("<body>", '<body data-design="' + design + '">')
  );
