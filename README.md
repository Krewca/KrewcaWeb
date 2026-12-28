# Portfolio Website, Software Showcase & CV | Marek Krejčík

Osobní webová prezentace, profesní portfolio a showcase vybraných softwarových projektů **Bc. Marka Krejčíka**. Hostováno na GitHub Pages s vlastní doménou **krewca.cz**.

---

## Klíčové sekce

- **Executive Overview (`/`, `/en.html`)**: Přehled 8+ let praxe na pomezí exekutivního řízení (COO/CPO), softwarového inženýrství, herního vývoje a esportové produkce s klíčovými metrikami (*8+ let praxe*, *8 000+ odvysílaných hodin*, *30+ offline akcí*, *20+ lidí v přímém vedení*).
- **Software Showcase (`/software/`, `/software/en/`)**: Příběhy projektů, které navrhuji a vyvíjím od první myšlenky až po nasazení (technické detaily a architektura jsou přístupné v rozklikávacím detailu `<details>` u každého projektu):
  1. **SAUNES (`saunes.eu`)** – *V provozu*: mezinárodní digitální domov (EN / DE / FI) pro severskou značku saunových textilií, čajů, kosmetiky a rituálních doplňků.
  2. **Tour De Cards** – *Ve vývoji*: digitální průvodce pro největší sběratelské Pokémon & TCG burzy v ČR (mobilní aplikace pro návštěvníky a stánkaře, webové zázemí pro pořadatele a živý pódiový kvíz).
  3. **Vedanta 108** – *Aktivní vývoj*: moderní provozní zázemí pro vegetariánskou restauraci a rozvoz na Svitavsku (Android pokladna, aplikace pro řidiče rozvozu a backend s přípravou na EET).
- **Profesní cesta**: Přístupný karusel (`scroll-snap`, klávesnicová a dotyková navigace, dynamické markery a polite live region) pokrývající 9 rolí včetně Hitpoint, EksDee, MADFINGER Games, Honeywell, PLAYzone a Riot Games.
- **Tech Stack & Dovednosti**: 4 přehledné kategorie – *Executive & Operations*, *Software & DevOps*, *Product & GameDev* a *Esports & Broadcast Tech*.
- **Vzdělání**: Bakalářské studium na VUT FIT v Brně (včetně odkazu na bakalářskou práci pro automatizované generování živé grafiky) a Gymnázium Jana Blahoslava v Ivančicích.
- **ATS-Optimized PDF Životopis**: Přímé stažení `Marek_Krejcik_CV.pdf` i integrovaný prohlížeč (`CV.html`).

---

## Technologie & modernizace

- **Čisté HTML5, moderní CSS3 (`@layer`) a ES module JS (`script.js`)** – bez těžkých frameworků i bez externích ikonových CDN (veškeré ikony jsou inline SVG).
- **Moderní webové standardy**:
  - Responzivní sticky navigace využívající nativní **Popover API** (s podmíněným polyfillem pro starší prohlížeče).
  - Nativní přístupné `<details>`/`<summary>` rozbalování technických detailů s `::details-content` animací.
  - **Cross-document View Transitions** (`@view-transition`) mezi stránkami jako progresivní vylepšení.
  - Plná podpora `prefers-reduced-motion`, `forced-colors`, `:focus-visible`, skip linku a sémantických landmarků.
  - Přepínání jazyka (CZ ↔ EN) s respektováním manuální volby a cestově uvědomělým GeoIP přesměrováním.
- **SEO & strukturovaná data**: Unikátní `<title>` a meta popisky, `canonical`, `hreflang`, Open Graph metadata a JSON-LD (`Person`, `CollectionPage`).

---

## Struktura repozitáře

```text
.
├── assets/
│   ├── favicon.svg               # Geometrický MK favicon
│   └── images/
│       ├── saunes-preview.webp   # Optimalizovaný náhled webu saunes.eu
│       ├── tourdecards-logo.webp # Oficiální logo Tour De Cards (RGBA WebP)
│       └── vedanta-logo.webp     # Oficiální logo Vedanta 108 (lossless RGBA WebP)
├── software/
│   ├── index.html                # Software Showcase (CZ) — krewca.cz/software/
│   └── en/
│       └── index.html            # Software Showcase (EN) — krewca.cz/software/en/
├── index.html                    # Hlavní portfolio (CZ)
├── en.html                       # Hlavní portfolio (EN)
├── CV.html                       # Online prohlížeč životopisu (PDF)
├── style.css                     # Sdílený moderní design system (@layer)
├── script.js                     # ES modul (navigace, karusel, jazyky, role rotator)
├── Marek_Krejcik_CV.pdf          # PDF životopis optimalizovaný pro ATS
├── Krejcik_EN.pdf                # Kopie PDF životopisu pro zpětnou kompatibilitu
├── CNAME                         # Konfigurace vlastní domény (krewca.cz)
└── README.md                     # Dokumentace repozitáře
```

---

&copy; 2026 Marek Krejčík. Při tvorbě tohoto webu byla použita AI.
