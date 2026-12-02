# FINAL UX ARCHITECTURE — THE ORBITAL ARCHIVE

**Owner:** Himansh Sharma — AI/ML Engineer & AI Systems Builder (`https://himanshsharma.me/`)  
**Narrative Concept:** A continuous orbital trajectory where every scroll beat moves the visitor through one unified universe—from grazing terrestrial orbit (`Hero`), through deeper archive orbit (`Projects`), past an offset gravitational singularity (`Experience`), out to wide deep-field constellation geometry (`Skills` & `Recognition`), and home to a luminous planetary dawn horizon (`Contact`).

---

## 1. Seven-Stage Trajectory Map

| Stage | Route/Anchor | Scroll Band | 3D Camera / Celestial Beat | Layout Composition & Purpose |
|---|---|---|---|---|
| **01** | `#intro` | `0.00 – 0.14` | High terrestrial limb below-right; warm grazing solar rim & fine orbital streamlines; clean deep void upper-left. | **Asymmetric Editorial Hero:** Bold serif display thesis left-aligned over clean void, 1-sentence positioning statement, borderless hairline impact metrics strip, primary `Explore Archive` CTA + `Resume` link + direct social row. Above-the-fold visible at `t=0` (no splash gate). |
| **02** | `#about` | `0.14 – 0.28` | Orbit pulls slightly left; atmospheric limb shifts softly beneath text without obscuring legibility. | **Identity & Engineering Focus:** Consolidated 2-column asymmetric split—editorial narrative + background summary on the left, numbered hairline capabilities index (`01 Computer Vision & Real-Time Inference`, `02 RAG & LLM Workflows`, `03 End-to-End Product Architecture`) on the right. Zero identical glass cards. |
| **03** | `#projects` | `0.28 – 0.48` | Camera threads past crystalline orbital trajectory arc; background softens to low-luminance deep navy-void behind project plate. | **Signature Orbital Project Archive:** Spatial curved selector track (`01 Aura`, `02 Ghost`, `03 SentimentAI`, `04 Examify`) with category filter (`All`, `AI & CV`, `Systems`, `Full-Stack`) feeding a single wide museum-grade artifact stage showing verified visuals (`Examify.png` for Examify; interactive procedural system-architecture diagrams for Aura, Ghost, SentimentAI) + outcome metrics, tech stack, GitHub source, and expandable technical brief. |
| **04** | `#experience` | `0.48 – 0.66` | Schwarzschild Black Hole & white-gold Keplerian accretion disk framed **offset right (`x ≈ +2.9`)**, keeping left viewport column deep `#05070B` black. | **Chronological Engineering & Academic Ledger:** Recruiter-grade borderless tabular rows (`Date Range` · `Role, Org & Location` · `Concise Verified Outcomes & Tech`) for `Astor AI`, `Keplor Tech`, `IBM / Edunet`, and `GFG Chapter IKGPTU`, followed by an academic hairline ledger (`B.Tech CSE — IKGPTU`, `Diploma CSE — Gov. Polytechnic Nilokheri`). |
| **05** | `#skills` | `0.66 – 0.78` | Camera glides past distant warm/ice deep-field stars; tranquil dark canvas (`<=15%` scene luminance). | **Core Stack Matrix:** 4 hairline-delimited capability domains (`Languages & Databases`, `AI/ML & Computer Vision`, `Generative AI & AI Systems`, `Full-Stack, Cloud & DevOps`) displayed with clean typographic hierarchy—zero fake skill meters or rounded badge walls. |
| **06** | `#recognition` | `0.78 – 0.89` | Wide panoramic drift through sparse amber & silver dust clusters. | **Honors & Verified Credentials:** Feature callout for `Orchestrate'26 — National AI Agent Competition (National Competitor)` alongside 4 verified technical certification rows (`IBM GenAI/RAG/LangChain`, `IBM Cloud`, `AWS ML Foundations`, `DICS C & Python`). Zero fabricated testimonials. |
| **07** | `#contact` | `0.89 – 1.00` | Camera descends toward luminous planetary sunrise horizon along lower edge (`Orbital Winds`-inspired grazing gold/ice rim glow). | **Contact Finale & Grounded Footer:** Availability thesis + interactive Formspree form (`https://formspree.io/f/xwpbardz`) on one side; copy-ready direct Email, Phone, WhatsApp, LinkedIn, GitHub, and `/Resume.pdf` links on the other, anchored cleanly by a minimal single-row footer. |

---

## 2. Navigation, Trajectory Index & Information Restraint

- **Primary Header Bar (Fixed, Top, Max-Height `64px`):**
  - Unboxed full-width container aligned to site margins (`40px` desktop / `20px` mobile), `backdrop-filter` subtle tint ONLY after scrolling past Hero threshold (`>48px`).
  - Left: Wordmark anchor `<a href="#intro">Himansh Sharma</a>` with understated orbital dot indicator (no bulky `HS` circle badge).
  - Right (`>= 900px`): 5 primary links (`Work`, `About`, `Experience`, `Stack`, `Contact`) + quiet text link `Resume ↗` (`target="_blank"` pointing to `/Resume.pdf`), all >=`14px` legible ink with active hairline underscore transition. Zero capsule/pill walls.
  - Mobile (`< 900px`): Clean top bar (`Himansh Sharma` + accessible `Menu` / `Close` text toggle opening a full-height accessible navigation sheet with `Escape` + focus trap).
- **Orbital Trajectory Indicator (Right Margin Hairline, Desktop `>=1100px`):**
  - Ultra-minimal vertical tick gauge (7 ticks mapped to Stages `01–07`), current stage index in tabular figures (`03 / 07`) and stage label (`Archive`), clickable for direct Lenis-controlled jump. Hidden on small tablets/phones where top horizontal `1px` orbital progress bar handles orientation cleanly.
- **No Competing Chrome:**
  - Floating chatbot assistant FAB removed (`PortfolioAssistant` created visual noise over content and offered no essential recruiter path).
  - Custom glass cursor ring removed on interactive links to preserve native crisp cursor/pointer semantics (only subtle pointer lighting or optional ambient parallax in WebGL).
  - Every `<a>` / `<button>` hit target meets `>= 44x44px` effective area on touch viewports.

---

## 3. Content Completeness & Verification Rules

- **Strict Fidelity to `Resume.pdf`, Part VIII & `src/data/*.ts`:**
  - All 4 employers (`Astor AI`, `Keplor Tech`, `IBM / Edunet Foundation`, `GeeksforGeeks Student Chapter — IKGPTU`), exact date spans, locations/modes, and outcomes match `Resume.pdf` (`Astor AI` standardized consistently; `public/Resume.pdf` synced from root `Resume.pdf`).
  - All 4 projects (`Aura`, `Ghost`, `SentimentAI`, `Examify`) use authentic deliverables, verified GitHub links where present (`SentimentAI`, `Examify`), authentic visual `Examify.png` screenshot, and custom architectural schematics for headless/backend AI pipelines—explicitly **excluding** unrelated asset `public/images/project/project-image.png`.
  - All 4 impact metrics clarify scope accurately (`35% Faster Query Resolution` explicitly labeled `(simulated)` matching `src/data/profile.ts`).
  - Both `email` (`mailto:himanshsharma046@gmail.com`) and `phone` (`tel:+917678609018`) use valid URI schemes alongside clipboard copy feedback.
