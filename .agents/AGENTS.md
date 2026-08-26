# Ralph OS Project - Comprehensive Agent Guide

This document serves as the absolute source of truth for the architecture, mechanics, and design philosophy of the **Ralph OS** website. It contains strict operational rules, UI/UX design constraints, and deep algorithmic intricacies. If you are an AI agent operating in this project directory, you MUST read this document in its entirety before modifying any code.

---

## 1. Project Overview & Architecture
**Ralph OS** is a highly customized, ultra-minimalist personal portfolio, CV, and blogging site for **Ralph Oliver Saniatan**.

### Technology Stack
- **Framework**: React 18 via Vite
- **Routing**: `react-router-dom`
- **Styling**: Pure Vanilla CSS (`index.css`) relying heavily on CSS variables. NO Tailwind, NO CSS-in-JS, NO bloated animation libraries (e.g., Framer Motion). All complex animations are mathematically calculated via React state and pure CSS transitions.

### Directory Structure
- `/src/components/`: Reusable UI elements (e.g., `Layout.jsx`, `ScrambleTitle.jsx`).
- `/src/pages/`: Route-level views (e.g., `About.jsx` serving as the home page).
- `/.agents/`: Contains this rule file and loaded design-taste skills.

---

## 2. Design Aesthetics & UI Rules (CRITICAL)

This project strongly adheres to an **industrial brutalist / receipt / terminal** vibe. Any agent working on this project MUST strictly follow these design constraints:

### Layout & Composition
- **Single-Column Only**: The layout is strictly single-column. There are NO sidebars, NO boxy container borders, and NO card layouts. It must feel like a very sparse terminal screen or a raw digital receipt printing out.
- **Header Structure**: Currently stripped down to absolute bare-bones. The header contains ONLY the main title component on the left, and a circular theme toggle on the right. Navigation links have been intentionally removed for now to maximize minimalism.
- **Spacing**: Use large, dramatic whitespace. Section gaps use margins like `80px` or `40px` to maintain a sparse, editorial layout.

### Color Palette & Theme Engine
The site defaults to a moody, charcoal dark mode. The theme toggle is represented simply by a circle (`○` for dark mode, `●` for light mode).

**CSS Variables (Strictly Enforced):**
- Dark Mode (Default):
  - `--bg-color: #323232` (Charcoal)
  - `--text-color: #b0b0b0` (Muted gray)
  - `--border-color: #555555`
- Light Mode:
  - `--bg-color: #f2f2f2`
  - `--text-color: #333333`
  - `--border-color: #cccccc`

### Typography System
Typography is the core of this design. Do not deviate from these rules:
- **Primary Font**: `VT323` (used for all `h1`, `h2`, `h3` headers, and the main ScrambleTitle). This font lacks a slashed zero, which is accepted.
- **Secondary Font**: `Space Mono` (used for all paragraphs, body text, and meta-information).
- **Hardcoded Sizes**:
  - Global `h1` tags are strictly locked to `30px`.
  - Global body text (`body`) is strictly locked to `14px`.
- **Text Rendering**: All text defaults to `text-transform: uppercase` to maintain the terminal aesthetic, except where explicitly overridden.

---

## 3. Core Component Intricacies

### A. The `ScrambleTitle.jsx` Engine
This is a highly complex, custom-built React component used for the main "RALPH OS" header. Do NOT modify its mathematical logic without deep understanding.

- **Behavior**: It scrambles letters using terminal characters (`!<>-_\\/[]{}—=+*^?#________`) to reveal "RALPH OLIVER SANIATAN" on hover.
- **Anchor Logic ("Starts from O")**: The animation explicitly anchors to the letter 'O' (index 6). The prefix "RALPH " remains completely static at all times.
- **Per-Character State**: The component maps over an array of objects `{ char, isScrambling }`. It calculates a `resolveFrame` ratio for each index.
- **Dynamic Blurring**: Each individual scrambling character is dynamically assigned a CSS `filter: blur(1px)` ONLY while it is actively scrambling. It sharply snaps into focus (`blur(0px)`) the exact frame it resolves to its final character.
- **Asymmetric Reversal**: 
  - On hover in (expanding), it resolves left-to-right over ~25 frames.
  - On hover out (collapsing), it resolves right-to-left, retracting back into the 'O' at double the speed (~12 frames) for a snappy, mechanical feel. Unused spaces are trimmed dynamically to prevent layout shifting.

### B. The `About.jsx` View
Currently acting as the homepage, this view uses precise styling to match a user-provided mockup:
- Contains a left-aligned bio ("Multi-disciplinary designer / builder").
- Contains a "SIDE QUESTS" divider featuring a strictly `300px` wide horizontal rule (`<hr>`).
- Project entries (e.g., "BATTSTAT") use `h3` tags with `1px` letter spacing.

---

## 4. Installed Agent Skills
This workspace is equipped with the `Leonxlnx/taste-skill` package (located in `.agents/skills/`), which includes 13 design-taste-related skills.
Notable installed skills include:
- `minimalist-ui`
- `industrial-brutalist-ui`
- `high-end-visual-design`
- `stitch-design-taste`

**Agent Directive**: You MUST implicitly leverage these heuristics when making UI decisions to maintain the premium, minimalist aesthetic. Do not introduce generic SaaS UI patterns (e.g., soft shadows, rounded borders, colorful gradients).

---

## 5. Upcoming Roadmap & Next Steps
- **Custom ASCII Portrait Tool**: The next major feature planned is a tool/component to generate or display a custom ASCII portrait of the user, matching the brutalist terminal aesthetic.
