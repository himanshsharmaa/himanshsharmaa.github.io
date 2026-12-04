# Himansh Sharma — Restrained 3D Space Walkthrough Portfolio (`himanshsharma.me`)

## 1. Visual & Design References
- Follow `.agent/skills/restrained-space-ui/SKILL.md` and `.agent/skills/webgl-planetary-shaders/SKILL.md` strictly.
- Match the layout, proportions, typography, and restrained monochrome palette shown in the saved renders and specifications:
  - `docs/reference/sector-01.png`: Left-aligned editorial Hero (`Himansh Sharma` / `Full-Stack & AI Developer`), inline underlined `View Projects ↗` and `Download Resume ↓` links, floating smoked-glass top navbar (`HS` monogram, `About`, `Capabilities`, `Projects`, `Trajectory`, `Comms`, `Cmd+K`, subtle white `AVAILABLE` dot), left vertical hairline coordinate rail (`SECTOR 01 // LEO 408 KM`), and Earth on the right 55% with soft silver-blue atmospheric rim and night city lights.
  - `docs/reference/sector-03.png`: `[ SELECTED WORK (4) ]` / `PROJECTS` header over a `2x2` hairline bento grid (`AURA`, `GHOST AUDIT AGENT`, `SENTIMENTAI`, `EXAMIFY`) with monochrome micro-visual thumbnails on the right of each card, uppercase bracketed monospace tags (`[ PYTHON ] [ WHISPER ] ...`), tilted Saturn with concentric rings on the right, and a bottom horizontal 5-sector scrubber (`01 EARTH — 02 NEBULA — 03 SATURN — 04 MARS — 05 COMMS`) where the active sector has a crisp `1px` white bottom underline.
  - **Sector 05 (Comms & Singularity — Built from Skill A + Monochrome Telemetry Spec):** Two-column layout framed over the diffused monochrome silver gravitational light ring (`Singularity.tsx`): left column showing `// SIGNAL: ACTIVE` tabular KPI counters above an interactive `// CAPABILITIES SYSTEM` list; right column showing the frosted translucent `Let's build something together` console with inline `WhatsApp | LinkedIn | himanshsharma046@gmail.com` links, minimal `1px` bordered inputs, and a frosted `Send Transmission ↗` bar (no `sector-05.png` image needed; rely on `restrained-space-ui` Skill A).

## 2. Exact Vite + React + TypeScript File Structure
```text
├── index.html                        # Space Grotesk, Inter, JetBrains Mono + #050608 base
├── public/
│   ├── Resume.pdf                    # Verified resume PDF
│   └── textures/
│       ├── earth_day.jpg
│       ├── earth_night.jpg
│       ├── earth_clouds.jpg
│       ├── mars.jpg
│       ├── saturn.jpg
│       ├── saturn_ring.png
│       └── stars_milky_way.jpg
├── src/
│   ├── main.tsx                      # React 18 root entry
│   ├── App.tsx                       # 550vh scroll choreography container + Lenis + fixed Canvas + HUD
│   ├── index.css                     # #050608 tokens, 1px hairline borders, --mouse-x/y spotlight
│   ├── data/
│   │   └── portfolio.ts              # Verified portfolio data anchored to Resume.pdf
│   └── components/
│       ├── space/
│       │   ├── useSafeTexture.ts     # Non-throwing async loader (>16px guard) + procedural fallback trigger
│       │   ├── SpaceCanvas.tsx       # R3F Canvas, ACESFilmicToneMapping, subtle Bloom, fallback & scroll state
│       │   ├── CameraRig.tsx         # CatmullRomCurve3 spline + smooth mouse parallax damping
│       │   ├── EarthOrbit.tsx        # Day/Night terminator shader + clouds + soft silver Fresnel
│       │   ├── NebulaBelt.tsx        # 4,000-star parallax field + faint monochrome silk ribbon shader
│       │   ├── SaturnSystem.tsx      # 26.7° tilted Saturn + radial UV ring + 4 subtle orbital nodes
│       │   ├── MarsTrajectory.tsx    # Desaturated rust-slate Mars + thin silver trajectory curve
│       │   └── Singularity.tsx       # Procedural GLSL diffused silver-white gravitational light ring
│       └── hud/
│           ├── BootSequence.tsx      # 1.0s minimal concentric hairline preloader (clip-path iris)
│           ├── TopNavbar.tsx         # Floating smoked-glass pill (HS monogram, links, Cmd+K, dot)
│           ├── TelemetryRail.tsx     # Left vertical hairline coordinate rail + bottom 5-sector scrubber
│           ├── CommandPalette.tsx    # Cmd+K modal (sector jump, copy email, resume preview)
│           ├── HeroSection.tsx       # Sector 01 left-aligned editorial hero + inline text links
│           ├── TelemetryBento.tsx    # Sector 02 KPI counters + interactive Capabilities list
│           ├── ProjectsGrid.tsx      # Sector 03 2x2 Saturn hairline bento grid with micro-visuals
│           ├── FlightLog.tsx         # Sector 04 filterable Experience/Education/Certs + Skills Matrix
│           └── CommsConsole.tsx      # Sector 05 verified summary + inline links + frosted contact form
```

## 3. Verified 2K Planetary Texture Download Script (PowerShell 5.1)
Download real 2K SolarSystemScope / Three.js textures into `public/textures/` using `curl.exe -fL -A "Mozilla/5.0"` with fallback URLs, then verify every file is >10 KB and >16px wide.

## 4. Scroll Choreography & Camera Coordinates
- Continuous scroll progress `p` (`0.0` to `1.0`) driven by Lenis across the walkthrough sections (`~550vh`), with smooth scroll warp jumps when clicking any item in `TelemetryRail` (`01 EARTH` at `0.00`, `02 NEBULA` at `0.25`, `03 SATURN` at `0.50`, `04 MARS` at `0.73`, `05 COMMS` at `0.92`) or `TopNavbar`.
- **Sector 01 (`0.00–0.22`):** Camera `[0, 0.3, 6.2]` looking toward `[1.8, -0.2, 0]` (Earth framed cleanly on the right behind the left-aligned Hero).
- **Sector 02 (`0.22–0.45`):** Camera banks toward `[-2.5, 1.2, -12]` past the 4,000-star field and faint translucent silver silk GLSL ribbon (`opacity <= 0.14`).
- **Sector 03 (`0.45–0.70`):** Camera glides toward `[-2.2, 0.9, -28]` with `26.7°` tilted Saturn at `[2.6, 0.2, -33]` on the right and 4 subtle pale-silver satellite markers that brighten when hovering the corresponding project card (`Aura`, `Ghost Data Deletion Audit Agent`, `SentimentAI`, `Examify`).
- **Sector 04 (`0.70–0.88`):** Camera sweeps past desaturated Mars (`[-2.8, -0.4, -48]`) along a thin silver orbital trajectory curve (`THREE.CatmullRomCurve3`).
- **Sector 05 (`0.88–1.00`):** Camera settles near `[0, 0, -66]` facing the diffused monochrome silver-white gravitational light ring (`Singularity.tsx`).

## 5. Verified Portfolio Content Rules (`src/data/portfolio.ts` — Strictly Anchored to `Resume.pdf`)
- **NEVER** fabricate employers, clients, projects, metrics, or testimonials (`Alex Sterling`, `Dr. Sarah Chen`, `ASTRA AI`, `DOT SHIP` are strictly prohibited).
- **Identity:** `Himansh Sharma` — `Full-Stack & AI Developer` | Status: `AVAILABLE`
- **Impact KPIs:** `20%` (`ASTOR AI // YOLOV8 LATENCY REDUCTION`), `<200ms` (`AURA // VOICE PIPELINE`), `35%` (`IBM GRANITE // SIMULATED RESOLUTION TIME`), `70%` (`EXAMIFY // ADMIN EFFICIENCY`)
- **Projects (`SELECTED WORK (4)`):**
  1. **Aura** (`2026` — Voice-Based Multimodal AI Companion): Whisper, Llama 2, Edge-TTS, OpenCV, DeepFace; sub-200ms voice & emotion pipeline; micro-visual: animated silver waveform (`githubUrl: null`).
  2. **Ghost Data Deletion Audit Agent** (`2026` — Autonomous Compliance Verification Agent): Python, SQLite, Pandas, Automated Log & Schema Parsing; Orchestrate'26 National Competitor (`githubUrl: null`).
  3. **SentimentAI** (`2025` — Full-Stack NLP Analytics Platform): Python, FastAPI, DistilBERT, VADER, SQLite, JavaScript; Dual NLP pipeline (`https://github.com/himanshsharmaa/SentimentAI`).
  4. **Examify** (`2025` — Full-Stack Online Examination Portal): PHP, JavaScript, MySQL, Tailwind CSS; `+70%` administrative efficiency (`https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify`).
- **Experience, Education & Certifications (Verified):**
  - `Astor AI` (Feb–Jul 2026, Hybrid — AI Software Intern; YOLOv8 traffic vulnerability detection & 20% inference latency reduction)
  - `Keplor Tech` (Aug 2025–Jan 2026, Remote — Founder / Software Lead)
  - `IBM / Edunet Foundation` (Jul–Aug 2025, Virtual — AI & Cloud Intern; IBM Granite conversational agent reducing query resolution time by 35% in simulated runs)
  - `GeeksforGeeks Student Chapter (IKGPTU)` (May 2025–May 2026 — Media Team Head; 45% organic engagement, 500+ hackathon registrations across 3 hackathons)
  - `B.Tech CSE, Punjab Technical University (Main Campus)` (Expected June 2027) & `Diploma CSE, Government Polytechnic, Nilokheri` (2021–2024)
  - Certifications & Competitions: `Orchestrate'26` (Oct 2026), `IBM AI — GenAI / RAG / LangChain / LLMs` (Jul 2025), `IBM Cloud Fundamentals` (Jul 2025), `AWS ML Foundations` (Feb 2024), `DICS — Programming in C & Python` (Jan 2023)
- **Contact:** `himanshsharma046@gmail.com` (one-click copy), `+91 7678609018`, GitHub `https://github.com/himanshsharmaa`, LinkedIn `https://linkedin.com/in/himanshsharmaa`, WhatsApp inline link + frosted contact console.
