---
name: battmobility-b2b-design-system
description: Apply the BattMobility B2B "Fleet Forward" design system when creating any B2B UI, page, component, ad, presentation or image prompt for BattMobility.pro / batt.pro. ALWAYS use this for BattMobility B2B work (BattForBusiness, BattPOOL, Expert Services, Car Policy Scan, mobiliteitsbudget content). Derived from the B2C design system v05; where B2C rules are not overridden here, they apply unchanged. Trigger on "Fleet Forward", "batt.pro", "B2B website", "1943A3", or any zakelijke BattMobility deliverable.
---

# BattMobility B2B Design System — Fleet Forward (v1, augustus 2026)

Bron: brand book Batt_Mobility_StyleGuide sectie 3.3 (B2B Colours) en 4.1 (Website Example), toegepast bovenop het B2C Design System v05 (juni 2026). **Alles wat hier niet expliciet anders staat, volgt de B2C v05-regels** (Inter, radii 10/20/999, spacing 0/5/20/40/60/80/100, secties 80/40, geen schaduwen behalve de navigatiepil, knoppen met merk-pijl, Phosphor-icons, geen emoji).

## 1. Wat verandert er tegenover B2C

| Aspect | B2C ("Calm Mobility" / Freedom Flow) | B2B ("Fleet Forward") |
|---|---|---|
| Key color | `#4F8459` (groen) | **`#1943A3`** (diep blauw) |
| Accent | Air Flow `#BDE3FF` | **Future Blue `#3D73F0`** |
| Steunkleuren | Soft Grove, Path Clay | **Eco Horizon `#D1E8D1` + Transit Sand `#EACAA4`** (voor datagedreven componenten) |
| Baseline | "Freedom in Motion" | **"Efficiency is good. Smart motion is better."** (blijft Engels) |
| Domein | battmobility.be | **BattMobility.pro / batt.pro** |
| USP-pills | Vrijheid · Zorgeloos · Betaalbaar · Duurzaam | **Intelligent · Premium · Economisch · Duurzaam** |
| Toon | warm, uitnodigend | zakelijk, datagedreven, kalm (zie tone-of-voice skill) |
| Primaire CTA | "Start hier!" | **"Car Policy Scan"** (of werkwoord + resultaat) |

Ongewijzigd: het logo is en blijft **Graphite Drive `#4F4F4F`** op licht, Off White-knockout op donker. Het logo wordt NOOIT blauw, ook niet in B2B-context.

## 2. Fleet Forward kleurpalet

| Token | HEX | Gebruik |
|---|---|---|
| B2B Key Color | `#1943A3` | Primaire acties, actieve states, kop-accenten, blauwe intro-cards |
| B2B Key hover | `#143689` | Hover op primaire knoppen (afgeleid) |
| Future Blue | `#3D73F0` | Scherpe accenten, links-hover, grafiek-highlights |
| Urban Mist | `#D9D9D9` | Borders, dividers, inactieve states (brand book vermeldt ook #D8D8D8; wij hanteren #D9D9D9, consistent met B2C v05) |
| Eco Horizon | `#D1E8D1` | Groene cards, positieve datapunten, checklist-chips |
| Transit Sand | `#EACAA4` | Warme accenten in stats en tabellen, spaarzaam |
| Graphite Drive | `#4F4F4F` | Tekst, logo, footer-achtergrond |
| Off White | `#F6F9FD` | Paginachtergrond, tekst op donker |

Afgeleide tinten (75/50/25, berekend, nog te bevestigen vanuit Figma): B2B Key `#5372BA` / `#8CA1D1` / `#D1DAEE`. Gebruik `#D1DAEE` voor sectielabels-achtergrond en subtiele fills.

### CSS-tokens

```css
:root {
  --b2b-key: #1943A3;      --b2b-key-hover: #143689;
  --b2b-key-75: #5372BA;   --b2b-key-50: #8CA1D1;   --b2b-key-25: #D1DAEE;
  --future-blue: #3D73F0;  --eco-horizon: #D1E8D1;  --transit-sand: #EACAA4;
  --graphite-drive: #4F4F4F; --urban-mist: #D9D9D9; --off-white: #F6F9FD;
  --muted: #9F9F9F;
}
```

### Kleurregels

ALTIJD: Off White als paginaachtergrond; Graphite Drive als tekstkleur; B2B Key voor primaire acties; Eco Horizon voor secundaire acties en positieve accenten; blauw/groen kaartenpaar voor intro-secties (brand book 4.1); Eco Horizon en Transit Sand om cijfers en data leesbaar te maken.

NOOIT: het B2C-groen `#4F8459` op B2B-dragers; puur zwart of puur wit voor grote vlakken; decoratieve gradients (alleen formule-badge SVG's bevatten gradients); meer dan 3 kleuren in één component; het logo herkleuren.

## 3. Componenten (delta's t.o.v. B2C)

- **Knoppen**: zelfde geometrie en merk-pijl als B2C. Varianten: primary = B2B Key op Off White-tekst; secondary = Eco Horizon met Graphite-tekst; dark = Graphite; light = Off White met B2B Key-tekst (voor op blauwe CTA-banden); outline = 1.5px Urban Mist, hover B2B Key.
- **Sectielabel**: B2B Key-tekst op `#D1DAEE`, uppercase 12px, +0.5px tracking, pill.
- **Intro-cards**: het vaste paar uit brand book 4.1: links een blauwe card (B2B Key, Off White-tekst) met de kernclaim, rechts een groene card (Eco Horizon, Graphite-tekst) met de onderbouwing.
- **Stappen**: genummerd 01. / 02. / 03. in B2B Key, naar het "A fleet that flows → in 3 simple steps"-patroon.
- **Statistiektegels**: groot cijfer in B2B Key (50/60, weight 500), label in muted 14px. Accentvarianten: Eco Horizon-tint of Transit Sand-tint als fill.
- **Prijstabellen**: witte tabel, hairline rijen, prijzen in B2B Key weight 500, altijd "excl. btw" erbij.
- **"Goed om te weten"-blok**: warm off-white (`#FDFBF7`) note-card voor juridische en feitelijke kanttekeningen, gescheiden van verkooptekst (KBC-patroon).
- **Formule-badges**: officiële SVG's gebruiken (`_images/formules/BattForBusiness.svg`, `BattPOOL.svg`), nooit zelf hertypen.
- **USP-pills**: Intelligent · Premium · Economisch · Duurzaam, outline-pills met blauwe dot of Phosphor-icoon.
- **Navigatie**: glazen pil (enige schaduw), CTA-knop rechts = Car Policy Scan. Focus-landingspagina's (zoals de scan) krijgen een minimale header zonder menu.
- **Footer**: Graphite, Off White-knockout logo, baseline "Efficiency is good. Smart motion is better."
- **Hero met foto**: donkere leesbaarheids-scrim (geen decoratieve gradient), Off White-tekst, optionele witte stat-card rechtsonder met één echt cijfer.

## 4. Vaste merklijnen

- "Efficiency is good. Smart motion is better." (baseline, blijft Engels, footer + hero)
- "De poolwagen, zonder de poolwagenchaos." (BattPOOL)
- "De wagen is nooit het gesprek, altijd de uitkomst." (Expert Services-positionering)
- Domeinvermelding: BattMobility.pro

## 5. B2B beeldprompt-structuur (Midjourney/beeldgeneratie)

Gebruik ALTIJD deze structuur voor B2B-beelden. De mood is kouder, blauwer en zakelijker dan B2C; personen zijn beslissers (HR, fleet, zaakvoerders) in zakelijk-casual kledij; locaties zijn Belgische kantooromgevingen.

```
[STYLE] Highly photorealistic premium editorial image, contemporary Scandinavian magazine photography.
[PERSON / PEOPLE] {vul in: bv. "A 45 year old Belgian fleet manager", zakelijk-casual, geloofwaardig, geen modellen-look}
[CLOTHING] {vul in: dark navy or graphite tailored knitwear/blazer (#1943A3, #4F4F4F), no logos}
[CAR] {vul in: modern electric SUV or compact EV, clean design}
[CAR COLOR] {vul in: deep blue (#1943A3), graphite (#4F4F4F) or silver-grey (#D9D9D9)}
[CAR ACTION] {vul in: parked and charging / person unlocking with smartphone / fleet lined up}
[LOCATION] {vul in: modern Ghent office campus, white architecture, expansive glass reflecting Airflow (#BDE3FF), minimal green trees (#D1E8D1)}
[TIME / LIGHT] {vul in: bright overcast morning / clean daylight}
[CAMERA POSITION / COMPOSITION] {vul in: weird, unconventional creative editorial angle, medium wide frame, ~15% softly blurred off-white bokeh foreground (#F6F9FD)}
[MOOD] Ultra-bright, high-key Scandinavian editorial photography. Abundant clean natural daylight, luminous exposure, bright whites without clipping, low visual heaviness, soft but clearly defined natural shadows, crisp fresh air, cool-neutral color temperature, low saturation, subtle cold blue tint. Airy, optimistic, minimal, premium, fresh. Palette: deep blue (#1943A3), ice blue (#3D73F0), pale off-white (#F6F9FD), light grey (#D9D9D9), Eco Horizon green (#D1E8D1), Transit Sand (#EACAA4), Graphite Drive (#4F4F4F).
[CAMERA TECH] Shot on Hasselblad X1D, 70mm lens, shallow depth of field, cinematic clarity.
[NEGATIVE CUES] No visible logos, no license plates, no warm golden cast, no heavy contrast, no moody cinematic darkness, no stock-photo smiles.
```

Verschil met B2C: B2B leunt op `#1943A3` als anker in kleding/wagen/omgeving, personen zijn 35-55 en beslisser-achtig, composities rustiger en architecturaler. B2C mag speelser en warmer zijn.

## 6. QA-checklist B2B

- [ ] Key color is `#1943A3`, nergens het B2C-groen op primaire acties
- [ ] Logo in Graphite Drive (of Off White-knockout op donker), nooit blauw
- [ ] Baseline "Efficiency is good. Smart motion is better." aanwezig in de footer
- [ ] Inter, letter-spacing -0.02em, weights 400/500 dominant
- [ ] Radii alleen 10/20/999; spacing alleen 0/5/20/40/60/80/100; secties 80/40
- [ ] Geen schaduwen behalve de navigatiepil; geen decoratieve gradients
- [ ] Elke knop leidt met de merk-pijl die meeschaalt met de tekst
- [ ] Prijzen altijd met "excl. btw"; cijfers echt en verifieerbaar
- [ ] Copy volgt de B2B tone-of-voice skill (je-vorm, vraag-koppen, geen superlatieven)
- [ ] Eén primaire CTA per sectie, meestal richting de Car Policy Scan
