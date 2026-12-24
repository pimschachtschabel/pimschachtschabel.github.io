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
- **One signature talk** (Designing Wonder). The other two are "Also available".
- The home page no longer carries the thesis section, the three pillar cards or
  a standalone 6 Principles band. Their CSS (`.thesis__*`, `.pillar-card`) is
  unused but still in `styles.css`.

### Voice

- Plain, concrete, practitioner. Short words over clever ones.
- Claims tied to real work (Sherlocked, Wild Dining, Expo 2025 pavilions, Tellart).
- Never use em-dashes. Commas, colons or a full stop instead.
- No exclamation marks, no "unlock", "unleash", "journey", "magic".

---

## Files

| File | Contents |
|---|---|
| `index.html` | Hero with stage photo, credentials, speaking block, Selected Work, book block (6 Principles + Bain endorsement), contact |
| `speaking.html` | Stage hero, first-person intro, one signature talk, two more talks, formats, photos, testimonials, `#get-in-touch` brief (what to send). LinkedIn only for now: the public booking email goes in last, when Pim supplies it |
| `work.html` | Full-bleed photo hero, intro with a jump list, then four `.project` blocks: Philippine Pavilion, Netherlands Pavilion, UAE Pavilion, Dinner in 2050. Four or five images each. Sherlocked and Wild Dining still in the old `.case` rows, then Also, clients, CTA |
| `philippine-pavilion.html`, `netherlands-pavilion.html` | The full photo sets (11 and 13 images), linked from their block on `work.html` |
| `about.html` | ~360 words plus the full narrative inside `<details class="about-more">` |
| `book.html` | Opens on title and cover, 6 Principles, three full jacket blurbs (Burickson, Bain, Cash), supplied by Pim and set word for word |
| `press.html` | 18 entries in two grids, newest first: 3 Podcasts, then 15 under Press. No category tags; TV and Radio are named in the meta line. The reveal delays cycle `reveal` / `--d1` / `--d2` across the 3-column grid, so inserting a card means re-staggering every card after it |
| `styles.css` | The whole design system. Single file. |
| `main.js` | Two independent IIFEs: reveal fallback, pointer-lit grid |
| `mockups/` | Local only, listed in `.git/info/exclude`. Home page in the book style, plus the generated chromatography blooms |
| `Pim.html`, `Elise.html` | Orphans. Unlinked, invalid markup. Delete or fix; do not extend. |

---

## Design system: "Blueprint"

Drafting paper, ink, and a drafting-blue accent, with green kept as structure
rather than decoration. All tokens live in `:root` in `styles.css`. Use the
semantic token, never a raw hex value.

```
--color-bg-default   #EFF0EC   drafting paper
--color-bg-subtle    #E5E7E1
--color-bg-emphasis  #16241D   dark bands
--color-fg-default   #1B2621   13.63:1 on paper
--color-fg-muted     #566157   5.66:1 on paper, 5.20:1 on subtle
--color-accent       #1F4ED8   5.84:1 on paper, clears AA on both light grounds
--color-accent-on-dark #9DB8FF 8.23:1 on bg-emphasis
--color-structure    #2F4A3C   the green, structural only
```

**Contrast ratios in the comments are measured, not estimated.** If you change a
colour, recompute the ratio against every ground it sits on and update the
comment. Targets are WCAG AA: 4.5:1 for small text, 3:1 for large. The accent
was chosen specifically so it needs no scoped exceptions.

Fonts: Space Grotesk (display), Inter (body), Space Mono (mono labels), via
Google Fonts.

Spacing is a base-8 scale, `--space-1` (4px) through `--space-9` (96px). Note
that `--section-padding-y` lands **doubled** at every seam between sections,
because both sides pad. It is deliberately 3rem, not 6rem; 6rem read as 192px
of dead space.

### Signature devices

- `.band--grid` draws a faint blue drafting grid, masked at the edges.
- `.thread` is the hand-drawn curl that self-draws on scroll.
- `.frame` puts registration corners at -5px on figures.
- `.anno` is the drafting-annotation label style.
- `.scene` is a full-bleed photograph. It sits **outside** `.container` and
  declares no `padding-inline`; that is what makes it reach both edges. Do not
  reach for `100vw`, which overflows by the width of the scrollbar.
- `.project` wraps one project's scenes, with the copy in `.project__text` on
  the paper **below** the photograph. Do not put copy back on the photographs:
  the scrim it needed was 88% opaque over half the frame. Only a page hero
  (`.scene--hero`) carries text, with `.scene--short` for a one-line title.
- One left edge for the whole site. `.container` has no padding of its own,
  because the section around it already pads. Anything outside a section
  (nav, `.project__text`, `.scene__caption`) uses
  `max-width: calc(var(--max-width-content) + 2 * var(--padding-page))`.
- `.thread` stands in the outer margin, is hidden below 64rem, and in `.hero`
  below 87.9rem, where it ran through text or behind the photograph.
- `.scene__media--top` anchors a cover crop to the top. A full-bleed slot is
  wider than the 3:2 photographs, so a centred crop shaves top and bottom.
  Needed where the subject sits high, as the glowing sphere does on
  `work_nl_night`, which was being decapitated.
- A page whose first element is a `.scene--hero` must also carry
  `.nav--over-media` on its `<nav>`, or the default dark nav text lands on the
  photograph. Over a bright sky it measured 3.18:1.
- `.heading-display--split em` drops the second clause of a two-part headline to
  its own line in accent. Same device as `.thesis__statement em`.

---

## Motion: the focus pull

Content resolves from blur as it enters the viewport. Two paths, and the resting
state is always sharp, so no-JS and reduced-motion never strand content.

1. **Native:** `animation-timeline: view()` with `animation-range`.
2. **Fallback:** `main.js` adds `.js-reveal` to the body and runs an
   `IntersectionObserver`, but **only** when the native timeline is unsupported.

### Landmines, all of which have already cost real time

- **`overflow: hidden` creates a scroll container,** and every `view()` timeline
  inside it then resolves against a box that never scrolls. Elements freeze
  mid-blur wherever they sit. This broke `.band--grid` once. There is a comment
  in the CSS warning against reinstating it. Heed it.
- **`.reveal--media` is a modifier that requires `.reveal`.** On its own it sets
  an animation name with no timeline and does nothing.
- **Never nest `.reveal` inside `.reveal`.** Both animate, so blur and opacity
  compound. Put it on one element only.
- **Do not put a top-level `return` in `main.js`.** It killed everything after
  it. That is why the file is independent IIFEs.

---

## CSS gotchas specific to this file

- `.anno` is easily overridden. Any rule that declares a full type stack after
  it wins on source order at equal specificity, leaving `.anno` contributing
  only its leader marks in the wrong colour. This silently broke four classes.
  Component rules should declare only what they actually vary.
- `.band--grid > *` and `.thread` are both specificity (0,1,0). The child rule
  came later and won, dropping the absolutely positioned thread into normal
  flow and producing an 864px empty block. Hence `:not(.thread)`.
- Breakpoint-aware values belong in tokens. A hard-coded `8rem` top offset ate
  19% of a 667px phone screen.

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
pixel-identical. And a tall static capture catches the focus pull mid-blur, so
append `.reveal, .reveal--media { opacity:1 !important; filter:none
!important; animation:none !important; }` to the **copy** before capturing.

Then validate structurally as well, and be explicit about what you could not
check.

- Well-formed markup, exactly one `<h1>` per page, no duplicate `id`s
- Every `<img>` resolves and carries `alt`, `width`, `height`
- No dead links or anchors; no undefined classes
- No nested `.reveal`; no orphan `.reveal--media`
- No em-dashes in body copy

---

## Open items

- **"Architect" as a title.** It is a protected title in the Netherlands
  (Architectenregister). The hero label uses it; body copy says "trained as an
  architect". Pim to confirm registration, or the label changes.
- **Copy still needs Pim's own voice.** The December pass removed the AI tells
  but was still written by an AI. Next round goes to Adam for review.
- **Sherlocked and Wild Dining have no full-bleed assets.** Their images are
  still 500px wide, so those two cases stay in the old `.case` rows after
  seventeen full-bleed photographs. That seam is now the worst thing on the
  page and gets worse with every image added above it. The page stays mixed
  until photographs of those two arrive at 2000px or wider on the long edge.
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
- **`images/work_uae_unity.webp` is unused** since the UAE block was cut to
  five images. Kept in case Pim wants it back.
- **Phase 2, waiting on assets:** a newer portrait, more thread, client logos.
- **MindPark Shenzhen** not yet listed on the speaking page.
- Em-dashes in body copy are cleared. The ones
  in `<title>` tags are a separate device and should stay.
- **Lynn Borton's role** is bare; **Victor van Doorn's title** never confirmed.
- **No 1200x630 social share image.** `og:image` currently points at content
  photos.
- `Pim.html` and `Elise.html` are unlinked orphans with invalid markup.
- Press entries have no archive links.
- Still wanted: speaker reel, client logos, headline numbers, stage photography,
  a book date.
