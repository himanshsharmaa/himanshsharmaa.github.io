---
name: restrained-space-ui
description: Enforces a restrained, high-craft monochrome deep-space editorial UI with 1px hairline borders, frosted obsidian glass, zero hard colors, and zero solid buttons.
---

# Restrained Monochrome Space UI Rules

## 1. Color & Surface Discipline (Strictly Enforced)
- **Void Background:** `#050608` (never pure `#000000` flat void; allow subtle starfield depth).
- **Elevated Hull Glass:** `rgba(11, 13, 18, 0.72)` with `backdrop-filter: blur(16px)` and `1px solid rgba(255, 255, 255, 0.08)` borders.
- **Top Specular Edge:** Apply `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12)` on floating navigation bars and primary bento containers.
- **Monochrome Ink Scale:**
  - Primary Headings & Active Labels: `#F8FAFC`
  - Body Copy & Inactive Labels: `#94A3B8`
  - Coordinates, Dividers & Hairline Rules: `#475569` and `rgba(255, 255, 255, 0.08)` (keep readable coordinate text above `#8898AA` / `#94A3B8` for WCAG AA contrast)
- **BANNED:** Never use neon green (`#C8F550`), saturated cyan (`#38BDF8`), purple-pink AI gradients, colored badge pills, or heavy drop shadows. All atmospheric highlights must use diffused silver-white (`#E2E8F0`) and muted slate-blue (`#64748B`) at low opacity (`0.15–0.32`).

## 2. Typography & Tabular Precision
- **Display Font (`Space Grotesk`):** Tight negative tracking (`letter-spacing: -0.035em`), line-height `1.04` for hero titles, medium/semibold weight (`500`–`600`).
- **Body Font (`Inter`):** Clean `15px–16px` prose with `1.6` line-height in `#94A3B8`.
- **Telemetry Font (`JetBrains Mono`):** Apply `font-variant-numeric: tabular-nums` and `letter-spacing: 0.08em` uppercase to all sector IDs, coordinates, dates, stack tags (`[ PYTHON ]`), and KPI counters (`3+`, `4`, `5`). Keep readable interface labels `>= 12px`.

## 3. Buttons, Links & Micro-Interactions
- **Zero Chunky Solid Buttons:**
  - Primary Hero CTA (`View Projects ↗`): Inline `#F8FAFC` text with a `1px solid rgba(248, 250, 252, 0.65)` bottom hairline that expands horizontally on hover.
  - Secondary Hero CTA (`Download Resume ↓`): Inline `#94A3B8` text transitioning to `#F8FAFC` on hover.
  - Contact & Social Links (`WhatsApp | LinkedIn | himanshsharma046@gmail.com`): Inline monospace links separated by `1px` vertical hairlines (`rgba(255,255,255,0.14)`).
  - Form Submit (`Send Transmission ↗`): Low-contrast frosted bar (`rgba(255, 255, 255, 0.04)`) with `1px solid rgba(255, 255, 255, 0.14)` border, crisp `#F8FAFC` text, subtle fill shift (`rgba(255, 255, 255, 0.08)`) on hover, and tactile `scale(0.985)` spring detent (`stiffness: 450, damping: 32`) on press.
- **Cursor-Tracked `1px` Spotlight Borders:** Update CSS variables `--mouse-x` and `--mouse-y` via `onMouseMove` on bento grid containers (zero React state re-renders) to illuminate a `260px` soft silver radial glow strictly along the `1px` card borders.
- **No Generic Card Bounce:** Never translate cards upward (`-translate-y-2`) on hover. Use border luminance shifts, subtle inner specular highlights, and smooth shared-element `layoutId` underlines.
