# Design System — Clinical Precision

## 1. Visual World & Philosophy
- **Name:** Clinical Precision
- **Intent:** High-craft, zero-clutter medical-intelligence interface built for pharmaceutical field reps and operations managers. Quiet obsidian surfaces, hairline structural separation, and restrained semantic accents—no decorative gradients, no neon glows, no card-inside-card clutter.
- **Visitor Modes:**
  - **Surface A (`/`, Pre-Login Showcase):** *Persuade* — 3D two-tone particle capsule opening, sticky scroll-story pipeline, and live pharma sandbox pills leading to `/login` and `/register`.
  - **Surface B (`/dashboard` & Workspace):** *Operate* — Agent-first command center with compact top telemetry strip, collapsible 4-group sidebar, `⌘K` quick-jump bar, and inline diff-style approval cards.

## 2. Color Tokens
| Role | Token | Value | Strict Usage |
| :--- | :--- | :--- | :--- |
| Base Canvas | `--bg-base` | `#090A0D` | Primary page background (never pure `#000000`) |
| Elevated Surface 1 | `--bg-surface-1` | `#111318` | Sidebar, pinned viewport, command center panels |
| Elevated Surface 2 | `--bg-surface-2` | `#181B22` | Active rows, inline approval cards, hover states |
| Hairline Border | `--border-hairline` | `rgba(255, 255, 255, 0.07)` | 1px structural dividers and subtle panel edges |
| Primary Text | `--text-primary` | `#F4F4F5` | Headings, primary data, active nav items |
| Muted Text | `--text-muted` | `#A1A1AA` | Secondary labels, descriptions, inactive nav items |
| Surgical Emerald | `--accent-emerald` | `#10B981` | Verified RAG citations, approved DCRs, primary CTAs |
| Warm Amber | `--accent-amber` | `#F59E0B` | Overdue doctor alerts, TVA target gaps, warnings |

### Strict Visual Bans
- **No** glowing teal/cyan neon box-shadows or ambient blur blobs.
- **No** purple-blue gradients or gradient-filled display text.
- **No** glassmorphism blur cards (`backdrop-blur` card stacks) or heavy borders around every element.
- **No** Lucide icons inside colored circular badges.
- **No** pure `#000000` black or bounce/elastic easing curves.

## 3. Typography
- **Display & UI Face:** `Geist` (fallback `Plus Jakarta Sans`, `-apple-system`, `sans-serif`)
  - Display headings: `-0.03em` tracking, tight line-height (`1.08`).
  - Body & UI controls: `0` to `-0.01em` tracking, clear weight hierarchy (`400`, `500`, `600`).
- **Monospace Face:** `JetBrains Mono` (`tabular-nums`)
  - Strictly used for KPIs, TVA percentages, DCR IDs, timestamps, and AI tool-call / RAG citation traces.

## 4. Layout & Surface Architecture
### Surface A — Pre-Login Showcase (`/`, Persuade Mode)
1. **Opening Stage:** Full-viewport (`100vh`) 3D Two-Tone Particle Capsule (matte off-white `#F4F4F5` + Surgical Emerald `#10B981` halves) built with React Three Fiber (`THREE.CapsuleGeometry` + custom `ShaderMaterial`). Splits and disintegrates on cursor hover and scroll to reveal `AI PHARMA CRM` + `Launch Workspace` CTA (`/login`, `/register`).
2. **Sticky Scroll-Story Pipeline:** 4-step split-screen narrative (`Lenis` + `GSAP ScrollTrigger`) — *(1) Field Visit Voice/Chat → (2) RAG Policy Check → (3) Auto-DCR & Follow-up → (4) Target Analytics* — with a single pinned right-hand viewport that morphs across steps and a clickable step path.
3. **Interactive Pharma Sandbox Pills:** 3 clickable pre-login pills (*"Log Dr. Kulkarni call"*, *"Check Schedule H sample policy"*, *"Show monthly TVA gap"*) rendering an instant simulated agent preview.

### Surface B — Agent-First Workspace (`/dashboard`, Operate Mode)
1. **Collapsible 4-Group Sidebar + `⌘K` Quick-Jump:**
   - **Command Center:** AI Agent (`/dashboard`), Overview
   - **Field & CRM:** Doctors & Chemists, Daily Calls (DCR), Tour & Follow-ups, Targets (TVA)
   - **Catalog & Knowledge:** Products & Masters, Knowledge Base (RAG Docs)
   - **Workspace:** Reports, Team & Settings *(legacy CMS/ERP tabs tucked under an Admin-only "More" toggle)*
2. **Top Telemetry Strip:** Single hairline-separated horizontal strip showing **Today's DCRs**, **Overdue Doctors** (`#F59E0B` Amber), and **Monthly Target %** (`JetBrains Mono tabular-nums`) — no bulky KPI cards.
3. **Primary AI Agent Command Center:** Quick-action chips, Voice Note mic button, collapsible monospace RAG/tool traces (clicking a citation opens a slide-over policy drawer), and structured diff-style Inline Approval Cards (`Approve & Write`, `Edit`, `Discard`) for DCR drafts and follow-ups.

## 5. Motion & Easing
- **Timing:** `150ms–240ms` for UI state changes; `400ms–600ms` for scroll/drawer transitions.
- **Easing:** Crisp cubic-bezier (`cubic-bezier(0.16, 1, 0.3, 1)`), never bounce or spring overshoot on UI chrome.
