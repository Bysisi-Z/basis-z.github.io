# Context — Research / Decoding (`/research`)

> Part of si-lens.me project context. Read alongside `CONTEXT.md`.
> Last updated: 2026-07-15

## Gateway (`/research/index.astro`)

Two-column layout (s76): **Industry Analysis** (left) → `/research/industry` · **Play with the Data** (right) → 2 data project cards.

**Play with the Data cards:**
- NSFG Explorer → `/research/data` (external: `2simbo.com/nsfg-explorer.html`)
- MEPS Explorer → `/research/meps-overview` (s84: gateway now links to the new overview page, not straight to
  `/research/meps` — see "MEPS Survey Overview" below)

**s84 change:** Deep-dive report pages (MEPS Expenditure, Drug Payer & Channel Explorer, individual NSFG/MEPS
reports) are intentionally NOT cards on this gateway — they live one level down, under each explorer's "See all
individual reports →" button (`/nsfg-reports.html`, `/meps-reports.html`). Decoding's top level only surfaces the
two raw-data explorers.

---

## Industry Analysis (`/research/industry`)

Series-based index (s76). Design: series number label (rose, 10px uppercase) + large italic serif title + tagline + article list.

**Series 01 — Invert, Always Invert:** Munger inversion framework. Tagline: *"What would have to be true for this to fail?"*
- [Live] Organon: Was the Failure Avoidable? → `/organon-stock-analysis.html`

**Series 02 — Coming Soon** (grayed-out placeholder, `pointer-events:none`)

---

## Organon Stock Post-Mortem (`/organon-stock-analysis.html`)

Standalone static HTML in `public/`. Light theme matching main site. Chart.js 4.4.0 + annotation plugin.

**Chart:** OGN monthly close (left axis, rose `#c17d9d`) + US 10Y Treasury yield (right axis, orange dashed). 22 annotated events; 7 categories (Milestone/Macro/Ops/BD/Product/Compliance/M&A). Hover near numbered badge → `.event-detail-panel` floating card. Event-type legend removed (chart fills full width).

**Responsive layout (s79–80):** `max-width: 1640px; margin: 0 auto` on `.page-wrap`. `≤960px`: stats panel → horizontal strip above chart. `≤640px`: mobile adjustments.

**Quarterly financial table:** Q2'21–Q1'26, 20 quarters.
- Income Statement: Revenue, COGS, Gross Profit (with GM%), SG&A, R&D, EBITDA*, Interest Exp., Net Income
- Cash Flow (s78): Free Cash Flow (quarterly) + Dividends Paid ($71M/qtr through Q1'25, $5M/qtr from Q2'25)
- Balance Sheet: Cash, Current Assets, Current Liab., Working Capital
- Sidebar labels sync via `requestAnimationFrame`. Hover chart month → highlights quarterly column.
- FCF: red for negative quarters. Dividends Paid: red for post-cut $5M quarters.
- Color legend row: ● Headline / ● Supporting / ● Cost·expense / ● Negative·below threshold / ● Gross margin ≥62%

**Section question style:** `.section-question` — Cormorant Garamond italic, `clamp(20px,2.2vw,28px)`, rose `#c17d9d`.

**Back nav:** `← Industry Analysis` crumb (10px uppercase Inter, stone → ink hover).

**Peer comparison table (s77, updated s82):** Organon / Haleon / Kenvue. Column headers neutral gray; Organon left border `3px solid #c17d9d`. Credit rating badges. Rows include: Parent stake retained at separation — Organon 0% (Merck fully exited, red bold), Haleon ~38%, Kenvue ~91%.

**Further Reading sidebar (s82):** After peer-box. Three cases: Chemours (DuPont, 2015) / Mallinckrodt (Covidien, 2013) / Viatris (Pfizer Upjohn + Mylan, 2020). Grid layout, muted gray-brown border.

### Article Structure (s81 reorganized)

**Topic 01: Turn the Clock Back to Spin-Off**
- 1.1 Did Organon Have to Be Born This Way? — 4 structural alternatives table; Section 355 blockers; key callout: structure maximizing Merck's extraction required public company.
- 1.2 Why $9.5 Billion? — Credit rating impact (Ba2/BB from day one); EBITDA capacity table.
- 1.3 How the $9.5B Was Structured — Uses-of-proceeds box ($9.5B raised − $9.0B to Merck − $118M fees = $382M net); debt tranche table (6 tranches); "The Hedge That Wasn't" (Fed June 2021 dot plot; SOFR peak 5.33%).

**Topic 02: The Dividend — To Pay or Not to Pay**
- Why dividend was pre-planned (Investor Day May 2021); inherited income-mandate shareholder base.
- "Fixed Cash Commitments vs. FCF" box: interest $470M + dividend $284M + capex $240M = $994M vs $1,100M FCF → $106M residual.
- Cumulative dividend reference box: Q2'21–Q1'26 = $1,156M total (16×$71M + 4×$5M).
- May 2025 cut: $0.28 → $0.02 (93%); frees $264M/yr; token $0.02 preserves dividend-payer status.
- Window 01 (Q3–Q4 2022) + Window 02 (Feb 2023) — two-column card grid.
- Sources 1–19 with live links.

**EBITDA note:** $2.2–2.4B projection = Adj. EBITDA from May 2021 Investor Day. GAAP EBITDA differs. Actuals: 2022 ~$2.1B / 2023 $1.9B / 2024 ~$2.0B.

**Events:** 22 total; removed: id:16 (headcount cut), id:17 (Nexplanon 5yr label), id:15 (Q4 2025 earnings). Event id:25 = April 10 2025 Moody's & S&P outlook → Negative (Ba2/BB affirmed, never investment grade).

---

## NSFG Explorer (`/research/data`)

### Cycles

**2022–2023** (default): 5,586 respondents, 1,912 variables.
**2017–2019**: 6,141 respondents, 2,609 variables, ages 15–49. Note: 2019–2021 does not exist — COVID caused skip.

Cycle picker in header. Selected variable persists across cycle switches. All variable keys uppercase in REPORT_VARS / DEEPDIVE_MAP; 2017–2019 EA vars are lowercase (`pill`, `condom`) → fix: `.toUpperCase()` at 8 lookup sites (s41).

### Left panel

340px wide. 2-level grouped sidebar: section → group header (qcode + title + count) → variables. Groups default-expanded on load (s43). Group title no longer truncates (`word-break:break-word`). 19 groups where title=qcode fall back to first var's label. 84 groups, 710 grouped variables (`nsfg_groups.json`). Session 44 fixes: ED-6 title → "Method used in last 48 months"; EA-21 split into EA-21-reasons + EA-21-type.

### REPORT badges

213 variables have blue REPORT badge: 21 EA/METHSTOP variables + 192 METHX calendar variables.

**Analysis logic:** rate = n_stopped / n_users (NOT conditional on EA-17 data presence).

**METHSTOP codes (2022–2023):** pill=3, condom=4, vasectomy=5, withdrawal=7, depo=8, implant=9, IUD=19, patch=21, ring=22.
**METHSTOP codes (2017–2019):** patch=**25**, ring=**26** (not 21/22). Drug codes for METHX: `{3,8,9,19,25,26}` both cycles.

### Deep-dive pages

| Variable | Page | Rate 2022–23 | Rate 2017–19 |
|---|---|---|---|
| PILL | /pill-analysis.html | 28.9% | 34.6% |
| CONDOM | /condom-analysis.html | 7.6% | 7.1% |
| VASECTMY | /vasectomy-analysis.html | 0.2% | 0.6% |
| DEPOPROV | /depo-analysis.html | 34.2% | 44.1% |
| WIDRAWAL | /withdrawal-analysis.html | 5.1% | 6.0% |
| PATCH | /patch-analysis.html | 32.6% | 38.4% |
| RING | /ring-analysis.html | 34.0% | 44.2% |
| MORNPILL | /ec-analysis.html | n/a | — |
| IMPLANT | /implant-analysis.html | 29.1% | n/a (no standalone ever-used) |
| IUD | /iud-analysis.html | 23.4% | 35.8% |
| METHDISS/METHSTOP01–09 | /method-comparison.html | cross-method | — |

All 11 pages have 2022–2023 / 2017–2019 cycle picker. Payloads: `public/data/nsfg1719_report_payloads.json`. Switch-back restores DOM (saved before first switch). Individual records table hidden in 1719 mode.

### Reports index

`/nsfg-reports.html` — 13 reports in 2 groups (EA + METHX). Breadcrumb: `← Decoding · Explorer`.

### Data files

| File | Description |
|---|---|
| `public/data/nsfg_*.json` | 2022–2023 explorer data |
| `public/data/nsfg1719_*.json` | 2017–2019 explorer data |
| `public/data/nsfg1719_age_counts.json` | 1.3MB, 7 age groups 15–50 |
| `public/data/nsfg1719_report_payloads.json` | All 11 report payloads |
| `public/data/nsfg_sex_activity_split.json` | Sexual activity split (both cycles) |
| `nsfg_groups.json` | 84 groups, 710 variables |

Raw source (local only): `~/Downloads/2017_2019_FemRespData.dat` + setup files. Generation scripts: `~/Downloads/gen_nsfg1719_*.py`.

---

## NSFG Method Trends (`/nsfg-method-trends.html`)

Standalone HTML in `public/`. METHX1–METHX192 (48 months × 4 slots). Months 1–12=yr−3, 13–24=yr−2, 25–36=yr−1, 37–48=interview yr.

**3-way denominator toggle:** method users that year / all respondents / non-EC drug market (pill+IUD+implant+Depo+ring+patch).

"No method used" row visible only in All Respondents mode (gray dashed border). Non-EC drug market n ≈ 1,776–1,877.

**2017–2019 cycle picker** added (s41). Data inlined (`ROWS_1719`, `DENOMS_1719`, `NO_METHOD_1719`).

**Key findings:** Pill 31%→26% of method users over 4 yrs (declining); IUD 15%→16% (rising). In drug market: Pill ~51%, IUD ~33%.

METHX1–192 all carry REPORT badge → links to this page AND to `/nsfg-method-age.html` (two cards since s31).

---

## NSFG Age Analysis (`/nsfg-method-age.html`)

Focus: pill (3), IUD (19), implant (9), ring (26) by age group across METHX calendar. 7 age groups: 15–19 / 20–24 / 25–29 / 30–34 / 35–39 / 40–44 / 45–50.

**Denominator toggles (4 total):**
1. Method users in age group (default)
2. All respondents
3. Hormonal+LARC users
4. **Sexually active that year** (`pa` key, s43) — uses EC-8 `MONSX` slots; n_active = respondents with ≥1 MONSX=1 in that 12-month window

**Section A:** Context stacked bar (full bar = n_total; segments = no method / other methods / non-EC drug). 4 method panels with horizontal bars.

**Section B:** Dumbbell charts — ○ yr−3 → ● interview yr. Rose dots, teal/red connecting line (direction). Intermediate yr-2/yr-1 small faint dots. Rows with n<15 show stone `!` badge. Δ pp on right in line color.

**Sexual activity split toggle:** "No method" → "Not recently sexually active" (gray) + "Sexually active, no contraception" (amber `#C49A7C`). Definition: HADSEX=1 AND LSEXDATE within 12mo of CMINTVW. Data: `public/data/nsfg_sex_activity_split.json`.

**Methodology note boxes (s42):** 3 gray `.meth-note` boxes (overview bar / method bars / 4-year trend). Key caveat: LSEXDATE classification valid for interview year only.

**Key findings:** Pill strong youth bias (51% teen method users) declining fastest in young women (−13 to −15 pp over 4 yrs). 15–19 "no method +10pp" is almost entirely not sexually active (60.7% vs 50.0% in 2017–19). IUD growing all ages, fastest <30 (+3.6–3.9 pp).

**2017–2019 cycle picker** added (s41). `DATA_1719` inlined.

**Generation scripts:** `~/Downloads/gen_method_age_with_active.py` (both cycles, includes `pa` and `n_active`).

---

## MEPS Survey Overview (`/research/meps-overview`)

New page (s84, 2026-07-14), inserted between the Decoding gateway and the explorer: `/research` → **Overview** →
`/research/meps` (explorer's back-crumb now points here, not straight to Decoding). Built because the Panel/Round
notation (`R3/1`, `REFPRS31`, etc.) that permeates the explorer is meaningless without context — surfaced when the
user got confused by `REFPRS31`'s raw PID-number bar chart (see the raw/recode/computed work above).

4 sections, all cited to `h251doc.pdf`:
1. **What is MEPS** — AHRQ, since 1996; Household Component (HC, source for this explorer) vs. Medical Provider
   Component (MPC, verification-only, no independent estimates).
2. **The Panel & Round design** — a Panel = ~15,000 households sampled from the prior year's NHIS, each
   interviewed 5 Rounds ~5 months apart over ~2.5 years. Two panels always run concurrently offset by a year, so
   any calendar year's file = one panel's later rounds + the next panel's earlier rounds. Custom 5-slot timeline
   diagram (`.timeline-card`) shows Panel 27 R3/R4/R5 aligned vertically with Panel 28 R1/R2/R3, with "R3/1" /
   "R4/2" / "R5/3" pairing labels directly underneath — deliberately simplified (not to calendar scale) after an
   earlier proportional-width version rendered as an unreadable overlapping mess.
3. **How the data is collected** — CAPI, one respondent per household; glossary grid for Reference person /
   Respondent / Proxy / RU / In scope / suffix "23".
4. **Sample size & weighting** — full household→RU→person funnel from AHRQ's Table 19 (§3.2): Panel 27 sampled
   9,700 households / Panel 28 sampled 9,800 (§3.1.1, corrected an earlier draft that used the generic historical
   "~15,000 households" line from §B 1.0 — that figure describes the whole 1996–2023 program in general and
   doesn't match either panel behind this specific file; removed rather than left unreconciled). Funnel table
   shows each round's completions down to 9,405 total completing households (4,262 P27 + 5,143 P28, response rate
   26.1% = 24.1%×0.40 + 27.4%×0.60), then the RU→person step (9,405 households → 18,463 person-weighted
   respondents, ~1.96 people/household) that explains why the final person count lands close to the household
   counts rather than far above them. Separately cites AHRQ's own pandemic-response-rate-decline explanation
   (§3.1.2) for the 2021→2023 N decline (27,332→21,747→18,463) instead of a generic "cohorts shrink a little"
   hand-wave. Clarifies this explorer's 18,640 (inscope, pre-weight-cut) vs. AHRQ's 18,463 (positive `PERWT23F`).
   All explorer stats are unweighted respondent counts, not projected national totals.

**Bilingual (added same session):** Full EN/ZH toggle, reusing the site's existing article-lang pattern
(`html[data-lang="zh"]`, shared `localStorage` key `sisi-article-lang` — toggling here also affects hiking-guide
articles and vice versa, by design). Gotcha: the global `.lang-en`/`.lang-zh` CSS rule force-sets `display:block`,
which breaks any element that needs `grid`/`inline-block` when tagged directly with the lang class — hit this on
`.glossary-grid` (needs `display:grid`) and `.cta-btn` (needs `display:inline-block`), fixed with page-scoped
higher-specificity overrides (`html[data-lang="zh"] .glossary-grid.lang-zh { display:grid !important }`, same
pattern for `.cta-btn`). Worth checking for the same issue if any future page puts lang classes directly on a
flex/grid container instead of on an inner text span/wrapper.

CTA button → `/research/meps`. Compact version of the Panel/Round explainer (`.cohort-note`) also added to the top
of `meps.astro` itself, linking back to the full page.

**Copy pass (s85, 2026-08-09):** User flagged the `.ov-desc` intro (above §01) as too conversational — original had
filler like "先花几分钟了解一下" ("spend a few minutes...") and "根本看不懂" ("you literally can't understand it"),
out of step with the rest of the page's flatter, citation-heavy register. Tightened to a plain statement of what
the page covers. Full read-through of all 4 sections (EN+ZH) turned up one more spot in the same casual register —
§02's transition line "That's the whole trick behind..." / "秘密就在这里" ("the secret is...") before the
R3/1-notation explanation — reworded to "This is what... encode" / "编码规则如下". §01, §03, §04, the glossary
grid, and both tables were already consistent; left as-is.

## MEPS Explorer (`/research/meps`)

18,640 respondents, 1,368 variables, 25 topic sections. Source: AHRQ HC-251 Full-Year Consolidated 2023.

**Left panel:** Section dropdown (25 sections) above search. REPORT badges (blue `#4a7fc1`) on 8 expenditure vars → `/research/meps-expenditure`.

**Split by toggle (s27):** Overall / Age group / Income level. State persists across variable/section switches. Split files fetched on demand and cached.

**Age groups:** 0–17 / 18–34 / 35–49 / 50–64 / 65–74 / 75+ (variable: AGE23X)
**Income groups:** Poor/Near poor (<125% FPL) / Low (125–199%) / Middle (200–399%) / High (≥400%) (POVCAT23, codes 1+2 merged)

**Long-tail count variables (s26):** split at P95 — normal bins + gray "Extreme values" section. Dollar vars use dollar bins. `outlier: true` flag in JSON.

**Label fixes (s38):** Yes/No auto-applied to all {1,2}-only vars. -2 (prev round) and -10 (top coded) added to MISSING_VALS.

**"Total respondents" vs "In universe" hint (s84, 2026-07-15):** User asked why round-specific variables (REFPRS31,
REFPRS53, etc.) all show the same "Total respondents" (18,640) regardless of round. Root cause: `n_total` in
`gen_meps_data.py` is `len(df)` after the `INSCOP23==1` filter — a single fixed file-wide constant applied to every
variable's stat block, not a per-round completion count. The number that actually varies by round is `n_universe`
(excludes people the question was `-1 Inapplicable` for that round — e.g. REFPRS31 n_universe=18,391 vs REFPRS53
n_universe=18,640, because people who joined the RU partway through the year weren't yet present for the earlier
round). Added an always-visible `.detail-stat-hint` line under both stats in the detail panel clarifying this,
rather than a hover-only tooltip (easy to miss).

**Raw/Recode/Computed filter (s84, 2026-07-14):** Mirrors the NSFG explorer's type-chip filter. Triggered by user
confusion over `REFPRS31` (Survey Administration) showing raw PID numbers as a bar chart with no explanation.

- Official source: AHRQ's own "Variable-Source Crosswalk" (Section D of `h251doc.pdf`) — classifies every variable
  by how it was produced (specific question number, "CAPI Derived", "RE Section", "Constructed", "Assigned in
  Sampling"). Extracted via `pdfplumber` table extraction (1095 rows after expanding 26 "mm"-wildcard monthly
  insurance rows into their 12 concrete month variants) into
  `_data_sources/meps2023/meps_source_crosswalk.json` (gitignored, regenerate from `h251doc.pdf` if needed).
- ~287 payer/expenditure variables (`***23`/`***23X` family, e.g. `RXSLF23`) aren't individually listed in Section
  D — AHRQ documents them via a naming-convention key (Appendix 3) instead and states elsewhere that all
  expenditure variables are uniformly imputed/edited, so those are pattern-matched (regex on payer-suffix + 23/23X)
  rather than crosswalk-matched. 100% coverage of the 1366 vars in the 25 live section files (927 computed / 406
  raw / 33 recode) — verified zero unclassified.
- Classification mapping (`classify_variable()` in `gen_meps_data.py`): "Constructed" or contains "Imputed" →
  computed; "RE Section" (standalone/algorithmic) → computed; "CAPI Derived" → recode; "Assigned in Sampling" →
  raw; specific question code(s) → raw, UNLESS the source text itself cites another (derived) variable — detected
  via lowercase "mm"/"yy" placeholder letters, which never appear in real instrument item codes — in which case →
  computed.
- Each variable record gets `variable_type` (raw/recode/computed) + `source` (verbatim AHRQ text). UI: type-chip
  filter (All/Raw/Recode/Computed, default **All** — unlike NSFG's default-Raw, since MEPS is majority-computed
  and defaulting to Raw would hide most content) + per-item badge in the list + badge and source citation in the
  detail panel.
- Confirmed fix: `REFPRS31` now shows **raw**, source `RE480-RE500` — it's a directly-collected reenumeration item
  (which household member is the reference person), not a meaningless ID; the confusing part was just that its
  value space (101/102/103…) is a per-household relative position, not a nationally meaningful code.
- 4 stale orphan files found during this work — `meps_utilization.json`, `meps_insurance.json`,
  `meps_health_status.json`, `meps_expenditures.json` (June 7, coarser pre-25-section format) — not referenced
  anywhere in `src/` or `public/*.html`; candidates for the existing `public/` cleanup pending item.

### Data files

| File | Description |
|---|---|
| `public/data/meps_*.json` | 25 section files + meta |
| `public/data/meps_{section}_split.json` | 25 split files (~2.7MB total) |
| `public/data/meps_exp_overview.json` | 200-pt curves + stats per payer |

Raw sources: `_data_sources/meps2023/` (gitignored). Generation: `gen_meps_data.py` (explorer), `gen_meps_splits.py` (split), `gen_meps_data.py` (expenditure).

---

## MEPS Expenditure (`/research/meps-expenditure`)

**Payers:** Total, Self/OOP, Private Ins., Medicare, Medicaid, VA/CHAMPVA, TRICARE, Other (=TOTOFD+TOTSTL+TOTWCP+TOTOSR). Additive check: max diff $4 (rounding only).

**Split by toggle (s27):** Overall / Age group / Income level. Chart 1 switches to matrix of stacked bars.

**Chart 1:** 100% horizontal stacked bar — dollar share by payer. Payer glossary: 7-item grid, color-coded. Medicare glossary (s28): explains under-65 coverage (SSDI 24mo, ESRD, ALS).

**Chart 2:** 100% stacked bar — % with $0 vs >$0 per payer. Clickable to filter Chart 3.

**Chart 3:** Sorted distribution curve (empirical CDF, >$0 only). X axis = percentile 0–100%; Y axis = $ clipped at P95. Annotations: Q1/Median/Q3 dashed + Mean horizontal rose line. Stat cards: n, Q1, Median, Q3, Mean (rose), P95, true max. Default: Total.

---

## MEPS HRT Method + Regimen (`/meps-hrt-method.html`)

**Universe:** Female age 45–69 in MEPS FY. **HRT filter:** TC1S1_1 = 183 (estrogens) or 185 (progestins); excludes TC 102 (contraceptives) + TC 182 (androgens). **Metric:** unique patients / total eligible women × 100% (prevalence).

**Page layout:** 1480px wide, two matrices side by side (4 years each).

**By Delivery Method:** HRT Total → Systemic (Oral / Patch / Gel·Spray / Compounded Cream / Injectable) → Vaginal·Local (Vaginal Cream / Vaginal Tablet / Vaginal Ring / Vaginal Insert).

**By Therapy Regimen:** HRT Total → Systemic (Estrogen Only / Combo / Progestogen Only*) → Vaginal·Local (Estrogen Only only). *P-only bars: gray + `*` asterisk — no FDA menopause indication.

**Systemic vs Local:** Systemic = RXDRGNAM NOT containing "TOPICAL". Local = RXDRGNAM contains "TOPICAL" + PROGESTERONE INST.

**Eligible women denominator:** 2020: 4,854 · 2021: 5,109 · 2022: 4,095 · 2023: 3,350.
**HRT prevalence:** 4.3% (2020) → 3.9% → 4.8% → 5.6% (2023).

**Key findings:** 67 unique products across 4 yrs. Premarin only in 2020. Generic progesterone caps #1 by patient count in 2023. Vaginal cream surged 11.4%→25.7% of HRT patients.

**Product frequency table (s70):** Appended to same page. Top-10 per year (union = 16 unique product types). Scope tags: Systemic (purple) / Local (teal). Rank ▲▼ arrows (colored chip). Patients only (not fills). Local TABS fix: RXDRGNAM containing "TOPICAL" + RXFORM=TABS → "Vaginal Tabs".

**Data:** `public/data/meps_hrt_method.json` + `meps_hrt_product.json`. Gen scripts: `gen_hrt_method.py` + `gen_hrt_product_v2.py` in `_data_sources/meps2023/`.

**Raw sources:** h220a/h224.dta (2020) · h229a/h233.dta (2021) · h239a/h243.dta (2022) · h248a/h251.dta (2023). All gitignored.

---

## MEPS PCSK9 Demo (`/meps-pcsk9-demo.html`)

Proportional attribution payer split. Linked from `meps-reports.html`. Details in original build notes.

**Known issue:** its "Pharmacy channel" legend labels don't match the official PHARTP1 codebook — e.g. what it
calls "Clinic / provider office" (80 fills, $43,768) is actually code 4 "Drug store" per the codebook; the whole
4-item legend is shifted. Not yet fixed (found while building the Drug Explorer below, which uses correct labels).

---

## MEPS Drug Payer & Channel Explorer (`/research/meps-drugs`)

Astro page (full site nav), added session 2026-07-13. Search/multi-select across all 532 drugs in HC-248A;
selections combine into one aggregated view (patient count deduplicated via ID-set union, not summed).

**Data:** `public/data/meps_drug_payer_channel.json` (1.08MB) — one record per drug: 187,060 fills and 11,836
patients after excluding missing/unimputed drug names; unique patient DUPERSID list; proportional payer attribution
(dollars/attr_fills/attr_days, same method as PCSK9 demo); PHARTP1 channel breakdown (fills+dollars). Gen script:
`_data_sources/meps2023/gen_drug_payer_channel.py`.

**Official PHARTP1 labels used** (from `h248acb.pdf` codebook): Mail-order · In another store · In HMO/clinic/
hospital · Drug store · Online. 5,215 fills with unimputed RXDRGNAM (-15/-9/-8/-7/-1) excluded from the drug list.
Days excluded from day-metrics when RXDAYSUP is missing (-8/-7) or 999 ("taken as needed").

**UI:** therapeutic class + subclass filters; search box + checkbox list (sorted by fills desc) → chips row → KPI
row (drugs/fills/unique patients/total $/avg $ per fill) → payer bar chart (toggle dollars/fills/days) → channel
bar chart → dosage-form chart. Default selection: top drug by fills (Atorvastatin).

**RXFORM dosage-form chart:** labels in `meta.form_labels` are the *official* AHRQ decode table (Appendix 1 of
`h248adoc.pdf`, 558 codes), extracted via `pdfplumber` table extraction and saved locally as
`_data_sources/meps2023/rxform_official.json` (gitignored, regenerate by re-running the extraction if needed).
Codes AHRQ itself marks "no definition for the dosage form" (e.g. SOPN, SOAJ, PSKT, TBPK, C12A) render as `None` →
raw code shown alone, not a guess.

**Official sourcing (s84 follow-up, 2026-07-14):** all methodology/coverage notes on this page now cite verified
AHRQ language pulled directly from `h248adoc.pdf` (2023 HC-248A documentation) and Methodology Report #37
("Outpatient Prescription Drugs: Data Collection and Editing"), not paraphrase:
- Coverage: "The HC does not collect information on drugs administered in healthcare settings" (MR-37) — explains
  the 0-record oncology-infusion finding with an official quote instead of just empirical inference.
- RXDRGNAM confirmed generic/molecule name straight from AHRQ's own description (Multum Lexicon).
- New caveat: AHRQ masks orphan/small-population (<400,000 est. national users) drugs for confidentiality,
  recoding them down to therapeutic-class placeholders — explains anomalous "drug names" like "Hormones/Hormone
  Modifiers" found in the 532-drug list.
- New caveat: PHARTP1 has no guaranteed 1:1 link to a specific fill when a household reports multiple pharmacy
  types across the year (AHRQ's own wording).
- Bottom source note now links directly to the doc/codebook/methodology-report PDFs and states the post-2017
  change (all Rx payment data comes from the Pharmacy Component, not household report).

Linked from `meps-reports.html` (Prescribed Medicines group) and `/research/meps`'s "See all individual reports →"
button — NOT a card on the `/research` gateway (see s84 change above).

---

## Reports Indexes

**`/nsfg-reports.html`** — NSFG reports index: 11 EA reports + 2 METHX reports. Breadcrumb: `← Decoding · Explorer`.

**`/meps-reports.html`** — MEPS reports index: HRT Method & Product Frequency (live) + 3 coming-soon stubs (INSCOV23, DLAYCA42, TOTSLF23).

---

## Internal Navigation Chain

`/research` → `/research/industry` or data hub pages → individual reports → back up cleanly.

All 11 analysis pages + method-comparison + method-trends + method-age: `← NSFG Reports` back link.
`/nsfg-reports.html` / `/meps-reports.html`: breadcrumb `← Decoding · Explorer`.

---

## MEPS 2024 update (s91, 2026-12-01)

**Goal (user):** add MEPS 2024 like the NSFG cycle picker — keep 2023 exactly as it was, new year is the **default** tab.

**Files.** 2023 keeps its original names (`meps_*.json`, `meps_exp_overview.json`, `meps_drug_payer_channel.json`) — byte-identical, never regenerated in place. 2024 = `public/data/meps2024_*` (27 sections + 27 splits + meta + `meps2024_exp_overview.json` + `meps2024_drug_payer_channel.json`, ~8.5 MB).
Raw: `_data_sources/meps2024/` (gitignored): `h256.dta` (HC-256 FYC, released Aug 2026), `h254a.dta` (HC-254A Rx, Jul 2026; doc update 11/23/2026), docs + codebooks, `meps_source_crosswalk.json` (1,336 rows, Appendix 1 of h256doc), `meps_section_headings.json`, `rxform_official.json` (560 codes, Appendix 2 of h254adoc).

**Scripts → `_data_sources/meps_shared/` (year-parameterised: `python3 <script> 2023|2024 [outdir]`).** `gen_meps_data.py`, `gen_meps_splits.py`, `gen_drug_payer_channel.py` (copies of the 2023 scripts with the year pulled out), `gen_exp_overview.py` (**rebuilt** — the original generator was never saved; truncation not rounding, curves = 200 percentiles, no curve if < 30 users — original cut-off was between 30 and 32), `extract_crosswalk.py`, `extract_rxform.py`, `exp_findings_numbers.py` (every number in the expenditure page's 5 findings; "100% OOP" = OOP share ≥ 99.9%, reproduces 625 / 3.4% for 2023). **Every script was validated by regenerating 2023 into /tmp and diffing against the live files: all identical.**

**2024 questionnaire changes.** 67 variables dropped (child SDQ/CAHPS-style items etc.), 308 new. New supplements get their own sections (user's choice): `cancer_survivorship` (CSAQ, 147), `psaq` (Preventive Care & Lifestyle, 49), `esaq` (Health Experience & Caregiving — EQ-5D-5L, time burden, caregiving, sick leave, 66). Other unknown-to-the-name-rules variables are placed by AHRQ's own appendix heading (health status → functional, child preventive items → childrens_health, financial well-being + MEDDEBT42 → income, …); 2024 "other" section is empty. Note the 2023-only small section "Preventive Care & Behaviors" (3 vars) still exists in both years next to the new PSAQ section.
**Value labels (2024 only):** categorical codes without a hand-written label use the .dta's embedded AHRQ value labels (sentence-cased), only when they cover every observed code. CFNAMT42 has none in the .dta → labels from h256cb.pdf p.217. 2023 still shows numeric codes for those variables (backfilling 2023 would change its files — not done, ask first).

**UI.** `/research/meps`, `/research/meps-expenditure`, `/research/meps-drugs`: pill picker `2024 | 2023` (NSFG style), default 2024, `?year=2023` deep-links the old year. Explorer: in 2023 the three 2024 sections are still listed ("— new in 2024") and explain they weren't collected; a selected variable follows the switch (AGE23X ↔ AGE24X via the 2-digit year swap) or shows "New in 2024" / "2023 only". Panel note is dynamic (2024 = Panel 28 R3 / Panel 29 R1, per h256doc p.29). Expenditure page: 2024 findings = same 5 statements with 2024 numbers (each claim re-checked — all still hold). Drug page: switching reloads with `?year=&d=` (selected drugs carried over; missing ones get a notice); all doc quotes/links/counts per year, verified in h254adoc (204,550 records, 202,902 weighted, "mail order or online"); dosage-form note now says AHRQ marks undefined codes with "*" (the old "no definition for the dosage form" wording isn't in either doc).
**s92 follow-ups (2026-12-07, user said yes to all three):**
- **2023 value labels backfilled:** `gen_meps_data.py` / `gen_meps_splits.py` now apply AHRQ's embedded .dta labels for every year (`if True:`). 2023 regenerated: 10,132 label strings changed, counts identical; only structural change TYPEPE42 continuous → categorical (same as 2024).
- **HRT page → 5 years (2020–2024):** new generators `_data_sources/meps_shared/gen_hrt_method.py` + `gen_hrt_product.py` (old ones in `meps2023/` untouched; unchanged they reproduce the old JSON exactly). 2024: 3,313 eligible, 198 HRT pts = 5.98%. Classification fixes, all years: Estring by RXNAME (RXFORM -15 / "Vaginal ring") → Vaginal Ring; Sublingual → Oral (2024 BI-EST under ESTRADIOL TOPICAL); ESTRADIOL VALERATE w/o form → Injectable; product table no longer treats RXFORM -15 as local nor ESTROGENS/-15 as Estring (new row "Generic CEE · Form not reported"). Effect on old years: 2023 Vaginal Cream 50→49; Estring 2021 17→7 pts, 2022 6→3, 2023 5→2. Insight text: facts only (causal phrases removed), numbers recomputed; prod-note combo 20–40 / P-only 22–39 (old 25–33 / 21–35 didn't match data). `meps-reports.html` card → 2020–2024 · 3.9–6.0%.
- **Overview page → 2024 (HC-256):** panels 28/29, Table 21 funnel, 24.4% response rate (0.44/0.56), 18,683 positive weight, 2024 pandemic quote (§3.1.2 — says effects recovering since 2023), sample table + 2024 row (all four years counted from the AHRQ files themselves). Removed claims not in h251doc/h256doc ("~5 months apart", "~2.5 years", "most knowledgeable" respondent, "ended in 2022 / all US surveys"). Fixed: 18,867 inscope and 18,683 pos-weight overlap but aren't nested (18,435 in both; 2023: 18,209).
- **Still not updated:** `/meps-pcsk9-demo.html`.
