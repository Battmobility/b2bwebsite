// ============================================================
// BattMobility B2B — centrale site-configuratie
// ------------------------------------------------------------
// Menu wijzigen, pagina's herordenen, titels of beschrijvingen
// aanpassen? Doe het HIER en voer daarna één commando uit:
//
//   node tools/update-site.mjs
//
// Dat commando herschrijft in elke pagina: de navigatie, de
// footer, de canonical/og-URL's én genereert sitemap.xml.
// De HTML blijft daardoor volledig statisch en leesbaar voor
// zoekmachines en LLM's (geen client-side rendering nodig).
// ============================================================

export const site = {
  name: "BattMobility voor bedrijven",
  shortName: "BattMobility B2B",
  // Vandaag: GitHub Pages. Later te vervangen door https://batt.pro
  // (één regel wijzigen + node tools/update-site.mjs uitvoeren).
  baseUrl: "https://battmobility.github.io/b2bwebsite",
  language: "nl-BE",
  themeColor: "#1943A3",
  baseline: "Efficiency is good. Smart motion is better.",
};

export const organization = {
  name: "BattMobility",
  legalName: "BattMobility",
  vat: "BE 0697.709.023",
  street: "Sint-Jacobsnieuwstraat 32",
  postalCode: "9000",
  city: "Gent",
  country: "BE",
  phone: "+32 9 233 34 44",
  phoneDisplay: "+32 9 233 34 44",
  email: "info@battmobility.be",
  b2cSite: "https://battmobility.be",
  linkedin: "https://www.linkedin.com/company/battmobility",
};

// ---- Hoofdnavigatie -----------------------------------------
// Volgorde wijzigen = regels verplaatsen. Item verbergen = regel
// verwijderen of in comment zetten. Daarna de update-tool draaien.
export const nav = {
  items: [
    { label: "BattForBusiness", file: "battforbusiness.html" },
    { label: "BattPOOL", file: "battpool.html" },
    { label: "Expert Services", file: "expert-services.html" },
    { label: "Cases", file: "cases/index.html" },
    { label: "FAQ", file: "faq.html" },
  ],
  cta: { label: "Car Policy Scan", file: "car-policy-scan.html" },
};

// ---- Footer -------------------------------------------------
export const footerColumns = [
  {
    title: "Oplossingen",
    links: [
      { label: "BattForBusiness", file: "battforbusiness.html" },
      { label: "BattPOOL", file: "battpool.html" },
      { label: "Expert Services", file: "expert-services.html" },
      { label: "Car Policy Scan", file: "car-policy-scan.html" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Cases", file: "cases/index.html" },
      { label: "FAQ", file: "faq.html" },
      { label: "Mobiliteitsbudget", file: "expert-services.html#mobiliteitsbudget" },
      { label: "Particulier rijden?", url: "https://battmobility.be" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Sint-Jacobsnieuwstraat 32, 9000 Gent", url: "https://maps.google.com/?q=Sint-Jacobsnieuwstraat+32+9000+Gent" },
      { label: "+32 9 233 34 44", url: "tel:+3292333444" },
      { label: "info@battmobility.be", url: "mailto:info@battmobility.be" },
    ],
  },
];

export const legalLinks = [
  { label: "Voorwaarden", file: "voorwaarden.html" },
  { label: "Legal & cookies", file: "legal.html" },
];

// ---- Pagina-register ----------------------------------------
// Bepaalt sitemap.xml én welke bestanden de update-tool bewerkt.
// nav:false = pagina zonder standaardnavigatie (bv. de scan-landing).
export const pages = [
  { file: "index.html", priority: "1.0", changefreq: "weekly" },
  { file: "battforbusiness.html", priority: "0.9", changefreq: "monthly" },
  { file: "battpool.html", priority: "0.9", changefreq: "monthly" },
  { file: "expert-services.html", priority: "0.9", changefreq: "monthly" },
  { file: "car-policy-scan.html", priority: "0.9", changefreq: "monthly", nav: false },
  { file: "cases/index.html", priority: "0.8", changefreq: "monthly" },
  { file: "cases/voka-oost-vlaanderen.html", priority: "0.7", changefreq: "yearly" },
  { file: "cases/ntgent.html", priority: "0.7", changefreq: "yearly" },
  { file: "cases/factry.html", priority: "0.7", changefreq: "yearly" },
  { file: "faq.html", priority: "0.8", changefreq: "monthly" },
  { file: "voorwaarden.html", priority: "0.3", changefreq: "yearly" },
  { file: "legal.html", priority: "0.3", changefreq: "yearly" },
  { file: "404.html", priority: null, changefreq: null },
];
