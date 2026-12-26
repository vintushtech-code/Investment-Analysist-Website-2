# Design System Specification (`design.md`)

**Brand:** Sankalp Fiduciary (`Sankalp Wealth & Investment Advisory`)  
**Aesthetic Direction:** Sovereign Alabaster & Obsidian Pine — Swiss private-wealth editorial typography paired with institutional tabular data. **Zero gold, zero amber, zero orange, zero AI-style neon gradients.**

---

## 1. Color Tokens (`styles/tokens.css`)

| Token | Light Mode (Alabaster) | Dark Mode (Obsidian Moss) | Purpose |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F6F5F1` | `#0B0F0E` | Primary page background |
| `--bg-surface` | `#FFFFFF` | `#121816` | Cards, data tables, modals |
| `--bg-surface-alt` | `#ECEAE3` | `#1A221F` | Inset panels, subtle strips |
| `--border-hairline` | `rgba(20, 23, 22, 0.11)` | `rgba(242, 240, 234, 0.11)` | 1px architectural borders |
| `--text-primary` | `#141716` | `#F2F0EA` | Headlines, primary metrics |
| `--text-secondary` | `#3F4744` | `#B0B8B4` | Body copy, descriptions |
| `--text-muted` | `#646E6A` | `#7E8884` | Captions, disclaimers, labels |
| `--brand-primary` | `#0E2923` | `#E6E3DA` | Primary buttons, active pills |
| `--brand-primary-text` | `#F6F5F1` | `#0B0F0E` | Text inside primary buttons |
| `--brand-accent` | `#1F5E4E` | `#52B788` | Positive highlights, links, focus |
| `--brand-accent-soft` | `rgba(31, 94, 78, 0.10)` | `rgba(82, 183, 136, 0.14)` | Badge & pill backgrounds |
| `--status-crimson` | `#9E2A2B` | `#F87171` | Risk warnings, fee-drag alerts |
| `--status-crimson-soft` | `rgba(158, 42, 43, 0.09)` | `rgba(248, 113, 113, 0.12)` | Alert callout backgrounds |

---

## 2. Typography & Accessibility Scale
- **Display Serif (`Instrument Serif`, 400):** `clamp(2.25rem, 4.6vw, 4.25rem)`, line-height `1.04`, letter-spacing `-0.02em`.
- **UI & Body Sans (`Plus Jakarta Sans`, 400–700):** `calc(1rem * var(--font-scale))` with `A-` (`0.92`), `A` (`1.0`), `A+` (`1.10`) controls.
- **Financial & Regulatory Mono (`IBM Plex Mono`, 400–600):** `font-variant-numeric: tabular-nums` on all INR amounts, CAGRs, fee caps, and SEBI registration numbers.

---

## 3. Responsive & Anti-Clipping Architecture
1. **Zero Horizontal Overflow:** `html, body { overflow-x: clip; max-width: 100%; }` and `min-width: 0` on every flex/grid item.
2. **Adaptive Top Bar & Header:**
   - Regulatory complaint ticker wraps cleanly into compact rows below `960px` instead of forcing horizontal scroll.
   - Main navbar collapses into a clean hamburger + slide-over drawer below `1024px`.
   - SEBI IA badge (`INA000038412`) adapts smoothly and never clips at `1024px–1280px`.
3. **Breakpoints:** `320px` (narrow mobile), `480px` (large phone), `768px` (tablet), `1024px` (compact laptop), `1280px+` (desktop), `1600px+` (wide).
