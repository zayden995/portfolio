# Portfolio

Zayden Chua's personal site: a single-page, scroll-driven portfolio built with
Astro, GSAP and Lenis, with two small React islands.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks (astro check), then builds to dist/
npm run preview  # serve the production build
```

`astro dev` runs as a **background daemon** in Astro 7. If `npm run dev` exits
straight away saying a server is already running, one is — use:

```bash
npx astro dev status   # is one running, and where
npx astro dev stop     # stop it
npx astro dev logs     # read its output
```

For the history of the project, what has been tried, and known traps, see
[`HANDOFF.md`](HANDOFF.md).

---

## Making it yours

Everything you would normally edit is in `src/data/`. You should not need to
open a component to change content, add an event, add a photo, or add a
project.

Placeholders are in square brackets. Find every one with:

```bash
grep -rn "\[" src/data/
```

| File | What's in it |
| --- | --- |
| `src/data/site.ts` | Name, course, location, timezone, email, the hero, nav, contact links |
| `src/data/about.ts` | Bio, pillars, skills table and cards |
| `src/data/involvements.ts` | Involvements: SOCC, SOCA and the temple — each one's roles, group photo, and events with their details and photos |
| `src/data/projects.ts` | The Projects wheel: heading, lede, and each project with what you did and its colour |
| `src/data/types.ts` | The shape of a project (`Project`). No content — leave it alone unless the shape changes |

The site is deployed on Vercel at https://zaydenchua-portfolio.vercel.app.
`site` in `astro.config.mjs` is set to that domain — it powers canonical URLs
and `og:url`, so change it there if the domain ever changes.

**Vercel redeploys on push, not on commit.** A push to `main` builds and
replaces the live site; a push to any other branch gets its own preview URL and
leaves production alone.

### Involvements: commitments and their events

`involvements.ts` holds three commitments. Each has a name, a short label (used
in captions), the year it began, the roles held in order, an optional group
photo, and its events:

```ts
{
  name: 'Freshman Orientation Camp',
  year: '2026',
  blurb: 'About thirty words on what it was and what you actually did.',
  specs: [
    { label: 'Role', value: 'Organising committee' },
    { label: 'Scale', value: '120 freshmen over three days' },
    { label: 'Outcome', value: 'Full cohort onboarded' },
  ],
  photos: [
    { src: focEvent, alt: 'Orientation running on the day' },   // imported at the top
    { src: focDrawing, alt: 'An orientation activity in progress' },
  ],
},
```

- **Adding an event** is one entry in a commitment's `events`; **adding a photo**
  is one entry in an event's `photos`. The section's scroll length grows with
  the photo count on its own
- **An entry does not have to be a dated event.** The temple is told as what it
  does — three entries, each a category. A commitment can set `listLabel`
  (`'What we do'`) to replace the "N events" heading, and an entry's `year` is
  just a short left-hand label, so `'01'` works as well as `'2026'`. Put the
  items inside a category in its `specs` rows (e.g. a *Camps* row)
- `specs` prints in order under the event's name. Three rows is what the list is
  sized for — see *Involvements* below before adding many more
- `photos` show one after another in the frame, in the order given. Until an
  event has one, the desktop frame shows a marked `[PHOTO]` placeholder named
  after the event, so it still gets its own transition; the stacked layout
  shows nothing there. Set `comingSoon: true` on an event that has not happened
  yet and the placeholder says *Coming soon*, centred, instead
- `group` opens the commitment full-screen. Leave it `null` until you have one;
  a marked `[GROUP PHOTO]` field shows in its place
- Put substance in the blurb. "Planned a three-day camp for 120 juniors" says
  far more than "helped with camp"

### Projects

Each project is a `Project` from `types.ts`:

- `name`, `image`, `imageAlt`, and `href` (the live site — the picture and the
  *Visit site* button open it in a new tab)
- `blurb` describes the project only. It shows in the middle of the wheel
- `contribution` (optional) is what you did on it, shown on the project's tile
  under *What I did*. Leave it out for solo work, where the Role row says it
- `accent` is the tile's colour (glow, border, labels). Take it from the
  project's own screenshot
- `specs` rows print on the tile in order. `Role` and `Year` also show as the
  two chips under the name; `Year` is not repeated on the tile

Four projects fit the wheel as it is; more work too, each one more flick.

### Photos

Photos live in `src/assets/photos/` so Astro can optimise them — it serves
WebP at several sizes and lazy-loads everything except the hero portrait.

Originals are in Google Drive, synced by Google Drive for desktop to
`G:\My Drive\portfolio website pictures`. Put new photos there with the event
and year in the file name; Claude checks the folder each session (see
`CLAUDE.md`).

To use a new one:

1. Put the file in `src/assets/photos/`, named `<group>-<event>-<what>.jpg` in
   lowercase with hyphens — e.g. `soca-industry-connect-group.jpg`,
   `socc-foc-flag-making.jpg`. Export phone photos as JPG (not HEIC, which the
   build cannot read) and resize first (see below)
2. Import it at the top of the data file:
   `import myEvent from '../assets/photos/my-event.jpg';`
3. In `involvements.ts`, add it as `{ src: myEvent, alt: '…' }`, with `alt`
   describing what is in it. In `projects.ts` it is `image` and `imageAlt`

Resize to about 2400px on the long edge, JPEG quality ~82 — roughly 200–800 KB
each. Straight-from-camera files are 10–15 MB and would bloat a public repo
for good. Resizing also drops the EXIF block, which on phone photos can carry
the GPS location. Group photos fill the screen and event
photos fill a landscape frame, so both crop — keep the subject near the middle.
Project screenshots are named `project-<name>.jpg`: each site's home screen at
16:10 (1600×1000), the shape of the wheel's pictures, so nothing is cropped.

The Skills cards reuse event photos, imported with their crop at the top of
`Skills.astro`. A card in `about.ts` picks one by its key. The table above
them is `skills.technical`: one `{ skill, usedIn }` row each. The
cards loop sideways on a CSS animation (45s in `global.css`), can be dragged or
swiped, stop with the Pause button, and stand still under reduced motion.

#### Choosing what a crop keeps

Frames fill their box and crop the photo, so the centre is what survives by
default. To choose another part, open `tools/crop-tool.html` in a browser (it
reads the photos straight from `src/assets/photos/`, no server needed). It shows
each photo in the shapes the site gives it — the near-square desktop frame, the
4:3 phone frame, and the chapter openers — and you drag inside any frame to move
the picture. **Copy my crops** gives a list like `"socc-mc-group.jpg": "50% 28%"`;
each value goes on that photo in `involvements.ts` as `focus: '50% 28%'`
(a CSS `object-position`: across, down). A new photo has to be added to the
`PHOTOS` list at the top of the tool's script to appear in it.

**The hero portrait is different.** It is cropped for real, with zoom, because
the subject is small in the frame. The full photo is kept as
`src/assets/photos/portrait-full.jpg`; the tool's first entry, *Self portrait*,
lets you drag and resize a 3:4 box on it and shows how the hero frame will look.
The portrait does not move on scroll, so the chosen box is cut out of
`portrait-full.jpg` at exactly 3:4 into `portrait.jpg`, which is what
`Hero.astro` imports. Re-cut it from the full photo each time, never from
`portrait.jpg`.

Several photos show other people. If this repo is public, so are their faces,
and git history keeps them even after a file is deleted.

### Contact

Contact links are `socialLinks` in `site.ts`. An entry with an `href` becomes a
link; an entry without one is shown as plain text.

**WhatsApp is commented out** in `socialLinks`, waiting on WhatsApp's username
rollout. `wa.me/<username>` has been the documented format since July 2026 and
needs no phone number, but resolution landed region by region and was still
completing in September 2026, so the link could fail to open a chat for some
visitors.

To bring it back, uncomment the entry in `site.ts` once a tap on
`https://wa.me/zxyden` opens a chat from a phone:

```ts
{ label: 'WhatsApp', handle: 'zxyden', href: 'https://wa.me/zxyden' },
```

Nothing else changes — an entry with an `href` renders as a link on its own.

The contact form posts to Formspree. The endpoint is `FORM_ENDPOINT` at the top
of `src/components/ContactForm.tsx`; submissions go as FormData with an
`Accept: application/json` header. Setting it back to `null` turns the form off
again — it then validates and says plainly that nothing was sent, rather than
pretending to deliver.

The local-time clock reads `timezone` from `site.ts`, and "Based in" reads
`location`.

### Link previews

When the site is shared on LinkedIn, WhatsApp and the like, the preview card
uses `public/og-image.jpg`: a 1440×756 screenshot of the hero as it first
loads. `BaseLayout.astro` points `og:image` and `twitter:image` at it; the
title and description come from `site.ts`.

The picture is a fixed file, so **retake it whenever the hero changes**: build,
serve with `npm run preview`, wait for the arrival animation to finish, and
screenshot the top of the page in a 1440×756 window. Social sites cache
previews; after a push, paste the URL into LinkedIn's Post Inspector
(linkedin.com/post-inspector) to make it fetch the new one.

---

## How it's put together

### Page

One page, `src/pages/index.astro`, composing one component per section from
`src/components/sections/`:

| Section | Theme | In nav |
| --- | --- | --- |
| Hero | dark | — |
| About (“About me.”) | light | ✓ |
| Involvements | dark | ✓ |
| Skills | light | ✓ |
| Projects | dark | ✓ |
| Contact | accent (oxblood) | ✓ |

Dark and light must alternate, with the oxblood Contact section last. **If you
reorder sections, re-check each one's theme**, set by the `t-dark` / `t-light`
/ `t-accent` class and `data-theme` on its `<section>` (the menu button reads
`data-theme` to pick its colour). The nav links
live in `navItems` in `site.ts`, and each `href` must match a section's `id`.

### Design

All tokens are at the top of `src/styles/global.css`:

- **Colour:** ink `#111217`, ice `#dfe5eb`, racing red `#ef233c`, oxblood
  `#4a0f1a` (the Contact section), and `#07080a` for text on red. Each section's `.t-dark`, `.t-light` or
  `.t-accent` class sets `--bg`, `--fg`, `--mut`, `--rule`, `--field` and
  `--hover` (the link hover colour), and everything inside reads from those
- **Red sentences:** the first sentence under a heading (hero intro, About bio,
  Skills and Projects ledes) is wrapped in `.ds` by `firstSentence()` from
  `src/lib/text.ts`. Edit the text in `src/data/` as usual; the split follows
- **Type:** Archivo from Google Fonts, used across its width axis — wide and
  bold for display, slightly wide for reading, narrow and tracked for small
  labels. The type scale is `--d-xl` down to `--meta`
- **Hero portrait:** `--portrait-w` sets its size and `--portrait-inset` how far
  it sits in from the right edge

`--d-xl` is sized so the hero statement fits on one screen with the intro and
facts. Raising it pushes them below the fold.

### Motion

GSAP owns almost everything; Framer Motion is used only for the contact
form's feedback.

- **GSAP** runs from one module, `src/lib/motion.ts`, with a single entry point,
  `initMotion()`. Lenis provides the smooth scrolling and drives GSAP's
  ScrollTrigger through the GSAP ticker, so scrubbed effects stay locked to the
  smoothed position. The Projects wheel is big enough to have its own file,
  `src/lib/projectWheel.ts`, started from `initMotion()`
- **The menu** (`Nav.tsx`) also uses GSAP: the round button grows into the
  side panel by a clip-path tween measured from the button's position
- **Framer Motion** (the `motion` package) is used only in `ContactForm.tsx`

What `motion.ts` drives:

| Hook | Effect |
| --- | --- |
| `#hero` | The headline drifts up on scroll; the portrait rises in on arrival, then tilts toward the mouse |
| `[data-split]` | Headings fly in letter by letter from scattered positions; then letters near the mouse are pushed away (mouse only) |
| `[data-reveal]` | Fades up on arrival |
| `[data-wheel]` | The Projects wheel — see *Projects wheel* below |
| `[data-commitments]` | Group-photo openers grow and hold; the held frame steps through each event's photos |
| `[data-clock]` | Live clock — runs even with reduced motion |

**Nothing is hidden in CSS.** Every animated starting state is applied by GSAP,
and only when motion is allowed. With `prefers-reduced-motion`, nothing pins or
holds, Projects is a plain list, and Involvements shows every
event's details and photos — the page at rest is the whole page.

### Projects wheel

`src/components/sections/Projects.astro` renders the stacked version: each
project's picture beside its text and tile. That is what no-JS, reduced motion
and short screens get. `src/lib/projectWheel.ts` turns it into the wheel:

- **One flick, one project.** While the wheel fills the screen it takes the
  scroll: each flick of the mouse wheel or trackpad, each swipe, or the arrow
  and Page keys moves exactly one project. It lets go after the last project,
  and before the first when scrolling up, once that project has settled and a
  new push comes. The flick that arrives only settles the wheel into place. A
  steadily rolled mouse wheel keeps turning it, one project per click, with a
  click made mid-move played when the move ends. Mouse and trackpad come through Lenis's
  `virtualScroll` hook (set up in `motion.ts`); touch and keys are read
  directly
- **A spring** carries it, so a card runs about 10% past its spot and pulls back
- **The pictures are drawn in WebGL** (plain WebGL, no library) as soft
  surfaces: slightly curved at rest, bulging and wobbling like a bubble while
  they move, magnified at the centre. The `<a>` links stay on top, invisible,
  so a picture can still be clicked. Without WebGL the flat pictures move
  instead
- **Wide screens** (1100px and up, 600px tall): pictures on an arc on the left,
  the text in the middle, and each project's tile tumbling along the opposite
  arc. **Narrower screens** (700px tall and up): the arc runs across the top,
  with the text and a compact tile beneath
- **It only starts if the content fits.** It measures the longest project's
  text and tile first; if they would not fit the screen, the plain list stays
- **The title rolls** letter by letter as the project changes; the rest fades
- **On touch screens** the page snaps to the wheel's top (`scroll-snap`, coarse
  pointers only), or a fling would carry the page straight past it. Menu
  links turn the snap off while they scroll (`.is-jumping`)

`TrackSection.astro` and `TrackCard.astro` (the old sideways card track) are
no longer used by any section.

### Involvements

`src/components/sections/Involvements.astro`, driven by `involvements.ts` — the
section is titled Involvements; the code calls each entry a commitment. Each
commitment is an **opener** (its group photo, name, start year and roles) and a
**run** (its events).

The markup is the stacked version: every event with its details open and its
photos underneath. That is what phones, reduced motion and no-JS get. On
phones and short screens the openers also grow open as they arrive.

On screens wider than 860px **and** at least 720px tall, `motion.ts` adds
`.is-staged` and the section holds:

- Each opener grows from a small window to fill the screen, then holds
- The run holds the event list beside a photo frame. Scrolling steps through
  the photos; the event being shown lights up and its details drop open, ticks
  under its name count its photos, and a line under the frame fills as the
  photo's hold runs out
- Nothing pins: the held views are CSS `position: sticky`, and scroll progress
  through each run picks the photo

**One knob:** `--commit-hold` on `.commit-sec` in `global.css` — screens of
scroll per photo and per opener hold, currently `0.67`. `motion.ts` reads the
same value.

**Second knob:** `--split` on `.is-staged .cm-view` — where the photo frame
starts, as a share of the screen width (`0.38`; `0.48` at 1100px and under).
The list column is sized from it, so raising it gives the list room and the
photo less. At 1440×900 the frame is about 835×558.

**The list has to fit the held view** with one event's details open. Five
events with three spec rows fit at 1280×720. If a commitment grows much longer,
raise the height in `CAN_STAGE_COMMITMENTS` in `motion.ts` so shorter screens
get the stacked layout instead.

Event photos are rendered once, inside their rows, and laid onto the frame by
CSS variables on `.cm-view` — the same variables place the frame, its caption
and its progress line, so they cannot drift apart. Nothing between `.cm-view`
and a photo may be positioned or transformed, or the photo would measure itself
against that instead.

### React islands

Only two, both for state rather than decoration:

- `Nav.tsx` — the round menu button (all screen sizes), the panel it grows
  into (section links set like the headings, Email/LinkedIn/GitHub, and a
  Contact card), and the button's colour per section. The card's photo is
  `src/assets/photos/contact-card.jpg`, made into a WebP URL in
  `BaseLayout.astro` and passed as `cardSrc`; drop `cardSrc` to go back to
  plain oxblood
- `ContactForm.tsx` — validation and send state; hydrates only when scrolled to

---

## Keeping docs current

After any relevant change, update **both** this README and
[`HANDOFF.md`](HANDOFF.md) in the same piece of work:

- **README** is the manual: how to run it, where content lives, how it works.
  Change it whenever those answers change
- **HANDOFF** is the record: current state, what changed, what failed, what is
  next. Change it whenever the project's state or history moves

See `CLAUDE.md` for what counts as a relevant change.
