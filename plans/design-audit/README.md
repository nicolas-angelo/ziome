# Landing-page design consistency audit

Audited November 20, 2026 against HEAD `031bc52` and the current, substantially modified working tree. This is an audit, not an implementation. No application source was changed during this audit.

## Authority and scope

**The landing page is the design source of truth.** `/style-guide` must follow it. Preserve the established Geist / JetBrains Mono typography, dark green surfaces, white first-line / upright mint second-line section headings, atmospheric artwork, and editorial pacing. Proposed readability corrections below are changes to review on the landing page first; the guide then reflects those shared components.

Reviewed all six homepage sections at a 1440 × 1000 CSS-pixel viewport; story, projects, Zonos, connections and sectors at 390 × 844; an intercepted mobile sector article sheet; and the current style guide at its default desktop viewport (1280 × 720). Measurements below are computed styles, not estimates from scaled thumbnails. Images are viewport captures taken while navigating and scrolling normally. Animated scenes are individual states, not complete recordings. They are comparisons across sections/current responsive layouts, not before/after screenshots.

Source review covered typography, SectionHeading, cards, buttons, badges/overflow, project/sector compositions, lore disclosures, sheet presentation, article prose, navigation, legacy CSS and semantic tokens. `/agents`, standalone `/story`, concept studies, all carousel slides, all diagram steps, reduced-motion and every hover/focus state were not exhaustively screenshot-tested. No full accessibility or contrast certification, security/dependency audit, or pixel-diff baseline was performed. `npx tsc --noEmit` passed.

## Desktop section comparison

![Six desktop sections](desktop-section-comparison.jpg)

| Section                                                | What the screenshot shows                                              | Assessment                                                                                                                                                                                                                                                                |
| ------------------------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Arrival](screenshots/desktop-01-hero.jpg)             | Centered display heading, quiet supporting text, engraved globe        | Strong hierarchy; intentionally larger than section headings. Navigation text is visually very small. Preserve the hero identity.                                                                                                                                         |
| [Cost of compromise](screenshots/desktop-02-story.jpg) | Narrow editorial column, two-line white/mint title, readable narrative | Useful body-reading reference: 17px desktop / 16px mobile. Italics and bold now read as editorial emphasis. Keep this measure and density.                                                                                                                                |
| [Meet Zonos](screenshots/desktop-03-zonos.jpg)         | Centered rune above a split heading/description                        | Same 56px section heading as elsewhere, but traits are only 6px. At the measured pinned state the intro ends near y529 and the full-height pin ends at y1000: ~471px of unused space remains. This is animation pacing, but warrants a shorter desktop hold/content area. |
| [The lab](screenshots/desktop-05-projects.jpg)         | Split introduction and three equal project cards                       | Artwork/title hierarchy is coherent; descriptions and footer actions are dramatically smaller than the neighboring sector cards. This is the clearest readability issue.                                                                                                  |
| [Connections](screenshots/desktop-06-connections.jpg)  | Large heading and a full-width animated workflow surface               | Heading is consistent. The initial diagram state is sparse; event labels/details are 8/9px desktop and 7/8px mobile. Meaningful detail should remain legible without relying on zoom.                                                                                     |
| [Sectors](screenshots/desktop-07-sectors.jpg)          | Split introduction, large landscape cards, circular carousel controls  | Strongest current card reading reference. Preserve 16px descriptions, visible titles, and consistent borders. [Lower cards/footer](screenshots/desktop-08-sector-cards-footer.jpg) show the description/action scale clearly.                                             |

![Project cards versus sector cards](card-comparison.jpg)

Additional evidence: [expanded desktop disclosure](screenshots/desktop-04-disclosure.jpg), [current style guide](screenshots/desktop-09-style-guide.jpg).

## Measured typography

| Role                              |            Desktop landing page |            Mobile landing page | Recommendation                                                                             |
| --------------------------------- | ------------------------------: | -----------------------------: | ------------------------------------------------------------------------------------------ |
| Hero display                      | 112.32px / 119.06px line height | Existing fluid display variant | Preserve display role; do not force hero and section headings to match.                    |
| All five post-hero section titles |                  56px / 62.72px |                 34px / 38.08px | Already normalized. Keep shared Heading.                                                   |
| Section descriptions / Lead       |                  19px / 33.25px |                    16px / 28px | Keep as introduction role.                                                                 |
| Story body                        |                   17px / 32.3px |                  16px / 29.6px | Keep as narrative body role.                                                               |
| Project descriptions              |                   12px / 22.2px |                  13px / 24.7px | Bring to 16px; source also drops to 11px at intermediate widths.                           |
| Sector descriptions               |                   16px / 26.4px |                  16px / 26.4px | Use as card-description reference.                                                         |
| Project action/status             |                             5px |                    10px / 18px | Raise to an explicit 11–12px action/metadata role.                                         |
| Chapter labels                    |                             7px |                    10px / 17px | Use a consistent 11px label role across breakpoints.                                       |
| Zonos traits                      |                             6px |                    10px / 18px | Match meaningful metadata, 11–12px.                                                        |
| Disclosure paragraph              |                   14px / 27.3px |                 13px / 25.35px | 16px body text; opening a disclosure should not reduce reading size sharply.               |
| Axiom paragraph                   |                   12px / 22.8px |                  12px / 22.8px | 16px for explanatory content.                                                              |
| Disclosure index / title          |                      7px / 14px |        Patched mobile metadata | Index 11px; title 16–18px, visibly distinct from index.                                    |
| Diagram event label / detail      |                       8px / 9px |                      7px / 8px | Simplify/reflow to allow ~11px meaningful annotations; avoid enlarging every node blindly. |

These targets are design recommendations, not assertions that all small text must be 16px. Reserve 14px for genuinely secondary supporting text and 11–12px for metadata/actions. Essential reading should not be treated as decorative engraving. Existing 10px badges can remain compact while assessed in context; do not bulk-enlarge every label without checking wrapping.

Mobile captures: [story](screenshots/mobile-01-story.jpg), [projects](screenshots/mobile-02-projects.jpg), [Zonos](screenshots/mobile-03-zonos.jpg), [connections](screenshots/mobile-04-connections.jpg), [sectors](screenshots/mobile-05-sectors.jpg), [article sheet](screenshots/mobile-06-article-sheet.jpg). The mobile Zonos pin is now content-sized: the measured intro ends near y558, pin near y598, and following body begins near y631; the earlier full-screen blank gap is absent in this captured state.

## Prioritized findings

Effort: S = hours; M = about a day; L = multiple days. Confidence is high for all code/size findings below. Pacing judgments are design recommendations rather than functional defects.

| #   | Finding / impact                                                                                                                                                                          | Evidence                                                                                                                                                                     | Effort           | Fix risk                                                                                                                        |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Essential project descriptions and actions are too small; adjacent card systems do not share a reading scale.                                                                             | `src/app/legacy.css:7–9`, mobile patch `:119–128`; `src/app/components/project-section.tsx:88–101`; sector reference `src/app/components/sector-card.tsx:89–98`              | S                | Low: larger text increases card height; recheck equal footers and mid-width grids.                                              |
| 2   | Style guide typography and card replicas cannot reliably reflect production. Its display specimen caps at 76px, uses italic green emphasis, and its parent changes descendant typography. | `src/app/style-guide/page.tsx:70`, `:138–150`, `:235–281`; production `src/app/components/typography.tsx:35–39`                                                              | M                | Low if specimens import real components and wrappers stop styling their descendants.                                            |
| 3   | Desktop chapter/trait/disclosure metadata is smaller than mobile. Disclosure bodies use a second, reduced reading scale.                                                                  | `src/app/legacy.css:1`, `:7`, `:25`, `:119–128`; `src/app/page.tsx:235` onward                                                                                               | M                | Medium: many layered legacy rules; validate computed styles after removing superseded rules.                                    |
| 4   | Green heading accent still depends on using semantic `<em>` as a visual signal; authors can accidentally lose the convention.                                                             | `src/app/components/typography.tsx:35`; `src/app/legacy.css:393`; `src/app/page.tsx:78–87`                                                                                   | S–M              | Medium: migrate existing headings without changing appearance or animation selectors.                                           |
| 5   | Legacy type/layout selectors compete with shared component ownership; some target an obsolete DOM shape.                                                                                  | `src/app/globals.css:4`; `src/app/legacy.css:618–637`; description now nested by `src/app/components/section-heading.tsx:46–64`                                              | M–L, incremental | Medium: avoid deleting the entire legacy stylesheet; migrate one composition at a time.                                         |
| 6   | Real interactive controls bypass the Button shown in the guide; no shared size/icon contract.                                                                                             | `src/components/ui/button.tsx:5–16`; `src/app/components/site-header.tsx:82–89`; `src/app/components/connected-work.tsx:748`; `src/app/components/routed-sheets.tsx:127–140` | M                | Medium: preserve native/link/Sheet.Trigger semantics and keyboard behavior.                                                     |
| 7   | Connections annotations convey information at 7–9px. The mobile scene needs composition changes to make room for readable detail.                                                         | `src/app/components/connected-work.tsx:215–234` and screenshots                                                                                                              | M                | Medium: larger labels can collide with animation paths; simplify and reflow at narrow widths.                                   |
| 8   | Desktop awakening keeps substantial unused space after its visible introduction. It needs review as a composition, separate from general section spacing.                                 | `src/app/legacy.css:532–560`; progress measurement in desktop capture; `public/birth.js:13–22` couples animation progress to track/pin heights                               | M                | Medium: changing pin height changes scroll-to-animation mapping. Verify full sequence and resize, not just a static screenshot. |

## Reusable components: build on what exists

The project already uses the useful shadcn pattern: local React components, `cn`, semantic tokens, and CVA variants. There is no need to introduce a second visual system or replace Silk routing with a generic sheet library.

| Layer              | Existing base                                           | Add or consolidate                                                                                                    | Compositions consuming it                                                             |
| ------------------ | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Typography         | Heading, Eyebrow, Lead                                  | Text with body/supporting/metadata roles; Heading card/subheading variants; explicit HeadingAccent rendered as a span | SectionHeading, editorial body, card descriptions, disclosures, article introductions |
| Layout             | Repeated `.chapter`, width and spacing classes          | Section / ChapterRule / Container with page and reading widths                                                        | EditorialSection, ProjectSection, sector section; keep animation tracks specialized   |
| Cards              | Card, CardMedia, CardContent, CardFooter                | CardTitle, CardDescription; explicit padding/radius choices; shared footer/action styling                             | ProjectCard, SectorCard full/compact, AxiomCard                                       |
| Actions            | Button with CVA visual variants                         | Size variants including icon; TextLink; separate noninteractive StatusLabel                                           | Carousel arrows, menu/close controls, project CTA, playback controls                  |
| Disclosure         | Native `<details>` markup in page content               | Disclosure, DisclosureTrigger, DisclosureContent                                                                      | LoreDisclosure with index/title, Intelligence/Axioms sections                         |
| Labels             | Badge, BadgeList                                        | Keep these; document wrapping/overflow and compact versus overlay use                                                 | Card metadata, article tags, trait list where appropriate                             |
| Sheet presentation | RoutedSheets / Silk                                     | Extract presentation-only SheetPanel, SheetHeader, SheetClose if repeated                                             | Keep URL, stacking and scroll state in RoutedSheets; preview actual surface in guide  |
| Domain patterns    | ProjectSection, ProjectCard, SectorCard, SectionHeading | TraitList, AxiomCard, EditorialProse; data-driven lore content where duplicated                                       | Homepage and `/agents`, with actual compositions reused by guide                      |

Do not create a generic primitive for the globe, rune birth, flight route or workflow choreography. Keep ConnectedWork as a domain component. Extract Tabs only if another consumer or a useful guide specimen justifies it; do not add a large abstraction for five local buttons. A universal Stack component is optional rather than a prerequisite—ordinary flex/grid utilities are already clear.

`HarnessCard` only wraps a project-image asset (`src/app/components/harness-card.tsx:1–9`); it is not a strong generic primitive. Prefer composing existing CardMedia when that consumer is next touched.

## Revise /style-guide as a live mirror

1. **Typography:** import real Heading/Eyebrow/Lead/Text; show display, section, card, body, metadata, normal italic, bold, and explicit green accent independently. Include the actual homepage two-line titles and long-title cases. Display responsive size/line-height/weight and intended role.
2. **Section recipes:** use real SectionHeading in stacked, split and centered forms; ChapterRule, reading measure, grid gaps and spacing. Demonstrate white first line plus upright mint second line without requiring authors to remember markup.
3. **Cards:** render actual ProjectCard, SectorCard, compact sector card and AxiomCard. Include long copy, absent link/status, many tags and narrow widths. Remove the replica cards and typography-changing parent wrappers.
4. **Controls:** actual links, buttons, icon controls, carousel controls and playback; show hover/focus/disabled/selected states. Document action hit area separately from icon dimensions.
5. **Disclosure:** real open/closed Intelligence/Axioms examples, keyboard focus, readable expanded copy.
6. **Surfaces:** real sheet header/close/content and article prose; tokens, borders, radius and surface choices. Keep routed state out of generic primitives.
7. **Motion:** representative start/middle/end and reduced-motion behavior for animated compositions. Provide a deliberate static preview rather than letting a looping demo make comparisons unpredictable.
8. **Brand/color:** generate swatches from live semantic tokens; annotate intended pairings. Hardcoded display strings in the guide should not drift from `globals.css`.

### Iterative synchronization contract

- Change/review the landing page first. Extract shared styling/components from its approved result, preserving appearance except for an explicitly chosen correction.
- The guide imports those exact components; do not copy component markup or restyle sample descendants.
- Keep fixture content for the guide separate from design rules. Prefer actual compositions plus stable fixtures; importing the entire homepage into the guide would couple it unnecessarily to page loading and animation side effects.
- Any new variant used on the landing page appears in the guide in the same change. A shared component edit automatically updates both; update usage notes when behavior changes.
- Verification for each batch: `npx tsc --noEmit`; `npx biome check <changed files>`; desktop/mobile screenshots of the affected landing section and matching guide specimen. Use 1440×1000 and 390×844, plus ~768px for card grid/breakpoint changes. Check runtime computed sizes rather than trusting class names.
- Add a small browser visual baseline later for stable component specimens, not every animation frame. The guide is a review tool, not a substitute for seeing components in landing-page context.

## Recommended execution order

1. Correct project/disclosure/metadata readability on the landing page and consolidate Text/CardDescription/metadata roles. Preserve current section-heading scale.
2. Make style-guide specimens import those real components and remove its competing descendant typography rules. This should accompany the first batch, not trail it indefinitely.
3. Introduce explicit HeadingAccent, ChapterRule and card/disclosure compositions; migrate existing usage incrementally.
4. Normalize actual controls and sheet presentation; add corresponding guide states.
5. Review desktop awakening pacing and responsive workflow annotation layout as separate visual changes, each with its own screenshot review.

Detailed executor plans have not been written yet; choose the desired batches before expanding them into implementation plans.

## Considered and rejected

- Making the existing style guide authoritative: explicitly rejected by the owner; landing page is authoritative.
- Globally replacing the current type scale: unnecessary; all homepage section headings already match and narrative body is readable.
- Making all text the same size: destroys hierarchy; normalize semantic roles instead.
- Replacing every custom component with a downloaded component library: existing local primitives already provide a good foundation.
- Removing all legacy CSS at once: excessive regression risk; animations and layout still depend on it.
- Treating all generous space as a bug: the atmospheric pacing is intentional; only specific disproportionate holds deserve review.
