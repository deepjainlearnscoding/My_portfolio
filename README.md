<div align="center">

<img src="docs/assets/readme-hero.png" alt="DEEP'S WORLD — A Developer's Journey, One Level at a Time." width="100%" />

# DEEP'S WORLD

**A Developer's Journey, One Level at a Time.**

Welcome to **DEEP'S WORLD** — an interactive, gamified developer portfolio where visitors explore my journey through a custom-built 2D side-scrolling adventure.

<p>
  <a href="https://deepsworld.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-deepsworld.vercel.app-788C50?style=for-the-badge&logo=vercel&logoColor=E9E0C8" alt="Live Demo on Vercel" /></a>
  <img src="https://img.shields.io/badge/Next.js-16.5-344B35?style=for-the-badge&logo=nextdotjs&logoColor=E9E0C8" alt="Next.js 16.5" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Phaser-4.3-B58B5B?style=for-the-badge" alt="Phaser 4.3" />
</p>

<p>
  <a href="https://deepsworld.vercel.app/"><b>Live Demo</b></a> •
  <a href="#-experience-the-adventure">Explore Gameplay</a> •
  <a href="#%EF%B8%8F-world-exploration">World Map</a> •
  <a href="#-features">Features</a> •
  <a href="#%EF%B8%8F-tech-stack">Tech Stack</a> •
  <a href="#-project-architecture">Architecture</a> •
  <a href="#-installation--local-development">Installation</a>
</p>

</div>

---

## 🎮 Experience the Adventure

> *"Don't just visit my portfolio. Explore my world."*

Visitors spawn at the opening clearing and can immediately play through six connected regions, fast-travel via the World Map, or switch to a clean Standard Portfolio View at any time.

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/hero.png" alt="DEEP'S WORLD opening Spawn Point screen with Start Adventure, World Map, and Skip Intro" width="100%" />
      <br />
      <sub><b>Spawn Point Intro</b> — Start Adventure, World Map, or Skip Intro</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/spawn-village.png" alt="World 01 Spawn Village with pixel trees, wooden signpost, and Deep's Cottage" width="100%" />
      <br />
      <sub><b>World 01 · Spawn Village</b> — About Me &amp; Deep's Cottage</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/crafting-forest.png" alt="World 02 Crafting Forest with Crafting Table, Enchanting Table, and canopy platforms" width="100%" />
      <br />
      <sub><b>World 02 · Crafting Forest</b> — Interactive Skill Stations</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/project-mines.png" alt="World 03 Project Mines underground cavern with glowing ores, minecart, and Crowd Pulse entrance" width="100%" />
      <br />
      <sub><b>World 03 · Project Mines</b> — Featured Engineering Builds</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/achievement-mountain.png" alt="World 04 Achievement Mountain with wooden bridges, treasure chest, and trophy pedestal" width="100%" />
      <br />
      <sub><b>World 04 · Achievement Mountain</b> — Education &amp; Milestones</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/guild-hall.png" alt="World 05 The Guild Hall with Guild Hall building, Mission Board, tables, and NPC colleague" width="100%" />
      <br />
      <sub><b>World 05 · The Guild Hall</b> — EvoDoc Leadership &amp; Outreach</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="docs/assets/screenshots/contact-portal.png" alt="World 06 Contact Portal featuring a swirling pixel portal in a forest clearing" width="65%" />
      <br />
      <sub><b>World 06 · Contact Portal</b> — Direct Links, Resume &amp; Contact Form</sub>
    </td>
  </tr>
</table>

<details>
<summary><b>📸 Media Capture Checklist (Gameplay GIF Pending)</b></summary>

All seven screenshots in `docs/assets/screenshots/` are live captures from the running application (`1280×720`). One optional short gameplay recording remains pending:

| Asset Path | Status | Instructions to Add |
|---|---|---|
| `docs/assets/gifs/character-movement.gif` | Pending capture | Record a short 5–8s clip (under 5 MB) showing Deep walking, running, jumping across platforms, and interacting (`[E]`), then save to `docs/assets/gifs/character-movement.gif` and embed above. |

</details>

---

## 🧭 Project Overview

### What is DEEP'S WORLD?

**DEEP'S WORLD** transforms a conventional developer resume into a playable indie-game experience built with two cohesive visual layers:

- **Layer 01 — The Game World (Phaser):** A continuous `9600px`-wide side-scrolling 2D platformer featuring custom Minecraft-inspired pixel-art blocks, multi-layer parallax skies and mountains, subtle day-to-night ambiance, physics-based platforming, hidden collectibles, checkpoints, and Easter eggs.
- **Layer 02 — Modern Portfolio Interface (React + Tailwind CSS + Framer Motion):** Clean, accessible, modern-typography modals for reading about my background, inspecting technical skills, exploring featured projects, learning about my **EvoDoc** leadership experience, and sending a message—plus a one-click **Standard Portfolio View** and printable `/resume` route for visitors who prefer direct browsing.

**Visual Palette:** Forest Green (`#344B35`) · Moss Green (`#788C50`) · Dirt Brown (`#B58B5B`) · Sand Beige (`#D8C49A`) · Warm Cream (`#E9E0C8`)

---

## 🗺️ World Exploration

Six connected regions span one seamless side-scrolling map. Visitors can walk across every world on foot or warp directly using the **World Map**.

| Region | Purpose | Key Interactables &amp; Content | Preview |
|---|---|---|---|
| **World 01 — Spawn Village** | **About Me** | Welcome &amp; Trail Signs, **Deep's Cottage** (`[E] ENTER HOUSE`) covering B.Tech CSE (AI/ML specialization), interests, and learning journey, plus Rooftop Gem. | <img src="docs/assets/screenshots/spawn-village.png" alt="Spawn Village" width="220" /> |
| **World 02 — Crafting Forest** | **Skills &amp; Technologies** | Four interactive stations: **Crafting Table** (Programming), **Enchanting Table** (AI &amp; ML), **Bookshelf** (Web Dev), and **Redstone Furnace** (Tools), plus the Golden Rubber Duck Easter egg. | <img src="docs/assets/screenshots/crafting-forest.png" alt="Crafting Forest" width="220" /> |
| **World 03 — Project Mines** | **Featured Projects** | Underground cavern with glowing ores, minecart, Redstone Lever Easter egg, and mine entrances for **Crowd Pulse**, **Grind**, and **Future Builds**. | <img src="docs/assets/screenshots/project-mines.png" alt="Project Mines" width="220" /> |
| **World 04 — Achievement Mountain** | **Education &amp; Achievements** | Stepped stone ledges and wooden bridges leading to the **Education &amp; Journey Chest** and **Achievement Trophy** (Portfolio + Exploration unlocks). | <img src="docs/assets/screenshots/achievement-mountain.png" alt="Achievement Mountain" width="220" /> |
| **World 05 — The Guild Hall** | **Leadership &amp; Experience** | Entrance sign (*"Where ideas meet people."*), **Guild Hall** &amp; **Mission Board** showcasing **EvoDoc — Outreach Lead**, **Guild Coordinator NPC**, and **Beyond Code** leadership skills. | <img src="docs/assets/screenshots/guild-hall.png" alt="The Guild Hall" width="220" /> |
| **World 06 — Contact Portal** | **Contact &amp; Links** | Animated forest clearing portal (`[E] ENTER PORTAL`) with direct email, GitHub, LinkedIn, `/resume` link, and interactive contact form. | <img src="docs/assets/screenshots/contact-portal.png" alt="Contact Portal" width="220" /> |

### Inside World 05 — EvoDoc &amp; The Connected Ecosystem

As **Outreach Lead** at **EvoDoc**, my work focused on outreach initiatives, community engagement, team coordination, and communicating how the ecosystem connects doctors, patients, and technology:

```text
  [ EvoDoc ]  <─── Clinical & Doctor-Focused Product
       ▲
       │  powered by
  [ EvoDev ]  ───► Engineering & Ecosystem Technology Core
       │
       ▼  connects to
  [ EvoCare ] ───► Patient-Focused Care Experience
```

Inside The Guild Hall, an interactive **Mission Board** breaks this experience into four cards (**Mission 01 — Outreach**, **Mission 02 — Community Building**, **Mission 03 — Team Coordination**, **Mission 04 — Product Ecosystem**) alongside a **Beyond Code — Leadership &amp; Outreach** crest board.

---

## 🕹️ Gameplay Controls

<div align="center">
  <img src="docs/assets/diagrams/controls-pixel.png" alt="Pixel-art keyboard controls: A/D Move, Space Jump, E Interact, ESC Pause" width="760" />
</div>

| Input | Action | Notes |
|---|---|---|
| `A` / `Left Arrow` | Move left | Smooth acceleration and sprite flipping |
| `D` / `Right Arrow` | Move right | Transitions smoothly from walk to run when held (or with `Shift`) |
| `Space` / `W` / `Up Arrow` | Jump | Includes coyote time and jump buffering for crisp platforming |
| `E` | Interact | Triggers nearby cottages, signs, crafting stations, mines, chests, NPCs, and portals |
| `ESC` | Pause / Resume | Opens the Adventure Pause Menu or closes the active modal |

**Mobile &amp; Non-Game Support:**
- Touch devices and viewports under `1024px` automatically display touch-friendly on-screen **Left / Right**, **Jump**, and contextual **Interact (`E`)** controls.
- Visitors who prefer a traditional layout can click **SKIP INTRO** or **PORTFOLIO VIEW** anytime to browse all sections without playing, or visit `/resume` directly.

---

## ✨ Features

### Implemented Gameplay
- Continuous `9600px` side-scrolling Arcade Physics world with solid ground and elevated platform collisions.
- Original `32×40` pixel-art player spritesheet with 7 aligned animations (`idle`, `walk`, `run`, `jump`, `fall`, `land`, `interact`).
- Camera tracking with responsive zoom, multi-layer parallax backgrounds, and subtle toggleable day-to-night tinting.
- 6 session checkpoints persisted in `sessionStorage`, 6 hidden Code Gem collectibles with fun facts, and 2 Easter eggs (Golden Rubber Duck &amp; Mine Redstone Lever).
- Opt-in Web Audio API retro sound effects and gentle background melody with an explicit HUD mute/unmute toggle.

### Implemented Portfolio
- **About Me** (Deep's Cottage &amp; Standard View), **Skills &amp; Technologies** (4 Crafting Forest stations with honest status labels—no arbitrary percentage bars), and **Featured Projects** (**Crowd Pulse**, **Grind**, **Future Builds**).
- **EvoDoc — Outreach Lead** showcase inside **The Guild Hall** with interactive Mission Cards, connected **EvoDoc / EvoCare / EvoDev** ecosystem, and **Beyond Code** leadership skills.
- **Achievements &amp; Journey Ledger** separating verified completed items, in-progress items, and exploration unlocks, plus **Contact Portal** and printable `/resume`.

### Implemented User Experience
- **World Map** for instant fast-travel to any of the six regions.
- **Pause Menu** with Resume, World Map, All Projects, Settings (Audio, Day/Night Cycle, Reduced Motion), and Exit to Portfolio View.
- Accessible `prefers-reduced-motion` detection, keyboard navigation, and mobile touch controls.

*(See [Planned Improvements](#-planned-improvements) below for items intentionally left for future updates.)*

---

## 🛠️ Tech Stack

<p>
  <img src="https://img.shields.io/badge/Next.js_16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Phaser_4.3-344B35?style=for-the-badge" alt="Phaser" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

| Technology | Version (`package.json`) | Role in Project |
|---|---|---|
| **Next.js** | `16.5.3` | App Router shell, static page optimization, font loading (`next/font/google`) |
| **React** | `19.3.1` | Layer 02 HUD, modals, World Map, Pause Menu, Standard Portfolio View, `/resume` |
| **TypeScript** | `^5` | End-to-end type safety across UI, events, game entities, and portfolio data |
| **Tailwind CSS** | `4.3.3` | Utility styling and custom earthy retro pixel-panel design tokens |
| **Phaser** | `^4.3.0` | 2D game engine, Arcade Physics, camera, animations, parallax, and scenes |
| **Framer Motion** | `^15.0.3` | Smooth entrance/exit transitions for overlays, dialogs, and toasts |
| **Lucide React** | `^1.96.0` | Clean modern UI icons across HUD and portfolio overlays |

---

## 🧱 Project Architecture

React UI and the Phaser canvas stay cleanly decoupled through a typed singleton event bus (`game/events.ts`), ensuring Phaser never re-initializes on UI state updates.

```mermaid
flowchart TD
    V[Visitor] --> N[Next.js App Router: app/page.tsx & app/resume/page.tsx]
    N --> R[React Layer 02 UI: DeepsWorldApp, HUD, Modals, Fallback View]
    R <-->|TypedEventBus: gameEvents| G[Phaser Canvas Wrapper: GameCanvas.tsx]
    G --> B[BootScene: Preload Spritesheets & Fallbacks]
    B --> W[WorldScene: 6 Connected Worlds & Parallax]
    W --> P[Player Entity: 7 Animations & Physics]
    W --> S[Systems: Interaction, Checkpoints, AudioManager]
    R & W --> D[Structured Data: game/data/portfolio.ts & worlds.ts]
```

<details>
<summary><b>📁 Repository Structure</b></summary>

```text
c:\portfolio\
├── app/
│   ├── layout.tsx              # Root layout, Google Fonts (Press Start 2P, Silkscreen, Plus Jakarta Sans, JetBrains Mono)
│   ├── globals.css             # Earthy palette variables, pixelated canvas rules, retro button/panel classes
│   ├── page.tsx                # Main entry rendering DeepsWorldApp
│   └── resume/page.tsx         # Printable / Save-as-PDF developer & EvoDoc experience resume route
├── components/
│   ├── DeepsWorldApp.tsx       # Root game/UI coordinator, keyboard ESC handler, toasts, modal routing
│   ├── GameCanvas.tsx          # Client-only Phaser dynamic loader & lifecycle cleanup
│   ├── GameHUD.tsx             # Top navigation links, world badge, progress bar, gems, interaction pill
│   ├── IntroOverlay.tsx        # Spawn Point title screen, Resume Checkpoint, World Map & Skip Intro
│   ├── DialogueBox.tsx         # Spawn Village Cottage (About Me), Signs, Guild NPC, and Duck Easter egg
│   ├── InventoryPanel.tsx      # Crafting Forest 4-station skills inventory
│   ├── ProjectModal.tsx        # Project Mines detail modal (Crowd Pulse, Grind, Future Builds)
│   ├── AchievementModal.tsx    # Achievement Mountain ledger & Education/Journey timeline
│   ├── GuildHallModal.tsx      # The Guild Hall (EvoDoc ecosystem, Mission Board, Beyond Code skills)
│   ├── ContactPortalModal.tsx  # Contact Portal links, copy email, and mailto-backed contact form
│   ├── WorldMap.tsx            # Interactive 6-world fast-travel selector
│   ├── PauseMenu.tsx           # Pause menu & Settings (Audio, Day/Night, Reduced Motion)
│   ├── MobileControls.tsx      # Touch-friendly virtual D-pad, Jump & Interact buttons
│   ├── PortfolioFallbackView.tsx # Complete accessible non-game portfolio view
│   └── BrandIcons.tsx          # Custom GitHub & LinkedIn SVG icons
├── game/
│   ├── config.ts               # Phaser game configuration (pixelArt: true, RESIZE scaling, Arcade gravity)
│   ├── events.ts               # TypedEventBus & pending fast-travel state
│   ├── data/
│   │   ├── portfolio.ts        # Editable structured content (bio, skills, projects, EvoDoc, achievements, contacts)
│   │   └── worlds.ts           # 6 connected world zone coordinates & sky themes
│   ├── entities/
│   │   └── Player.ts           # Arcade Physics movement, coyote time, jump buffer & 7-state animations
│   ├── scenes/
│   │   ├── BootScene.ts        # Asset preloader with graceful fallback texture generation
│   │   └── WorldScene.ts       # 9600px terrain, platforms, parallax, checkpoints, collectibles & interactables
│   └── systems/
│       ├── AudioManager.ts     # Web Audio API retro SFX & gentle chiptune loop
│       ├── Checkpoints.ts      # Session checkpoint persistence (sessionStorage)
│       └── Interaction.ts      # Proximity interactable registry & closest-target selection
├── public/assets/
│   ├── characters/             # deep.png (26-frame spritesheet), deep-portrait.png, guild-npc.png, guild-npc-portrait.png
│   ├── environments/           # blocks.png (16-tile 32x32 pixel tileset)
│   └── objects/                # House, Guild Hall, Mission Board, stations, mine entrances, portal, gems, etc.
├── scripts/
│   └── generate-assets.mjs     # Deterministic pure-Node PNG generator for all original game pixel assets
└── docs/assets/
    ├── readme-hero.png         # Custom README hero banner
    ├── diagrams/               # Pixel-art controls illustration
    ├── screenshots/            # Real 1280x720 captures from the live app
    └── gifs/                   # Directory reserved for gameplay movement GIF
```

</details>

---

## 🚀 Installation & Local Development

### Prerequisites
- **Node.js** `20+` (verified on `v26.15.0`)
- **npm** (verified with `npm 11.21.3`)
- **Git**

### 1. Clone the repository

```bash
git clone https://github.com/deepjainlearnscoding/My_portfolio.git
cd My_portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js Turbopack development server |
| `npm run build` | Build the optimized production bundle (`/` and `/resume`) |
| `npm run start` | Serve the built production app locally |
| `npm run lint` | Run ESLint checks across the codebase |
| `node scripts/generate-assets.mjs` | Regenerate all pixel-art spritesheets and tilesets in `public/assets/` |

---

## ⚙️ Environment Configuration

This project currently requires **no environment variables**. All portfolio content is stored locally in `game/data/portfolio.ts`, checkpoints use browser `sessionStorage`, and the Contact Portal form uses a client-side `mailto:` flow—so no `.env` file or API keys are needed to run or deploy.

---

## 🌐 Deployment

The portfolio is live on **Vercel** at **[https://deepsworld.vercel.app/](https://deepsworld.vercel.app/)** (zero server-side secrets required).

To deploy your own fork or updates:

1. Push changes to GitHub (`deepjainlearnscoding/My_portfolio`).
2. Import or auto-deploy from `main` in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`).

Both `/` and `/resume` prerender cleanly as static Next.js routes.

---

## 🚧 Planned Improvements

These items are planned for future iterations and are **not** yet implemented:

- Attach live repository URLs, deployed demo links, and real UI screenshots for **Crowd Pulse** and **Grind** (currently labeled as placeholders in `game/data/portfolio.ts`).
- Add exact employment dates and campaign details to **EvoDoc** in `game/data/portfolio.ts`.
- Capture and embed `docs/assets/gifs/character-movement.gif` demonstrating live platformer movement.
- Add upcoming AI/ML and full-stack projects inside **Future Builds** (World 03).
- Optionally connect the Contact Portal form to a serverless email API route alongside the existing `mailto:` option.

*(This is a personal developer portfolio repository and is not currently set up for external pull requests.)*

---

## 👨‍💻 Author

**Deep**  
B.Tech Computer Science Engineering — AI/ML Specialization  
Developer interested in AI, machine learning, web development, and interactive digital experiences.  
**Professional Experience:** Outreach Lead at [EvoDoc](https://evodoc.in)

- **GitHub:** [github.com/deepjainlearnscoding](https://github.com/deepjainlearnscoding)
- **LinkedIn:** [linkedin.com/in/deep-sand-7a0611371](https://www.linkedin.com/in/deep-sand-7a0611371)
- **Email:** [deepbhai094@gmail.com](mailto:deepbhai094@gmail.com)
- **Portfolio Live URL:** [deepsworld.vercel.app](https://deepsworld.vercel.app/)

---

<div align="center">
  <sub>Built with curiosity, creativity and a little bit of adventure.</sub>
</div>
