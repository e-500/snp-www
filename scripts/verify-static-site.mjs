import { existsSync, readFileSync } from "node:fs";

const requiredFiles = [
  "index.html",
  "robots.txt",
  "sitemap.xml",
  "assets/site.css",
  "docker/Dockerfile",
  "docker/docker-compose.yml",
  "docker/nginx.conf",
];

for (const file of requiredFiles) {
  if (!existsSync(file)) throw new Error(`Missing required site file: ${file}`);
}

const html = readFileSync("index.html", "utf8");
for (const value of [
  'lang="it"',
  'rel="canonical" href="https://snp.chillsharp.dev/"',
  'name="robots"',
  'href="assets/site.css"',
  'id="architettura"',
  'id="routing"',
  'id="sviluppo"',
]) {
  if (!html.includes(value)) throw new Error(`index.html is missing ${value}`);
}

const compose = readFileSync("docker/docker-compose.yml", "utf8");
if (!compose.includes("Host(`snp.chillsharp.dev`)")) {
  throw new Error("Docker Compose is not configured for snp.chillsharp.dev");
}

const sitemap = readFileSync("sitemap.xml", "utf8");
if (!sitemap.includes("https://snp.chillsharp.dev/")) {
  throw new Error("Sitemap is missing the canonical site URL");
}

console.log("Static site and Docker configuration validation passed.");
