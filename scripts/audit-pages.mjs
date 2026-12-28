// Run after next build. Optional argument specifies the .next/server/app directory.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
const dir = process.argv[2] || ".next/server/app";
const read = (f) => readFileSync(join(dir, f), "utf8");
const origin = "https://www.ulloa-construction.com";
const urls = Array.from(
  read("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g),
  (m) => m[1],
);
const paths = new Set(urls.map((url) => new URL(url).pathname));
const preview = read("robots.txt.body").includes("Disallow: /\n");
const clean = (s) =>
  s
    .replace(/<[^>]*>/g, " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replace(/\s+/g, " ")
    .trim();
const targetHeadings = {
  "/": "General Contractor & Home Remodeling",
  "/services/kitchen-remodeling": "Kitchen Remodeling",
  "/services/bathroom-remodeling": "Bathroom Remodeling",
  "/services/interior-remodeling": "Full-Home Remodeling",
  "/services/adu-construction": "ADU Construction",
};
const issues = [],
  rows = [],
  schema = {},
  anchors = [];
const flag = (path, why) => issues.push([path, why]);
if (
  [...paths].filter((p) => !p.startsWith("/projects/")).length !== 168 ||
  paths.size !== urls.length
)
  flag("/", "sitemap count");
// Preview studies must pass the same checks before sitemap approval.
if (preview && existsSync(join(dir, "projects"))) {
  for (const file of readdirSync(join(dir, "projects"))) {
    if (file.endsWith(".html")) paths.add("/projects/" + file.slice(0, -5));
  }
}
for (const path of [
  ...paths,
  "/services/bathroom-renovation",
  "/bathroom-remodeling-orange-county",
]) {
  const html = read((path === "/" ? "index" : path.slice(1)) + ".html");
  const main = html
    .split("<main")[1]
    .split("</main>")[0]
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const meta = (n) =>
    html.match(new RegExp('<meta name="' + n + '" content="([^"]*)"'))?.[1] ||
    "";
  const title = clean(html.match(/<title>(.*?)<\/title>/)?.[1] || ""),
    description = clean(meta("description"));
  const headings = [
    ...main.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g),
  ].map((m) => [+m[1], clean(m[2])]);
  const h1 = headings.filter((h) => h[0] === 1);
  if (
    targetHeadings[path] &&
    h1[0]?.[1] !== targetHeadings[path] + " in Orange County, CA"
  )
    flag(path, "primary heading");
  if (
    path.startsWith("/locations/") &&
    !h1[0]?.[1].toLowerCase().includes(path.split("/")[2].replaceAll("-", " "))
  )
    flag(path, "city missing");
  if (h1.length !== 1 || headings[0][0] !== 1) flag(path, "h1");
  if (headings.some(([n], i) => i && n > headings[i - 1][0] + 1))
    flag(path, "heading skip");
  if (!title || !description) flag(path, "metadata");
  const canonical = html.match(/rel="canonical" href="([^"]*)"/)?.[1];
  if (
    canonical !==
    origin +
      (paths.has(path)
        ? path.replace(/^\/$/, "")
        : "/services/bathroom-remodeling")
  )
    flag(path, "canonical");
  if (
    meta("robots").includes("noindex") !==
    (preview || path === "/bathroom-remodeling-orange-county")
  )
    flag(path, "robots");
  if (!meta("google-site-verification") || !html.includes("G-4X4EL9NK05"))
    flag(path, "integration");
  for (const m of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )) {
    const data = JSON.parse(m[1]);
    for (const obj of data["@graph"] || [data]) {
      const type = obj["@type"];
      schema[type] = (schema[type] || 0) + 1;
      if (
        type === "FAQPage" &&
        obj.mainEntity.some((q) => !clean(main).includes(clean(q.name)))
      )
        flag(path, "hidden FAQ");
      if (
        type === "BreadcrumbList" &&
        obj.itemListElement.some(
          (x, i) =>
            x.position !== i + 1 || !x.name || !x.item.startsWith(origin),
        )
      )
        flag(path, "breadcrumb");
    }
  }
  for (const m of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const u = new URL(m[1], origin + path);
    if (
      u.origin === origin &&
      !paths.has(u.pathname) &&
      u.pathname !== "/services/bathroom-renovation" &&
      u.pathname !== "/bathroom-remodeling-orange-county"
    )
      flag(path, "link " + u.pathname);
    if (u.origin === origin && u.hash)
      anchors.push([path, u.pathname, u.hash.slice(1)]);
  }
  for (const m of html.matchAll(/<img\b[^>]*src="([^"]+)"/g)) {
    const u = new URL(m[1], origin),
      src = u.searchParams.get("url") || decodeURIComponent(u.pathname);
    if (
      src.startsWith("/") &&
      !src.startsWith("/_next/") &&
      !existsSync("public" + src)
    )
      flag(path, "image " + src);
  }
  const body = clean(main);
  rows.push({
    path,
    title,
    description,
    h1: h1[0]?.[1],
    canonical,
    words: body.split(" ").length,
    hash: createHash("sha256").update(body).digest("hex"),
  });
}
for (const [from, path, id] of anchors)
  if (
    !read((path === "/" ? "index" : path.slice(1)) + ".html").includes(
      'id="' + id + '"',
    )
  )
    flag(from, "anchor " + path + "#" + id);
const duplicates = {};
for (const key of ["title", "description", "h1", "hash"])
  duplicates[key] = rows
    .filter((r, i) => rows.findIndex((t) => t[key] === r[key]) !== i)
    .map((r) => r.path);
console.log(
  JSON.stringify({ preview, schema, issues, duplicates, rows }, null, 2),
);
if (issues.length) process.exitCode = 1;
