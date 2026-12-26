# pimschachtschabel.github.io

Personal site for Pim Schachtschabel: architect first, then keynote speaker and
author on curiosity and creative practice. Goal order for the site is get booked
to speak, then sell the book, while reading as credible to Tellart clients who
vet the team online. Static multi-page site on GitHub Pages, branch
`master`. No build step. Edit the HTML and CSS directly and push.

Pim pushes through GitHub Desktop. Commit when asked; do not push.

---

## Positioning

**The headline:** *Architecting Curiosity.* It is the H1 on home, the book title
and the battle cry. Label above it: Architect, Keynote Speaker, Author.
Directly under it the site must say what Pim speaks about, in the first person
("I speak about how to design for curiosity").

**The underlying idea** (body copy and talk content, no longer a headline):
everyone is curious, not every room lets them be.

Curiosity is not a trait some people have. It is a capacity everyone has and
most rooms suppress. Pim designs the conditions that let it out, at the scale of
a World Expo pavilion or a team of twelve. Curiosity is always tied to the
creative work, never floated as self-help.

### Taglines that are dead, and why

This has been the single hardest thing on the site. Four versions failed, all in
the same way, so read this before proposing a new one.

| Line | Why it failed |
|---|---|
| "curiosity isn't something you find, but something you build" | Discovery *is* curiosity. "Find" is not the enemy. |
| "Curiosity is designed, not discovered" | Same flaw, stated with more confidence. |
| Curiosity framed as a personality trait | Pim: "everyone is curious, it's a muscle you train." |
| "not something you need more of, but something you need room for" | We *do* need more curiosity. Room is how you get more, not an alternative to it. |

**The pattern:** "not X, but Y" demands an enemy, and each time the construction
reached for something true and denied it. The flaw was never the question form.
It was the binary. A question with no binary in it is fine, and may be better,
because the form matches the subject.

### December 2026 peer review (Experience House group)

"Everyone is curious. Not every room lets you be." and "Telling people to be
curious doesn't work. Building the room does." were both pulled from the heroes.
Reviewers read them as AI-sounding reversals: a setup line, then a highlighted
punchline that means nothing on its own. What came out of it:

- **The highlight test.** Anything set in accent or as a headline must say what
  Pim does when read alone, with no setup line before it.
- **No reversal constructions in copy:** "not X, but Y", "doesn't just X, it Y",
  "isn't X, it's Y", "Nothing about A changed. Everything about B did."
- **Architect first.** Pim is a practising designer who also speaks. Do not lead
  with "speaker", and do not use "experience designer" as the lead title.
- **Image forward for speaking.** A stage photo sits in the home hero.
- **Lead talk is Creativity Beyond AI**, the MINDPARK 2026 keynote: it is the
  one with a date, a venue and stage photographs (Pim's call, 25 December
  2026). Designing Wonder follows it and no longer carries a "signature" label.
  The other two are "Also available".
- **"Six practices" everywhere**, including the Designing Wonder subtitle. Not
  "6 Principles".
- **The home hero is the MINDPARK dunes photo** (Pim's call, 26 December 2026):
  Pim, the audience and the UAE Pavilion slide in one picture, uncropped because
  the slide has words on it. The arms-wide photo moved to Speaking.
- The home page no longer carries the thesis section or the pillar cards.

### Voice

- Plain, concrete, practitioner. Short words over clever ones.
- Claims tied to real work (Sherlocked, Wild Dining, Expo 2025 pavilions, Tellart).
- Never use em-dashes. Commas, colons or a full stop instead.
- Contractions (I'm, I've, you'll). No clever closing line that repeats the
  paragraph above it, and no "lean in".
- The six are **practices** everywhere, except in the talk subtitle "The 6
  Principles That Make People Come Alive".
- No exclamation marks, no "unlock", "unleash", "journey", "magic".

---

## Files

| File | Contents |
|---|---|
| `index.html` | Cover hero with stage photo, one sentence and the booking button; film beside "What I speak about"; speaking quote; Netherlands Pavilion full width; more work; clients; press; book; two blurbs; `#book-pim` close |
| `speaking.html` | `.opening--stage`: title and booking button beside the stage photo with its caption (a `<picture>`: a close-up of Pim smiling, cropped to him beside the title, a tall crop edge to edge on phones. Pim wants the face clear in the opener, also on the first screen), intro, `#creativity-beyond-ai` (the lead talk, the MINDPARK 2026 keynote: text built from Pim's own slides, three photos), `#designing-wonder`, two more talks, formats, a "Book this talk" button under each of the first two, testimonials, `#get-in-touch` brief (what to send). LinkedIn only for now: the public booking email goes in last, when Pim supplies it |
| `work.html` | Title, green bloom and project links, then six projects one at a time, 34 photographs, none twice. Each opens on a full bleed with its title on it (`.bleed--title`), then text beside a photo (`.feature`) or alone (`.words`), then `.cards`. The pavilions and Sherlocked have further full bleeds without text. Then Also, clients, `#book-pim` close |
| `philippine-pavilion.html`, `netherlands-pavilion.html`, `uae-pavilion.html` | The full photo sets (11, 13 and 6 images), linked from their block on `work.html` |
| `about.html` | ~380 words, one version. The longer retelling was cut on 24 December 2026 |
| `book.html` | Opens on title and cover, `#principles` (the six practices live here only, not on home), three full jacket blurbs (Burickson, Bain, Cash), supplied by Pim and set word for word |
| `press.html` | 18 entries in two lists, newest first: 3 Podcasts, then 15 under Press. No category tags; TV and Radio are named in the meta line. A dashed top line marks an entry with no traceable original |
| `styles.css` | The whole design system. Single file. |
| `images/cover/` | The cover artwork (three blooms, thread, violet bloom), `title.svg` (the cover's own lettering, used as the home H1) and the six generated principle marks |
| `images/film_beyond_certainty.mp4` | Pim's own 23 second subtitled film, compressed. A stand-in until there is stage footage |
| `main.js` | Gives the sticky header its paper background after scrolling, adds `is-away` once the header has scrolled off and `is-asking` while a booking block is on screen (see the phone strip below), holds the one booking email address, and swaps the film's native controls for one large play button |
| `images/speaking_mindpark_*` | Cropped from Pim's `~/Downloads/MINDPARK_2026` (141 photos, 11 to 13 December 2026). The crops leave out the organiser's corner logo; the event is named in the text and alt |
| `mockups/` | Local only, listed in `.git/info/exclude`. The first home page mockup, and `v2/` with the ten changes built on 24 December 2026 |
| `404.html`, `robots.txt`, `sitemap.xml` | The 404 page uses root-relative paths (`/styles.css`), because a missing address can be at any depth. A new page goes in the sitemap |
| `Pim.html`, `Elise.html` | Orphans. Unlinked, invalid markup. Delete or fix; do not extend. |

---

## Design system: "The book"

The site is set like the cover of *Architecting Curiosity* (December 2026,
replacing "Blueprint"). Source of truth is the print PDF Pim supplied,
`Architecing-Curiosity-Cover-Final.pdf`; the blooms and thread in
`images/cover/` are the actual artwork lifted from it.

```
--paper     #FBF9F4   sampled from the cover
--ink       #000      19.96:1 on paper
--ink-soft  #4A4843   8.68:1 on paper
--red       #C72700   the cover's ampersand and quote marks, 5.37:1 on paper
--line      #D8D4CA   hairlines only
```

**Contrast ratios are measured, not estimated.** Recompute if a colour changes.
Targets are WCAG AA.

- **Colour only comes from the blooms and the photographs.** Red is for hover,
  the current page, quote marks and the ampersand. No tinted bands, no dark
  bands, no coloured buttons.
- **Type.** The cover uses Ivy Presto Headline and Freight Sans, both on Adobe
  Fonts. They are first in the font stacks, so adding Pim's Adobe Fonts kit to
  each `<head>` switches the site over. Until then DM Serif Display and Cabin
  load from Google Fonts. DM Serif has one weight, hence `font-synthesis: none`.
- **Quotes** are set in the sans between two red marks, as on the back cover.
  CSS adds the marks, so the HTML must carry none.
- **One bloom per page**, behind the title: home has the whole cover, Speaking
  pink, Work green, About green, Press gold. The violet one closes every page.
- The tracked capitals are only for the three role lines on the home page and
  the book's subtitle, where the cover uses them. Not for labels.
- `.cover` on the home page is sized in em of the title, so title, blooms and
  thread keep the cover's proportions. Blooms must not overlap each other.
- `.scene` is a full-bleed photograph. It sits **outside** `.wrap`; do not reach
  for `100vw`. No copy on photographs, except the project titles on the Work
  page. It sits above the blooms so nothing tints the work.
- **The Work page is set like a magazine** (Pim's direction, 26 December 2026,
  after atmos.earth). Full bleeds are required, and **two different projects
  never sit next to each other**: photographs share a row only within one
  project. Tried and rejected: photos revealed by a bloom, pinned photos with a
  sheet sliding over, and wide empty paper around small photos. `--ar` is a
  photo's proportion, `--w` its share of the row, `.card--wide` takes a full
  row on phones.
- `.scene__media--top` anchors the crop where the subject sits high in the frame.
- **Header:** Book Pim is a button outside the page list, on every page. It
  goes to `#book-pim`, which every page has.
- **One closing block on all nine pages:** `<div class="close close--wide"
  id="book-pim">` with "Book me to speak", the three questions as `.brief`, one
  button and a note. Home and Work wrap it in `.ask` with the room photograph
  beside it and use `close--book` for the taller foot. Do not write a page-specific ending; put anything else
  (More work on the pavilions, Substack on Book) in a section before it.
- **Booking email lives in one place:** `BOOKING_EMAIL` at the top of the second
  block in `main.js`. Empty, the buttons stay LinkedIn. Filled in, every
  `[data-book]` button becomes a `mailto:` with the three questions in the body,
  and the two `[data-talk]` buttons on Speaking carry their talk in the subject.
- **Phone strip:** under 48rem, once the header has scrolled away, `.top::after`
  draws a paper strip along the foot of the screen with the name, and the Book
  Pim button sits in it. `main.js` adds `is-asking` while `#book-pim` or a
  booking button in `<main>` is on screen, and the strip goes.
- One left edge: everything uses `.wrap`.
- **Photographs 1700px and wider have a `-1200.webp` sibling** and a `srcset`
  with `sizes`, so phones do not fetch the 2000px file. A new wide photograph
  needs the same. The cover artwork is exempt.
- `styles.css?v=7` in every `<head>`: raise the number when the CSS changes in a
  way old HTML or a cached stylesheet would break.

---

## Motion: ink meets water

A bloom starts as a black dot and its colour travels outward. Pim loves this
one; keep it, and keep it the only thing that moves by itself, apart from the
two cycling photo cards on the Work page (`.cyc`), which Pim asked for. The resting state
is the finished bloom, so no-JS, reduced motion and old browsers lose nothing.

- `--front` is a registered property driving a radial mask. `--cx` / `--cy` mark
  where the ink was dropped, `--wait` staggers the three on the home page.
- The thread is `images/cover/thread.svg`, revealed through a mask path that
  follows its route, because a stroke cannot vary in width like a brush.
- The six principle marks develop on scroll with `animation-timeline: view()`,
  The violet bloom that closes every page (`.close::after`) develops once,
  over 3.4s, when the footer comes into view: `main.js` holds it with
  `is-waiting` and releases it with `is-seen` (Pim's request, 25 December
  2026).
- **`overflow: hidden` on an ancestor freezes every `view()` timeline inside
  it.** The body uses `overflow-x: clip` for that reason.

---

## Content integrity

This matters more than usual here, because the site quotes real people.

- **Never reword a third party's quote.** Barnet Bain's endorsement says "they"
  because it praises Pim *and* co-author Anthony. Rewriting it to "he" would
  fabricate a statement and delete a real person's credit. Use a bracketed
  antecedent, `[Pim and Anthony]`, or cut from a different place.
- **Verify names and titles before shipping them.** Two of three testimonial
  attributions were wrong at one point: "David Cranmer, Cal Poly" was actually
  Andrew "Dr. L" Lacanienta, and "Victor Lacken" was Victor van Doorn. Assume
  nothing in this category is right until checked.
- Every `<img>` needs `alt`, `width` and `height`. Alt text should name the
  person and the event, not describe pixels.

---

## Before you call anything done

Pim reviews visually. **You can render locally**, which earlier sessions could
not, so do it rather than guessing:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=6000 \
  --window-size=1440,6600 --screenshot=out.png file://ABSOLUTE/PATH/page.html
```

Three things to know. `preview_start` and `file://` in the browser pane both
fail with EPERM on this folder, a macOS privacy restriction, so Chrome is the
only route; copy the page plus `styles.css`, `main.js` and `images/` to a temp
folder outside `Documents` first. Chrome headless on macOS clamps the window
to a ~500px minimum, so a `--window-size=390` render is a cropped 500px
layout, not real overflow; verify by checking whether 400 and 500 come back
pixel-identical. And a static capture catches the blooms half developed, so
append `*, *::after { animation:none !important }` to the **copy** before
capturing.

Then validate structurally as well, and be explicit about what you could not
check.

- Well-formed markup, exactly one `<h1>` per page, no duplicate `id`s
- Every `<img>` resolves and carries `alt`, `width`, `height`
- No dead links or anchors; no undefined classes
- No em-dashes in body copy

---

## Open items

- **"Architect" as a title.** It is a protected title in the Netherlands
  (Architectenregister). The hero label uses it; body copy says "trained as an
  architect". Pim to confirm registration, or the label changes.
- **Real stories still to come from Pim** (asked 24 December 2026): the train
  toilet dinner, a Sherlocked moment, a song from an Interview Ritual, what a
  niche does when the sphere is held up to it, and whether the flower line on
  About is Pim's own.
- **The card labels and captions on the Work page were written by an AI** from
  the alt texts. Pim to replace or approve them.
- **Copy still needs Pim's own voice.** The December pass removed the AI tells
  but was still written by an AI. Next round goes to Adam for review.
- **Booking email.** The buttons go to LinkedIn, labelled "Find me on
  LinkedIn", until Pim supplies a public address. The mockup has a ready `mailto:` with the three questions filled in.
- **Wanted for home:** stage footage or a reel to replace the film, and a quote
  from an event organiser to replace the classroom one.
- **The UAE photographs are Expo 2020, not COP28.** Pim asked for "the UAE
  pavilion in Dubai for COP28", which is two Tellart projects run together.
  The six `TW-UAE-*` files in `~/Downloads/UAE_pavilion` show the Calatrava
  falcon-wing pavilion at World Expo 2020 Dubai: every visitor in them is
  wearing a COVID mask, which dates them to the Expo run and rules out COP28
  in late 2023. The seventh file is `Dinner in 2050 at COP28`, a separate
  project at the UAE House of Sustainability in the Green Zone, client Salama
  bint Hamdan Al Nahyan Foundation, verified on tellart.com. Both now ship as
  their own sections. Pim to confirm.
- **Pim's role on the UAE Pavilion is unrecorded.** Its meta line reads
  "Tellart &middot; Dubai, World Expo 2020" with no title, unlike the other
  cases. The Calatrava attribution and the "Ministry of Presidential Affairs
  with the Salama bint Hamdan Al Nahyan Foundation" client line come from
  Tellart's own project index, not from Pim.
- **From the 24 December critique** (`.impeccable/critique/`, 21/32), still
  open because they need Pim: a visible list of stages spoken at with year and
  audience; quotes from event organisers; stage footage; a current portrait;
  who the second man in the tintype is; a source for "#1 escape room in
  Amsterdam"; a book date and a subscribe link.
- **Cut on 25 December, Pim may want back:** the "flower doesn't have to try to
  be a flower" line on About, and the talk subtitle "How to Make Magic in
  Everyday Experiences" (now "...Worth a Second Look").
- **Unused images:** `speaking_ddw.webp`, `sherlocked.jpg`, `wilddining.jpg`,
  `book-cover.jpg` (only the local mockups use them).
- **The footer keeps "Architect of Curiosity"** (Pim's call, 25 December 2026).
- **Phase 2, waiting on assets:** a newer portrait, more thread, client logos.
- Em-dashes in body copy are cleared. The ones
  in `<title>` tags are a separate device and should stay.
- **Lynn Borton's role** is bare; **Victor van Doorn's title** never confirmed.
- **Share image:** `images/share.jpg` (1200x630) is used by the book page and
  `images/share_speaking.jpg` by home and Speaking. Other pages still point at
  content photos.
- `Pim.html` and `Elise.html` are unlinked orphans with invalid markup.
- Press entries have no archive links.
- Still wanted: speaker reel, client logos, headline numbers, stage photography,
  a book date.
