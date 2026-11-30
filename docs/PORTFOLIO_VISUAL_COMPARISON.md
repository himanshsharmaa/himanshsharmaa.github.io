# Portfolio Visual Comparison

**Status:** Review only. No application source, styles, or existing assets were changed.  
**Preview reviewed:** `http://localhost:5173/`  
**Reference viewport:** 1344 × 756  
**Captured:** 2026-11-29

The seven local-preview captures below use a 1344 × 756 screenshot canvas, matching the supplied reference dimensions. Sections that do not exist in the current page are represented by a capture at the nearest point in the current scroll order; those are evidence of the missing stage, not a visual equivalent.

## Overall read

The supplied references describe a cinematic portfolio organized around a planet, a black hole, and a seven-stage scroll narrative. The current preview is a much simpler dark portfolio: it has a fixed blue/teal radial-gradient canvas with a dotted overlay, a hero, projects, experience, skills, and contact. It has no planet, black hole, scene camera, About/Services section, or Testimonials section.

Some foundations already align: EB Garamond display headings, an italic role line, a four-group skills grid, project previews, a vertical experience timeline, tabs, and a contact form. The largest gaps are the absent cosmic composition and scroll choreography, missing content stages and HUD, and cards that are substantially darker or taller than the reference examples.

### Reference-counter inconsistency to resolve

The Hero, Projects, Experience, and Skills images show a `01/04` through `04/04` counter, while About/Capabilities shows `02/07` and Testimonials shows `06/07`. This conflicts with the requested seven-stage storyboard. Before implementation, agree one sequence; the most complete mapping implied by the references is **01 Hero · 02 About/Capabilities · 03 Projects · 04 Experience · 05 Skills · 06 Testimonials · 07 Contact**. Do not copy the conflicting `04` denominator into a seven-stage HUD.

## Reference-by-reference comparison

### 1. Testimonials — supplied “Pasted Image.png”

**Current preview at the nearest position** (scroll offset 4500):

![Current preview at the point where testimonials would appear](./portfolio-comparison-testimonials-gap.png)

- **What the reference does well:** Three balanced quote cards make social proof the focus. Oversized quote marks, concise role/company attributions, corner details, and the `06/07` marker create a clear, memorable section without obscuring the galaxy.
- **What the current preview does differently:** The scroll moves directly from Skills into Contact. The navigation has no Testimonials item, and the fixed assistant button is a competing element at the lower right.
- **What is missing:** The endorsement count, testimonial copy/cards, author identifiers, section marker, and the Milky Way texture behind the cards.
- **What should improve:** Add a dedicated, responsive testimonial stage with readable quote lengths, consistent author attribution, restrained quote styling, and a visible active-navigation/HUD state. Keep proof content factual; do not invent endorsements or metrics.
- **Specialist skill:** `impeccable` for section composition; `web-design-guidelines` for contrast and responsive readability.
- **Priority:** **P1** — a referenced content stage is absent.

### 2. About and Capabilities — supplied “Pasted Image 2.png”

**Current preview at the nearest position** (scroll offset 730):

![Current preview at the transition where About/Capabilities would appear](./portfolio-comparison-about-gap.png)

- **What the reference does well:** A short builder-minded introduction sits above four capability cards. The planet provides a strong focal point while the heading, summary card, and cards remain legible; the active navigation and `02/07` marker establish location.
- **What the current preview does differently:** There is no About or Services section in the current scroll sequence. The screenshot shows the Projects heading arriving immediately after the hero. The navigation is limited to Projects, Experience, Skills, and Contact, plus Resume.
- **What is missing:** The introductory capability summary, the four capability groupings, About/Services navigation, and the second stage of the seven-part journey.
- **What should improve:** Restore a distinct About/Capabilities stage between Hero and Projects. Keep its summary compact, group capabilities into scannable cards, and ensure it is not confused with the project gallery. Give it the agreed `02/07` position and active state.
- **Specialist skill:** `impeccable` for information hierarchy and section layout; `web-design-guidelines` for responsive and accessible navigation.
- **Priority:** **P1** — this is a substantial content and navigation gap.

### 3. Skills and Contact — supplied “Pasted Image 3.png”

**Current Skills capture** (scroll offset 3710):

![Current Skills section](./portfolio-comparison-skills.png)

**Current Contact capture** (scroll offset 4635; separated because the current sections do not share one viewport):

![Current Contact section](./portfolio-comparison-contact.png)

- **What the reference does well:** The four skill categories form a compact 2×2 bento grid with tightly grouped badges. The contact panel shares the composition below it, with locations, email/social actions, a short form, and a luminous horizon tying the two sections together.
- **What the current preview does differently:** The category grouping and two-column grid are already present, but the cards are taller and more spacious; at this viewport, the lower row is cut off. Contact is a separate, later section with two large equal-weight cards (direct-contact links and form), not the single integrated panel in the reference.
- **What is missing:** The shared horizon composition, compact contact/location strip, and the `05/07` → `07/07` progression. The current form and direct links exist, but their visual balance and placement differ.
- **What should improve:** Tighten card height and badge spacing so all four groups read as one unit. Then compose Contact as a clear next-stage callout with location and direct-contact actions before the form, while keeping a readable mobile stack. Preserve the existing useful form labels and contact routes.
- **Specialist skill:** `impeccable` for the grid/contact composition; `mobile-native` and `web-design-guidelines` for small-screen layout and target sizing.
- **Priority:** **P1** — the information is present in part, but the reference’s integrated composition and intended scroll rhythm are not.

### 4. Experience — supplied “Pasted Image 4.png”

**Current preview** (scroll offset 2353):

![Current Experience section](./portfolio-comparison-experience.png)

- **What the reference does well:** A clear timeline, selectable Experience/Education/Certifications tabs, right-aligned date/location metadata, and compact cards let visitors scan several milestones at once. The black-hole ring gives the scene a strong focal point without covering the text.
- **What the current preview does differently:** The vertical line, timeline markers, and category tabs are good parallels. However, the current heading and explanatory paragraph take more vertical space; each item separates date/company, title, and long bullet copy into multiple rows. Only the first item and part of the next are visible at this viewport.
- **What is missing:** The black-hole environment, compact metadata/title alignment, the reference’s `03` stage marker, and the denser three-entry view.
- **What should improve:** Keep the existing timeline and keyboard-operable tabs, but reduce unnecessary vertical padding and bring role, organization, and date into a tighter hierarchy. Preserve readable bullet text; do not compress it to the point that the evidence becomes difficult to scan.
- **Specialist skill:** `impeccable` for information density and layout; `web-design-guidelines` for tab and focus-state review.
- **Priority:** **P1** — current structure is sound, but it does not meet the reference’s at-a-glance density.

### 5. Projects — supplied “Pasted Image 5.png”

**Current preview** (scroll offset 819):

![Current Projects section](./portfolio-comparison-projects.png)

- **What the reference does well:** Project names lead each card, large previews establish context, and explicit **Problem / Solution / Impact** labels make the case-study story scannable. Technology badges and action icons are visible without needing to leave the card.
- **What the current preview does differently:** The preview is placed before the title, so a large visual panel consumes much of the first viewport before the project name and evidence appear. The first row’s descriptions, impact tags, technology badges, and actions continue below the fold. Cards use a “Highlights” paragraph rather than the reference’s three-part hierarchy.
- **What is missing:** Visible project numbering, explicit Problem/Solution/Impact structure, and first-screen access to the key evidence and action links. The existing audio and terminal previews are relevant, but simpler and less detailed than the supplied previews.
- **What should improve:** Put the project number/name and short descriptor before the preview. Reduce excess vertical cost without shrinking the preview into decoration, then make the problem, solution, impact, stack, and demo/repository actions easy to locate in a consistent order. Keep the current links and project facts intact.
- **Specialist skill:** `impeccable` for case-study hierarchy; `web-design-guidelines` for action clarity and contrast.
- **Priority:** **P1** — the main portfolio evidence is harder to scan than the reference.

### 6. Hero — supplied “Pasted Image 6.png”

**Current preview** (scroll offset 0):

![Current Hero section](./portfolio-comparison-hero.png)

- **What the reference does well:** The name and italic role anchor the left side while the planet owns the right. The sans-serif summary, concise CTAs, social links, and four compact outcome cards complete the first-screen story.
- **What the current preview does differently:** The serif name and italic role are strong matches, and the hero includes CTAs, social links, and four metrics. The role and copy sit against a mostly uniform blue/teal gradient and dotted grid, rather than a planet with atmospheric rim light. The supporting paragraph is also serif, while the reference uses a sans-serif body face. The current header is flush to the top and full-width; the reference uses an inset, centered glass capsule.
- **What is missing:** The planet and its edge lighting, star/nebula depth, silver and muted warm highlights, and balanced negative space between text and environment. The current preview has no orbital landmark to motivate later scene changes.
- **What should improve:** Preserve the editorial type pairing and left-side content, but build the planet as the right-side focal point and reserve enough text-safe space. Use sans-serif body copy, keep all four metrics comfortably readable, and style the navbar as a translucent inset capsule with a clearly selected link. Use soft ice-blue/silver and restrained warm light rather than a saturated cyan wash.
- **Specialist skill:** `build-awwwards-quality-sites` for the cinematic visual world; `gsap-scrolltrigger` for the scroll-linked camera sequence; `impeccable` for typography and navigation.
- **Priority:** **P0** — the defining visual composition is not present.

## Cross-cutting review

### Planet, lighting, and motion

The current [AmbientBackground.tsx](../src/components/AmbientBackground.tsx) renders a 2D canvas of radial-gradient orbs with pointer/scroll parallax and a dotted overlay. It provides atmosphere, but it is not a planet/nebula/black-hole scene: no celestial body, atmospheric rim, accretion ring, depth layers, or camera exists in the rendered preview.

The current scroll influence is a small global parallax offset, not the supplied seven-stage camera choreography. Framer Motion fades and short vertical reveals add local entrance motion, but they do not carry a camera between distinct compositions. Reduced-motion handling is a useful existing foundation to retain.

**Recommended motion sequence:** define the canonical seven section anchors first; then choreograph planet-led Hero → capability reveal → project orbit → black-hole/Experience → horizon/Skills → star-field/Testimonials → Contact horizon. Keep transitions continuous and restrained, with a static/reduced-motion composition that preserves the same hierarchy.

**Specialist skill:** `build-awwwards-quality-sites` for the scene; `gsap-scrolltrigger` and `choreograph` for scroll continuity and stage transitions.

### Navbar, glass, typography, and HUD

- **Navbar:** Current header spans the viewport at the top; the reference uses a narrower, inset glass bar. Current active state is comparatively subtle, and the two missing destinations mean the full reference navigation cannot be reached.
- **Glass:** The current tokens use `#06080D` for the page and `rgba(11, 15, 26, 0.55)` for surfaces. The reference cards read as lighter blue-charcoal/silver glass, with more visible background separation and fine corner brackets. Current cards have a border and blur, but their dark fill recedes against the backdrop. Lift surface luminance and border clarity without adding strong glow.
- **Typography:** EB Garamond display headings and the italic role line suit the reference. Keep body and interface copy in a sans-serif face; the hero supporting paragraph currently uses EB Garamond. Avoid making metadata so small or heavily tracked that it becomes texture instead of readable information.
- **HUD:** Current scrolling has a thin top progress line, but no right-side rail, section number, or total count. Add the HUD only after resolving the references’ `04` versus `07` denominator conflict.
- **Color and hover:** The current blue/teal field is more saturated and closer to near-black than the updated brief. Move toward dark blue-charcoal, frosted/slate surfaces, ice-blue and silver accents, and restrained warm light. Keep hover changes soft; avoid a neon/glow escalation.

### Mobile note

The supplied references are desktop-only. I attempted a 390 × 844 local capture, but the integrated browser did not retain that effective viewport after capture (its content viewport reverted to approximately 322 × 719). I have therefore not included that misleading mobile image or claimed a reliable mobile visual pass. Validate the final approved layout at phone widths, including the menu, project-card stack, contact form, HUD placement, and floating assistant clearance.

## Prioritized implementation plan

1. **P0 — Lock the seven-stage map and cinematic environment.** Confirm the section order and HUD denominator, then replace the uniform radial-orb composition with the planet/nebula/black-hole world and scroll-linked camera choreography. Preserve reduced-motion and performance fallbacks.  
   **Skills:** `build-awwwards-quality-sites`, `gsap-scrolltrigger`, `choreograph`.
2. **P1 — Restore the missing content stages and navigation.** Add About/Capabilities and Testimonials, update the nav, active state, and numbered progress HUD to the agreed seven-stage order.  
   **Skills:** `impeccable`, `web-design-guidelines`.
3. **P1 — Bring the shared visual system toward the references.** Rework the full-width header into the inset translucent bar; lift glass surfaces toward readable blue-charcoal/silver; add restrained corner details; standardize body typography and section alignment. Avoid harsh neon and excessive glow.  
   **Skills:** `impeccable`, `web-design-guidelines`.
4. **P1 — Recompose Projects and Experience for scanability.** Put project titles first, expose Problem/Solution/Impact and actions sooner, and tighten timeline metadata/card density while preserving the underlying facts and keyboard-accessible tabs.  
   **Skills:** `impeccable`, `web-design-guidelines`.
5. **P2 — Refine Skills and Contact composition.** Reduce empty card height, improve badge grouping, and make the contact transition feel intentional with the horizon/CTA treatment; keep form controls and direct-contact options clear.  
   **Skills:** `impeccable`, `mobile-native`.
6. **P2 — Validate mobile and motion quality after approval.** Check 390px and narrower layouts, touch targets, text contrast, menu/assistant overlap, reduced-motion fallback, and continuous camera handoffs.  
   **Skills:** `mobile-native`, `web-design-guidelines`, `gsap-scrolltrigger`.

**Approval gate:** This document and its preview captures are the complete review deliverable. No implementation changes should begin until the direction and priorities are approved.
