// Verifica paridade entre as três páginas (pt-BR, en, he).
// Uso: node tools/check-i18n.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "docs");
const files = {
  "pt-BR": join(root, "index.html"),
  en: join(root, "en", "index.html"),
  he: join(root, "he", "index.html"),
};

const expectedLang = { "pt-BR": "pt-BR", en: "en", he: "he" };
const expectedDir = { "pt-BR": null, en: null, he: "rtl" };
const expectedCanonical = {
  "pt-BR": "https://mzet97.github.io/mzet97/",
  en: "https://mzet97.github.io/mzet97/en/",
  he: "https://mzet97.github.io/mzet97/he/",
};
const requiredIds = ["sobre", "trilhas", "projetos", "experiencia", "skills", "formacao", "contato"];

const errors = [];
const pages = {};

for (const [key, path] of Object.entries(files)) {
  const html = readFileSync(path, "utf8");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).sort();
  // apenas links de navegação (<a>), para não contar canonical/hreflang
  const external = [...html.matchAll(/<a[^>]+href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]).sort();
  const hreflangs = [...html.matchAll(/<link[^>]+hreflang="([^"]+)"/g)].map((m) => m[1]).sort();
  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/) || [])[1];
  const lang = (html.match(/<html[^>]*\slang="([^"]+)"/) || [])[1];
  const dir = (html.match(/<html[^>]*\sdir="([^"]+)"/) || [])[1] || null;

  pages[key] = {
    ids,
    external,
    lang,
    dir,
    projects: (html.match(/class="card project"/g) || []).length,
    tracks: (html.match(/class="card track"/g) || []).length,
    timeline: (html.match(/<li>\s*<p class="period">/g) || []).length,
    skillGroups: (html.match(/class="skill-group"/g) || []).length,
    phone: /tel:\+?\d/.test(html) || /\b9\d{4}-?\d{4}\b/.test(html),
    email: html.includes("matheus.zeitune.developer@outlook.com"),
  };

  if (lang !== expectedLang[key]) errors.push(`${key}: lang="${lang}" esperado "${expectedLang[key]}"`);
  if (dir !== expectedDir[key]) errors.push(`${key}: dir="${dir}" esperado "${expectedDir[key]}"`);
  if (canonical !== expectedCanonical[key]) {
    errors.push(`${key}: canonical "${canonical}" esperado "${expectedCanonical[key]}"`);
  }
  for (const id of requiredIds) {
    if (!ids.includes(id)) errors.push(`${key}: seção #${id} ausente`);
  }
  if (pages[key].phone) errors.push(`${key}: telefone encontrado na página`);
  if (!pages[key].email) errors.push(`${key}: e-mail de contato ausente`);
  const alternates = ["en", "he", "pt-BR", "x-default"];
  if (JSON.stringify(hreflangs) !== JSON.stringify(alternates)) {
    errors.push(`${key}: hreflang esperado ${alternates.join(", ")}, encontrado ${hreflangs.join(", ")}`);
  }
}

const base = pages["pt-BR"];
for (const [key, page] of Object.entries(pages)) {
  if (key === "pt-BR") continue;
  for (const field of ["ids", "external", "projects", "tracks", "timeline", "skillGroups"]) {
    const a = JSON.stringify(base[field]);
    const b = JSON.stringify(page[field]);
    if (a !== b) errors.push(`${key}: diferença em "${field}" em relação a pt-BR`);
  }
}

if (errors.length) {
  console.error("Falhas de paridade:\n- " + errors.join("\n- "));
  process.exit(1);
}

console.log("OK: as três páginas estão em paridade (ids, links, cards, seções e idiomas).");
