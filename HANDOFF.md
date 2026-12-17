# Handoff — Zayden Chua portfolio

Last updated: 2026-12-18

> **Update this file and `README.md` after every relevant change**, in the same
> task, before calling the work done. `CLAUDE.md` defines what counts as
> relevant. This file is the record; the README is the manual.

---

## The goal

A personal portfolio site for **Zayden Chua**, a second-year Information
Technology student at Singapore Polytechnic (Applied AI & Data Analytics,
Apr 2025 — Apr 2028).

The site exists to show **what he does outside class** — running events and
publicity for two School of Computing student groups, and volunteering with a
temple community he has belonged to since 2012. Those three are the site's
spine: the **Involvements** section tells them one by one. It is not a
freelancer portfolio and does not advertise availability for work.

The current direction is a **single-page, cinematic scroll site modelled on
jeskojets.com**: dark and light sections inverting, large extended display type,
photography carrying the page, and slow, settled scroll-driven motion.

---

## Current state

**Committed and pushed 2026-12-02** as *Restore Projects, rework Skills, and add
real event content* (`fa96d38`), on top of `414f8a9`. Live on Vercel and checked
there: no console errors, carousel drag and swipe work. Zayden closed the session
on 2026-12-02 and will return when something needs updating; no agenda set. This
note was written after the push, so it is uncommitted.

Build is clean (`astro check`: 0 errors, 0 warnings, 0 hints). Checked in
headless Chrome against the production build at 1280×720, 1440×900, 1920×1080,
2560×1440, 390×844 and reduced motion: no console errors, no horizontal
overflow, themes alternate, every event plays in order, and SOCC's six events
fit. Nav anchors land at 0px, except Contact at 2560×1440 (165px, because the
page ends).

Everything below in this section describes the earlier 2026-09-25 release.

**Committed and pushed on 2026-09-25** as *Rebuild Involvements around three
commitments* — the new Involvements section replacing the old track and
Experiences, the About rename, the reorder and re-theme, and the new contact
email. A push to `main` triggers Vercel's production deploy at
https://zaydenchua-portfolio.vercel.app.

**Live and verified.** `main` is `50d65f0`, in sync with `origin/main`. Vercel
served it 16 seconds after the push, and the full browser check below was
re-run against the live site with the same results: no console errors, all
15 beats in order with a transition into each, the lists fitting, and the
phone and reduced-motion layouts complete.

**This note is uncommitted by Zayden's choice** — it goes in with the next
session's commit rather than a commit of its own. `git status` will show
`HANDOFF.md` modified at the start of the next session; that is expected.

Build is clean (`astro check`: 0 errors, 0 warnings, 0 hints).

The change was verified in an isolated headless Chrome against the production
build, at 1440×900, 1280×720 and 390×844 and with `prefers-reduced-motion`:

- No console errors, no horizontal overflow, all four nav anchors land at 0px
- Held layout at both desktop sizes: wheeling through the section produced all
  15 photo beats in the data's order, with the right photo, caption and count
  each time, and a transition into every one of them; the list fitted the view
  at every sample; photos sat exactly on the frame (0px offset); every opener
  opened fully and sat below the nav
- Stacked layout (phone, reduced motion): all 12 events' details open, all 6
  event photos visible, all 3 opener titles visible, no held frame
- About, Skills and Contact read correctly in their new themes, including the
  candidature drawing and the contact form

Still never checked: the contact form actually submitting to Formspree.

```
main  [in sync with origin/main]
  50d65f0  Rebuild Involvements around three commitments
  a7e0958  Point the site at its real domain, wire the form, hide Projects
  c995dda  Rebuild the portfolio as a single cinematic scroll page
  d91fbd1  Rebuild the theme in monochrome, restore Projects, lift type scale
  0477a3a  Rebuild portfolio around student profile and deep blue theme
  2512295  initial portfolio setup
```

`c995dda` carries the whole rebuild — 52 paths: 19 new, 13 modified, 12 deleted
and 8 renamed (the photos, moved from `public/photos/` to `src/assets/photos/`
with slugged names; git recorded all eight at 100% similarity). It sits directly
on `d91fbd1`, so the merge into `main` was a fast-forward with no conflicts.

`src/lib/reflect.ts` was **deleted** in that commit: the WebGL water field from
the previous design, unimported since the rebuild. Its last committed form is at
`d91fbd1`; the working-tree tweak it carried (pointer interaction off, +23/−14)
was discarded deliberately and is gone.

### Stack

| Package | Version | Used for |
| --- | --- | --- |
| Astro | 7.2 | Static single page, islands |
| React | 19.2 | Two islands only: `Nav`, `ContactForm` |
| Tailwind CSS | 4.3 | Tokens via `@theme`, some utilities |
| GSAP (ScrollTrigger, SplitText, CustomEase) | 3.15 | All scroll-driven motion |
| Lenis | 1.3 | Smooth scrolling, driving ScrollTrigger |
| Motion (Framer Motion) | 13.3 | Form feedback only (the menu moved to GSAP on 2026-12-17) |

Removed in this rebuild: `animejs`, `@react-spring/web`.

GSAP 3.15's public npm package includes SplitText and CustomEase — no Club
licence needed.

### Page structure

One page, `src/pages/index.astro`. Sections in order, with their theme:

| Section | id | Theme | In nav | Content |
| --- | --- | --- | --- | --- |
| Hero | `hero` | ink | — | Statement, intro, portrait, four facts, scroll cue |
| About | `about` | ice | About | “About me.” — bio, four pillars |
| Involvements | `involvements` | ink | Involvements | SOCC, SOCA, the temple: group-photo opener, then a held photo frame beside the event list |
| Skills | `skills` | ice | Skills | Skills table, then a continuous loop of five soft-skill cards |
| Projects | `projects` | ink | Projects | Four project cards in a sideways track |
| Contact | `contact` | oxblood | Contact | Form, email/socials, local time, based in |

Ink and ice must alternate; Contact is oxblood and stays last. **Reordering sections means re-checking the theme of
each one** — two adjacent sections of the same theme lose their boundary.

### Design system

All tokens live at the top of `src/styles/global.css`.

- **Palette (Obsidian, 2026-12-17):** ink `#111217`, ice `#dfe5eb`, racing red
  `#ef233c`, oxblood `#4a0f1a` (Contact), and `#07080a` for text on red. Each section takes `.t-dark`,
  `.t-light` or `.t-accent` (Contact only), which set `--bg`, `--fg`, `--mut`,
  `--rule`, `--field` and `--hover` (the link hover colour, red everywhere)
- **Red is used for:** the first sentence under a heading (`.ds`, split off by
  `firstSentence()` in `src/lib/text.ts` — the wording is untouched), link
  hovers, the menu button on dark sections and Contact, and Contact's Send
  button
- **Type:** Archivo, one family across its width axis — `wdth 125 / wght 700`
  for display, `wdth 112` for body, `wdth 100` tracked uppercase for meta.
  Loaded from Google Fonts with the `wdth` axis requested explicitly
- **Scale:** `--d-xl`, `--d-l`, `--d-m`, `--d-s`, `--body`, `--meta`
- **Easing:** `--ease-cinematic: cubic-bezier(0.62, 0.05, 0.01, 0.99)`
- **Hero portrait knobs:** `--portrait-w` (size) and `--portrait-inset`
  (distance from the right edge), on `.hero`

---

## Files

### Content — edit these, not the components

| File | Holds |
| --- | --- |
| `src/data/site.ts` | Name, course, location, timezone, email, hero, nav, social links |
| `src/data/about.ts` | Bio, pillars, skills table and cards |
| `src/data/involvements.ts` | Three commitments: name, short label, since, roles, group photo, events (name, year, blurb, specs, photos). Its types live in the same file |
| `src/data/projects.ts` | Projects wheel: heading, lede, four projects, each with an optional `contribution` and an `accent` |
| `src/data/types.ts` | `Project` (a `TrackItem` plus `contribution` and `accent`) — the project shape. No content |

Adding an event, a photo or a project is one array entry. Placeholders are in
square brackets: `grep -rn "\[" src/data/`

### Components

| File | Purpose |
| --- | --- |
| `src/components/sections/Involvements.astro` | Involvements: openers, event rows (details, photos, or a desktop-only `[PHOTO]` placeholder), and the desktop-only stage (frame ground, progress line, caption) |
| `src/components/TrackSection.astro` | One pinned horizontal track. **Unused since 2026-12-18** (Projects became the wheel); kept until Zayden decides |
| `src/components/TrackCard.astro` | One track card. **Unused since 2026-12-18**, as above |
| `src/components/sections/*.astro` | One file per section. `Projects` renders the stacked list that `projectWheel.ts` turns into the wheel |
| `src/components/Nav.tsx` | React island. Name mark, round three-line menu button, and the panel it grows into (GSAP clip-path). Button colour follows the section under it |
| `src/components/ContactForm.tsx` | React island. Validates and posts to Formspree |

### Plumbing

| File | Notes |
| --- | --- |
| `src/layouts/BaseLayout.astro` | Head, font link, nav, single motion entry |
| `src/lib/motion.ts` | **All scroll motion**, plus the heading letter push and portrait tilt. Single entry: `initMotion()` |
| `src/lib/projectWheel.ts` | The Projects wheel: scroll capture, spring, title roll, and the WebGL pictures. Started from `initMotion()` |
| `src/lib/text.ts` | `firstSentence()`: splits off a lede's first sentence so it can be set in red |
| `src/styles/global.css` | Tokens, section themes, every component's CSS |
| `src/assets/photos/` | Real photos named `<group>-<event>-<what>.jpg`, processed by `astro:assets`. See *Photos added 2026-10-05* |
| `public/og-image.jpg` | Link-preview picture (hero screenshot). Retake when the hero changes |
| `tools/crop-tool.html` | Standalone dev page for choosing each photo's `focus`; not part of the site build |
| `README.md` | The manual: running, editing content, how the pieces work. Kept current |
| `CLAUDE.md` | Loaded by every Claude Code session started in this folder. Holds the rule to keep this file and the README current, and Zayden's working preferences under **Working with Zayden (Preferences)** |
| `docs/superpowers/specs/2026-09-16-cinematic-portfolio-design.md` | Original design spec for the rebuild — now partly out of date |
| `docs/superpowers/specs/2026-09-25-my-commitments-design.md` | Design spec for the section, as approved while it was called My commitments. A snapshot of the decision; Zayden chose to keep both specs |

---

## What changed

### Projects becomes a wheel (2026-12-18)

Built from the approved preview (https://claude.ai/artifact/9vCtHkugr2YPxK2N1cpJSm,
Projects tab), after several rounds there: modelled on carterogunsola.com.
**Not committed yet.**

- **Motion (Zayden's choice "A"):** one flick moves one project; the wheel takes
  the scroll while it fills the screen and lets go at either end. Mouse and
  trackpad go through Lenis's `virtualScroll` hook; touch and keys are read
  directly. The flick that arrives only settles the wheel into place. A spring
  gives about 10% overshoot (he asked for the card to go past and pull back)
- **The bubble:** the pictures are drawn in plain WebGL so they bulge as they
  move, curved at rest, lens-magnified at the centre. He rejected the colour
  split and grain he first saw (he called it blur)
- **Title roll:** two centred lines, old out and new in, clipped only top and
  bottom; title `clamp(1.75rem, 2.9vw, 2.75rem)` so "Smart Campus" clears the
  tile at 1100px
- **Tiles:** each project's own colour (his pick over site red): glow, border,
  labels. "What I did" holds `contribution`; the middle holds only the
  description
- **Copy (approved by him):** Smart Campus's blurb is now a description
  ("…Bookings, campus updates and usage analytics sit in one place…") and its
  old second half became its contribution. OCBC TREE got a contribution ("I
  built the FastAPI backend…"); he did everything but the Obsidian part, and
  asked for it phrased as what he did. LCK Tech and Beast Ascent are solo: no
  contribution
- **Layouts:** wide (≥1100 × 600) arc left, tiles right; narrower (≥700 tall)
  arc across the top with a compact tile below; otherwise, and with reduced
  motion or no JS, a plain list. The wheel measures the longest project first
  and keeps the list if it would not fit
- **Touch:** `scroll-snap` (coarse pointers only) stops a fling at the wheel's
  top; menu jumps disable it (`.is-jumping` in `wireAnchors`)
- **Removed from use, not deleted:** `TrackSection.astro`, `TrackCard.astro`,
  the `.track*`/`.card*` CSS and the `[data-track]` block in `motion.ts`.
  `projectsEyebrow` was deleted from `projects.ts` (only Projects used it)
- **Checked** on the production build in headless Chrome (SwiftShader WebGL):
  1440×900 and 1100×800 (arrive, step 1→4 one per flick, trackpad burst = one
  step, page scrolls on after the last, back up re-enters), 390×844 touch
  (swipes step both ways), 390×664 and reduced motion (plain list). No console
  errors, no sideways overflow. **Not yet checked on a real phone** — the
  touch snap and WebGL speed need a real device
- **Bug found and fixed the same day: the page stuck at Projects.** Zayden
  could not scroll past the section in `npm run dev`. Cause: two things in the
  wheel hook. (1) Arriving, it settled the wheel with a 0.7s `lenis.scrollTo`;
  under a steadily rolled mouse wheel that scroll stalled about 42px short,
  and every event after it was swallowed while "arriving", so nothing moved
  again. (2) After a step it waited for a 140ms pause in wheel events before
  the next one, which a steady roll never gives. The headless tests had sent
  notches 700ms apart, so they passed. **Fix:** the arrival glide is now done
  frame by frame in the wheel's own loop (immediate `scrollTo` each frame,
  snapping the last few pixels, since the browser rounds scroll to whole
  pixels); a new push is a pause *or* another equal-sized mouse-wheel click; a
  push made mid-move is queued and played once the card is nearly home; and on
  the first and last project the wheel lets go only after the card has
  settled and a new push comes, so the end project is not skipped. Checked
  with in-page wheel events at real speed (a click every 60ms; trackpad
  flings of decaying steps): steady roll goes 1→4 and on, and back 4→1 and
  up; each fling moves exactly one, in dev and production. **Trap for later:**
  test wheel code at real event speed, not only with spaced-out notches

### Obsidian palette, morphing menu, interactive headings (2026-12-17)

Built from Zayden's picks in the preview artifacts "Portfolio motion preview"
(https://claude.ai/artifact/4a55130f-5045-4445-8678-9ed8ef97a595) and "Portfolio
menu and accent preview" (https://claude.ai/artifact/WzwgRXozbGK4UWV5igMN8d).
He approved the final preview before the build.

- **Colours:** espresso and cream replaced by ink `#111217` and ice `#dfe5eb`,
  with racing red `#ef233c` as an accent ("Bold": the Contact section is red).
  Favicon, `theme-color` and the skip link follow. The link-preview picture
  was retaken
- **Red description:** the first sentence of the hero intro, the About bio,
  and the Skills and Projects ledes is red. The full stops are no longer the
  accent. Red text is below the 4.5:1 reading guideline (about 4.4:1 on ink,
  3.3:1 on ice); Zayden was told and chose it
- **Hover:** links turn red on hover; on the red Contact section they turn ice
- **Headings:** every `[data-split]` heading (hero and section titles) now
  flies in letter by letter from scattered positions ("Medium"), replacing
  the line-mask rise. Once home, letters near the mouse are pushed away and
  drift back. Mouse only, off under reduced motion
- **Portrait tilt:** the hero portrait leans toward the mouse (up to 8°)
- **Menu:** the old top bar of links and the full-screen mobile panel are
  gone. A 46px round button with three lines sits top right on every screen
  (red on ink sections, ink on ice and on red). Pressing it grows it, by a
  clip-path, into a rounded ice panel on the right: section links (the current
  one grey, hover red), a red round close button, Email/LinkedIn/GitHub, and a
  Contact photo card (`socc-foc-group.jpg`). Scrim click, Escape and Close shut
  it; focus moves into the panel and back to the button; Lenis stops while it
  is open. The menu now uses GSAP, so Framer Motion is left only in the form
- **Fewer lines:** dividers between the hero facts, the line above each
  project card's label row, the "Project" label itself and the spec-table rules
  are gone
- **Banners re-padded:** the Movie Night 2025/2026 and Shirt Sales banners had
  the old espresso baked into their 4:3 padding, which showed as brown. Redone
  from the Drive originals on ink `#111217`, same sizes. Any future padded
  image must use the current section colour
- **Contact is oxblood, not red:** Zayden found the full red section too
  glaring and picked oxblood `#4a0f1a` from
  https://claude.ai/artifact/9SHXDrMibNJmunfXLdZN8b (also offered: deep red,
  ice with red details, graphite with red heading). Ice text, red Send button,
  red menu button and link hovers
- **Menu tweaks after review:** the panel links were in Archivo's narrow cut
  (as in the reference) and looked unlike the rest; they now use the heading
  setting (`wdth 125`, `wght 700`). Zayden did not want the group photo on the
  Contact card, so it was plain oxblood until he picked another photo
  (added 2026-12-17, see *Outstanding — 2026-12-17*)
- **Anchor links** are handled by one document listener in `motion.ts`, so
  links rendered by React (the panel) scroll through Lenis too
- Checked in headless Chrome at 1440×900 and 390×800, and with reduced motion:
  menu open/close/Escape/links/card, focus, button colours per section, red
  hovers, letter push, tilt, no sideways overflow, no console errors

### Link preview picture (2026-12-03)

Zayden noticed LinkedIn previewed the site with his portrait: with no
`og:image`, it took the first large image on the page. Added
`public/og-image.jpg`, a 1440×756 screenshot of the hero after the arrival
animation (headline, intro, portrait and the four facts), taken in headless
Chrome from the production build, plus `og:image` (with size and alt) and
`twitter:image` tags in `BaseLayout.astro`. It is a fixed file: **retake it if
the hero changes** (steps in README *Link previews*). Showing the entire
scrolling page was not attempted — at preview-card size it would be
unreadable. **Committed and pushed 2026-12-03** as `8c254d8`; Vercel serves
`/og-image.jpg` and the live page carries the tag. LinkedIn's cached preview
needs a refresh through Post Inspector. This note was written after the push,
so it is uncommitted.

### Projects restored, events updated (2026-12-01)

- **Projects** renders between Skills and Contact and is in the nav (colours
  changed again on 2026-12-02; see *Page structure*). Four cards: Smart Campus, LCK Tech, Beast
  Ascent, OCBC TREE. Blurbs were drafted from each project's own code and docs
  were revised from his notes; OCBC TREE shows *Programme* instead of *Outcome*
- **Pictures are links.** Zayden disliked the first display (cropped, drifting
  screenshots), so each picture is now the live site's home screen at 16:10 and
  opens that site in a new tab (`TrackItem.href`, *Visit site* label). The
  drift tween, overscan and greyscale are gone
- **Smart Campus is on Render and sleeps**: it took over a minute to wake when
  checked, showing Render's loading page. The card links to `/html/index.html`,
  because `/` is a login form.
- **Events:** SOCC gained Movie Night 2026 and SP ScreamFest (2026, assumed), and
  lost Sustainability Hackathon (no photos). SOCA gained SP Open House 2027
  (Deputy Coordinator) and lost DSTA BrainHack, also removed from About
- **`[PHOTO]` placeholder made opaque:** the previous photo showed through it
- **Deleted:** the three unused `project-0n.jpg` placeholders
- **Three bugs in the hidden section, fixed:** the height cap on `.card-img`
  shrank its width too, so pictures stopped short of the card; pinned cards ran
  under the nav on short screens; cards touched the right edge on phones


### Photos added to Involvements (2026-10-05)

Zayden replaced the eight old photos with sixteen new ones, named by event.
**Committed locally, not pushed.** `astro check` and `astro build` pass, and
the layout was checked in headless Chrome.

- **Wired in:** SOCC group `socc-mc-group`; Freshman Orientation Camp three
  photos; Hearts & Homies (the old `hearts-and-homies.jpg`, restored from git
  and renamed `socc-hearts-and-homies.jpg`); SOCA group `soca-mc-group`; SP Open
  House two; SPxHP Workshop two; Industry Connect two; the temple's three events
  four photos. Movie Night, Shirt Sales, Sustainability Hackathon and DSTA
  BrainHack keep their `[PHOTO]` placeholders
- **Optimised copies, not the originals.** The camera files were 10–15 MB each.
  Each was auto-rotated, resized to ≤2400px, saved as JPEG q82 (EXIF/GPS
  dropped) under a new slugged name. `soca-open-house-selfie` is cropped from a
  video screenshot to remove its black side bars and scrub bar. The originals
  (`soccMCgrouppic.jpeg` and the like), the HEICs and the PNG screenshots were
  **sent to the Recycle Bin on 2026-10-05**, so `src/assets/photos/` holds only the
  17 files the site imports. They are not in git either; restore from the Bin
  if a better crop is ever needed
- **HEIC:** the build cannot read the two HEICs (libheif refuses their
  reference count; sharp fails the same way). They were converted with the
  `heic-convert` package (installed in a scratch folder, not the project) at
  full size, then resized like the rest: `temple-pta-12-apr` (2400×1350) and
  `soca-spxhp-workshop-oc-group` (1350×2400). Zayden's earlier PNG screenshots
  of them were softer and were deleted. The HEICs are in the Recycle Bin with the other originals
- **Skills cards are placeholders** (`skill-01`…`04`) because their four photos
  were deleted. `about.ts` alt text is "Placeholder image"
- **Temple retold as what it does (2026-10-05).** Zayden did not want dated
  events for the temple, so its `events` are now four categories, in his order:
  *Giving back to the community*, *Tutoring kids* (academically and morally),
  *Annual events* (A camp, B camp, C camp — their literal names — and food fairs) and *Overseas trips*. No
  component change beyond one optional field: `Commitment.listLabel` replaces
  "4 events" with "What we do". The left-hand `year` is now `01`–`04` (any
  short mark works), and a category's items go in its `specs` rows — Annual
  events has *Camps: A camp · B camp · C camp* and *Food fairs*. Spec labels
  for the others are *Role / Who it serves / How often* (Tutoring: *Covers:
  Academic and moral*). A separate placeholder blurb (`CATEGORY_BLURB`) says
  "what this is" rather than "what this event was". **Photos are attached on
  guesses, not confirmed:** the A camp photo (`temple-acamp-group.jpg`) → Annual events (certain); the two `PTA`
  slides → Tutoring; `FTjdy` → Giving back; Overseas trips has none. Checked
  in headless Chrome at 1440×900 and 1280×720: four beats in order, the list
  fits, no console errors
- `portrait.JPG` was renamed to `portrait.jpg` so the file matches what git
  and `Hero.astro` expect on a case-sensitive host
- **Crop tool and `focus`.** `Photo` in `involvements.ts` gained an optional
  `focus` (a CSS `object-position`, e.g. `'50% 28%'`), applied by
  `Involvements.astro` to the opener and event images. `tools/crop-tool.html` is a
  standalone page (open it from disk) where Zayden drags each photo inside the
  real frame shapes and copies the result; Claude then writes the values into
  the data. Position only, no zoom, one focus point per photo for all its
  frames. Smoke-tested in headless Chrome (drag, nudge, copy), no console
  errors. Its `PHOTOS` list is hard-coded and must be extended with new photos.
  Zayden chose crops on 2026-10-05; 11 photos have a `focus`, the other five
  were left centred
- **Hero portrait: cropped, and now static (2026-10-05).** The self portrait is
  small in its photo, so a focus point was not enough: `portrait.jpg` is **cut
  from a kept full copy, `portrait-full.jpg`**, using a box chosen in the crop
  tool's *Self portrait* entry (position and zoom, locked to 3:4). Zayden's box
  was left 12.6%, top 18.9%, width 62.4% (of a 0.577-ratio box); it is cut as
  194,387 958×1277. He disliked how the old scroll drift revealed more of the
  picture, so the drift is gone: the `img` tweens (`yPercent -14`, and the
  portrait's `-6`) were removed from the hero timeline, `data-parallax-img` was
  dropped, and `.hero-portrait img` is `height: 100%` instead of 130%. The
  arrival rise (8% up, scale 1.04 → 1) stays; the headline still drifts. Because
  the 130% overscan was what cropped the lower fifth of the old picture, the cut
  keeps only what he saw on arrival. Checked in headless Chrome: after a
  300px wheel the frame moved exactly 300px with the page, the picture's offset
  inside it stayed 0, no console errors. On a phone the portrait is a faint
  full-bleed background and crops to a narrow slice of the cut (the subject is
  mostly off to one side there); an `object-position` for it would be a one-line
  change. Always re-cut from `portrait-full.jpg`, never from `portrait.jpg`
- **Wider photo frame (desktop).** Zayden asked for more room for the photos.
  The frame used to start at 50% of the screen and was nearly square (~1.15:1),
  which cropped wide group photos hard. It now starts at `--split: 0.38`
  (`0.48` at ≤1100px) and the list column is calculated from it, so one number
  moves both. At 1440×900 the frame is 835×558 (~1.5:1) and the list 418px
  wide; at 1280×720 742×446 and 371px. Event details text is unchanged (he
  chose a narrower column over shorter copy). Checked in headless Chrome against
  the production build at 1440×900, 1280×720, 1024×768 and 390×844: the list
  fits with details open at every desktop size, every beat showed, no console
  errors. Photo widths in `Involvements.astro` now include 1800 and `sizes` is
  62vw. Frames elsewhere: phone/tablet event frame is 4:3; the opener is ~1.85:1
  on desktop and ~0.62:1 on a phone
- **Portrait photos in landscape frames** (`socc-mc-group`,
  `soca-industry-connect-emcees`, `soca-spxhp-workshop-oc-group`) crop hard; the
  crops are set, but Zayden should still look at them on the page
- The closeup (`soca-industry-connect-emcees`) and the open-house selfie show
  a name tag with a full name

### Photos from Google Drive (2026-12-01)

Drive for desktop mounts his Drive at `G:`, so the folder is read directly and
`CLAUDE.md` has a rule to check it each session. The claude.ai Drive connector
returned nothing and is not used.

Added: Shirt Sales and Movie Night 2026 banners (3:1, set on an espresso 4:3
ground so frames do not crop them; Shirt Sales is only 903px wide and looks
soft), SP ScreamFest group, and two Taiwan photos. Movie Night is matched to
2026 by the date on the banner. Three files had `.130Z`-style extensions and are
JPEGs. He confirmed the people in the photos are fine with publication.

Added 2026-12-02: Movie Night 2025 banner and the temple opener
(`temple-group.jpg`, from FTtitlepic). *Giving back* and *Tutoring kids* are
merged, so the temple has three entries. Overseas trips names the UK, India and
Australia as trips the temple runs; he has only been on Taiwan.

**Drive photos already used:** Acampgrouppic, FTjdygrouppic, FTtitlepic,
MovieNight2025, MovieNight2026 (was MovieNightBannner), PTA12apr, PTA20sept, SPOHfgpic, SPOHgrouppic, SPscreamfestHalloween, ShirtSales,
industryconnectGrouppic, industryconnectcloseup, portrait, socaMCgrouppic,
soccFOCflagmakingpic, soccFOCflagwavingpic, soccFOCgrouppic, soccMCgrouppic,
spXhpOCgrouppic, spXhpgrouppic, taiwanAirportGrouppic, taiwanGrouppic, ContactCardPic

### My commitments replaces Involvements and Experiences (2026-09-25)

Zayden asked for the site to be told by organisation: SOCC, SOCA and the
temple, each with its events, with photos arriving as you scroll. The design
was settled on live previews before any code changed — all three rounds are
versions of https://claude.ai/artifact/PDztunwcSdAXSFjXv3wUAv:

1. Three readings of "pictures appear as you scroll": (A) a sticky photo frame
   beside the list, (B) full-screen group-photo chapter openers with staggered
   prints, (C) the Experiences index with small pop-in photos. Zayden chose A
   with B's openers
2. The same, with a control for scroll per photo. He chose **⅔ of a screen**
3. Used in place of Involvements, with each event's details dropping open as it
   is shown. Approved, including the deletions below

What that did to the page:

- **Involvements and Experiences are gone.** Deleted: `Involvements.astro`,
  `involvements.ts`, `Experiences.astro`, `experiences.ts`; `TrackSection`'s
  `intro` prop; the opener branch and both Experiences blocks in `motion.ts`;
  `.track-intro*` and the Reach `.index-*` CSS. All recoverable from `a7e0958`
- **The Experiences list seeded the new data.** Its 14 entries became roles and
  events under the three commitments; its photos moved onto the events they
  show. The *six-photos-three-events* problem is gone with it — a photo now
  belongs to an event, and an event can have several
- **"The short version." → "About me."**
- **Reordered and re-themed:** Hero → About (now cream) → My commitments
  (espresso) → Statement (moved from 2nd to 4th, stays cream) → Skills (now
  espresso) → Contact (now cream). Nav: About · Commitments · Skills · Contact
- **Renamed back to Involvements** the same day, at Zayden's request: heading
  "Involvements.", nav label Involvements, anchor `#involvements`. The files
  followed: `commitments.ts` → `involvements.ts`, `Commitments.astro` →
  `Involvements.astro`, and the heading export is `involvementsSection`. They
  reuse the deleted files' names, so git shows them as **modified**, not new.
  The list and its type (`commitments`, `Commitment`), the CSS classes
  (`.commit-sec`, `.cm-*`), `--commit-hold`, `data-commitments` and the
  `motion.ts` names keep the commitment naming — each entry still is one

How it is built, and why:

- **The markup is the stacked layout** — details open, photos under each row —
  and `.is-staged` switches CSS to the held one. That keeps the site's rule that
  nothing is hidden in CSS: no-JS and reduced motion get the whole section
- **Held with `position: sticky`, not a GSAP pin.** Progress through each run's
  height picks the beat; one `ScrollTrigger` per run with `onUpdate`, no pin
- **Gate: wider than 860px and at least 720px tall**, the height the list needs
  with one event's details open
- **Photos are rendered once** and laid onto the frame by CSS variables shared
  with the frame, caption and progress line
- **An event with no photo gets its own `[PHOTO]` placeholder frame** in its
  row, desktop only. It first shared the chapter's group photo instead, which
  lost the transition between those events — see *What failed*. Zayden chose
  the placeholder over a repeated group photo
- **`--commit-hold`** in `global.css` is the one knob; `motion.ts` reads it
- **Openers start below the nav bar**, so the cream nav never sits on a bright
  photograph — the lesson from the old opener's nav problem, applied up front

### From five pages to one

The previous site (deep blue, then monochrome, Erode serif, five routes) was
rebuilt as a single anchor-scrolled page, porting a standalone design study
(`portfolio-mockup/index.html`) that had been built after jeskojets.com. That
mockup folder was **deleted** once the rebuild was verified; its seven photos
were byte-for-byte identical to ones already in the repo.

Deleted: `about`, `involvements`, `projects`, `contact` pages;
`PageHeader`, `RoundCarousel`, `InvolvementGroup`, `Section`, `ActionLink`,
`Footer`; `lib/animations.ts`; the old `involvements.ts` shape.

Next.js was the original brief. Astro was kept instead because the repo was
already Astro 7 with Tailwind 4 and GSAP, and rebuilding in place preserved git
history and the remote.

### Motion architecture

One rule: **scrubbed to scroll position → GSAP**. Since 2026-12-17 the heading
and portrait hovers (in `motion.ts`) and the menu panel (in `Nav.tsx`) are GSAP
too; Framer Motion is left only in the contact form's feedback. Lenis drives ScrollTrigger via the GSAP ticker rather than
running beside it.

What GSAP does: the hero (headline drift on scroll; the portrait rises in on load and tilts toward the mouse), SplitText letter
scatter-in and mouse push on headings, `data-reveal` entrances, the Projects
track, and Involvements — the openers and the held frame. Until
2026-09-25 it also drove the Involvements opening beat and the Experiences
index scrub.

### The Involvements opening beat — removed 2026-09-25

**Deleted with Involvements; the last working version is `a7e0958`.** Kept here
because the lessons below still apply to any "this becomes that" effect.

The section opened on **the first event card's own photograph at full viewport
size**, with "Planning is the easy half." over it. As the section pins, the
photo contracts onto the first card's exact rect while the heading rises beside
it; the overlay then dissolves in place, and the horizontal run begins.

It took three iterations to get right — see *What failed* for why:

1. A separate full-bleed section that pinned and contracted — landed at the
   right rect, but ~1 viewport of empty scroll followed it
2. Heading moved into that beat — composition fixed, but still two sections,
   so the photo scrolled off the top while the card rose from below: a
   ~990px gap
3. **Current:** the overlay lives *inside* the track's pinned viewport, one
   timeline for both phases. Measured gap: 0px

### Content and structure edits, in order

- Sections renamed: Work → **Involvements**, Reach → **Experiences**
- Event cards reset to `[EVENT 1–6]` placeholders, keeping the real photos
- Projects split out of Involvements into its own section, before Contact
- Tracks vertically centred while pinned
- Hero portrait moved up and in from the right edge
- Experiences and Skills swapped (themes flipped with them to keep alternation)
- Local time and location moved from Experiences to Contact; "Where" became
  "Based in", Singapore only; the city list was removed
- WhatsApp `zxyden` was added above email, **deliberately unlinked**, because
  usernames had no documented link format at the time. That changed — WhatsApp
  documented `wa.me/<username>` in July 2026 — but its regional rollout was
  still completing in September 2026, so rather than ship a link that might not
  open a chat, **the entry is commented out in `site.ts`** and the contact list
  shows email, LinkedIn and GitHub only
- Contact flipped to cream when Projects landed before it
- The Involvements opener flipped espresso → cream on 2026-09-22, for a softer
  hand-off into the cream track. The opening photograph's filter inverted with
  it (washed pale rather than darkened) and took a cream scrim, so espresso type
  reads over it whatever the picture. The section itself was always light
- `README.md` rewritten for the single-page site, and `CLAUDE.md` added with a
  standing rule: this file and the README are updated after every relevant
  change. `CLAUDE.md` also records Zayden's working preferences

### Tried and reverted

- **A blue palette** read off a photo of trainers (navy / ice / slate, plus a
  blue duotone on all photos). Built fully, then reverted at the client's
  request. The site is back on espresso/cream with untreated photos
- **A photo carousel for Involvements.** Explored 2026-09-22 and **deferred** —
  the track stays as it is for now. Three readings were built as a live
  comparison: https://claude.ai/artifact/2PSeWx985nfGKUD4xZWQaz — (A) the same
  scroll-driven track with photographs instead of cards, (B) a conventional
  one-up carousel with arrows and dots, (C) a photograph beside the card's spec
  table. The finding worth keeping: **only A preserves the opening beat**,
  because B and C are not driven by scroll position, so the full-bleed photo has
  nothing to contract onto — and both would move Involvements out of GSAP into a
  third React island. A and B also dissolve the six-photos-three-events problem,
  since a repeated photo caption does not read as a duplicate the way a repeated
  card title does; C does not
- **A scroll transformation on the hero itself.** Four options were built as a
  live comparison — https://claude.ai/artifact/4LucAUwBpjwgYmdgNq7uMR — then
  dropped. That idea was later applied to the Involvements opener instead

---

## What failed

Real traps. Most cost time and would cost it again.

### In the site

Several traps below come from the Involvements opener and the Experiences pin,
both removed on 2026-09-25. The code is gone; the lessons are kept because they
apply to anything similar.

**Two events sharing one frame element lose the transition between them.**
The held frame only wipes when the element on top changes. At first every
photo-less event in a chapter pointed at one shared group-photo element, so
Movie Night → Shirt Sales → Sustainability Hackathon (and SOCA's first three,
and all three temple events) changed caption and details but not the picture.
Zayden spotted it. Fixed by giving each such event its own placeholder frame.
A browser check now fails if two consecutive beats share an element — it
reported 6 missing transitions before the fix and 0 after.

**A photo inside a dimmed row dims with it.** In Involvements the event
photos live inside their rows but are laid onto the frame. Putting the
inactive-row opacity on the row itself would have dimmed the outgoing photo
while the next one wiped over it. The dimming targets the row's text children
instead (`.cm-row > :not(.cm-photos)`).

**Sets made on scroll escape `gsap.matchMedia` cleanup.** A context only records
what runs while its function executes. The frame's per-beat `gsap.set` calls
run later, from `onUpdate`, so crossing the breakpoint would leave their
transforms behind. The cleanup clears them by hand.

**A pinned section that doesn't fit the viewport loses its bottom half.** The
hero headline, the work cards' spec tables and the Experiences index all
overflowed at first. Fixed by resizing, and for Experiences by **gating the pin
on height** (`min-height: 860px`) — short screens get the progressive reveal
phones get, rather than crushed type.

**A track that doesn't overflow the screen still pinned.** Three project cards
fit a 1440px viewport, so the pin held scroll for zero horizontal distance and
the section looked stuck. Tracks now skip the pin when `distance() <= 0`.

**A match cut between two sections is not a handoff.** See the three
iterations above. Any "this becomes that" effect needs both elements inside the
same pinned container, or scrolling will separate them.

**The handoff showed the wrong photo.** The first full-bleed used `foc-event`
while card 1 used `foc-committee`, so the "seamless" landing would have swapped
pictures. The intro now takes its image from `items[0]` so the two cannot drift.

**The opener wasn't full-bleed.** The overlay covered the track viewport, which
the section's side padding inset by the gutter. The gutter now lives on
`.track-head` and `.track` instead, and `distance()` reads it from the track's
`padding-left`.

**A mobile override that never applied.** It was declared earlier in the
stylesheet than the rule it overrode; equal specificity, so the later rule won
at every width. **Overrides for `.track-intro` must stay below its definition.**

**The nav vanished over the dark overlay.** Involvements is a cream section, so
the nav turned espresso — over an espresso overlay. Fixed with an
`html.intro-dark` class toggled from the timeline, plus `onEnter`/`onEnterBack`,
because `onUpdate` only fires once progress moves. The class sat on `<html>`
because React rewrites the nav's own `className` on re-render.

**That mechanism was removed on 2026-09-22**, when the opener itself went cream
— the nav's own light-section colour is correct over it, so there is nothing to
counteract. The lesson stands and the code does not: **an overlay that covers
the nav has to answer for the nav's colour**, and any state the nav reads has to
live somewhere React will not overwrite. Restore both together if the opener
ever goes dark again.

**A photo that drifts inside its frame needs overscan.** Each card image is
translated `xPercent -8..8` by `motion.ts` while the track runs. At `width:100%`
there was nothing behind it, so the frame's `--field` background showed as a
strip down one edge — visible on the live site and easy to mistake for a
misaligned image. `.card-img img` is now `width: 120%; margin-left: -10%`, sized
so half the overhang exceeds the largest translation (8% of 120% is 9.6% of the
frame, against 10% of overhang). **Raising the drift means raising the
overscan.** `.track-intro-media` already did this with `inset: -10% 0`.

**Tailwind's preflight silently cancelled that fix once.** It ships
`img,video{max-width:100%;height:auto}`, so `width: 120%` on an image is clamped
straight back to 100%. Specificity never enters into it — `max-width` and
`width` are different properties, so a more specific selector does not help. The
rule sat in the built CSS looking correct and did nothing. **Any image meant to
exceed its container needs `max-width: none` alongside the width.** Check the
built CSS, not the source, when a rule appears to be ignored.

Note what was *not* wrong: the opener already lands at the card's exact width.
`landing()` in `motion.ts` measures `.card .card-img`'s live rect rather than
assuming a size, so card width and landing width cannot drift apart.

**`containerAnimation` needs a tween, not a timeline.** The Involvements track
had to become one timeline to stay seamless, so it lost the per-card image
drift. It has a uniform counter-drift instead; Projects keeps the per-card one.

**`_jsxDEV is not a function` after file renames.** A stale Vite cache.
Fix: `rm -rf node_modules/.vite .astro`, then restart the dev server.

**React 19 deprecated `FormEvent`.** Use `SubmitEvent<HTMLFormElement>`.

### In the tooling

**Astro 7 daemonises `astro dev`.** A server started in the background keeps
running, and a second `npm run dev` exits immediately with "already running" —
which looks like a failure. Use `npx astro dev status` / `stop` / `logs`. If
port 4321 is still held after `stop`, find the PID with `netstat -ano` and kill
it.

**Playwright's default `caret: 'hide'` causes React hydration errors.** It
injects `style=""` into form inputs, which React then reports as a mismatch.
This looked like a site bug and wasn't. Always screenshot with
`caret: 'initial'`.

**Teleporting with `scrollTo` skips ScrollTrigger callbacks.** Tests that jump
to exact pin boundaries report states real scrolling never produces. Verify
callback-driven behaviour with `mouse.wheel`.

**Bash command substitution eats JavaScript template literals** inside
`node -e "..."`. A backtick-quoted `` `+=${...}` `` was silently replaced with
nothing, leaving `end: () => ,`. Write scripts to a file, or use string
concatenation.

**Git Bash has no `$TMPDIR` and no Python.** Use explicit scratch paths, and
Node for scripted edits.

**`npm i` in a folder with no `package.json` installs into the nearest parent
that has one** — and `C:\Users\zayde` has one. On 2026-09-25 a scratch install
of `playwright-core` landed in `C:\Users\zayde\node_modules` that way; it was
removed by hand (package folder, three `.bin` shims, one entry in
`node_modules/.package-lock.json`), leaving that folder as it was. Run
`npm init -y` in a scratch folder before installing anything there.

**Every file here is CRLF** (`core.autocrlf` is true; git stores LF). Scripted
edits that match multi-line text must normalise to LF first and write CRLF
back.

### Carried over from the previous design — still true

- **Isolate any automated browser.** An earlier session's tooling attached to
  the client's real browser and killed their windows. This rebuild used
  `playwright-core` driving a separate headless Chrome, installed in a scratch
  directory rather than the project
- **Read `git status` codes, not just the file list.** Deleted files were once
  staged as additions and nearly got restored by a commit
- **Grep colour literals after bulk edits.** Generation artifacts have corrupted
  hex values before:
  `grep -o '#[0-9a-zA-Z]\{3,8\}' file.css | grep -v '^#[0-9a-fA-F]\{6\}$'`

---

## What should be done next

### Outstanding — 2026-12-17

- **Next session's agenda (set 2026-12-17):** revamp the Projects and
  Involvements sections, and possibly more. Start by showing Zayden visual
  options in a preview before building, as usual
- **Revamp preview built 2026-12-17, awaiting Zayden's picks:**
  https://claude.ai/artifact/9vCtHkugr2YPxK2N1cpJSm. Proposed: a camillemormal.com
  slider for Involvements (card per event or per organisation), a ramp.design
  "Beyond the work" photo cloud as its opening, a carterogunsola.com wheel for
  Projects, and three About options (A scroll-lit bio, B rows with a photo that
  follows the mouse, C stacking cards). Nothing on the site has changed yet
- **Preview revised 2026-12-17** after Zayden asked whether it matched the
  references. Re-inspected both: Ramp's photos **orbit** the heading slowly
  (a drum, passing in front of and behind the words, the far side blurred and
  faded; no size change), not fixed layers. Carter's wheel moves **one project
  per flick** as a timed ~1s move, with no page scroll, cards tilted along the
  arc and tiles tumbling, plus WebGL bend, colour split and grain. The preview
  now does both; the colour split and grain are faked with an SVG filter, the
  bend is not copied. Trade-off flagged: on the site the wheel would take over
  the scroll while on screen (scroll-jacking) and let go at either end
- **Going section by section (Zayden, 2026-12-18):** the three at once was
  overwhelming and he has no set direction, so one section at a time, in this
  order: Projects, then Involvements, then About. The preview's Projects tab
  now has a switch: **A** one flick, one project (Carter, takes over the
  scroll) or **B** follows your scroll and settles on the nearest project.
- **What he meant by Carter's "animation" (2026-12-18):** not the blur but the
  pictures bulging like a bubble as they move. That needs the pictures drawn
  in WebGL (HTML can only tilt flat boxes). The preview now does it in plain
  WebGL, no library: curved at rest, swelling and wobbling on a spring while
  moving, lens-magnified centre, colour split and grain; flat HTML cards if
  WebGL is missing or motion is reduced. Trap hit: a uniform used in both
  shaders must have the same precision, or the program fails to link.
  **He does not want the colour split or grain** (he called it blur): removed
  from the preview, bubble and lens kept.
- **Overshoot and title fix (2026-12-18):** he wants the card to run past its
  spot and pull back when it stops, as on Carter's. The wheel now moves on a
  spring (about 10% overshoot), in both A and B. The title roll mixed the old
  and new names letter by letter, so different lengths spaced out and jumped;
  it is now two centred lines, old rolling out as new rolls in, clipped only
  top and bottom, and the title is smaller (`clamp(28px, 2.9vw, 44px)`) so
  "Smart Campus" clears the right-hand tile
- **Chose A (2026-12-18):** one flick, one project (B's switch removed from the
  preview). He found the right-hand tiles dull and wants the middle to hold only
  the project's description, with his contributions on the tile where there
  are any. Done in the preview by splitting existing text, not rewording:
  Smart Campus's middle keeps "A campus booking system by a team of five." and
  its tile gets "What I did" with the rest. LCK Tech and Beast Ascent are solo,
  so their tiles keep only Role/Stack/Outcome. OCBC TREE was a team project
  with no contribution text, so its tile shows
  `[PLACEHOLDER: what you did in the team]`. Tiles now have accent glow,
  border and labels; a switch compares site red with each project's own
  colour (Smart Campus `#9447ee`, LCK Tech `#ff5114`, Beast Ascent `#fbba33`,
  OCBC TREE `#43a35a`, taken from the screenshots). On the site this would add
  optional `contribution` and `accent` fields to the project card in
  `types.ts`. **He chose each project's own colour.** For OCBC TREE he did
  everything except "the Obsidian aspect". He wants it phrased as what he
  did, not what he didn't; the preview's OCBC tile now reads "I built the
  FastAPI backend and its evidence-and-challenge checks, the Gemini
  integration, the employee chat with the Proof Tree, the admin page, and the
  Vercel deployment." (drafted from the OCBC repo's README) — awaiting his OK.
  Smart Campus's middle text, chosen by him (drafted from what the live site's
  home page shows): "A campus booking system by a team of five. Bookings,
  campus updates and usage analytics sit in one place: a notification centre
  for news, and a dashboard showing the busiest hours and most-used spaces."
- **Projects built into the site 2026-12-18** (see *What changed*), not
  committed. Still to do: check it on a real phone; decide whether to delete
  the now-unused track files and CSS. **Next section: Involvements**, then About
- **Committed and live:** the Obsidian / menu / headings change, commit
  `c489212`, pushed 2026-12-17 and checked on the live site
- **Contact card photo added 2026-12-17:** Drive's `ContactCardPic` (a JPEG
  despite its `.974Z` name; lanterns over a red bridge) is
  `src/assets/photos/contact-card.jpg`, re-encoded without EXIF, and
  `BaseLayout.astro` passes it to `Nav` as `cardSrc`. Checked in the built site
  at 1440×900 and 390×844 with the menu open: loads, no console errors.
  **Not committed yet**
- **Motion package:** only `ContactForm.tsx` uses it now. Could be swapped for
  GSAP and dropped, if Zayden wants one less dependency — ask first
- **Red text contrast** is below 4.5:1 (see *What changed*); revisit if he wants
  stricter accessibility

### Outstanding — 2026-12-02

- **LCK Tech link:** `scanlah.lck.com.sg` did not resolve on 2026-12-02 (it did the
  day before). Re-check; if still down, get a new address from Zayden. The card's
  link and its *Live at* row both use it
- **Link previews:** picture added and live 2026-12-03 (see *What changed*).
  The browser title still says "planning, publicity, operations", which
  he kept
- **Shirt Sales banner** is low resolution; a larger export would fix it
- **Photos still missing:** SP Open House 2027 only, marked *Coming soon*. Set its
  photos and remove `comingSoon` once it has happened
- **Copy:** all event and project text now comes from Zayden's own notes of
  2026-12-01. Headcounts and outcomes he did not
  give were left out rather than shown as placeholders
- **Settled 2026-12-02:** Vice-Camp Chief at Movie Night 2026; project blurbs approved;
  banner QR codes stay
- **Skills photos chosen 2026-12-02** (flag making, camp crowd, on stage, flag
  waving) from https://claude.ai/artifact/EVsQS3xyuKDQKjYWr3CJsa; the placeholders
  are deleted
- **Technical skills added 2026-12-02**, option A of
  https://claude.ai/artifact/WeA8f35fhy3uVuXeNbPta5: a table of the four skills
  Zayden named (he rejected the longer tool list and may add more), then the four
  cards in one row. "Where used" was filled in from his projects
- **Tone:** he finds the site's wording corny. He approved a list line by line on
  2026-12-02; kept as they were: browser title, hero heading, About *Publicity*
  (events removed), *With a team*, the Publicity card, *Start a conversation*.
  **Change no other wording without asking him first**
- **Removed 2026-12-02:** the diploma section in About (table, drawing, its data,
  CSS and motion) and the jeskojets credit in Contact
- **Hero headline bug fixed:** SplitText ran before Archivo loaded and locked in
  the fallback font's breaks (five lines at 1440), and line masks trimmed the
  tails of g, p and y. `Hero.astro` breaks between entries, CSS forbids wrapping,
  `--d-xl` is 6.5vw (10vw on phones) so the longest line fits, and masks have
  0.18em of room
- **Statement section removed 2026-12-02** (option D of
  https://claude.ai/artifact/MEbpRDkHHFWPE4srKMLvaN), with its counters, CSS and
  motion. Skills is now cream, Projects espresso, Contact cream. Skill cards have
  titles and photos only, at his request. Project management stays under
  Technical skills: he learned it in the CI/CD module
- **Soft skills loop 2026-12-02:** he asked for the cards to move continuously.
  CSS
  animation, two copies; dragging or swiping moves the animation's clock
  (`Skills.astro`). Fifth card: Leadership

### Carried over from 2026-10-05

1. **Photo consent** — done: he confirmed on 2026-12-01
2. **Sum up the project** — he intends to wrap up soon after. Ask what "sum up"
   should cover (a final deploy, a final handoff, a write-up)

Also open, suggested to him for when there is time:

- **Send one real message through the contact form** — it has never been
  tested end to end — and check that Formspree (`mvkgazqy`) delivers to his
  new address, `zaydencbx21@gmail.com`. That destination is set on
  formspree.io, not in the code
- **WhatsApp** — test `https://wa.me/zxyden` from a phone; if it opens a chat,
  uncomment the entry in `site.ts`
- **Phone portrait** — faint full-bleed background that mostly shows the side
  of the picture; an `object-position` would centre it on him

`src/data/` is the only place content changes should need. When committing,
`git status` will show the seven old photos as deleted and the new ones as
untracked — that is expected; stage them together. (That commit is done; later
photo changes are new commits, or `--amend` while still unpushed.)

### 1. Deployment notes

**Settle photo consent first.** Several event photos show other students, and
pushing puts them on GitHub for good — history keeps them even after a later
deletion. `zayden995/portfolio` **is public** (checked 2026-09-25 through the
GitHub API; `gh` is not installed), so pushing is the irreversible step, not
the commit.

**Vercel redeploys on push, not on commit.** A push to `main` triggers a
production build; a push to any other branch gets a preview URL instead and
leaves the live site alone.

**`npm run build` is `astro check && astro build`,** so a type error fails the
Vercel build and blocks the deploy rather than shipping broken output.

### 2. Real content

This is now the only thing standing between the site and finished.

- `src/data/involvements.ts`:
  - photos for SP Open House 2027, once it has happened
  - whether `socc-mc-group` is right as SOCC's group photo

The placeholders go public the moment this change is pushed, as the old
`[EVENT n]` cards were.

### 3. Before deploying

- ~~**Set the real domain**~~ — done 2026-09-22. `site:` is
  `https://zaydenchua-portfolio.vercel.app`
- ~~**Connect the contact form**~~ — done 2026-09-22. `FORM_ENDPOINT` points at
  Formspree (`mvkgazqy`). The existing fetch already sent FormData with an
  `Accept: application/json` header, which is Formspree's contract, so the
  constant was the only change. **Not yet tested against a real submission**
- **Restore WhatsApp** once the username rollout reaches Singapore. Test
  `https://wa.me/zxyden` from a phone first; if it opens a chat, uncomment the
  entry in `site.ts` and nothing else needs to change. Zayden asked for it to
  stay hidden until then
- **Consent for photos of other people.** Several event photos show other
  students. If the repo is public, those faces are public and git history keeps
  them after deletion

### 4. Stale documentation

- The design spec in `docs/superpowers/specs/` describes the rebuild as first
  planned (a separate full-bleed section, "Work", "Reach") rather than as built.
  It is a snapshot of a decision, not a manual, so it is fine to leave as is —
  but do not treat it as current. `README.md` was rewritten for the single-page
  site on 2026-09-17

### 5. Things worth watching

- **Involvements is long, and grows with every photo.** At `--commit-hold:
  0.67` it is about 18 screens of scrolling on desktop: three openers at 1⅔
  screens each, and each run one screen plus ⅔ per photo (15 beats today).
  Zayden chose ⅔ from a live preview that showed the total. Lowering the knob
  shortens everything at once
- **The held list has to fit.** Six events with three spec rows just fit at
  1280×720. A commitment with many more events, or longer blurbs, needs the
  height in `CAN_STAGE_COMMITMENTS` raised
- **Bundle.** ~463 KB JS uncompressed (~150 KB gzipped). React plus Motion is
  roughly two-thirds of that, for two small islands. Replacing both in vanilla
  would cut it sharply, at the cost of dropping Framer Motion from the stack
- **No-JS on desktop** now shows Involvements stacked, which is complete. The
  one remaining gap is the Projects track rendering as a clipped row, which
  only matters once Projects is restored

---

## Conventions worth keeping

- **Docs move with the code.** After every relevant change, update this file
  and `README.md` in the same task. See `CLAUDE.md` for what counts
- **Content in `src/data/`, never in components.** If a change needs a
  component edit to add an item, the data shape is wrong
- **Nothing is hidden in CSS.** Every animated from-state is set by GSAP, and
  only when motion is allowed. With reduced motion the page at rest is the
  whole page
- **Measure, don't hard-code, positions that motion targets.** The opening
  beat reads the first card's rect from the DOM, with function values and
  `invalidateOnRefresh`, so changing card sizes moves the landing with it
- **Scroll distances are functions** paired with `invalidateOnRefresh`, so
  resizes and late-loading fonts recalculate rather than stranding content
- **`document.fonts.ready` → `ScrollTrigger.refresh()`.** Webfonts change line
  breaks, which changes every SplitText measurement and every pin distance
- **`overflow-x: clip`, not `hidden`, on `body`.** `hidden` turns the body into
  a scroll container and breaks pinning
- **Verify in a browser, not only with the build.** Nearly every bug above
  passed `astro check` cleanly
