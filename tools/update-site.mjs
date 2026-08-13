#!/usr/bin/env node
// ============================================================
// BattMobility B2B — site-updater
// ------------------------------------------------------------
// Gebruik:  node tools/update-site.mjs
//
// Leest site.config.js en herschrijft in elke geregistreerde
// pagina:
//   1. de navigatie   tussen <!-- NAV:START -->    en <!-- NAV:END -->
//   2. de footer      tussen <!-- FOOTER:START --> en <!-- FOOTER:END -->
//   3. canonical + og:url (absolute URL's op basis van baseUrl)
// en genereert daarna sitemap.xml.
//
// Zo blijft alle HTML statisch (SEO- en LLM-leesbaar) terwijl
// de structuur op één plek beheerd wordt.
// ============================================================

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { site, organization, nav, footerColumns, legalLinks, pages } = await import(
  pathToFileURL(join(root, "site.config.js")).href
);

const ARROW =
  '<svg class="btn-arrow" viewBox="0 0 14 13" aria-hidden="true"><path fill="currentColor" d="M6.95455 12.4006L5.63778 11.0966L9.58168 7.1527H0V5.24787H9.58168L5.63778 1.31037L6.95455 0L13.1548 6.20028L6.95455 12.4006Z"/></svg>';

// Diepte-prefix: cases/factry.html → "../"
const prefixFor = (file) => "../".repeat(file.split("/").length - 1);

const hrefFor = (link, prefix) =>
  link.url ? link.url : prefix + link.file;

function navHtml(currentFile) {
  const p = prefixFor(currentFile);
  const items = nav.items
    .map((item) => {
      const current = item.file === currentFile ? ' aria-current="page"' : "";
      return `        <li><a href="${p}${item.file}"${current}>${item.label}</a></li>`;
    })
    .join("\n");
  return `
  <header class="site-header">
    <nav class="nav-pill" aria-label="Hoofdnavigatie">
      <a class="nav-logo" href="${p}index.html" aria-label="BattMobility home">
        <img src="${p}_images/logo/battmobility_primair.svg" alt="BattMobility" width="122" height="38">
      </a>
      <ul id="nav-menu" class="nav-menu">
${items}
        <li class="nav-menu-cta"><a class="btn btn-primary btn-compact" href="${p}${nav.cta.file}">${ARROW}${nav.cta.label}</a></li>
      </ul>
      <a class="btn btn-primary btn-compact nav-cta" href="${p}${nav.cta.file}">${ARROW}${nav.cta.label}</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Menu openen"><span></span><span></span></button>
    </nav>
  </header>
`;
}

function footerHtml(currentFile) {
  const p = prefixFor(currentFile);
  const cols = footerColumns
    .map(
      (col) => `      <div class="footer-col">
        <h2 class="footer-title">${col.title}</h2>
        <ul>
${col.links.map((l) => `          <li><a href="${hrefFor(l, p)}">${l.label}</a></li>`).join("\n")}
        </ul>
      </div>`
    )
    .join("\n");
  const legal = legalLinks
    .map((l) => `        <a href="${hrefFor(l, p)}">${l.label}</a>`)
    .join("\n");
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col footer-brand">
          <img src="${p}_images/logo/battmobility_negatief.svg" alt="BattMobility" width="146" height="46" loading="lazy">
          <p class="footer-baseline">${site.baseline}</p>
          <p class="footer-meta">Elektrische bedrijfsmobiliteit uit Gent.<br>Poolwagens, flexibele lease en advies over het mobiliteitsbudget.</p>
        </div>
${cols}
      </div>
      <div class="footer-legal">
        <p>&copy; <span data-year>2026</span> ${organization.name} &middot; BTW ${organization.vat}</p>
        <div class="footer-legal-links">
${legal}
        </div>
      </div>
    </div>
  </footer>
`;
}

function stampHead(html, file) {
  const url = `${site.baseUrl}/${file === "index.html" ? "" : file}`;
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${url}">`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${url}">`
  );
  return html;
}

function replaceBlock(html, name, replacement) {
  const re = new RegExp(`<!-- ${name}:START -->[\\s\\S]*?<!-- ${name}:END -->`);
  if (!re.test(html)) return { html, replaced: false };
  return {
    html: html.replace(re, `<!-- ${name}:START -->${replacement}<!-- ${name}:END -->`),
    replaced: true,
  };
}

let touched = 0;
for (const page of pages) {
  const path = join(root, page.file);
  if (!existsSync(path)) {
    console.warn(`  ! overslaan (bestaat niet): ${page.file}`);
    continue;
  }
  let html = readFileSync(path, "utf8");
  const parts = [];
  if (page.nav !== false) {
    const navResult = replaceBlock(html, "NAV", navHtml(page.file));
    html = navResult.html;
    if (navResult.replaced) parts.push("nav");
  }
  const footResult = replaceBlock(html, "FOOTER", footerHtml(page.file));
  html = footResult.html;
  if (footResult.replaced) parts.push("footer");
  html = stampHead(html, page.file);
  parts.push("head");
  writeFileSync(path, html);
  touched++;
  console.log(`  ✓ ${page.file} (${parts.join(", ")})`);
}

// ---- sitemap.xml --------------------------------------------
const today = new Date().toISOString().slice(0, 10);
const urls = pages
  .filter((p) => p.priority)
  .map((p) => {
    const loc = `${site.baseUrl}/${p.file === "index.html" ? "" : p.file}`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`;
  })
  .join("\n");
writeFileSync(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log(`  ✓ sitemap.xml`);
console.log(`Klaar: ${touched} pagina's bijgewerkt.`);
