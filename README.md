# BattMobility B2B website

Statische, razendsnelle B2B-site voor BattMobility (batt.pro in wording), gebouwd in pure HTML + CSS + JS volgens het Fleet Forward design system. Live op **https://battmobility.github.io/b2bwebsite/**.

## Structuur

```
index.html                  Home
battforbusiness.html        BattForBusiness
battpool.html               BattPOOL (met prijzen)
expert-services.html        Expert Services (mobiliteitsbudget & wetgevend kader)
car-policy-scan.html        Car Policy Scan landing (primaire CTA, minimale navigatie)
cases/                      Cases-overzicht + VOKA, NTGent, Factry
faq.html                    FAQ (native accordions + FAQPage JSON-LD)
voorwaarden.html            Terms & Conditions (linkt naar actuele AV)
legal.html                  Legal & cookies
404.html                    Foutpagina (absolute paden, werkt op elke diepte)

style.css                   Volledige Fleet Forward stylesheet (design tokens bovenaan)
script.js                   Klein: mobiel menu, jaartal, scan-formulier (mailto)
site.config.js              ★ Centrale config: menu, footer, pagina's, baseUrl
tools/update-site.mjs       ★ Herschrijft nav/footer/canonicals + sitemap.xml

llms.txt                    AI-leesbare samenvatting (llmstxt.org-formaat)
sitemap.xml                 Gegenereerd door de update-tool
robots.txt                  Alles toegestaan, incl. AI-crawlers

_images/                    logo/, formules/, cases/, ui/
_videos/                    (klaar voor de case-video's van draaidag 1)
docs/skills/                B2B design system + tone of voice (skill-formaat)
```

## Menu of structuur wijzigen

1. Open `site.config.js` en verplaats, hernoem of verwijder regels in `nav.items`, `footerColumns` of `pages`.
2. Voer uit:

```bash
node tools/update-site.mjs
```

Klaar. De tool herschrijft de navigatie en footer in álle pagina's (statisch, dus perfect leesbaar voor zoekmachines en LLM's), stempelt canonical/og-URL's en genereert sitemap.xml opnieuw.

## Pagina toevoegen

1. Kopieer een bestaande pagina als vertrekpunt (bv. `faq.html`).
2. Pas `<title>`, `<meta name="description">` en de JSON-LD aan.
3. Registreer het bestand in `site.config.js` onder `pages` (en eventueel in `nav.items`).
4. `node tools/update-site.mjs`

## Publiceren

Push naar `main`. GitHub Pages bouwt automatisch binnen enkele minuten.

```bash
git add -A && git commit -m "..." && git push
```

## Verhuizen naar batt.pro (later)

1. Zet `baseUrl` in `site.config.js` op `https://batt.pro`.
2. `node tools/update-site.mjs` (canonicals + sitemap volgen automatisch).
3. Vervang de resterende absolute URL's: `grep -rl "battmobility.github.io/b2bwebsite" --include="*.html" . | xargs sed -i '' 's|https://battmobility.github.io/b2bwebsite|https://batt.pro|g'` (og:image, JSON-LD en 404-paden).
4. CNAME-bestand toevoegen + DNS instellen, en de **redirect-kaart** van de oude WordPress-URL's (NL/EN/FR) uitvoeren zoals beschreven in het marketingplan.

## Roadmap (uit het marketingplan)

- [ ] Tracking-fundering: GTM, Meta Pixel + CAPI, LinkedIn Insight, HubSpot + consent mode (september, vóór advertenties)
- [ ] Scan-formulier vervangen door HubSpot-formulier (velden medewerkers/wagens schrijven door naar bedrijf)
- [ ] Redirect-kaart oude battmobility.pro URL's (NL/EN/FR) vóór de domeinwissel
- [ ] Inter zelf hosten (nu via Google Fonts, zie legal.html)
- [ ] Foto van Lise op de scan-pagina + case-video's uit draaidag 1 in `_videos/`
- [ ] ROI-calculator als tweede conversiestap
- [ ] Eventueel CMS: [Decap CMS](https://decapcms.org) is de logische keuze voor deze stack (git-based, gratis, geen server; teamleden bewerken pagina's via een webinterface en elke wijziging wordt een commit)

## Design system & tone of voice

- `docs/skills/battmobility-b2b-design-system/SKILL.md`: Fleet Forward kleuren, componenten en de beeldprompt-structuur
- `docs/skills/battmobility-b2b-tone-of-voice/SKILL.md`: schrijfregels (je-vorm, vraag-koppen, cijfers excl. btw, geen superlatieven)

Beide zijn ook geïnstalleerd als Claude-skills, zodat elke volgende sessie ze automatisch toepast.
