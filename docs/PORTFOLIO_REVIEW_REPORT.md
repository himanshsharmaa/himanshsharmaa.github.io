# Portfolio Design, UX & Technical Review

**Review date:** 2026-11-29  
**Scope:** Current local preview at `http://localhost:5173/`; review only. No application source was changed.

The review uses the supplied resume and written design requirements, plus the current rendered preview. The screenshots below are captures of the current local build, not the earlier reference design.

## Current preview

### Desktop — 1440 × 900

![Current portfolio preview at 1440 by 900](./portfolio-review-desktop.png)

### Mobile — 390 × 844

![Current portfolio preview at 390 by 844](./portfolio-review-mobile.png)

## Overall assessment

The portfolio has a coherent editorial identity: the Garamond/Inter pairing gives the hero a clear voice, the project/timeline/skills sections are consistently grouped, and the responsive layout remains usable at narrow widths. The four-project scope, resume-based timeline, contact channels, reduced-motion handling, and keyboard-operable timeline tabs are all strengths.

The largest gap is not a broken layout; it is **factual and direction fidelity**. The hero publishes an unsupported December 2026 availability date, one impact metric omits that its result is simulated, and the current Canvas 2D aurora is not the cinematic 3D walkthrough specified as authoritative for this review. A few secondary issues—generic repository links, an unlabeled floating assistant, and very small metadata—reduce recruiter confidence and mobile readability.

**Priority summary:** No P0 findings. Three P1 findings and eight P2 findings are listed below. P1 items should be settled before the next public release.

### Design strengths

- The hero-to-projects hierarchy is clear, and the role switcher displays one role at a time without observed height changes.
- The four project cards use code-rendered previews rather than broken images; no `<img>` elements were present.
- The glass treatment, shared section container, reduced-motion support, and responsive grids make the page feel like one system.

## Findings

### P1 — Correct the unsupported availability date

**Issue:** The hero says `B.TECH CSE '27 · AVAILABLE DEC 2026 · OPEN TO RELOCATION & REMOTE`. The supplied reference confirms June 2027 graduation and explicitly rejects the December 2026 availability date.

**Impact:** Recruiters can interpret this as a confirmed start date and make decisions based on a claim that is not in the resume.

**Recommended correction:** Remove the date and use the exact approved location statement: “Open to Relocation (Bengaluru, Pune, Mumbai, Chandigarh, Delhi NCR) & Remote”, or the approved B.Tech CSE ’27 variant.

**Owner:** UI/UX Pro Max + Frontend Design; Web Design Guidelines  
**Evidence:** [HeroSection.tsx:84](../src/sections/HeroSection.tsx#L84)

### P1 — Make impact metrics match the resume precisely

**Issue:** The hero and SEO descriptions say “35% faster” query resolution, while the experience entry says it was a **35% reduction in simulated query-resolution time**. The hero also shortens the 70% result to “Admin Efficiency Gain” instead of naming result-processing efficiency.

**Impact:** “35% faster” is not equivalent wording to a measured 35% reduction in time, and omitting “simulated” makes the result appear production-measured. The shortened 70% label loses the resume’s specific outcome.

**Recommended correction:** Use “35% reduction in simulated AI query-resolution time” and “70% higher administrative result-processing efficiency” consistently in the hero, metadata, project/timeline copy, and any social previews.

**Owner:** UI/UX Pro Max + Frontend Design; Web Design Guidelines  
**Evidence:** [profile.ts:15](../src/data/profile.ts#L15), [profile.ts:16](../src/data/profile.ts#L16), [timeline.ts:30](../src/data/timeline.ts#L30), [index.html:6](../index.html#L6), [index.html:12](../index.html#L12), [index.html:17](../index.html#L17)

### P1 — Resolve the background-direction conflict before implementation

**Issue:** The current background is a Canvas 2D field of drifting radial-gradient orbs and a dot grid. It has no Three.js/WebGL renderer, camera, planets, black hole, or scroll-synchronized 3D choreography. That conflicts with this review’s stated authoritative cinematic 3D walkthrough reference, but matches an earlier request to replace the 3D scene with a 2D aurora.

**Impact:** The implementation cannot be judged against the cinematic 3D requirements as-is; recreating that work without resolving the conflict risks undoing a deliberate prior direction.

**Recommended correction:** Confirm that the current 3D walkthrough brief supersedes the earlier 2D-only direction. If approved, implement the 3D scene as a separate scoped change with performance budgets and a reduced-motion/static fallback. If not, retain the current Canvas 2D background and update the reference expectations. No WebGL error claim is possible because the current page creates no WebGL context.

**Owner:** Three.js / WebGL Specialist; GSAP / Motion Specialist  
**Evidence:** [AmbientBackground.tsx:20](../src/components/AmbientBackground.tsx#L20), [AmbientBackground.tsx:156](../src/components/AmbientBackground.tsx#L156), [App.tsx:48](../src/App.tsx#L48)

### P2 — Link project actions to verified repositories

**Issue:** Aura and Ghost Data Deletion Audit Agent both link their “GitHub” buttons to the general GitHub profile. SentimentAI and Examify link to project-specific repositories.

**Impact:** A recruiter has to search the profile to find evidence for two projects; the button label implies a direct project destination.

**Recommended correction:** Use project-specific URLs only after verifying them. If a repository is not public or cannot be verified, label the action “GitHub profile” rather than implying it opens the project repository. Do not invent URLs.

**Owner:** Playwright / Browser QA; UI/UX Pro Max + Frontend Design  
**Evidence:** [projects.ts:9](../src/data/projects.ts#L9), [projects.ts:19](../src/data/projects.ts#L19), [projects.ts:29](../src/data/projects.ts#L29), [projects.ts:39](../src/data/projects.ts#L39)

### P2 — Disclose that project visuals are illustrative

**Issue:** Ghost’s `[PASS]` terminal rows, SentimentAI confidence bars, Aura’s voice visualization, and Examify’s role matrix are coded illustrations. They are hidden from assistive technology, but have no visible “illustrative preview” disclosure.

**Impact:** The visuals can be mistaken for screenshots or measured product output, particularly the compliance status rows and model confidence values.

**Recommended correction:** Add a restrained visible “Illustrative preview” label to each panel. Keep decorative content hidden from screen readers unless it communicates verified project facts; do not present invented scores or test results as measured evidence.

**Owner:** UI/UX Pro Max + Frontend Design; Web Design Guidelines  
**Evidence:** [ProjectPreview.tsx:26](../src/components/ProjectPreview.tsx#L26)

### P2 — Improve assistant state semantics and mobile clearance

**Issue:** The fixed assistant control overlaps lower-right content in the mobile capture. Its trigger keeps the label “Open portfolio assistant” even while the panel is open and does not expose `aria-expanded` or `aria-controls`.

**Impact:** The control can obscure content on small screens, and screen-reader users are not told whether it opens or closes the assistant.

**Recommended correction:** Keep the trigger clear of important content at 360–390px, including when the panel is open. Connect it to a stable panel ID, update `aria-expanded` and the accessible label, and restore focus to the trigger on close.

**Owner:** Web Design Guidelines; Playwright / Browser QA  
**Evidence:** [PortfolioAssistant.tsx:242](../src/components/PortfolioAssistant.tsx#L242), [PortfolioAssistant.tsx:346](../src/components/PortfolioAssistant.tsx#L346), [index.css:60](../src/index.css#L60)

### P2 — Unify section navigation and URL state

**Issue:** Navigation prevents the anchor default and calls native `scrollTo` / `scrollIntoView`, while `SpaceLayout` also runs Lenis. In browser checks, section navigation scrolled correctly but left the URL hash empty.

**Impact:** Deep links and browser history do not reliably reflect the section being viewed, and two scroll mechanisms make motion ownership less clear.

**Recommended correction:** Choose one scroll owner, preserve reduced-motion behavior, and update the URL/history when a section link is activated. Validate direct links, back/forward navigation, and active-section state.

**Owner:** GSAP / Motion Specialist; Playwright / Browser QA  
**Evidence:** [App.tsx:41](../src/App.tsx#L41), [SpaceLayout.tsx:19](../src/components/SpaceLayout.tsx#L19)

### P2 — Lift card surfaces and metadata legibility

**Issue:** The design target asks for visible blue-charcoal surfaces. Current cards use `rgba(11, 15, 26, 0.55)` over the dark animated background, while several context and category labels are only 9–10px.

**Impact:** The cards can recede into the background, and the smallest metadata is difficult to scan on a phone. Contrast depends on the composited aurora beneath the translucent panels, so checking token colors alone is insufficient.

**Recommended correction:** Raise the blue-charcoal surface luminance slightly and test actual composited text contrast over the brightest and darkest background regions. Increase nonessential metadata to a more legible size; keep required content at WCAG AA contrast.

**Owner:** UI/UX Pro Max + Frontend Design; Web Design Guidelines  
**Evidence:** [index.css:10](../src/index.css#L10), [index.css:72](../src/index.css#L72), [ProjectCard.tsx:50](../src/components/ProjectCard.tsx#L50)

### P2 — Align hero metrics with the shared content width

**Issue:** The page sections use the shared `max-w-6xl` container, but the hero’s inner content—including its metrics grid—is capped at `max-w-4xl`.

**Impact:** On wide screens, the metric strip is visibly narrower than the project and timeline grids, weakening the otherwise consistent section alignment.

**Recommended correction:** Keep the name and summary at a readable text measure, but let the metric grid span the shared container width on desktop.

**Owner:** UI/UX Pro Max + Frontend Design  
**Evidence:** [HeroSection.tsx:80](../src/sections/HeroSection.tsx#L80), [HeroSection.tsx:137](../src/sections/HeroSection.tsx#L137)

### P2 — Clarify omitted About / Engineering Focus content

**Issue:** There is no About or Engineering Focus section in the current page order. The earlier refactor deliberately removed or condensed About to avoid repeating the hero summary; this review’s checklist asks for About and Engineering Focus to be assessed.

**Impact:** The current page has no standalone space to explain engineering focus beyond the hero summary and project evidence. Restoring an About block without a content decision could reintroduce duplicated copy.

**Recommended correction:** Keep the current omission unless the approved reference requires it. If restored, add only a short, resume-grounded engineering-focus statement and do not repeat the summary or metrics.

**Owner:** UI/UX Pro Max + Frontend Design  
**Evidence:** [App.tsx:75](../src/App.tsx#L75)

### P2 — Verify the IBM certification title against the resume

**Issue:** The timeline expands the IBM credential to “Cloud Fundamentals: Cloud, Deployment Models & IBM Cloud Services.” The supplied master reference names this as IBM Cloud Fundamentals.

**Impact:** Extra wording may look like an invented formal certificate title, even if it is intended as a description.

**Recommended correction:** Use the exact credential title from the resume, or visually separate a verified descriptive subtitle from the credential name.

**Owner:** UI/UX Pro Max + Frontend Design; Playwright / Browser QA  
**Evidence:** [timeline.ts:81](../src/data/timeline.ts#L81)

## Section-by-section review

| Area | Assessment |
|---|---|
| Hero and positioning | Strong typography and clear role switcher. Correct the unsupported availability date and qualify the 35% result. The hero’s metrics are narrower than the shared section width. |
| About and Engineering Focus | Not present. This is consistent with the earlier request to avoid duplicate summary content, but should be reconciled with the current reference before adding anything. |
| Four project showcases | All four requested projects are present; titles do not visibly duplicate, and no broken image elements were found. Add preview disclosures and verify Aura/Ghost repository destinations. |
| Experience and education | Timeline entries are grouped in accessible tabs and presented as bullets. The simulated IBM metric is correctly qualified here; keep that qualification consistent elsewhere. |
| Skills and certifications | One skills block and four categories are present. Verify the expanded IBM certification title against the resume. |
| Contact and footer | Email, phone, messaging, professional links, and a validated form are present. The form’s external delivery and success/error path were not exercised to avoid sending a real message. |
| Navbar and section-progress HUD | Desktop and mobile navigation work; the mobile menu exposes expanded state. A thin page-progress line is present, but not a section-labeled HUD. Section clicks do not update the URL hash. |
| Responsive behavior | No document-level horizontal overflow was found at 360, 390, 768, 1280, or 1440px. The floating assistant needs better mobile clearance. |
| Performance and accessibility | Canvas DPR is capped at 1.25, and animation pauses for hidden tabs and reduced motion. Keyboard focus styling, skip link, timeline tab keys, and form status semantics are present. No FPS benchmark or automated contrast test was run. |
| Resume accuracy | Main role, projects, experience, education, and skills are represented. The availability date, 35% phrasing, 70% label, and expanded IBM title need correction or verification. |

## Motion and rendering assessment

- **Current background:** Canvas 2D, not WebGL. It continuously redraws four radial-gradient light fields with pointer/scroll parallax, caps the backing resolution, and stops when the document is hidden or reduced motion is enabled.
- **3D walkthrough requirements:** No camera path, planetary lighting, nebula/black-hole rendering, or scroll-linked scene choreography exists in the current preview. These cannot be scored as rendering defects until the 3D-vs-2D direction is confirmed.
- **UI motion:** The role cycle was observed through all three roles at normal motion preference with stable heading height. With reduced motion enabled, it stays static. Timeline tab interaction and the mobile menu were exercised; no obvious motion break was observed.
- **Scroll motion:** Lenis and native scroll calls coexist. The page reaches the requested section, but the URL hash remains unchanged. Frame-by-frame motion quality and actual frame rate were not measured.

## Browser and verification evidence

- Captures: 1440×900 desktop and 390×844 mobile; both files are included above.
- Width checks: 360, 390, 768, 1280, and 1440px; document width matched the viewport width.
- Interactions: mobile menu open/close, timeline tabs, role cycling, reduced-motion behavior, and section navigation were checked.
- Assets and links: canvas dimensions were nonzero; zero `<img>` elements were present; tested resume and social/project destinations returned HTTP 200 to HEAD requests.
- Console: no JavaScript errors or page errors were observed in the exercised flows.
- Not tested: contact-form submission / external Formspree delivery, Lighthouse, FPS profiling, automated WCAG contrast ratios, and WebGL rendering (there is no WebGL renderer in the current build).
- The report and screenshot assets were created for this review; application source was not changed and the build was not rerun.

## Prioritized implementation plan — approval required

1. **Correct resume claims first:** remove the unsupported December 2026 availability date; change the 35% metric to a simulated time-reduction statement; use the precise 70% result-processing label; synchronize page and social metadata.
2. **Confirm visual direction:** decide whether the current cinematic 3D walkthrough supersedes the earlier Canvas 2D aurora request. Do not rebuild the background until this is approved.
3. **Improve project evidence:** verify Aura/Ghost repository URLs or rename those actions to “GitHub profile”; label all coded previews as illustrative.
4. **Fix navigation and mobile controls:** align Lenis/native scrolling, update URL/history for section navigation, and give the floating assistant correct expanded/label semantics and safe mobile placement.
5. **Polish consistency and legibility:** lift glass surfaces, validate contrast on composited pixels, improve tiny metadata, and expand hero metrics to the shared container width.
6. **Resolve content scope and revalidate:** confirm whether an Engineering Focus block is wanted and whether the IBM certificate title should use the exact short form; then verify the approved direction at desktop/mobile, with reduced motion, accessibility checks, and performance profiling.

**No implementation has started.** Please approve or revise this plan—especially the 3D-versus-2D background direction—before any source changes are made.
