# Sisi Personal Website — Project Context (主站)

> Last updated: 2026-12-07 (session 92)
> Stack: Astro 6 + Tailwind CSS 4 (static output)
> Repo: `Bysisi-Z/basis-z.github.io` (local: `~/Desktop/basis-z.github.io`)
> Live: [si-lens.me](https://si-lens.me) · Preview: basis-z-github-io.pages.dev
> Deploy: Cloudflare Pages (auto-deploy on push to `main`) — GitHub Pages disabled s83
> Build cmd: `npm run build` → output dir `dist`
>
> **Sister site (副站):** `2SIMBO.com` — industry analysis · Repo: `Bysisi-Z/2simbo-nsfg` · Local: `~/Desktop/2simbo-nsfg` · Context: `~/Desktop/2simbo-nsfg/CONTEXT.md`

## Quick Read Order

| File | When to read |
|---|---|
| `CONTEXT.md` (this file) | Every session — architecture, rules, pending |
| `CONTEXT_HOMEPAGE.md` | Working on `/` or `#homeMobile` |
| `CONTEXT_RESEARCH.md` | Working on `/research`, NSFG, MEPS, or OGN analysis |
| `CONTEXT_CHINA_BIOSIMILAR_GLOBAL.md` + `CHINA_BIOSIMILAR_ARTICLE_DEMO.html` | First piece of the "中企出海" series (biosimilars) — framework stage. **Local only, deliberately not committed** (draft; the repo is on GitHub) |
| `CONTEXT_CHINA_PHARMA_GLOBAL.md` | Continuing the China pharma "出海" Industry Analysis piece (framework discussion stage, not yet written) |
| `CONTEXT_S2_CAPITAL.md` | Working on `/capital` (S² Capital): data model, trade ledger, live prices, benchmarks, design rules |
| `CODEX_WRITING.md` | Taking over Wandering from Codex |
| `HANDOFF_CLAUDE.md` | Security questions, deploy config, open decisions |

---

## 1. Design System

### Colors — Rose Pink scheme (all inner pages)

**Homepage** keeps its own dual palette (night = purple, day = sage green — inline in `index.astro`, unaffected by global tokens). → See `CONTEXT_HOMEPAGE.md`.

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#FAFAF8` | Page background (warm white) |
| `--ink` | `#1A1A1A` | Primary text |
| `--rose` / `--accent` | `#A97EC2` | Main accent (warm pink-purple H≈288°) |
| `--rose-light` | `#e8c4d4` | Light tint for cards / highlights |
| `--stone` | `#847B7B` | Secondary text, metadata |
| `--rule` | `#E2DEDB` | Borders, dividers — **never as text color** |

**Color history:** Sessions 45–55 used purple `#A97EC2` / bg `#F6F3FC` for inner pages. Session 56 reverted to rose pink. Multi-module color scheme tried and abandoned same session.

### Typography

| Role | Font | Weight |
|---|---|---|
| Display / Hero titles | Cormorant Garamond | 300 italic |
| Article body | Cormorant Garamond | 300–400 |
| UI labels, body small | Inter | 200–400 (600 for section labels) |
| Homepage Si logo | Great Vibes | 400 italic |
| Writing essays (Chinese) | Ma Shan Zheng | 400 |

### Spacing & Layout

- Standard content max-width: 960px · Photography: 1040px · Explorers: 1600px
- Responsive padding: `clamp(20px, 6vw, 80px)`
- Card border-radius: 14px · Divider: `1px solid var(--rule)`

---

## 2. Site Architecture

```
src/
├── layouts/BaseLayout.astro       # html shell, Nav + Footer; props: hideNav, hideFooter
├── components/
│   ├── Nav.astro                  # Sticky top nav, 2-row mobile ≤1024px (s85, was ≤640px)
│   ├── Footer.astro               # Si sig + © year; hideFooter prop added s57
│   ├── ArticleHero.astro          # Portrait (split 42/58) / Landscape (full-width) hero
│   ├── Comments.astro             # Cusdis embed
│   └── Watermark.astro            # Photo watermark overlay
├── pages/
│   ├── index.astro                # Homepage — desktop day/night + mobile lock screen
│   ├── explorer.astro             # World Explorer profile ✅
│   ├── trails.astro               # Trails — Leaflet map ✅
│   ├── career/index.astro         # Journey — dual timeline ✅
│   ├── research/index.astro       # Decoding — two-column gateway ✅
│   ├── research/industry.astro    # Industry Analysis series index ✅
│   ├── research/data.astro        # NSFG explorer ✅
│   ├── research/meps-overview.astro # MEPS Survey Overview — Panel/Round explainer ✅ (s84)
│   ├── research/meps.astro        # MEPS explorer ✅
│   ├── research/meps-expenditure.astro # MEPS expenditure by payer ✅
│   ├── research/meps-drugs.astro  # Drug Payer & Channel Explorer ✅ (s84)
│   ├── photography/index.astro    # Nature — square photo wall + album filter ✅ (s88)
│   ├── photography/album/[slug].astro # Nature album page ✅ (s88)
│   ├── photography/[slug].astro   # Hiking guide article template ✅
│   ├── writing/index.astro        # Wandering — post list (Codex) ✅
│   ├── moments/index.astro        # Moments ✅
│   ├── capital/index.astro        # S² Capital — virtual investment firm 🟡 (s87)
│   ├── capital/team.astro         # S² Capital — Meet our team (placeholder)
│   └── cv.astro                   # CV ✅
└── styles/global.css              # Design tokens, shared utilities

functions/_middleware.js           # Cloudflare Pages auth (cookie jauthv2 + KV)
public/                            # Static assets + standalone HTML analysis pages
```

---

## 3. Navigation

| # | Route | Nav Label | Auth |
|---|---|---|---|
| 01 | `/career` | Journey | 🔒 passcode |
| 02 | `/research` | Decoding | public |
| 03 | `/photography` | Nature | public |
| 04 | `/moments` | Moments | public |
| 05 | `/writing` | Wandering | public |
| 06 | `/capital` | S² Capital | public |

Protected routes also: `/explorer` (🔒), `/cv` (🔒).

---

## Session 92 summary (2026-12-07)
- **Wandering:** preface first sentence → "我长期保持着写作的习惯" / "I have long kept up a habit of writing".
- **MEPS (user said yes to all 3 open points):** 2023 AHRQ value labels backfilled; HRT page now 2020–2024 (+ classification fixes); overview page moved to 2024 (HC-256), every number re-checked against h256doc. Details → `CONTEXT_RESEARCH.md` "s92 follow-ups".
- **Paused:** plain-language descriptions for all MEPS explorer variables (see Pending → Medium).
- **`/corridor-notes` (s92, owner-only):** KV-gated private page listed under Industry Research Series 01. Page HTML and passcode live only in Cloudflare KV (`page:corridor-notes`, `gate:corridor-notes:<code>` in the JOURNEY_AUTH namespace) — nothing in this public repo. Served by `gatedKvPage()` in `functions/_middleware.js` (cookie `cnv1`, path-scoped, `no-store`, `noindex`). To update: PUT new HTML to the `page:corridor-notes` KV key. Never add its content or code to the repo.

## Session 91 summary (2026-11-25)
- **Nature:** Engadin +2 (Val Roseg); Rigi +6; Caumasee −3; Matterhorn −8 (incl. old cover DSC08211 → new cover DSC08221, `coverPosition 50% 40%`; `/trails` marker thumbnail updated too).
- **Nature lightbox (`GalleryLightbox.astro`):** carousel — 3 slots (prev | current | next) on one `.lb-track`, 32px gap; swipe drags the whole track so the neighbour photo is already beside the current one (no blank gap — user complaint), release > 50px slides it in, otherwise snaps back; slots rotate after the slide lands. Drag-down to close follows the finger. **No fade** anywhere (user). Buttons/arrow keys slide the same way; wraps last ↔ first. Reduced-motion → instant switch.
- **Webcams (s91):** `webcam` field per album in `gallery.json` (16 albums; none for Frick, Fasnacht). Shown as a "● Live webcam ↗" pill under the album hero meta, a "Live webcams →" link in the `/photography` header (under "Nature never judges."), and a footer card on every album page → new list page **`/photography/webcams`** (`src/pages/photography/webcams.astro`: cover thumb → album, name → webcam, place, host ↗). All links are official tourism / railway pages (or their Roundshot cams), each opened and checked 2026-12-01: stoos.ch, oeschinensee.ch, luzern.com (Kapellbrücke), ebenalp.roundshot.com (Seealpsee), rigi.ch, engelberg.ch, matterhornparadise.ch, laax.roundshot.com/caumasee, lugano.roundshot.com (Gandria — no Gandria-specific cam), bled.si, saentis.roundshot.com (Schäfler — no Schäfler-specific cam), jungfrauregion.swiss, haslital.swiss, ascona-locarno.roundshot.com/verzasca, ticino.ch/en/webcam/bellinzona, pontresina.ch (Engadin, has Val Roseg cams).
- **Filter sidebar fit (s91):** on laptops the sticky sidebar was taller than the screen, so the bottom (Trails map, webcams) was unreachable. Now `.gal-filter` max-height = 100vh − 108px, the album `<ul>` scrolls inside it (thin scrollbar), and the album info + `.gf-links` (Trails map →, Live webcams →) stay pinned at the bottom; ≤820px tall screens use tighter spacing. Phones unchanged (static, links in one row). Checked 1280×720 and 1440×900: all links visible. Line icons (inline SVG, `currentColor` so they follow light/dark): folded map before "Trails map", video camera with a small red "live" dot before "Live webcams" (sidebar, `/photography` header, album hero pill); tilt slightly on hover.
- **Homepage:** hidden knitting button → `/yarn` (placeholder, noindex, out of Pagefind); 2-line tagline; content lifted off the bottom; tablet/phone fixes via container queries; night strip reworked (hidden lamp, lamp lights whole room, cats 80 % on the bottom edge, lamp 130 %, small cat yellow-green eyes). Details → `CONTEXT_HOMEPAGE.md`.
- **Knitting easter egg — REMOVED 2026-12-04 (user: no time to knit for now):** homepage icon, `/yarn` page and `knit-mark.png` deleted; `/yarn` → `/` 301 in `public/_redirects`. Original idea: user decided on an easter-egg entry (not in nav/homepage modules). `/yarn` waits for the user's knitting photos + notes.
- **Cleanup** done (see Pending → Low priority).

---

## 4. Page Status

### Homepage (`/`) ✅
Three-column desktop (photo | glass | strip), day/night by clock, `?preview=day/night` override. **s91:** night strip — unlit lamp hidden until the flashlight finds it, lamp on lights the whole room, cats 80 % on the bottom edge, lamp 130 %; hidden knitting button → `/yarn` easter egg, 2-line tagline, responsive fixes — see `CONTEXT_HOMEPAGE.md`. **s89–90:** QR share card redesigned — landscape homepage-style card on tablets/desktops, portrait postcard on phones (≤600px). Full details → `CONTEXT_HOMEPAGE.md`.

### World Explorer (`/explorer`) ✅ — 🔒 passcode
Hero split (photo | intro text) + bento grid. **s86 rework** (all in `src/pages/explorer.astro`):
- **Removed:** "Geographic Migration" D3 world map (and its CDN d3/topojson/world-atlas loads + dead `.city-trail` CSS), "On the Shelf" books module, bottom "fun fact" (martial arts) line.
- **Intro copy rewritten by user** (s86): Yunnan → "Nature is my best friend." → **Nature never judges.** + trio (respects you / calls for the bravest heart and brutal honesty / shares breathtaking beauty) → "self-honesty over sugarcoating" → blue **ONTP** → "I gain energy outdoors…" → curiosity → "This website is simply a collection of…". Copy keeps the author's non-native voice deliberately — only fix clear errors, don't polish.
- **Bento order now (s91):** "Come hiking with me" CTA → `/photography`, button "Explore the nature →" (s91; was → `/trails`) (inside `.bento`, `grid-column: 1 / -1`) → A Life in Sound (full width) → The Bosses at Home (cats). Intro line reads **O**(outdoor)**NTP** (`.ontp-note`: smaller, weight 400).
- **A Life in Sound:** grid text (5fr) | pipa photos (6fr), vertically centered. Instrument strip (4 illustrations 竖笛/单簧管/葫芦笙/琵琶) removed s91 at the user's request — `public/images/instr-*.png` kept, now unused. `.pipa-photos` grid columns `400fr 450fr` = the two photos' aspect ratios so they render at equal height. Pipa photos are only 600px tall natively — can't be enlarged further without blur. Text 17–20px, weight 400, no bold/colored quote.
- **Cats:** alternating rows — Leilei photo|text, Xiao Mi Zha text|photo (`.cat-card--reverse`), photo 2fr : text 3fr, 4:3 crop; story text 17–20px.
- **Responsive:** 821–1180px hero uses 2fr/3fr columns (fixed 520px photo squeezed text to ~330px on iPad landscape); ≤820 stacked hero photo capped at 560px tall; ≤1100 music stacks (photos max 560px, centered); ≤900 all bento cards full width; ≤680 cats stack photo-on-top and hike CTA image uses `object-fit: cover` to fill its 340px box. Verified 375–1440px, no horizontal overflow.
- **Dev gotcha:** Astro dev server sometimes serves stale scoped CSS after edits to this file — restart `npm run dev` if a new rule doesn't apply.

### Journey (`/career`) ✅ — 🔒 passcode
Dual timeline: left = Life & Adventures (rose), right = Career & Education (stone). CTAs in column headers → `/explorer` and `/cv`. WeChat QR button in header. Timeline cards link to `#` (detail pages not built). Easter eggs: stork, bamboo, skyline, Alps, confetti, vines, cat photos.

### Decoding (`/research`) ✅
Two-column gateway: Industry Analysis (left) → `/research/industry`; Play with the Data (right) → 2 raw-data explorer cards only (NSFG, MEPS — the MEPS card now points to `/research/meps-overview`, not straight to the explorer). Deep-dive report pages — incl. new **Drug Payer & Channel Explorer** (`/research/meps-drugs`, s84: search/multi-select across 532 HC-248A drugs, payer + pharmacy channel + dosage-form split, bilingual therapeutic class filter) — live one level down via each explorer's "See all individual reports →" button, not as gateway cards.

**New this session (s84): `/research/meps-overview`** — bilingual (EN/ZH) Panel/Round design explainer, inserted
between Decoding and the MEPS explorer (explorer's back-crumb now points here). Covers what MEPS is, the two-panel
overlapping design (with a timeline diagram), data collection method, and AHRQ's exact household→RU→person sample
funnel (Table 19) — all cited to AHRQ's own `h251doc.pdf`. Also added a raw/recode/computed classification +
filter to the MEPS explorer itself, sourced from AHRQ's official Variable-Source Crosswalk. Full details →
`CONTEXT_RESEARCH.md`.

### Nature (`/photography`) ✅ photo gallery (s88, live 2026-10-16)
**Renamed (user, s88):** section/nav/homepage label is **"Nature"** (was "Nature Never Judges"); page h1 "Nature", subtitle "Nature never judges." (replaced "Trails walked, peaks reached, silences found."). Explorer's prose line "Nature never judges." is the user's own copy — leave it.
**Direction change (user, 2026-10-16):** no more travel-writing — the section becomes a photo gallery with optional short captions. Two colour themes in `src/styles/gallery.css`, switched by `"theme": "light" | "dark" | "auto"` at the top of `src/data/gallery.json` — **currently `auto`** (user, s88): same rule as the homepage, visitor's clock 06:00–18:00 → light, else dark, `?preview=day|night` overrides; done by the inline `src/components/GalleryThemeScript.astro` placed first inside `.gal` so there is no flash (pages set `.gal[data-theme]`; nav/footer/lightbox follow). **light** (current, white like jimmychin.com): `#FFF` bg, ink `#141414`, nav pill black. **dark**: `#0C0C0B` bg, ivory `#ECE8E1`. Album hero text stays light in both (it sits on the photo). Cormorant light titles, Inter caps meta.
- **Data:** `src/data/gallery.json` — per album `slug, folder, title, place, date, intro (optional), cover, guide (old article link), photos[{file, caption}]` in display order. Image sizes in `src/data/gallery-manifest.json`; both joined in `src/lib/gallery.mjs`.
- **Albums (15):** … · **Rosenlaui** (s88: 6 iPhone HEICs IMG_6685/6707/6725/6736/6741/6790 + IMG_6854.JPG from ~/Downloads (the user pasted 6854 without a path; found it by its 2025-09-06 date), all portrait; cover `rosenlaui-hike.jpg` = the explorer page's "Come hiking with me" photo (`public/images/hike-invite.jpg`, same meadow, user's choice; no EXIF date so it is listed first); place "Bernese Oberland, Switzerland"; map star 46.714, 8.183 from de.wikipedia — en.wikipedia has no coordinates) · · **Mürren & Lauterbrunnen** (s88: 8 iPhone HEICs IMG_5883…5917 from ~/Downloads, 2025-05-11 — first 4 in Mürren (~1640 m), last 4 in the Lauterbrunnen valley (~800 m) per the photos' GPS; cover IMG_5890, the only landscape; place "Bernese Oberland, Switzerland"; one map star at Lauterbrunnen 46.595, 7.907 from en.wikipedia — Mürren is too close for a second star) · **Schäfler** (s88: 13 iPhone HEICs IMG_4181…4379 from ~/Downloads, 2024-08-15/16 — evening + sunrise on the Alpstein ridge; `IMG_4348 2.HEIC` saved as IMG_4348.jpg; cover IMG_4348 (sunset over the ridge); title spelled "Schäfler" (user typed schaefler); place "Appenzell, Switzerland"; map star 47.276, 9.391 from de.wikipedia, matches the photos' own GPS). Earlier entry: Stoos Ridge · Oeschinensee · Lucerne · **Seealpsee** · **Rigi** · **Engelberg & Titlis** · **Luzerner Fasnacht** · **Matterhorn · Fluhalp** · **Caumasee** · **Gandria** · **Frick · Cherry Blossoms** · **Lake Bled** (s88, first album outside Switzerland: 6 iPhone HEICs IMG_6309/6317/6333/6353/6354/6370 (2025-07-31 – 08-01) + one older JPG from ~/Downloads renamed `bled-2019-09-29.jpg` (2019, sorts first; was the cover but too low-res for a full-screen hero — cover is now IMG_6317, lake reflection with Bled Castle and the Julian Alps); place "Bled, Slovenia"; map star 46.364, 14.095 from en.wikipedia. `/trails` now calls `map.fitBounds` over all stars on load (maxZoom 8) instead of a fixed Swiss centre, so non-Swiss stars are visible). Frick · Cherry Blossoms (s88: 9 iPhone HEICs IMG_0940/0952/0954/0956/5552/5558/5561/5563/5568 from ~/Downloads, all 2025-04-12, converted with `sips`; cover IMG_5563 (row of blossoming cherry trees over a dandelion meadow); place "Aargau, Switzerland"; trail sign in IMG_5558 reads "Fricktaler Chriesiwäg" — offered as an alternative title; map star 47.507, 8.022 from de.wikipedia — en.wikipedia has no coordinates). Gandria (s88: 11 iPhone HEICs from `~/Downloads/IMG_2032…2089.HEIC`, converted to JPG with `sips` into `_data_sources/gallery/gandria/` — sharp can't read HEIC; all portrait; cover IMG_2089 (village houses over the lake, `coverPosition: 50% 72%` to keep the water and pier); place "Ticino, Switzerland"; map star 46.006, 9.002 from de/it.wikipedia — en.wikipedia only has 46, 9; originals carry GPS, stripped in the WebP). Caumasee (s88: 16 JPGs from `/Volumes/T7/20260801相机存储卡2/DCIM/100MSDCF` — numbers 3/4/5/6/9/10/12/24/26/29/34/40/41/45/50/56 on `~/Desktop/caumasee-thumbnails`; #41/45/50/56 are the Rhine gorge (Ruinaulta) next to Flims, kept in at the user's pick; cover DSC08109 = #3; place "Flims, Switzerland"; map star 46.820, 9.296 from en.wikipedia). Matterhorn · Fluhalp (s88: 24 JPGs from `/Volumes/T7/马特洪峰Fluhalp` — numbers 10/12/14/18/20/22/24/27/31/36/39/46/47/48/54/55/58/62/65/73/77/80/83/84 on `~/Desktop/matterhorn-thumbnails`; cover DSC08211 = #48 (edelweiss + red post + Matterhorn; user picked it over #80, the lake reflection); place "Zermatt, Switzerland"; map star at Stellisee 46.013, 7.801 from de.wikipedia — Fluhalp has no wiki entry; camera clock said 2018-04 but the photos are summer, irrelevant since no dates are shown). Luzerner Fasnacht (s88: 11 JPGs from `/Volumes/T7/Photo/100MSDCF`, 2023-02-16 — numbers 79/83/85/88/92/94/98/100/102/103/104 on the 100MSDCF sheets = DSC07326…DSC07362; cover DSC07361 (two three-headed masks, my pick); place "Lucerne, Switzerland"; no extra map star — Lucerne already has one). Note: 100MSDCF camera has no GPS, so places come from the user; use the JPGs, not the ARW raws. Engelberg & Titlis (s88: 4 photos from 2024-04-27 — DSC08048/49/51/53, + `titlis-2023-06-09.jpg` (user's phone photo from ~/Downloads, taken 2023-06-09, so it sorts first), cover DSC08049, place "Obwalden, Switzerland", map star at Engelberg village 46.821, 8.409 from en.wikipedia — photos are from the valley floor, not the summit). Rigi (s88: 7 photos picked by number from the 2025-03-07 snow walk — DSC08064/65/66/70/74/77/79, cover DSC08079, place "Lucerne, Switzerland", map star at Rigi Kulm 47.057, 8.486 from en.wikipedia). Seealpsee (s88: 5 photos the user picked by number from `/Volumes/T7/Photo/Switzerland` — DSC07763/07850/07887/07890/07894, + 10 iPhone HEICs IMG_1067…1162 from ~/Downloads (same day 2023-10-13, converted with `sips`). Sorted by recorded time, so the 5 camera shots land last — the camera clock was hours off (says 18:39–22:25 for daylight shots) while the iPhone times are right; cover DSC07890, place "Appenzell, Switzerland", no trail guide; map star at 47.269, 9.400 from en.wikipedia).
- **s89 (2026-10-23):** **Lucerne** +7 iPhone photos (IMG_1605/1662/1675/1679 Apr–May 2026, IMG_3349/3362/3380 Aug–Sep 2026; all GPS in Lucerne) → 12; Lucerne now reads `_data_sources/gallery/lucerne` (the 5 DSC originals were *copied* there; `public/images/lucerne/` untouched — the old article still uses it). New **Verzasca Valley** (`verzasca`, 13 iPhone HEICs 2026-04-25, Lavertezzo; cover IMG_1460 — landscape; Ponte dei Salti shots are portrait; map star 46.259, 8.838 from it.wikipedia, matches GPS — de.wikipedia points to another part of the municipality). New **Bellinzona** (10: IMG_1505/1508 + 3505/3508/3510/3511, plus 4 edited exports the user pasted into the chat, saved as `bellinzona-1…4.jpg`, ~2000 px, no EXIF, listed last; cover `bellinzona-2.jpg` = Castelgrande courtyard; map star 46.192, 9.023 from de.wikipedia, matches GPS). **Matterhorn · Fluhalp** +3 night iPhone shots IMG_2931/2935/2937 (2026-08-02, Stellisee area) appended at the end (camera photos have a wrong clock, so no time sort); the first photo DSC08173 (backpack in the cable car) removed at the user's request (original kept in `_data_sources`, web files deleted) → 26. **Schäfler** +8 iPhone shots IMG_2503…2529 (2026-07-07 evening, summit GPS) after the 2024 set → 21. New **Engadin** (`engadin`, s90, 8 edited JPG exports pasted by the user — no GPS, EXIF dates are export dates so they're kept in the user's order; ~1000–1600 px; cover IMG_3967 (Val Roseg glacier view, `coverPosition: 50% 45%`) — the user found the Stazersee reflection cover too dark; place "Graubünden, Switzerland"; map star at St. Moritz 46.497, 9.838 from en.wikipedia).
- **s91 (2026-11-25):** **Engadin** +2 photos DSC08361/08363 (Val Roseg, edited exports from ~/Downloads, no GPS) placed first → 10. The user's batch also re-sent IMG_3966–3969 (already in the album, Val Roseg shots) — user chose *not* to split out a separate Val Roseg album. **Rigi** +6 (DSC08388/08391/08396 + IMG_4169/4170/4171, edited exports from ~/Downloads — sunset/sea-of-fog visit, appended after the 2025-03 snow walk in the user's order; cover unchanged) → 13.
- **s91 deletions (user picked by position):** Caumasee −3 (DSC08147/08151/08162 → 13); Matterhorn −7 (DSC08183/08199/08209/08243/08246, IMG_2931/2937 → 19). Originals kept in `_data_sources`, web files deleted. Then DSC08211 (old cover) also removed → 18; new cover **DSC08221** (wide Matterhorn view, my pick), `coverPosition: 50% 40%`.
- **New albums' originals go in `_data_sources/gallery/<slug>/`** (gitignored, never deployed) with `"source"` set in `gallery.json`; the three older albums still read `public/images/<folder>`.
- **Images:** `node scripts/build-gallery.mjs` (sharp) → `public/images/gallery/<slug>/<name>-{640,1280,2048}.webp`, EXIF-rotated, **all metadata stripped (no GPS)**. Re-run after adding photos; `--force` rebuilds. Originals stay in `public/images/<folder>/` (⚠️ 55 of them carry GPS and are publicly downloadable).
- **Layout (s88, user picked jimmychin.com/stills as the model — but every photo must open):** everything is **square tiles** (centre-cropped `object-fit: cover`, 3–6px gaps). **Index** `/photography`: compact title row, sticky left filter (All + one per album, with counts; album selected → place/date, "Album page →", "Trail guide →"; `?album=<slug>` keeps the filter in the URL; on phones the filter becomes a row and the wall is 2 columns) + one wall of all photos. **Album** `/photography/album/<slug>`: full-bleed cover hero + square wall + footer (trail guide, next album).
- **Phones (s88 check):** filter wraps to rows with "Trails map →" under it (was hidden on phones — user noticed no map entry); album footer also has a "Trails map →" link; album hero on ≤700px is `min(100svh − nav, 118vw)` tall so landscape covers aren't cropped to a sliver; optional `coverPosition` per album in `gallery.json` sets the hero's `object-position` (Matterhorn: `50% 40%` since s91). Checked 375/390/430: no overflow, no errors.
- **Viewer** `src/components/GalleryLightbox.astro` (shared): opens any visible `.sq-item` from its `data-slide` JSON, shows the **full uncropped frame** (srcset up to 2048), navigates only the visible (filtered) items, ←/→/Esc, swipe, swipe-down closes, "Si" corner signature, right-click blocked. Each photo has an id `<slug>-NN` kept in the URL hash — `/photography#lucerne-03` opens that photo directly.
- **Edits made for the demo:** Stoos duplicates `stoos2b/3b/4b` left out; order = EXIF capture time; covers Stoos `IMG_3413`, Oeschinensee `IMG_3882`, Lucerne `DSC08012`. **No dates anywhere** (user: show place only) — `date` removed from `gallery.json`.
- Old articles (`/photography/<slug>`) untouched, linked from each album as the trail guide. `/trails` popups now open the albums (Lucerne/Oeschinensee popups use the 640px gallery WebP instead of the original JPEGs).

### Trails (`/trails`) ✅
Leaflet.js + OSM, centered Switzerland. 3 star markers: Stoos / Oeschinensee / Lucerne (with hover label + click popup photo). No page title (removed s57). Back link → `/explorer`.

### Wandering (`/writing`) ✅ — maintained by Codex
Index + 4 essays (`/writing/playing-the-pipa` 弹琵琶 — user's essay of 2020-10-17, pasted in two parts, ZH verbatim (only mixed quote marks normalised; the original "xx时期" filled in as 文革时期 at the user's instruction; 2 photos in `public/images/writing/pipa/` — temporary showroom + taped pipa hand, "半湾" watermarks patched out with neighbouring texture), EN = Claude, generator `_data_sources/writing/gen_playing_the_pipa.py`; `/writing/no-prison-in-the-heart` 心无牢处皆自由 (title given by the user) — user's essay dated 2020-11-27, ZH verbatim (the pasted text was duplicated, used once), EN = Claude translation, full essay = first half + second half (pasted separately), tag essay, Wilde quoted in the original English (De Profundis); screenshot of the user's own 2013-11-08 post (`public/images/writing/no-prison/weibo-2013-11-08.jpg`, her 公众号 watermark "半湾" painted out at the user's request) after para 2 with an EN translation in the caption; generator `_data_sources/writing/gen_no_prison_in_the_heart.py`; facts about Jin Weiling / Gu Jianfen / Mao Amin only found in self-media reports, CCTV-12 interview not found online — user chose to publish as her own recollection; `/writing/put-on-the-tie` — **replaced 2026-12-04 with the user's original 2020-10-26 draft** (edited in Pages `~/Documents/把领带系上-编辑稿.pages`; date now Oct 26, 2020; McNally book card kept after the quote; generator `_data_sources/writing/gen_put_on_the_tie_2020.py`); `/writing/a-winter-experiment` 一场冬日实验, s91 2026-12-01 — the knitting essay, ZH = user's TextEdit draft `一场冬天的实验.rtf` with only clear typos fixed, EN = Claude translation; same standalone-`.astro` template as the tie essay + new `.essay-point` subheads for the four reasons; 10 photos (`public/images/writing/winter-experiment/img_*.jpg`, 1600px, EXIF stripped) placed as `.ess-fig` 1/2/3-up figures in both ZH and EN after the matching paragraphs; generator script saved locally at `_data_sources/writing/gen_winter_experiment.py`, gitignored). Details → `CODEX_WRITING.md`.
**s91 (2026-12-04): "A note before reading / 写在前面"** above the list — the user's own text about publishing evolving thoughts (ZH verbatim, split into 3 paragraphs; EN = Claude). Quiet styling (stone serif, small rose label), own 中文/EN toggle sharing `localStorage sisi-writing-lang` with the essays; defaults to EN. Script kept at `_data_sources/writing/add_wandering_intro.py` (one-off). **s91 list redesign (user: the 随笔 tag said nothing, all essays are 随笔):** tag pills and 01/02 numbers removed; each row now has the Chinese title as a vertical 题签 (`.spine-zh`, writing-mode vertical-rl, Songti, rose) on a thin spine line; hover → a rose ribbon slides down the spine and the EN title turns rose. EN title 21–26px italic (one size down at user request), Chinese slip bold (600), deck in stone. `TAGS` map + `tags` fields left in the data, unused. **s88 restraint pass (user: the title was "yelling"):** index is now just the essay list — no hero, no intro copy, no list header (sr-only `<h1>Wandering</h1>`); rows = index | EN title + ZH title inline + deck | date/read time, 960px. Essay page: single 760px column; title 26–32px (ZH in Songti, not Ma Shan Zheng); one meta row (date · read time | `中文 / EN` text toggle); in-body brush-font reveal/callout shrunk to ~23px. Keep it quiet — no large display titles in this section. Each essay in the `essays` array has `tags: [...]` — keys into the `TAGS` map (`essay` Essay|随笔, `short` Short piece|短文, `musing` Everyday musings|日常随想), shown as small sky-blue pills above the title, **English first, Chinese after** (most readers are native English speakers — never Chinese-only).
**Sky-blue section palette:** `BaseLayout` sets `<html data-section="{first path segment}">`; `global.css` overrides `--rose`/`--rose-light`/`--accent` to `#3E8ACC`/`#D3E6F6` for `html[data-section="writing"]` (nav pill, numbers, ZH titles, toggles all follow). Use `var(--rose)`, never hardcoded pink, in writing pages.

### Moments (`/moments`) ✅
3-column flex (NOT CSS columns — Safari bug). 16 cards live. Click-to-focus interaction. Cards: ferris wheel · pollen · pipa · chinese garden · library · rowing · geese · glass deck · lucerne dusk · plane home · palais des nations · dunhuang · grandma temple · saxer sunset · lunar eclipse · eras tour · **strasbourg afternoon** (s91, top of col 2) · **lake lucerne boat lunch** (s91, top of col 3, portrait) · **lakeside breakfast + sparrows** (s91, video, col 1 under the ferris wheel) · **handmade jewellery** (s91, col 2 under Strasbourg, portrait) — video note: MOV → mp4 with macOS `avconvert -p Preset960x540` — no ffmpeg on this Mac; its default metadata filter drops GPS; 13 MB → 7 MB). New HEICs: `sips` → jpg 1600px, then PIL `exif_transpose` + save without EXIF (fixes rotation, strips GPS).

### S² Capital (`/capital`) 🟡 — s87, replaces "A Collection of Rabbit Holes"
Virtual investment firm: $100M simulated capital, real prices, live split-flap fund value, benchmarks (SPY / XLV / IBB), Investment History, Trades blotter, Research list, `/capital/team/`. **⚠️ Demo data is currently live.** Everything else → **`CONTEXT_S2_CAPITAL.md`**.
**s89 (2026-10-23):** first News item + article pages `/capital/news/<slug>/` (first partners' meeting outcome); pharma stock table (`/documents/s2/2026-10-pharma-listed-stocks.html`) got multi-select text filters, viewport-fitted table box, refreshed data (23 Oct 2026, stamped under the title) and a market-cap 3Y CAGR column with ▲▼ colours. New scripts `refresh_s2_pharma_stocks.py` + `add_s2_mcap_cagr.py`. Details → `CONTEXT_S2_CAPITAL.md`.

### CV (`/cv`) ✅ — 🔒 passcode
Photo + summary, 5 work entries with vine bullets, education, capabilities, action bar. Print layout: A4, 2-page.

### Footer ✅
"Si" italic left + copyright right. Hidden mobile ≤600px. `hideFooter={true}` prop for homepage.

---

## 5. Key Design Rules

- **"Nature"** is the section name (s88; formerly "Nature Never Judges" — when that phrase is used as the subtitle it keeps its spaces)
- Portrait photos → split hero (42% photo | 58% text), `imagePosition: left|right`
- Landscape photos → full-width hero with text overlay
- Timeline: left = Life (`var(--rose)`), right = Career (`var(--stone)`)
- Homepage: 1-screen no-scroll desktop, `hideNav={true}`, full-bleed photo bg
- Nav: 2-row on mobile/tablet ≤1024px (logo row + scrollable links strip). Raised from ≤640px in s85 — the desktop single-row nav needs ~980px to fit all 6 labels without wrapping, so 640–980px (notably iPad portrait 768px and landscape 1024px) was overflowing the whole page horizontally
- CSS Grid bento layouts: give `.bento-card`-style grid items `min-width: 0` — grid items don't shrink below their content's intrinsic width by default, so fixed-size children (e.g. a photo with `height:460px; width:auto`) silently blow out the card and cause page-wide horizontal scroll on narrow viewports. Found via s85 mobile audit on `/explorer`
- `var(--rule)` NEVER used as text color — minimum = `var(--stone)`
- `strong.hl` (rose inline highlight) in `global.css` for hiking articles
- Bilingual toggle: `html[data-lang="zh"]` attribute, `localStorage` key `sisi-article-lang`
- Writing essays: separate localStorage key `sisi-writing-lang`, default `zh`
- Moments cards: no em dashes (—) — use periods instead
- `explorer.astro` uses `<script is:inline>` — never TypeScript syntax inside it

---

### Responsive pass (s88, 2026-10-14)
All 40 real pages checked headless at 375 / 390 (phone) and 768 / 1024 (iPad), production build: **0 horizontal overflow**. Fixes: hiking split hero (`ArticleHero.astro`) no longer locked to one screen — the intro quote was squeezed to a one-line sliver on iPad *and* desktop; hero now grows with its text, photo is sticky beside it (`--nav-h` 52px, 84px ≤1024 for the two-row nav), and 701–900px stacks photo (68vh, cover) above text. Phone overflow fixed on `/research/meps-expenditure` (stat cards wrap; coverage-chart payer names angled when columns < 70px), `meps-hrt-method.html` (narrower label column, matrix scrolls, tick labels hidden ≤640), `nsfg-method-age.html` + `nsfg-method-trends.html` (data tables scroll in their own box). Not changed: NSFG analysis pages' individual-records tables use <11px text on phones.

## 6. Pending Work

### High priority
- [x] **MEPS 2024** — live 2026-12-04; s92 (2026-12-07): 2023 value labels backfilled, HRT page 2020–2024, overview page moved to 2024 — see `CONTEXT_RESEARCH.md` "s92 follow-ups". Only `/meps-pcsk9-demo.html` still 2023-only.
- [ ] **Industry Analysis** — new piece: China pharma globalization ("出海") — framework discussion in progress, not yet drafted, see `CONTEXT_CHINA_PHARMA_GLOBAL.md`
- [ ] **Industry Analysis** — Series 02 content TBD; OGN Sun Pharma draft at `~/SunPharma_OGN_acquisition.html`
- [ ] **MEPS deep-dive pages** — INSCOV23 (insurance), DLAYCA42 (delayed care), TOTSLF23 (OOP) — stubs in `meps-reports.html`

### Medium priority
- [ ] **MEPS explorer plain-language descriptions** (user wants it, paused 2026-12-07): add EN + ZH plain description for every variable (~1,670 stems → ~880 concepts after collapsing round 31/42/53 + month suffixes; 277 expenditure vars rule-based from h256doc Appendix 4 naming key). Codebook (h256cb.pdf) has labels only, no question text — write from official label + h256doc section text + actual values, no added meaning. Plan: description above the original label in detail panel, plain text as list title, searchable.
- [ ] **A Winter Experiment — revision** (user: "后期再进行修改"): Claude's review (s91) suggested tightening around "wasting time" as the core, compressing the first three reasons, cutting/moving the AI paragraph, and an ending that returns to the opening (mother's line / the lilac ball). Photo placement may also be adjusted. User edits ZH first, then EN is re-synced.
- [ ] **Writing** — now 2 essays, both standalone `.astro` copies: decide on a shared template / single metadata source, and add previous/next essay links (see `CODEX_WRITING.md` Pending)
- [ ] **Journey detail pages** — timeline cards link to `#`
- [ ] **Moments** — add new cards as they happen

### Low priority
- [ ] **S² Capital** — see `CONTEXT_S2_CAPITAL.md` §10 (reset demo data first)
- [ ] **S² stock table** — fill the 29 Beijing SE CAGR cells once Tencent's kline API stops blocking us (see `CONTEXT_S2_CAPITAL.md`)
- [x] **Cleanup** (s91, 2026-11-25) — deleted the `public/` experiment pages (color/font preview, compare-*, opt-*, preview-v*), 4 orphan pre-June MEPS JSONs (`meps_utilization/insurance/health_status/expenditures.json`), 4 unused homepage ferris photo variants, the stray `n` file and 8 one-off S² agenda `.docx` scripts. Each checked unreferenced first.

---

## 7. Infrastructure

- **Auth:** Cloudflare Pages Functions (`functions/_middleware.js`). Cookie `jauthv2`, KV binding `JOURNEY_AUTH` (namespace `253d0a90d7084d3e8794f636b02f7719`). Protects `/career`, `/explorer`, `/cv`.
- **Passcode management:** `node scripts/add-password.js <code> <days>` · `node scripts/lockdown.js` (emergency wipe). Script is whole-days only — for an exact expiry date use the KV API directly (see `HANDOFF_CLAUDE.md`). s86: codes rotated, one active until 2026-12-31. s92 (2026-12-07): second code added, active until 2027-12-31 (codes themselves not recorded in repo). Env vars in `~/.zshrc`: `CLOUDFLARE_API_TOKEN`, `CF_ACCOUNT_ID`, `KV_NAMESPACE_ID`.
- **Debug endpoint `?dbg=1`:** removed s92.
- **No passcodes in this repo (s92):** Organon now uses the same KV gate as `/corridor-notes` (`gate:organon:<code>`, cookie `ognv2`); the old hard-coded Organon passcode and the forgeable `oauthv1=ok` cookie are gone (old code is still in git history, so it was retired, not just moved). Journey codes were always KV-only.
- **GitHub Actions:** deleted s83 (was deploying to GitHub Pages — security bypass). GitHub Pages now disabled.
- **Contact email:** `sisi.zhang.ch@gmail.com` (updated everywhere s72; was giselle.z1989@gmail.com).
- **Search:** Pagefind (`astro-pagefind`) — full-site index built at `npm run build`.

---

## 8. Development Workflow

```bash
cd ~/Desktop/basis-z.github.io
npm run dev          # http://localhost:4321
npm run build        # verify before push
git add -A && git commit -m "..." && git push origin main
```

**Local dev note:** middleware does not run in `npm run dev`. Auth changes must be tested via Cloudflare preview deployment.
