# FINAL ART DIRECTION — THE ORBITAL ARCHIVE

**One-Line Direction Spec:**  
*A midnight obsidian (`#05070B`) editorial observatory in persistent orbit—pairing crisp serif inflection (`Zodiak`) and restrained Swiss grotesk typography (`Switzer`) with one sunlit planetary limb, a razor-clean spatial archive arc, and an offset golden-ring singularity (`#C8A26A` / `#7FD1F5`), zero glass cards, zero haze.*

---

## 1. Visual World & Palette Discipline

Built on Awwwards **Noir Atelier × Architectural Precision** blended carefully into one orbital space continuum:

| Role | Token | Hex / Value | Usage Ratio & Contrast Guarantee |
|---|---|---|---|
| **Primary Void** | `--bg-void` | `#05070B` | `>=78%` viewport canvas. True cosmic obsidian—eliminates washed-out grey-blue haze. |
| **Deep Abyss** | `--bg-abyss` | `#080D15` | Subtle tonal depth for active row hover highlights and visual plates (max 5% luminance step). |
| **Hairline Rule** | `--line-hair` | `rgba(218, 229, 240, 0.14)` | `1px` architectural dividers separating open typographic zones instead of bordered cards. |
| **Rule Strong** | `--line-strong` | `rgba(218, 229, 240, 0.30)` | Active stage rules, orbital index tick marks, accessible input borders. |
| **Primary Ink** | `--ink-primary` | `#F3F6FA` | High-contrast starlight bone white (`>17:1` on `#05070B`). All display headlines, titles, primary CTAs. |
| **Secondary Ink** | `--ink-secondary` | `#B2C0CE` | Readable body copy (`>9.4:1` on `#05070B`)—long-form bio, role bullet prose, descriptions. |
| **Muted Metadata** | `--ink-muted` | `#7E8F9F` | Date stamps, tech lists, index labels (`>5.3:1` WCAG AA guaranteed on `#05070B`). |
| **Spectral Accent** | `--accent-solar` | `#D4AF7A` | Warm champagne-gold accent (`<=5%` of UI surface area): active orbital stage marker, solar horizon highlights, interactive CTAs. |
| **Telemetry Ice** | `--accent-ion` | `#84CEEE` | Pale atmospheric ion cyan reserved strictly for live telemetry indicators and subtle schematic data paths. |

---

## 2. Typographic Direction (Self-Hosted Open Foundries)

- **Display Voice — `Zodiak` (`Light 300`, `Regular 400`, `Italic 400`, `Bold 700`):** Sculptural contemporary editorial serif (Indian Type Foundry / Fontshare). Gives identity headlines human craft and weight hierarchy (`clamp(2.5rem, 6.1vw, 5.5rem)`, leading `0.98`, `-0.025em` tracking), using *Italic* inflection selectively on key phrases (`AI Systems Builder`, `Orbital Archive`). Explicitly replaces overused Google defaults (`Cormorant Garamond`, `Instrument Serif`, `Syne`, `Space Grotesk`).
- **Body & UI — `Switzer` (`Regular 400`, `Medium 500`, `Semibold 600`):** Swiss neo-grotesque clarity with crisp geometry and `font-variant-numeric: tabular-nums`. Body `16px–17px` (`1.62` leading, max measure `62ch`).
- **Data Mono — `IBM Plex Mono` (`400`):** Restricted purely to compact orbital coordinate stamps (`01 / 07`, `<200ms`, date spans `2026.02 — 2026.07`) and schematic layer IDs.

---

## 3. Celestial 3D Art Direction (`CosmicBackground.tsx`)

1. **Zero Atmospheric Smog:** `nebulaFragmentShader` reduced from 6 additive mist terms to sparse, ultra-low-luminance cosmic filaments (`<=0.06` intensity peak) fading cleanly into pure `#05070B` void so typography never fights mid-tone grey noise.
2. **Believable Planetary Illumination (`Hero` & `Stage 07 Horizon`):**
   - Replace the flat `0.74` ambient sphere with genuine directional planetary lighting: nightside stays deep obsidian shadow (`0.04` earthshine floor), crisp crescent terminator angled lower-right (`lightDir = normalize(-0.68, 0.56, 0.48)`), ultra-thin Fresnel Rayleigh azure/gold limb scattering ring (`pow(1.0 - NdotV, 4.2)`), and delicate orbital wind streamlines inspired by GetLayers *Orbital Winds* (`smoothstep` wispy cloud shear).
3. **Orbital Trajectory Ribbon:** Fine hairline orbital ring / particle trajectory sweeping through camera depth in Stages `01 -> 03 -> 07`, physically anchoring the signature "Orbital Archive" metaphor inside the 3D scene.
4. **Stage 04 Gravitational Singularity:** Schwarzschild shadow core + crisp white-gold Doppler accretion disk (`Event Horizon` clarity) positioned **offset right (`x = +3.1`, `y = 0.2`)** at desktop width so it frames the Experience & Education ledger dramatically on the right without compromising left-column readability (`>=8:1` contrast).

---

## 4. Layout & Surface Restraint Rules

- **No Card Wall:** Sections alternating between open typographic split columns, interactive curved spatial project ribbon, hairline timeline ledger, and clean matrix rules—zero repeating rounded frosted-glass cards.
- **No Fake UI Mockups:** `Aura`, `Ghost`, and `SentimentAI` use bespoke interactive live-rendered system-architecture & pipeline diagrams (audio/edge-TTS streaming stages, SQL audit DAG, DistilBERT/VADER dual-branch polarity flow) alongside verified `Examify.png` screenshot for Examify.
- **No Fabricated Claims:** Zero invented stats, zero testimonial placeholders, zero decorative skill bars.
