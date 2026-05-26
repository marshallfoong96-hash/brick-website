import { readdirSync, statSync, writeFileSync } from "fs";
import { join, relative, posix } from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const root = join(__dirname, "..");
const require = createRequire(import.meta.url);
const config = require(join(root, "next-sitemap.config.js"));

const siteUrl = config.siteUrl.replace(/\/$/, "");
const exclude = new Set(["thank-you.html"]);
const skipDirs = new Set(["node_modules", ".git", "assets", ".vercel", "scripts"]);

function walkHtml(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (skipDirs.has(name)) continue;
      walkHtml(full, files);
      continue;
    }
    if (name.endsWith(".html") && !exclude.has(name)) {
      files.push(full);
    }
  }
  return files;
}

function toUrl(filePath) {
  const rel = relative(root, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return `${siteUrl}/`;
  return `${siteUrl}/${rel}`;
}

function toLastmod(filePath) {
  return statSync(filePath).mtime.toISOString().split("T")[0];
}

const pages = walkHtml(root).sort((a, b) => toUrl(a).localeCompare(toUrl(b)));

const urls = pages
  .map((file) => {
    const loc = toUrl(file);
    const priority = loc === `${siteUrl}/` ? "1.0" : loc.includes("/blog/") ? "0.6" : "0.8";
    const changefreq = loc === `${siteUrl}/` ? "weekly" : "monthly";
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${toLastmod(file)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

writeFileSync(join(root, "sitemap.xml"), sitemap, "utf8");

if (config.generateRobotsTxt) {
  const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
  writeFileSync(join(root, "robots.txt"), robots, "utf8");
}

console.log(`Sitemap: ${pages.length} URLs -> sitemap.xml`);
if (config.generateRobotsTxt) console.log("robots.txt created");
