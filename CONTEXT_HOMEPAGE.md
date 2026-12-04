# Context — Homepage (`/`)

> Part of si-lens.me project context. Read alongside `CONTEXT.md`.
> Last updated: 2026-06-27 (session 83)

## Concept

Three-column desktop layout. Two independent HTML sections (`#homeNight` / `#homeDay`) — no shared CSS overrides. JS detects time and shows the correct one; both start `display:none`. `≤600px`: both hidden, `#homeMobile` shown instead.

**Switch logic:** 06:00–18:00 = `#homeDay`; 18:00–06:00 = `#homeNight`
**Preview override:** `?preview=day` or `?preview=night`

**Column proportions (both modes):**
- Left photo: `flex: 1 1 0` (≈1/3)
- Middle glass: `flex: 1.3 1 0`
- Right strip: `flex: 0.7 1 0`

**Responsive breakpoints:**
- `≥901px`: full three-column
- `601–900px`: two-column, strip hidden
- `≤600px`: `#homeNight` / `#homeDay` hidden (`display:none !important`); `#homeMobile` shown

**Code structure:** `n-` prefix = night classes, `d-` prefix = day classes. `<style is:global>` in `index.astro`.

**Fonts loaded via head slot:** Great Vibes · Ma Shan Zheng · Barlow Condensed (200;700) · Cormorant Garamond · Nunito

---

## Night Mode (`#homeNight`, 18:00–06:00)

- **Left photo:** `homepage-ferris-original.jpeg`, `object-fit: cover; object-position: center 25%`
- **Glass:** `rgba(15,10,30,0.25)` + `blur(32px) brightness(0.55) saturate(1.2)` — dark purple
- **Si logo:** `#C4A8E0` with purple glow; "sense": `#C4A8E0`
- **Module bullet:** `◆` purple with twinkle animation on hover
- **Module hover:** `n-meteor` sweep (bottom 1px line)
- **Right strip:** `#000` black — Swisscom/WiFi/battery, greeting scroll, clock, date, weather, cats, floor lamp

### Night right strip elements

- Status bar (Swisscom · WiFi · battery)
- Greeting scroll (3.6s visible per greeting, `transitionend` logic — see Greeting section)
- Clock + date + weather+location
- **Floor lamp easter egg:** `#nLamp` click toggles `.n-lamp-on`
- **Cat blink easter egg:** `public/images/cats-illustration.png`, two grid layers, `brightness(0.65) contrast(3)`, blink 5s/2s
- **Cat scratch easter egg (s55):** click left (big) cat → large purple scratch; click right (small) cat → small scratch. Image: `public/images/cat-scratch.png` (`mix-blend-mode: screen`). Animation: `clip-path` top→bottom + opacity, 0.38s. Disabled when lamp on. Elements: `#nScratchA` (22% wide, `bottom:63%`) / `#nScratchB` (16% wide, `bottom:54%`) inside `#nCatsContainer`.
- ~~Shooting star easter egg (s64, click `#nStrip`)~~ — **removed s88 (2026-10-16)** at the user's request (the strip is now the room photo + flashlight); JS + `.n-meteor-click` CSS deleted. The hover meteor on menu items (`.n-mod:hover::after`, `n-meteor`) is separate and stays.
- `.n-clockwrap` `top: 17%` (adjusted s61)

---

## Day Mode (`#homeDay`, 06:00–18:00)

- **Left photo:** `homepage-morning.jpg`, `object-fit: cover; object-position: center 35%`
- **Glass:** `rgba(110,123,129,0.36)` + `blur(32px) brightness(0.56) saturate(0.85)` — lake-blue-grey
- **Si logo:** `#A8D4B8` (sage green) with green glow; "sense": `#A8D4B8`
- **Module bullet:** leaf SVG in `#A8D4B8` with green `drop-shadow` glow; hover: `d-leaf-glow` pulse
- **Module hover:** morning light beam (`::after`, 1.6s, plays once) + expanding highlight (`::before`, `clip-path` left→right, 1.5s, tail fades transparent); highlight collapses on mouse-leave
- **Right strip:** `#D4DCE2`

### Day right strip elements

- Status bar, greeting, clock, date, weather
- **Search bar** at `top: 47%` — Pagefind full-site search, lazy-loaded, fixed-position results
- ~~Notification cards ("Latest Update")~~ — **removed s88 (2026-10-16)** at the user's request, markup and `.d-notif*` CSS deleted; don't add them back.
- **Dandelion easter egg (s64–66):** `public/images/dandelion.jpg`, `position: absolute; bottom: 0; right: clamp(6px,1cqw,14px)`, `mix-blend-mode: multiply`. Click → spawns `.d-seed` (`position: fixed`, `z-index: 9999`, `public/images/dandelion-seed.png`). Physics: gust target updates every 2.2s; velocity eases at rate 0.022; zero per-frame random (no jitter); GPU transform only. Seeds drift 60s (fade from 54s). Origin: `dRect.top + height*0.20`.
- `max-height: 750px/620px`: search bar position adjusted

---

## Greeting (3-way, 16 languages each)

- 06:00–12:00: Good morning / 早上好
- 12:00–18:00: Good afternoon / 下午好
- 18:00–06:00: Good evening / 晚上好

**Scroll behavior (s55 fix):** transition `0.75s ease-in-out`. Switch uses `transitionend` event (not `setTimeout`) — new text set only after fade-out completes. 3.6s visible per greeting.

---

## QR Card (s59–60; redesigned s89, 2026-10-23)

Both night/day glass panels (and the mobile lock screens) have **· GET QR CODE & SHARE** button. Opens modal overlay `id="cardModal"` (role=dialog), toggled via `.open`.

- **Two layouts (user, s89):** chosen each time the modal opens by `window.innerWidth > 600`. **Tablet/desktop → landscape 1050×600** mirroring the homepage: left 399 px (38 %) = theme photo sharp; right = the same photo blurred (`ctx.filter = blur(48px)`, fallback downscale→upscale) under a tint (night `rgba(46,38,82,.62)`, day `rgba(42,52,50,.62)`); glowing Great Vibes "Si" 92 px in the homepage glow colour (night `#C9AEE6`, day `#A8D4B8`); tagline white Cormorant 300 35 px in 2 lines, "sense" italic only (user: tagline must be quiet — white and small, no accent colour); fading rule; `SI-LENS.ME` + `© year` bottom left; QR 192 px on a light rounded patch (night `#F1ECF7`, day `#EEF3EF`) bottom right. This is exactly mock-up "L" in `public/qr-card-preview.html` with the QR +20 % (user's final call, after rejecting a 330 px two-column variant); keep the canvas in step with that mock-up. Shown max 900 px wide. **Phones → portrait option A** below.
- **Portrait = option A "postcard"** (user picked it from a 3-way mock-up, s89): 700×1050 canvas. Top 609 px = the theme photo **sharp, no blur** (night `homepage-ferris-original.jpeg`, day `homepage-morning.jpg`, cropped centre / 40 % from top), white Great Vibes "Si" 140 px bottom-left with soft shadow. Below: paper `#FBFAF7`; left column Cormorant italic 300 50 px tagline in 3 lines ("Making sense of / numbers and / landscapes."), `SI-LENS.ME` Inter 24 px tracked in the accent (night `#7A3E8E`, day `#2A7A56`), `© year` grey; right: QR 245 px in the card's dark ink (night `#2A1F3A`, day `#1F2A22`) on the paper colour, vertically centred with the text. Canvas shown with 14 px radius.
- Previous designs (blurred photo + lavender/green overlay; a 40 %-photo postcard by another agent) were rejected as washed-out / too much white space.
- **QR library:** `qrcodejs` from cdnjs, rendered off-screen at 2× then drawn without smoothing (crisp modules).
- **Download:** `si-lens-card.png` (1050×600 landscape or 700×1050 portrait); on mobile the button is "Save to Photos" (Web Share API with download fallback). Hint under the button: "Scan to visit · Save to share" (the old "1050 × 600 px" label was wrong).
- **Contact strip pills:** `white-space: nowrap`, `flex-wrap: nowrap`, `clamp(…, cqw, …)` scaling — always single row.
- **Cat split seam (s88):** `.n-cat-a` / `.n-cat-b` are the same image clipped so each cat blinks separately. They must meet exactly at the empty gap between the cats (x = 57.8%: `inset(0 42.2% 0 0)` / `inset(0 0 0 57.8%)`). The old 48%/50% split overlapped by 2%, which doubled the lamp-on glow into a bright vertical stripe beside the big cat.
- **Floor lamp (s88, 2026-10-16):** replaced the drawn SVG lamp with the user's photo (`~/Downloads/Elegant Warm-Glow Glass Floor Lamp.png`) → `public/images/lamp/lamp-on.jpg` (crop x190–834, 520×1211, edges feathered) and `lamp-off.jpg` (same photo, halo removed via high-pass + levels, slightly desaturated). `.n-lamp` uses `mix-blend-mode: screen` so the black photo background vanishes on the black strip. Click → off image fades out, on image fades in with a 0.9s two-flicker keyframe (`n-lamp-flicker`), the original warm beams fade in 0.25s later. Beams SVG sits *after* the images inside `#nLamp` (otherwise the photo's black box hides them) and is positioned from the bulb (50% / 14.3% of the image) with `--lw` = old lamp width so the beam scale is unchanged.
- **Lamp brightness + floor line (s88):** lit photo gets `brightness(1.2) saturate(1.1)`; `.n-lamp::after` adds a soft warm radial halo at the bulb (fades in 0.2s after); beam gradient stops roughly doubled. Lamp stays at `bottom: 0`; the **cats are lowered** so their paws sit on the lamp's base line (`bottom: lampW*0.0385 − catW*0.156`, negative) — raising the lamp instead exposed a dark band under its photo box. `.n-strip` is `overflow: clip` (was `overflow-x`) so the cats' empty bottom margin doesn't add scroll.
- **Greeting rotation** is timer-driven (800ms fade, then swap) — it used `transitionend`, which background tabs can skip, leaving the greeting stuck invisible.
- **Room backdrop + flashlight (s88):** night strip background is the user's photo (`~/Downloads/Cozy Midnight Reading Nook.png` → `public/images/night-room.jpg`, 1024×1536, ~190KB). `.n-room` covers the strip from `top: 26%` (the clock) to the bottom — user didn't want the photo stretched over the whole strip (too much crop) — with a linear mask fading its top edge into the black. Two layers of the same image (`85% 0% / cover`): `.n-room-dark` `brightness(0.17)` (outlines only; `0.34` when the lamp is on) and `.n-room-lit` `brightness(1.3)` shown only inside a soft radial mask. The mask is **written by JS every frame** (eased follow + radius grow/shrink) — a CSS-variable-driven mask computed correctly but Chrome didn't repaint it. Mouse: follows pointer, shrinks away on leave; touch: lights at the finger, fades 1.4s after lift. Nothing is baked into the photo. Cats + lamp stay separate layers with their own clicks.
- **s91 night strip rework (2026-11-25):** (1) **Unlit lamp hidden** — `.n-lamp-img--off` carries the same flashlight mask as `.n-room-lit` (the flashlight script writes both every frame, converting the circle into the lamp image's own coordinates), so the lamp is pure black until the pointer/finger passes over it; click still toggles `.n-lamp-on`. (2) **Sizes:** cats 80 % (`clamp(72px, 41.6cqw, 200px)`), lamp 130 % (`clamp(125px, 18.85vh, 273px)`, `--lw` `clamp(130px, 19.5vh, 286px)`); 150 % was too big. (3) **Cats sit on the strip's bottom edge** (`bottom: safe-area − catW×0.156`), no longer on the lamp's base line. (4) **Lamp on = whole room lit:** `.n-lamp-on .n-room-dark` → `brightness(1.05) sepia(0.12)`; the beam cone is switched off (`.n-lamp-on .n-beam { opacity: 0 }`, markup kept). The lit photo `lamp-on.jpg` has a glow column all down the pole that read as a bright rectangle, so `.n-lamp-img--on` is masked to an ellipse around the shade and the pole/base come from `lamp-off.jpg` (`sepia(0.45) brightness(1.15)`, mask lifted with `!important`). Shade glow + `::after` halo stay. (5) **Small cat's eyes yellow-green:** `.n-cat-b` adds `hue-rotate(28deg)` (55deg was too green); only the eyes have colour.
- **Search on every layout (s88):** six `[data-search="n|d"]` boxes, one visible per width — desktop strips (>900px, day `top:47%`, night under the clock); `.search-tablet` inside the left glass panel for 601–900px (strip hidden there); `.search-mobile` in the unlocked mobile panel (≤600px), both under the tagline rule. One script mounts all of them (shared Pagefind load). In-panel boxes (`.search-inline`) anchor results with CSS `position:absolute` under the bar — the glass `backdrop-filter` makes `position:fixed` resolve against the panel, which threw the list off to the side. Inputs are 16px in panels so iOS doesn't zoom on focus. Cats + lamp remain desktop/landscape-only (the strip).
- **Night search bar (s88, 2026-10-16):** `.n-search-wrap` sits *inside* `.n-clockwrap`, right under the clock (in flow, `margin-top: clamp(10px,2.5vh,28px)`) — not %-positioned like the day bar, because the night clock shifts once weather loads and a fixed % overlapped it on short screens. Brighter than first draft at the user's request: bar `rgba(212,203,232,0.20)` + border `0.45`, text `#F3EFFF`, placeholder `0.72`. `.n-clockwrap` z-index 6 so the results panel sits above cats (4) and lamp (3). One shared search script picks `d`/`n` ids and classes by `_isDay`. `#nStrip` no longer `aria-hidden` (it holds an input).
- **2026-12-04: knitting icon + `/yarn` removed** (user no longer has time to knit) — contact row back to LinkedIn · Email · Get QR code; all `.knit-*` CSS removed; `/yarn` 301 → `/`. Kept: BaseLayout `noindex` prop (generic).
- **s91 (2026-11-25) — knitting easter egg + layout (knitting part since removed):** contact row is now LinkedIn · Email · **knitting icon** · Get QR code (all four versions). The icon is `public/images/knit-mark.png` (the user's line art, strokes thickened, transparent) used as a CSS `mask` on `.knit-icon` with `background: currentColor`, so it takes each theme's link colour; no text, `aria-label="Knitting"`. Wobble animation on hover (desktop) / once 3 s after load (touch), off under reduced motion. Links to the hidden **`/yarn`** page (`src/pages/yarn.astro`, placeholder): not in nav, `noindex` via the new `BaseLayout` `noindex` prop, which also sets `data-pagefind-ignore="all"` on `<body>` so Pagefind skips it. Desktop/tablet tagline is 2 lines ("Making sense of numbers / and landscapes.") using `br.tag-br2`/`br.tag-br3`; a container query (`@container (max-width: 340px)`, the glass panel is the size container) falls back to the old 3 lines when the panel is narrow. Phone markup keeps 3 lines. Glass bottom padding raised to `clamp(32px, 9cqh, 110px)` so the content no longer sits on the bottom edge. Contact row wraps; under `@container (max-width: 380px)` the QR button drops to its own line (was clipped at 601–800 px night, 601–700 px day, and 901 px). Audit at 375/390/430/600/601/768/820/900/1024×768/1024×1366/1180/1366, day+night, production build: no overflow, nothing clipped. ⚠️ The dev server served stale CSS for these rules — verify container-query changes with `npm run build` + `astro preview`.
- **Contact links (s88, 2026-10-16):** LinkedIn · Email · Get QR code & share — Red Note (Xiaohongshu) removed from all four versions (desktop/mobile × day/night) at the user's request; don't add it back.

---

## Mobile Homepage (`#homeMobile`, ≤600px only)

Independent mobile-first section, never shown on desktop. JS sets `#homeMobile.day` class based on `_isDay`.

**Day/Night detection:**
- `_realHour = new Date().getHours()` — always real clock (never overridden by `?preview`)
- `_isDay = _hour >= 6 && _hour < 18` — controls layout; greetings/messages always use `_realHour`

**Lock screen (`.m-lock`):**
- `position: fixed; inset: 0; z-index: 100`
- Two `<img>`: `.m-bg-night` (`homepage-ferris-original.jpeg`) / `.m-bg-day` (`homepage-morning.jpg`, `object-position: center 30%`)
- Clock `id="mTime"`: Barlow Condensed 700, `font-size: 36vw`
  - Night gradient: `rgba(230,235,252,0.95) → rgba(215,200,238,0.88)` (purple)
  - Day gradient: `rgba(165,174,184,0.95) → rgba(110,123,129,0.88) → rgba(48,64,60,0.82)` 175deg
- Status bar / date / weather: night = `rgba(255,255,255,0.92)` · day = `#6E7B81`
- **Dismiss:** swipe up ≥40px or scroll wheel → `.dismissed` → slides up. `/#open` hash skips lock + notice directly to menu.
- **Safari fix (s72):** `.m-lock-bg img` display rule needed scoping to `.m-lock-bg .m-bg-night/.m-bg-day`. `inset: -10px` bleeds image past container. `viewport-fit=cover` in BaseLayout viewport meta.

**Message card (`.m-msg-card`):**
- Night: purple tint `rgba(196,168,224,0.18)` · Day: sage tint `rgba(168,212,184,0.18)`
- Structure: `[Opening] [Weather sentence] [Closing]`
- Opening from `_realHour`: Good morning (<12) / Good afternoon (12–18) / Good evening (18+)
- Closing: day = "Hope you enjoy this little corner of the internet!" · night = "Thanks for stopping by. Make yourself comfortable!"
- Shared `_pickWeatherMsg(temp, code, wind, city, pool, isDay)` function

**Weather condition pools:**
- `_WM_NIGHT` (9): clear / warm / cool / cold / rain / snow / fog / wind / thunderstorm
- `_WM_DAY` (9): sunny / warm(≥26°) / mild(20–26°) / cool(<20°) / rain / thunderstorm / fog / snow / wind
- Day priority: thunderstorm > snow > rain > fog > wind(>30) > temp≥26→warm > clear(WMO 0/1)→sunny > temp≥20→mild > cool

**Screen-size notice (`.m-notice`):**
- Night: dark purple overlay + purple card border/button
- Day: dark green overlay `rgba(8,22,14,0.90)` + sage green `#A8D4B8` card

**Content sections:**
- `.m-open-night` — `homepage-ferris-original.jpeg` blurred + `rgba(15,8,38,0.48)` overlay + `n-glass m-glass`; QR button `id="mNightCardBtn"`
- `.m-open-day` — `homepage-morning.jpg` blurred + `rgba(8,28,15,0.48)` overlay + `d-glass m-glass`; QR button `id="mDayCardBtn"`
- Both QR buttons bound to `_openModal` alongside desktop `nCardBtn`/`dCardBtn`
