# pimschachtschabel.github.io

Personal site for Pim Schachtschabel, positioning him as a speaker and author on
curiosity and creative practice. Static multi-page site on GitHub Pages, branch
`master`. No build step. Edit the HTML and CSS directly and push.

Pim pushes through GitHub Desktop. Commit when asked; do not push.

---

## Positioning

**The spine:** *Everyone is curious. Not every room lets them be.*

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

The spine works precisely because it has no binary. It affirms, then names the
obstacle.

### Voice

- Plain, concrete, practitioner. Short words over clever ones.
- Claims tied to real work (Sherlocked, Wild Dining, Expo 2025 pavilions, Tellart).
- Never use em-dashes. Commas, colons or a full stop instead.
- No exclamation marks, no "unlock", "unleash", "journey", "magic".

---

## Files

| File | Contents |
|---|---|
| `index.html` | Hero, thesis, credentials, three pillars, 6 Principles + Bain endorsement, Selected Work, Elsewhere |
| `speaking.html` | Stage hero, intro, formats, signature talks, photos, testimonials, contact |
| `work.html` | Three case studies with "The condition designed" callouts, clients, CTA |
| `about.html` | ~360 words plus the full narrative inside `<details class="about-more">` |
| `book.html` | Cover, 6 Principles, full Barnet Bain endorsement |
| `press.html` | 12 static press entries |
| `styles.css` | The whole design system. Single file. |
| `main.js` | Two independent IIFEs: reveal fallback, pointer-lit grid |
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
- `.thread` is the hand-drawn curl that self-draws on scroll. Anchored to the
  content column, not the viewport.
- `.frame` puts registration corners at -5px on figures.
- `.anno` is the drafting-annotation label style.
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

Pim reviews visually; past sessions could not render pages locally. So validate
structurally, and be explicit about what you could not check.

- Well-formed markup, exactly one `<h1>` per page, no duplicate `id`s
- Every `<img>` resolves and carries `alt`, `width`, `height`
- No dead links or anchors; no undefined classes
- No nested `.reveal`; no orphan `.reveal--media`
- No em-dashes in body copy

---

## Open items

- **Hero tagline undecided.** Home and Speaking both run "Everyone is curious.
  Not every room lets you be." An alternative is on the table for home only:
  "When did you stop raising your hand?" Nothing applied.
- **Barnet Bain's credit line unverified.** Shown as "Producer, *What Dreams May
  Come*", but barnetbain.com only says "film credits include" without naming the
  role. Confirm before leaning on it.
- **16 em-dashes in body copy**: speaking 8, book 5, about 2, press 1. The ones
  in `<title>` tags are a separate device and should stay.
- **Lynn Borton's role** is bare; **Victor van Doorn's title** never confirmed.
- **No 1200x630 social share image.** `og:image` currently points at content
  photos.
- `Pim.html` and `Elise.html` are unlinked orphans with invalid markup.
- Press entries have no archive links.
- Still wanted: speaker reel, client logos, headline numbers, stage photography,
  a book date.
