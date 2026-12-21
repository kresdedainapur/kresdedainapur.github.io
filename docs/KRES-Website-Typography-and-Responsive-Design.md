# K.R.E.S. D.Ed College, Ainapur
## Website typography and responsive design standard

Version 1.0 · Design and engineering handoff · All public pages

**Design decision** — Use Source Serif 4 for the college identity and editorial headings, and Source Sans 3 for reading and interaction. Keep the navy, ivory and gold palette. Let the headline, a well-chosen photograph and generous margins carry the character of the page.

This is a proposed standard based on the supplied screenshots. The sizes are implementation targets, not measurements of the current CSS. Apply the same rules to Home, About, Academics, Facilities, Campus Life, Faculty, Results, NCTE Permissions, Contact, FAQs, future pages and their empty, error and loading states.

### What to change first

The references already have a recognisable academic character. Their main weakness is hierarchy. In the screenshots, the main content starts much farther in than the banner. Names and labels look nearly as heavy as section titles. A narrow text area forces a principal’s name and an admissions heading to wrap while space remains elsewhere.

1. Align the masthead, banner, main content and footer to one grid.
2. Reduce routine text to regular weight. Use one distinct size for each level.
3. Keep one italic accent in the title. Remove repeated italics from roles, credentials and lists.
4. Give important words room before reducing their size. Allow long names to wrap naturally.
5. Keep the gold rules and crest. Reserve the brightest gold for dark backgrounds.

## 1. Type families and loading

| Role | Primary | Fallback | Files to supply |
|---|---|---|---|
| Editorial | Source Serif 4 | Georgia, Times New Roman, serif | Roman 600 and true italic 600 |
| Reading and UI | Source Sans 3 | system-ui, Arial, sans-serif | Normal 400, 500, 600 and 700, preferably one variable file |
| Kannada, when present | Noto Sans Kannada | Tunga, sans-serif | Regular 400 and semibold 600 |

- Use the same two Latin families everywhere, including forms, tabs, navigation, galleries and the PDF viewer controls. Leave text embedded in official scans and approved logo artwork untouched.
- Use 400 for reading, 500 for short secondary labels, 600 for emphasis. Reserve 700 for a few strong words in body copy. Never bold a whole paragraph.
- Self-host licensed WOFF2 files with their licence notices. Use a Latin file containing punctuation, numerals and the characters required by the content. Load Kannada separately when needed.
- Preload only the above-the-fold normal sans and serif faces if performance testing justifies it. Match preload URL, font type and crossorigin mode. Use font-display swap. Test fallback wrapping on a slow connection.
- Mark Kannada passages with lang="kn". Use natural script spacing, no forced italics or uppercase, and line-height of at least 1.65. Review mixed-language lines for clipped vowel marks.
- If the institution has an approved wordmark, preserve it. The brand token applies to live text beside a crest.

## 2. Master type scale

Values are **font size / target line height** in CSS pixels at a 16px root. S means Source Serif 4. U means Source Sans 3. The number is the font weight. Tracking is in em. Use relative units in production. The CSS in section 8 reproduces these values.

| Token and use | Phone <768 | Tablet 768–1199 | Desktop ≥1200 | Face | Tracking |
|---|---:|---:|---:|---|---:|
| `display` Homepage headline | 40/44 | 52/56 | 68/72 | S600 | -0.03 |
| `title` Inner page H1 | 34/39 | 44/49 | 54/60 | S600 | -0.025 |
| `section` Section H2 | 28/34 | 32/38 | 38/44 | S600 | -0.02 |
| `subhead` Subsection H3 | 23/29 | 25/31 | 28/34 | S600 | -0.015 |
| `card` Card heading or name | 19/25 | 20/26 | 21/27 | S600 | -0.01 |
| `lead` Introductory copy | 17/26 | 18/28 | 19/29 | U400 | 0 |
| `body` Paragraphs and lists | 16/26 | 17/28 | 17/28 | U400 | 0 |
| `data` Tables and directory details | 15/22 | 15/23 | 16/24 | U400 | 0 |
| `nav` Primary navigation | 16/24 | 16/24 | 15/22 | U600 | 0 |
| `action` Buttons and tabs | 15/21 | 15/22 | 16/22 | U600 | 0 |
| `label` Form label or role | 15/22 | 15/22 | 15/22 | U600 | 0 |
| `meta` Breadcrumb and captions | 14/21 | 14/21 | 14/21 | U500 | 0 |
| `eyebrow` Section label | 12/17 | 12/17 | 13/18 | U600 | 0.1 |
| `figure` Featured numeric result | 32/38 | 38/44 | 44/50 | S600 | -0.02 |
| `brand` College wordmark | 18/22 | 21/26 | 24/29 | S600 | -0.015 |
| `location` Wordmark locality | 10/14 | 11/15 | 11/15 | U600 | 0.14 |
| `foot-title` Footer heading | 19/25 | 20/26 | 21/27 | S600 | 0 |
| `foot` Footer links and address | 15/23 | 15/23 | 15/24 | U400 | 0 |
| `fine` Utility bar and copyright | 13/19 | 13/19 | 13/20 | U500 | 0 |

### Applying the scale

- Use one H1 per page. Only Home gets display. Use title for every other H1, even on pages with a long title. A featured person or annual result inside a page uses section or subhead.
- Use semantic heading levels in order. Choose a visual class independently. A heading inside a small panel can be an H2 with the subhead class.
- Keep text left aligned for reading. Centre short captions, awards and portrait names only where the entire grid uses that alignment. Avoid justified paragraphs.
- Use sentence case. Keep official names and acronyms intact. Uppercase is limited to eyebrow and location. Avoid tracked uppercase paragraphs.
- For “Faculty and staff”, italicise only “staff”. For “Course and admissions”, italicise only “admissions”. Keep short single-word titles upright. Never force the last word onto a line with a hard break.
- Use upright section headings. One decorative underline beneath the H1 accent is enough. Do not add one to every heading. Keep the line outside the letter descenders and away from links.
- Target 60–70 characters per line for prose, with a maximum of 68ch. Limit introductory copy to 52ch. At phone widths let text use the available space.
- Keep the default mobile body and form input size at 16px. The 10–13px roles are reserved for short, nonessential brand or supporting details. Never use them for admissions rules, marks or instructions.

## 3. Colour and emphasis

| Purpose | Colour | Contrast on white / ivory |
|---|---|---|
| Navy headings, links and primary buttons | #0C2946 | 14.78 / 13.37 |
| Body ink | #24384D | 12.01 / 10.87 |
| Secondary text | #506175 | 6.35 / 5.74 |
| Dark gold text and selected navigation | #805614 | 6.44 / 5.83 |
| Meaningful control outlines | #658097 | 4.13 / 3.73 |
| Decorative gold only | #B88B38 | 3.09 / 2.80 |
| White surface | #FFFFFF | — |
| Ivory banner or quiet panel | #F8F3EA | — |
| Subtle decorative separator | #DCE3E9 | — |

| On navy #0C2946 | Colour | Contrast |
|---|---|---:|
| Inverse heading or button label | #FFFFFF | 14.78 |
| Inverse body and footer links | #D9E4EF | 11.46 |
| Light gold accent and footer headings | #F0CA79 | 9.45 |

Ratios above are calculated for solid sRGB pairs, rounded to two decimals. Recheck actual rendered colours after opacity, gradients or overlays. Keep normal text at 4.5:1 or higher and essential non-text indicators at 3:1 or higher. Decorative dividers may be lighter. Use a text label, icon or shape alongside colour for state.

- White is the default content background. Ivory introduces a page or highlights one important panel. Navy anchors the header, footer and occasional feature.
- Underline links in paragraphs, including phone and email where they appear in running text. Use 0.18em underline offset. Navigation and obvious link groups can use a hover and focus underline.
- Active page uses dark gold, an underline and aria-current="page". Keep the same weight on hover to avoid layout shifts.
- Primary button uses white on navy. Hover uses #163E62. Secondary actions use a navy text link or outline. On navy use a light gold outline and label. Use a visible 3px focus ring with 3px offset.

## 4. Layout and responsive behaviour

Use **one 1300px maximum content width**. Place the same wrapper inside every full-width background. Set narrower reading widths on inner text blocks only. Keep the header crest, breadcrumb, H1, first main column and footer crest on the same left axis.

| Viewport | Minimum side gutter | Grid gap | Section spacing | Before footer | Typical available width |
|---|---:|---:|---:|---:|---:|
| 320–359 | 16 | 16 | 36 | 48 | 288 at 320 |
| 360–767 | 20 | 16 | 40 | 56 | 350 at 390 |
| 768–1023 | 32 | 24 | 48 | 64 | 704 at 768 |
| 1024–1199 | 40 | 24 | 56 | 72 | 944 at 1024 |
| 1200–1439 | 48 | 32 | 64 | 80 | 1184 at 1280 |
| 1440 and above | 48 minimum, centred | 32 | 64 | 80 | 1300 at 1440 and 1920 |

At 1440px the actual margin is 70px per side. At 1920px it is 310px. At 2560px it is 630px. On larger monitors keep type and content capped. Let background colours extend to the viewport edge.

**Spacing rhythm** — Choose from 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72 and 80px. Use 8px between a label and heading, 12–16px from heading to copy, 16px between paragraphs, 24px from text to actions, 24–32px from a section title to its grid. Apply section spacing once between adjacent blocks. The final section uses the before-footer spacing once.

### Layout by content

| Pattern | Phone | Tablet | Desktop |
|---|---|---|---|
| Two related panels | Stack in reading order | Stack below 1024 | Two columns, 32px gap |
| Profiles | 1 below 360, then 2 | 3, then 4 at 1024 | 5 |
| Facilities or gallery | 1, then 2 at 600 | 2 | 3 |
| Results | Stack year groups, 1 card below 360 then 2 | 3 per group, groups stacked | Two groups of 3 if each card has at least 175px |
| Document viewer | Document selector above preview | Stacked through 1023 | Index 35%, preview fills remainder |
| Contact | Address, contact links, map | Same until 1024 | 2 columns, map spans both |

Reduce the number of columns if real content is cramped. Do not globally shrink typography to preserve a column count. Keep DOM and keyboard order aligned with visual reading order.
## 5. Shared header and footer

### Masthead

- Use a 36px utility strip and 80px main navigation as desktop minimums. On tablet use 32px and 72px. On phones use a 64px main row and a compact phone link. Move the society name to the menu if it does not fit.
- Keep the crest proportionate, around 52px tall on desktop and 36px on phones. Use the brand and location tokens. Do not rasterise live text.
- Budget 20–24px between desktop navigation links. Switch to a labelled menu button below 1200px or earlier if content collides. Keep tap targets at least 44px high. Open the menu with a native button and expose expanded state. Escape closes it and returns focus.
- Preserve all links. Do not compress nine links into a second desktop row.

### Intro banner

| Element | Phone | Tablet | Desktop |
|---|---|---|---|
| Inner-page height | Auto | Minimum 248px | Minimum 280px |
| Vertical padding | 24px | 28px | 32px |
| Text and art | Stack | 55 / 45 from 768 if it fits | 52 / 48 |
| Artwork maximum height | 128px | 175px | 216px |
| Breadcrumb to title | 12px | 16px | 16px |
| Title to summary | 12px | 16px | 16px |

Use the Results header as the visual benchmark. These are starting dimensions for the shared template. If the approved Results component has a different measured height, change the shared minimum once. Keep a minimum rather than a fixed height so translated and enlarged text can grow.

- **Home** keeps its own photo hero and admissions actions. Do not replace it with an internal breadcrumb banner.
- **About and Campus Life** retain their own photographs. Match other inner pages on title, summary, breadcrumb, alignment and spacing.
- **Other pages** use the same light blue-grey college drawing, full façade visible, bottom aligned, no frame or shadow. Use contain sizing. Keep meaningful photos uncropped where a face, sign or event would be lost.
- Use real HTML for banner text. Breadcrumbs are 14px sans throughout, with the current page in dark gold. Avoid italic breadcrumbs. Use a brief, informative sentence below the title.
- At 320px allow two or three title lines. Move the image below the text before reducing type. Do not hide essential actions or descriptions.

### Footer

- Retain the three groups, two muted 1px vertical gold dividers, short rule under the crest and name, and slim copyright row. Use light gold at 40%, 50% and 30% opacity respectively for decorative rules only.
- Desktop uses 48px top and 24px bottom padding. Use 32px between columns. Keep the Explore links in two subcolumns. Align footer headings and keep phone, email and directions clearly separated.
- Tablet uses 36px top and 24px bottom. Place the identity above two columns when needed. Mobile stacks all groups with 24px gaps and horizontal separators, 32px top and 20px bottom. Let the contact button fill the width when space is tight.
- Use the same action type for the directions button as elsewhere. Keep the address at 15px, line height 24px. Wrap email safely. Preserve the Back to top link and year. Do not force the copyright row onto one line.

## 6. Component rules

| Component | Treatment |
|---|---|
| Buttons | Action token, minimum 46px high desktop and 48px touch, 18–22px horizontal padding, 6px radius, 18px icon, 8px gap. Allow a second line. |
| Tabs and filters | Action token, at least 44px high, active 2px navy or dark gold underline and selected state. Use wrapping or a labelled selector for long sets. |
| Inputs | 16px regular, 24px line height, minimum 48px height, 12–16px padding. Permanent visible labels, help and errors at 14/21. |
| Cards | 24–32px padding desktop, 16–20px mobile. 10–12px radius. Use a subtle border or a quiet background. Avoid repeated heavy shadows. |
| Tables | Data token. Semibold headers. 12px vertical cell padding. Left-align descriptions, right-align comparable numbers. Provide column headings. |
| Lists | Body token, 8–12px between items. A dense ordered list may use data with 44px rows. Keep list numerals aligned. |
| Quotes | Serif 600 italic at 24/32 desktop, 20/28 mobile. Attribution in sans 15/22. Keep quoted wording approved. |
| Icons | Consistent stroke set, 16–20px inline, 24–28px beside headings. Decorative icons are hidden from assistive technology. Label icon-only buttons. |
| Alerts | Include a short heading, explanation and recovery action. Use body text. Never convey meaning by colour alone. |

### People, leadership and management

- Give a featured profile a flexible middle column. On desktop use a 144–160px portrait, name in section type, role in 16px sans semibold, qualifications in regular sans. Keep a decorative illustration subordinate. On phones use a 104px portrait and stack the text.
- Use 128–144px directory portraits on desktop, 112px on tablet and 88–104px on mobile. Use the original photos and a consistent eye line. A 1–2px muted gold ring is sufficient.
- Set profile names in card type. Keep honorifics with initials where possible. Balance wrapping and align roles by reserving two lines for names in multi-column layouts. Allow a third line when required. No ellipsis, hard-coded breaks or forced single lines.
- Roles use label, qualifications use data in secondary ink. Keep each visible on a separate line. If every card repeats the same role, the group heading may communicate it where the college approves.

### Academic, admissions and result content

- Keep each syllabus subject and required document at normal reading weight. Use subhead for a panel title. Reserve section size for the heading of the whole section.
- Use tabular numerals for ranks, marks, percentages, phone lists and comparison tables. Use the figure token for a prominent percentage, and card or data for routine values. Keep percentages attached to their qualifying labels.
- Distinguish first and second year with headings or accessible tabs. Use links for jumps to another section and buttons for in-place changes. Make archive years and file actions explicit.
- Keep official marks, spellings, eligibility rules and qualifications verbatim unless approved. Retain published precision. Do not infer missing years, subjects or credentials from a layout.

### Galleries, resources and long content

- Use 3:2 or 16:9 photo frames consistently within a gallery. Use short captions and descriptive alternative text. Give the expanded gallery a close button, Escape support and focus return.
- Show official pages at their natural ratio. Provide open and download links alongside the viewer. On mobile place document selection before the preview and keep actions visible without horizontal page scrolling.
- Use 68ch for reading passages, FAQs, legal copy and messages. Let diagrams and galleries occupy the wider grid. In an accordion, make the full question a button with visible state.
- Contact pages use a real address, tap-to-call and email links and a direct directions link outside the map. Confirm the campus location before publishing. Keep external embeds from trapping scroll.
- Loading and empty states must reserve stable space, name the affected section and offer an appropriate action. For example, “No results have been published for this year. Choose another year.”

## 7. Responsive and accessible behaviour

- Keep the root size at 100%. Use rem for type, unitless leading and relative tracking. Use the browser viewport width and permit pinch zoom. Do not scale the entire page with CSS transforms.
- At 200% text size and 400% browser zoom, allow additional lines and vertical growth. At a 320 CSS pixel viewport, avoid horizontal page scrolling. Use local scrolling only for genuinely two-dimensional content.
- Keep all sections available on mobile. Use disclosure controls to manage density. Never hide qualifications, documents, contact choices or a gallery category simply to match a screenshot.
- Use visible keyboard focus and ensure the sticky header does not obscure anchors. Name regions and controls. Provide a skip link, one main landmark and meaningful headings. Avoid placeholder-only labels.
- Follow a 44 × 44px target design for standalone controls, including menu, viewer and gallery icons. Provide enough space around inline links.
- Keep hover transitions to 150–200ms. Disable decorative animation and smooth scrolling for reduced-motion preferences. Avoid text that depends on animation to become visible.
- Test custom text spacing with line height 1.5, paragraph spacing 2em, letter spacing 0.12em and word spacing 0.16em. Content must remain available with no overlap or clipping.

## 8. CSS starter

Place the following blocks in a shared stylesheet in order. Map the example font URLs to licensed files in the project. If using static files, declare a separate face for each weight. The classes can be mapped to existing components without renaming page markup. Scope heading resets to the public website.

```css
@font-face {
  font-family: "Source Serif 4";
  src: url("./fonts/source-serif-4-600.woff2") format("woff2");
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: "Source Serif 4";
  src: url("./fonts/source-serif-4-600-italic.woff2") format("woff2");
  font-style: italic;
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: "Source Sans 3";
  src: url("./fonts/source-sans-3-variable.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
:root {
  --serif: "Source Serif 4", Georgia, "Times New Roman", serif;
  --sans: "Source Sans 3", system-ui, Arial, sans-serif;
  --navy: #0c2946;
  --ink: #24384d;
  --muted: #506175;
  --gold-text: #805614;
  --gold-rule: #b88b38;
  --gold-light: #f0ca79;
  --ivory: #f8f3ea;
  --inverse: #d9e4ef;
  --line: #dce3e9;
  --control: #658097;
  --max: 81.25rem;
  --edge: 1rem;
  --gap: 1rem;
  --section: 2.25rem;
  --end: 3rem;
  --intro-min: 0px;
  --intro-pad: 1.5rem;
  --art-height: 8rem;
}
@media (min-width: 22.5rem) {
  :root { --edge: 1.25rem; --section: 2.5rem; --end: 3.5rem; }
}
@media (min-width: 48rem) {
  :root {
    --edge: 2rem; --gap: 1.5rem; --section: 3rem; --end: 4rem;
    --intro-min: 15.5rem; --intro-pad: 1.75rem; --art-height: 10.9375rem;
  }
}
@media (min-width: 64rem) {
  :root { --edge: 2.5rem; --section: 3.5rem; --end: 4.5rem; }
}
@media (min-width: 75rem) {
  :root {
    --edge: 3rem; --gap: 2rem; --section: 4rem; --end: 5rem;
    --intro-min: 17.5rem; --intro-pad: 2rem; --art-height: 13.5rem;
  }
}
*, *::before, *::after { box-sizing: border-box; }
html { font-size: 100%; }
body { margin: 0; font: 400 1rem/1.625 var(--sans); color: var(--ink); }
button, input, select, textarea { font: inherit; }
input, select, textarea { font-size: 1rem; }
:where(h1,h2,h3,h4,p) { margin: 0; }
:where(h1,h2,h3,h4) { color: var(--navy); text-wrap: balance; }
:where(a) { color: inherit; text-underline-offset: .18em; }
:focus-visible { outline: 3px solid var(--focus, var(--navy)); outline-offset: 3px; }
.on-navy { --focus: var(--gold-light); color: var(--inverse); background: var(--navy); }
.on-navy :is(h1,h2,h3,h4) { color: white; }
.on-navy .t-foot-title { color: var(--gold-light); }
.shell { width: min(var(--max), 100% - 2 * var(--edge)); margin-inline: auto; }
.page-content { padding-block: var(--section) var(--end); }
.page-content > section + section { margin-block-start: var(--section); }
.prose { max-inline-size: 68ch; overflow-wrap: anywhere; }
.prose > * + * { margin-block-start: 1rem; }
.prose > :is(h2,h3) { margin-block-start: 2rem; }
.intro { background: var(--ivory); }
.intro-inner {
  display: grid; align-items: center; gap: var(--gap);
  min-height: var(--intro-min); padding-block: var(--intro-pad);
}
.intro-inner > * { min-width: 0; }
.intro-inner > img {
  width: 100%; max-height: var(--art-height); object-fit: contain;
  object-position: center bottom; align-self: end;
}
.intro .t-title { margin-block: 1rem; }
.t-lead { max-width: 52ch; text-wrap: pretty; }
.t-eyebrow, .t-location { text-transform: uppercase; }
.t-figure, .numeric { font-variant-numeric: lining-nums tabular-nums; }
.t-title em, .t-display em { font-style: italic; }
.directory, .pair { display: grid; gap: var(--gap); }
.directory > *, .pair > * { min-width: 0; overflow-wrap: anywhere; }
.directory .t-card { text-wrap: balance; }
@media (min-width: 22.5rem) {
  .directory { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .directory .t-card { min-block-size: 2lh; }
}
@media (min-width: 48rem) {
  .intro-inner { grid-template-columns: 55fr 45fr; }
  .directory { grid-template-columns: repeat(3,minmax(0,1fr)); }
}
@media (min-width: 64rem) {
  .pair { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .directory { grid-template-columns: repeat(4,minmax(0,1fr)); }
}
@media (min-width: 75rem) {
  .intro-inner { grid-template-columns: 52fr 48fr; }
  .directory { grid-template-columns: repeat(5,minmax(0,1fr)); }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .site-motion { animation: none; transition: none; }
}
```

### Responsive classes generated from the scale

Apply t-body on the body element, then use the specific classes on individual elements. Line heights below are rounded ratios.

```css
.t-display { font-family: var(--serif); font-weight: 600; letter-spacing: -0.03em; font-size: 2.5rem; line-height: 1.1; }
.t-title { font-family: var(--serif); font-weight: 600; letter-spacing: -0.025em; font-size: 2.125rem; line-height: 1.1471; }
.t-section { font-family: var(--serif); font-weight: 600; letter-spacing: -0.02em; font-size: 1.75rem; line-height: 1.2143; }
.t-subhead { font-family: var(--serif); font-weight: 600; letter-spacing: -0.015em; font-size: 1.4375rem; line-height: 1.2609; }
.t-card { font-family: var(--serif); font-weight: 600; letter-spacing: -0.01em; font-size: 1.1875rem; line-height: 1.3158; }
.t-lead { font-family: var(--sans); font-weight: 400; letter-spacing: 0em; font-size: 1.0625rem; line-height: 1.5294; }
.t-body { font-family: var(--sans); font-weight: 400; letter-spacing: 0em; font-size: 1rem; line-height: 1.625; }
.t-data { font-family: var(--sans); font-weight: 400; letter-spacing: 0em; font-size: 0.9375rem; line-height: 1.4667; }
.t-nav { font-family: var(--sans); font-weight: 600; letter-spacing: 0em; font-size: 1rem; line-height: 1.5; }
.t-action { font-family: var(--sans); font-weight: 600; letter-spacing: 0em; font-size: 0.9375rem; line-height: 1.4; }
.t-label { font-family: var(--sans); font-weight: 600; letter-spacing: 0em; font-size: 0.9375rem; line-height: 1.4667; }
.t-meta { font-family: var(--sans); font-weight: 500; letter-spacing: 0em; font-size: 0.875rem; line-height: 1.5; }
.t-eyebrow { font-family: var(--sans); font-weight: 600; letter-spacing: 0.1em; font-size: 0.75rem; line-height: 1.4167; }
.t-figure { font-family: var(--serif); font-weight: 600; letter-spacing: -0.02em; font-size: 2rem; line-height: 1.1875; }
.t-brand { font-family: var(--serif); font-weight: 600; letter-spacing: -0.015em; font-size: 1.125rem; line-height: 1.2222; }
.t-location { font-family: var(--sans); font-weight: 600; letter-spacing: 0.14em; font-size: 0.625rem; line-height: 1.4; }
.t-foot-title { font-family: var(--serif); font-weight: 600; letter-spacing: 0em; font-size: 1.1875rem; line-height: 1.3158; }
.t-foot { font-family: var(--sans); font-weight: 400; letter-spacing: 0em; font-size: 0.9375rem; line-height: 1.5333; }
.t-fine { font-family: var(--sans); font-weight: 500; letter-spacing: 0em; font-size: 0.8125rem; line-height: 1.4615; }
@media (min-width: 48rem) {
  .t-display { font-size: 3.25rem; line-height: 1.0769; }
  .t-title { font-size: 2.75rem; line-height: 1.1136; }
  .t-section { font-size: 2rem; line-height: 1.1875; }
  .t-subhead { font-size: 1.5625rem; line-height: 1.24; }
  .t-card { font-size: 1.25rem; line-height: 1.3; }
  .t-lead { font-size: 1.125rem; line-height: 1.5556; }
  .t-body { font-size: 1.0625rem; line-height: 1.6471; }
  .t-data { font-size: 0.9375rem; line-height: 1.5333; }
  .t-nav { font-size: 1rem; line-height: 1.5; }
  .t-action { font-size: 0.9375rem; line-height: 1.4667; }
  .t-label { font-size: 0.9375rem; line-height: 1.4667; }
  .t-meta { font-size: 0.875rem; line-height: 1.5; }
  .t-eyebrow { font-size: 0.75rem; line-height: 1.4167; }
  .t-figure { font-size: 2.375rem; line-height: 1.1579; }
  .t-brand { font-size: 1.3125rem; line-height: 1.2381; }
  .t-location { font-size: 0.6875rem; line-height: 1.3636; }
  .t-foot-title { font-size: 1.25rem; line-height: 1.3; }
  .t-foot { font-size: 0.9375rem; line-height: 1.5333; }
  .t-fine { font-size: 0.8125rem; line-height: 1.4615; }
}
@media (min-width: 75rem) {
  .t-display { font-size: 4.25rem; line-height: 1.0588; }
  .t-title { font-size: 3.375rem; line-height: 1.1111; }
  .t-section { font-size: 2.375rem; line-height: 1.1579; }
  .t-subhead { font-size: 1.75rem; line-height: 1.2143; }
  .t-card { font-size: 1.3125rem; line-height: 1.2857; }
  .t-lead { font-size: 1.1875rem; line-height: 1.5263; }
  .t-body { font-size: 1.0625rem; line-height: 1.6471; }
  .t-data { font-size: 1rem; line-height: 1.5; }
  .t-nav { font-size: 0.9375rem; line-height: 1.4667; }
  .t-action { font-size: 1rem; line-height: 1.375; }
  .t-label { font-size: 0.9375rem; line-height: 1.4667; }
  .t-meta { font-size: 0.875rem; line-height: 1.5; }
  .t-eyebrow { font-size: 0.8125rem; line-height: 1.3846; }
  .t-figure { font-size: 2.75rem; line-height: 1.1364; }
  .t-brand { font-size: 1.5rem; line-height: 1.2083; }
  .t-location { font-size: 0.6875rem; line-height: 1.3636; }
  .t-foot-title { font-size: 1.3125rem; line-height: 1.2857; }
  .t-foot { font-size: 0.9375rem; line-height: 1.6; }
  .t-fine { font-size: 0.8125rem; line-height: 1.5385; }
}
[lang] :lang(kn):is([class], em), [lang="kn"] {
  font-family: "Noto Sans Kannada", Tunga, sans-serif;
  font-style: normal; letter-spacing: normal; line-height: 1.65;
  text-transform: none;
}
```

### Shared markup example

```html
<header class="intro">
  <div class="shell intro-inner">
    <div>
      <nav class="t-meta" aria-label="Breadcrumb">
        <a href="./">Home</a> <span aria-hidden="true">/</span>
        <span aria-current="page">Results</span>
      </nav>
      <h1 class="t-title">Examination <em>results</em></h1>
      <p class="t-lead">Browse student honours and result sheets by academic year.</p>
    </div>
    <img src="./assets/college-sketch.webp" alt="">
  </div>
</header>
<main class="shell page-content" id="main">
  <section>
    <h2 class="t-section">Results archive</h2>
    <p class="t-body">Choose an academic year to view the available result sheets.</p>
  </section>
</main>
```

Use the actual project paths. Set width and height attributes to the measured asset dimensions. An empty alt is appropriate for a decorative drawing. For meaningful photos write concise alternative text. Add the same shell inside the site masthead and footer. Use a shared component for the inline gold stroke so it never covers a second line of text.

## 9. Implementation and acceptance checklist

**Rollout order**

1. Inventory existing font files, loading rules, computed styles, inline overrides and breakpoint rules. Capture baseline screenshots before editing.
2. Introduce the shared fonts, colour tokens and wrapper. Map existing styles to the scale, including inherited styles in lists, buttons and forms.
3. Apply shared navigation, title and footer components. Preserve Home’s separate hero and the About and Campus Life imagery.
4. Apply the component patterns. Review all page templates, dialogs, tabs, expanded accordions and viewer states. Retain real portraits, contact details, official documents and page URLs.
5. Remove obsolete overrides after checking the cascade. Add visual regression snapshots for representative pages and compare across templates.

| Test widths in CSS pixels | What to verify |
|---|---|
| 320, 360, 390, 430 | Long names, email wrapping, menu, footer groups, no clipped title |
| 600, 767, 768 | Gallery and intro transitions, line lengths, portrait captions |
| 1023, 1024 | Two-panel transition, document viewer, tablet landscape |
| 1199, 1200, 1280 | Full menu fit, all links visible, no awkward headings |
| 1366, 1440, 1920, 2560 | Common grid, capped type, equal margins, section rhythm |

**Sign-off checks**

- [ ] Compare both edges of the masthead, banner, main grid and footer at each width. Allow intentional inner padding inside cards.
- [ ] Verify the same component has the same computed font family, size, weight, tracking and line height on every route.
- [ ] Check font requests, real italic rendering and fallback screenshots. No unexpected substitution, invisible text or lost characters.
- [ ] Verify long names, formal titles, numbers, acronyms and Kannada text with real content.
- [ ] Verify all available sections and actions on mobile. Check focus order, keyboard navigation, text spacing, reduced motion and zoom.
- [ ] Compare normal, hover, active, disabled and focus states. Check actual colour contrast on each background.
- [ ] Confirm contact links, map destinations, menus, files, galleries and year selectors still work.
- [ ] Review the smallest phone and a 1920px desktop side by side. The heading, main action and key information should be easy to identify in either view.

**Maintenance rule** — When a new page needs a different size, first check its semantic role, container width and wrapping. Add a token only when the existing roles cannot cover a recurring need. Document the new role, all three sizes and a real example in this guide.

