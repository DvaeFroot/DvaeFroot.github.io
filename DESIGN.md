---
name: Dave Jimenez portfolio
description: A developer portfolio set as an engineer's field book, every job a dated, measured, checked entry.
colors:
  field-yellow: "#f2c230"
  cover-ink: "#1f2326"
  cover-text: "#2a2e31"
  page-white: "#f6f7f2"
  graphite: "#3a3f44"
  pencil-gray: "#5b6268"
  hairline: "#c5cbc4"
  check-red: "#c8372d"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(64px, 6.4vw, 92px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(48px, 4.6vw, 68px)"
    fontWeight: 800
    lineHeight: 0.95
  statement:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(34px, 3.4vw, 48px)"
    fontWeight: 700
    lineHeight: 1.08
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.15
  figure:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.14em"
  lead:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  meta:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  row: "18px"
  cover-x: "48px"
  page-x: "64px"
  section: "88px"
components:
  email-block:
    backgroundColor: "{colors.cover-ink}"
    textColor: "{colors.field-yellow}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "22px 24px"
  email-block-hover:
    backgroundColor: "#000000"
  cover:
    backgroundColor: "{colors.field-yellow}"
    textColor: "{colors.cover-text}"
    padding: "56px 48px 40px"
    width: "440px"
  page:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.graphite}"
    padding: "48px 64px 72px 88px"
---

# Design System: Dave Jimenez portfolio

## Overview
**Creative North Star: "The Field Book"**

The site is an engineer's waterproof field book opened flat: a yellow cover on the left that says who Dave is and how to reach him, and a ruled page on the right where every job is logged as a dated entry with a measured reading and a red check. It is practical, exact and confident. Nothing on the page is decoration; rules, columns, numbers and checks are the whole visual vocabulary.

Recruiters skim, so the cover never scrolls away on a wide screen and the email action sits at its foot. Numbers are set large and condensed so the reading of each entry lands before its prose. The user rejected the graph-paper grid of the first sketch as too busy: the page is ruled, never gridded.

**Key Characteristics:**
- Yellow cover column, sticky on wide screens, holding name, pitch, live Manila clock, profile links and the email block.
- Ruled page with one faint red margin rule and plain hairline rows.
- Figures in condensed bold with tabular numerals; prose in Barlow.
- Red check marks as the only status signal.
- No shadows, no rounded corners, no badges.

## Colors
A committed field-book palette: one saturated yellow owns a full column, everything else is ink, graphite and hairlines on cool white, with red kept for checks and the margin.

### Primary
- **Field Yellow** (#f2c230): the cover column and the email block's text. Used as a whole region, never as a scattered accent.

### Neutral
- **Cover Ink** (#1f2326): headings, figures, strong rules, the email block's ground, link color.
- **Cover Text** (#2a2e31): running text on the yellow cover.
- **Page White** (#f6f7f2): the page ground, a cool off-white.
- **Graphite** (#3a3f44): body text on the page.
- **Pencil Gray** (#5b6268): roles, captions, meta lines.
- **Hairline** (#c5cbc4): row rules between entries.

### Tertiary
- **Check Red** (#c8372d): check marks, the margin rule (at 50% opacity), focus rings, link hover underline.

### Named Rules
**The Whole-Region Rule.** Yellow appears as a full column or a full block, never as a tint, chip or highlight inside the page.
**The Red Means Checked Rule.** Red marks a verified result, the margin, or focus. It never colors prose or headings.

## Typography
**Display Font:** Barlow Condensed (fallback Arial Narrow), the printed voice of the book: names, titles, figures and column labels.
**Body Font:** Barlow (fallback system-ui), for every sentence.

### Hierarchy
- **Display** (800, clamp 64–92px, line-height 0.9, -0.01em): the name on the home cover.
- **Headline** (800, clamp 48–68px, 0.95): a case study's title on its cover.
- **Statement** (700, clamp 34–48px, 1.08): the closing invitation; deliberately tight, set like display.
- **Title** (700, 24–26px, 1.15): entry sites, case-file titles, the email block's line (30px there).
- **Figure** (700, 26px, 1, tabular): numbers inside a reading; 24–26px in cover readings and case-file asides.
- **Label** (700, 18px, uppercase, 0.14em; 15px and 0.12em for table heads): section headings and column heads.
- **Lead** (400, 21px, 1.45): the cover pitch.
- **Body** (400, 18px, 1.55, tabular numerals; 17px under 760px): entries and case-study text, measure capped at 68ch.
- **Meta** (400, 15–16px): roles, captions, notes.

### Named Rules
**The Reading-First Rule.** In an entry, the figure is set in Figure type and the words around it in Body, so the number is read first.

## Layout
Two columns on wide screens: a 440px cover (360px under 1100px) and a fluid page capped at 1040px of content. The cover is sticky at full viewport height with its own scroll. Under 760px the cover stacks above the page and the log table reflows into stacked entries with the check pinned top-right.

Spacing rhythm: 88px between page sections (64px on phones and between case-study sections), 18px vertical padding in log rows, 12px in list rows. Section headings carry 18px below and the full section gap above. Case-study columns are capped at 820px so every rule ends on the same line.

## Elevation & Depth
Flat. No shadows anywhere; separation comes from rules: 2px Cover Ink under section headings and table heads, 1px Hairline between rows, a 2px Cover Ink edge between cover and page.

## Shapes
Square corners throughout (0px). Borders are horizontal rules, the cover's vertical edge, the margin rule, and the 1px Cover Ink frame on screenshots.

## Components
**Email block.** The primary action: a Cover Ink rectangle with the invitation in Field Yellow Title type and the address in Page White below, 22px 24px padding, anchored to the foot of the cover. Hover deepens the ground to black (0.2s ease-out); focus draws a 3px ring offset 4px.

**Log table.** Four columns (Date, Site, Reading, OK) under 2px label heads; rows separated by hairlines; the OK column holds an SVG check drawn in once when the table first enters view (0.5s, staggered 0.08s per row, static under reduced motion). An unfinished entry leaves OK empty.

**Cover readings.** On case-study covers: a list of label-left, figure-right pairs between a 2px top rule and translucent ink hairlines.

**Case file.** A ruled entry: title, meta line, a paragraph, a condensed "Read the case study →" link, and a figures aside (`dl` of figure and caption) separated by a hairline; optional full-width screenshot with a 1px ink frame and a caption.

**Kit list.** Two-column definition list: uppercase label on the left, comma-separated tools on the right, hairline between rows.

**Checked list.** Case-study bullets: each item carries a small red check (inline SVG) instead of a dot, with a hairline below.

**Links.** Ink with a 1.5px underline offset 4px; hover turns the underline Check Red. Focus is a 3px Check Red outline.

## Do's and Don'ts
### Do:
- **Do** log every role as a dated entry with a figure from the resume and a check when it is complete.
- **Do** keep the email block visible in the first viewport at 1440×900 and 390×844, and repeat the address at the end of the page.
- **Do** set every number in Figure type with tabular numerals.
- **Do** use the margin rule and hairline rows to structure new pages.

### Don't:
- **Don't** put a graph-paper grid or any texture behind the page; the user rejected it.
- **Don't** add shadows, rounded corners, badges or tinted cards.
- **Don't** use Field Yellow inside the page or Check Red for text.
- **Don't** put a small label or eyebrow above a heading.
- **Don't** add a claim or number that is not in the resume or a case study, or any detail that identifies the government client.
