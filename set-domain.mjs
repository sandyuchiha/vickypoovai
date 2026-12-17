// usage: npm run set-domain -- https://your-domain.com
// Replaces the site's current domain (read from public/sitemap.xml) everywhere.
import fs from "node:fs"
const to = (process.argv[2] || "").replace(/\/$/, "")
if (!/^https?:\/\//.test(to)) { console.error("Usage: node set-domain.mjs https://your-domain.com"); process.exit(1) }
const sitemap = fs.readFileSync("public/sitemap.xml", "utf8")
const from = (sitemap.match(/<loc>(https?:\/\/[^/<]+)/) || [])[1]
if (!from) { console.error("Could not read current domain from public/sitemap.xml"); process.exit(1) }
for (const f of ["index.html", "contact/index.html", "robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt"]) {
  const p = "public/" + f
  fs.writeFileSync(p, fs.readFileSync(p, "utf8").split(from).join(to))
  console.log("updated", f)
}
console.log(from, "->", to)
