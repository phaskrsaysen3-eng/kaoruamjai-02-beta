# Kaoruamjai (`kaoruamjai-02-beta`) — Unified Accessible Design System

A zero-glare, elderly-safe health, walking, 3D avatar growth, and neighborhood community web architecture synthesizing eight reference systems (**Cenzo, Lifemed, Pilo, Maven, Chromia, Lendora, iHAVECPU, CFI**) under **Hallmark v2.0.0** standards.

## 1. Visual Identity & Color Tokens (OKLCH, Zero Glassmorphism)
- **Primary Theme (Dark Botanical Charcoal):**
  - Canvas (`--color-paper`): `oklch(16.8% 0.017 152)` (`#0A130D` family)
  - Elevated Surface (`--color-surface`): `oklch(22.4% 0.024 152)` (`#122117` family)
  - Recessed Surface (`--color-paper-2`): `oklch(20% 0.02 152)`
  - Crisp Borders: `--color-rule` (`#243F2D` family), `--color-rule-strong` (`#345E42` family)
  - Primary Ink (`--color-ink`): Warm Cream White (`>= 12:1` contrast)
  - Secondary Ink (`--color-muted`): Muted Sage (`>= 7:1` contrast)
  - Brand Accents: Energetic Leaf Green (`--color-accent` / `--color-accent-bright`), Warm Marigold Gold (`--color-gold`, `#F4C430` family for step badges, streaks, focus rings), Pilo Crisp White Primary Pills (`--color-pill-primary` / `--color-pill-primary-ink`).
- **High-Contrast Light Mode (`[data-theme="light"]`):** Warm botanical alabaster paper, pure elevated cards, deep forest ink (`>= 10:1` contrast).

## 2. Thai-First Typography & Resilience
- **Display:** `Prompt`, `IBM Plex Sans Thai`, `Sarabun`, sans-serif (`line-height: 1.25–1.28`, `text-wrap: balance`).
- **Body & Lists:** `IBM Plex Sans Thai`, `Sarabun`, sans-serif (`line-height: 1.65`, `text-wrap: pretty`).
- **Numbers & Telemetry:** `font-variant-numeric: tabular-nums` on every counter, timer, step estimate, XP gain, and statistic.
- **Font Scaling (`ก ปกติ / ใหญ่ / ใหญ่มาก`):** Flexible `min-height` and token padding throughout; never fixed heights on text-bearing controls.

## 3. Section Architecture (8-System Fusion)
- **Header (iHAVECPU + Maven):** 2-tier sticky bar — Tier 1 executive nav + notifications/theme/language; Tier 2 dedicated reader utility toolbar (`>= 44px` controls).
- **Hero (Cenzo + Pilo):** Full-bleed morning walking photo (`object-position: center 20%`), clean directional dark scrim, crisp white primary pill CTA (`>= 54px`), 4 quick-action tiles collapsing to a strict **2×2 mobile grid** (`min-height: 92px`).
- **Evidence Bento (Cenzo + Chromia + CFI):** Unclipped phone mockup stage + gently breathing 3D mascots + dead-center circular badges + `01–04` count-up KPI cards + balanced `ก้าวรวมใจ 3 มิติสุขภาพ` spotlight.
- **3 Pillars Showcase (Maven + Lendora + Pilo):** `clip-path` gliding filter tabs + `180ms` card cross-fade + overlapping neighbor Avatar Stack on `ก๊วนเพื่อนบ้านสวน`.
- **3-Step Onboarding (Chromia Controlled + Pilo):** Non-overlapping flex mockup stage, `40px` gold step circles, single-column full-width mobile CTAs.
- **Wellness Lab (Lifemed + Maven + Pilo):** 3-mode gliding switcher (`ฝึกหายใจ 4-4-4` concentric orb, `คำนวณเป้าเดิน` gold-highlighted duration cards with rolling steps & XP, `เช็กพร้อม 3 ข้อ` `>= 58px` tactile rows).
- **Testimonial & Footer (Lendora + iHAVECPU):** Glare-free warm editorial quote band, 5-star feedback form, 3-column footer with `padding-bottom: 120px` clearance and clear medical disclaimer.

## 4. Calm Kinetic Motion & Dual Reduced-Motion Compliance
- **Curves:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` (calm deceleration), `--ease-tactile: cubic-bezier(0.34, 1.4, 0.64, 1)` (gentle cheer pop).
- **GPU-Only:** Animate only `transform`, `opacity`, `clip-path`, and `stroke-dashoffset`.
- **Reduced Motion:** Bound strictly to both `@media (prefers-reduced-motion: reduce)` and `:root[data-motion="reduced"]` / `body[data-motion="reduced"]`, keeping the 4-4-4 breathing timer 100% usable via crisp phase text and static progress ring.
