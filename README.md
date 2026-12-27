# Portfolio Website, Software Showcase & CV | Marek Krejčík

Osobní webová prezentace, profesní portfolio a showcase vybraných softwarových projektů **Bc. Marka Krejčíka**. Hostováno na GitHub Pages s vlastní doménou **krewca.cz**.

---

## Klíčové sekce

- **Executive Overview (`/`, `/en.html`)**: Přehled 8+ let praxe na pomezí exekutivního řízení (COO/CPO), softwarového inženýrství, herního vývoje a esportové produkce s klíčovými metrikami (*8+ let praxe*, *8 000+ odvysílaných hodin*, *30+ offline akcí*, *20+ lidí v přímém vedení*).
- **Software Showcase (`/software/`, `/software/en/`)**: Přehled vybraných webů, mobilních aplikací a provozních platforem vznikajících ve spolupráci s moderní AI:
  1. **SAUNES (`saunes.eu`)** – *V produkci · v2*: trojjazyčný produktový web a katalog v čistém PHP 8.1+ & MariaDB bez závislostí s vlastním CMS, anonymními cookieless statistikami, přísným GDPR souhlasem a JSON-LD / GTIN-13 SEO.
  2. **Tour De Cards** – *Ekosystém · v2.2*: TypeScript Turborepo monorepo pro největší sběratelské TCG burzy v ČR (React Native / Expo 53 s MMKV offline-first perzistencí, Next.js 15 administrace se zoomovatelnými plánky hal, real-time pódiový kvíz a PostgreSQL RLS).
  3. **Vedanta 108** – *Fáze 1 · Aktivní vývoj*: nativní Android pokladna (POS) a aplikace pro řidiče rozvozu (Kotlin + Jetpack Compose, Material 3, Room DB / WorkManager, SPAYD QR, ESC/POS tisk) s lehkým PHP 8.2+ / MariaDB REST API a centrálním EET 2.0 (XML-DSig v4).
- **Profesní cesta**: Přístupný karusel (`scroll-snap`, klávesnicová a dotyková navigace, dynamické markery a polite live region) pokrývající 9 rolí včetně Hitpoint, EksDee, MADFINGER Games, Honeywell, PLAYzone a Riot Games.
- **Tech Stack & Dovednosti**: 4 přehledné kategorie – *Executive & Operations*, *Software & DevOps*, *Product & GameDev* a *Esports & Broadcast Tech*.
- **Vzdělání**: Bakalářské studium na VUT FIT v Brně (včetně odkazu na bakalářskou práci pro automatizované generování živé grafiky) a Gymnázium Jana Blahoslava v Ivančicích.
- **ATS-Optimized PDF Životopis**: Přímé stažení `Marek_Krejcik_CV.pdf` i integrovaný prohlížeč (`CV.html`).

---

## Technologie & modernizace

- **Čisté HTML5, moderní CSS3 (`@layer`) a ES module JS (`script.js`)** – bez těžkých frameworků i bez externích ikonových CDN (veškeré ikony jsou inline SVG).
- **Moderní webové standardy**:
  - Responzivní sticky navigace využívající nativní **Popover API** (s podmíněným polyfillem pro starší prohlížeče).
  - **Cross-document View Transitions** (`@view-transition`) mezi stránkami jako progresivní vylepšení.
  - Plná podpora `prefers-reduced-motion`, `forced-colors`, `:focus-visible`, skip linku a sémantických landmarků.
  - Přepínání jazyka (CZ ↔ EN) s respektováním manuální volby a cestově uvědomělým GeoIP přesměrováním.
- **SEO & strukturovaná data**: Unikátní `<title>` a meta popisky, `canonical`, `hreflang`, Open Graph metadata a JSON-LD (`Person`, `CollectionPage`).

---

## Struktura repozitáře

```text
.
├── assets/
│   ├── favicon.svg                  # Geometrický MK favicon
│   └── images/
│       ├── saunes-preview.webp      # Optimalizovaný náhled webu saunes.eu
│       ├── tourdecards-preview.webp # Ilustrační UI vizuál platformy Tour De Cards
│       └── vedanta-preview.webp     # Ilustrační UI vizuál systému Vedanta 108
├── software/
│   ├── index.html                   # Software Showcase (CZ) — krewca.cz/software/
│   └── en/
│       └── index.html               # Software Showcase (EN) — krewca.cz/software/en/
├── index.html                       # Hlavní portfolio (CZ)
├── en.html                          # Hlavní portfolio (EN)
├── CV.html                          # Online prohlížeč životopisu (PDF)
├── style.css                        # Sdílený moderní design system (@layer)
├── script.js                        # ES modul (navigace, karusel, jazyky, role rotator)
├── Marek_Krejcik_CV.pdf             # PDF životopis optimalizovaný pro ATS
├── Krejcik_EN.pdf                   # Kopie PDF životopisu pro zpětnou kompatibilitu
├── CNAME                            # Konfigurace vlastní domény (krewca.cz)
└── README.md                        # Dokumentace repozitáře
```

---

&copy; 2026 Marek Krejčík. Při tvorbě tohoto webu byla použita AI.
