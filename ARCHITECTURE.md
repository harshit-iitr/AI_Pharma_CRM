# AI Pharma CRM — Complete Architecture, Design & Implementation Report

**Repository:** `https://github.com/harshit-iitr/AI_Pharma_CRM`  
**Product & Design Specs:** [PRODUCT.md](./PRODUCT.md) · [DESIGN.md](./DESIGN.md)

---

## 1. Executive Summary

**AI Pharma CRM** is an agent-first pharmaceutical field-force CRM and operations portal. Instead of forcing Medical Representatives (MRs), Area Sales Managers (ASMs), Regional Managers (RMs), and Admins through nested forms and 30+ scattered tabs, a single grounded AI copilot drives:
- **Daily Call Reports (DCR):** Natural-language and voice-note drafting with human-in-the-loop diff approval.
- **Schedule & Company Policy Compliance:** Retrieval-Augmented Generation (RAG) over ingested company SOPs and PDF monographs (`HIS-POL-2026`).
- **Field Intelligence & Territory TVA:** Real-time Target vs. Achievement tracking, overdue Tier-A doctor detection, and tour-plan follow-up scheduling.

---

## 2. Complete Tech Stack

| Layer | Technology / Package | Purpose & Role |
| :--- | :--- | :--- |
| **Frontend Core** | React `^19.2.0`, Vite `^7.3.1`, React Router `^7.13.1` | SPA routing, HMR (`usePolling: true` for Docker), production bundling |
| **Styling & Typography** | Tailwind CSS `^4.2.1` (`@tailwindcss/vite`), `Geist`, `Plus Jakarta Sans`, `JetBrains Mono` | "Clinical Precision" design tokens, `tabular-nums` telemetry & traces |
| **3D WebGL & Motion** | `three`, `@react-three/fiber@^9`, `lenis`, `gsap` (`ScrollTrigger`) | 48,500-particle 3D capsule shader, smooth scroll, pinned scroll-story |
| **Charts & UI Utilities** | `recharts`, `@fullcalendar/*`, `lucide-react`, `axios`, `xlsx`, `file-saver` | Analytics charts, calendar/tour views, HTTP client, CSV/Excel exports |
| **Backend Framework** | PHP `8.4`, Laravel `^12.0`, Laravel Sanctum `^4.0`, `spatie/laravel-permission` | REST API (`/api/cms`), token auth, RBAC, encrypted API key storage |
| **AI & RAG Pipeline** | `PharmaAgentService`, `PharmaAgentToolsService`, `RagService`, `smalot/pdfparser`, `WebSearchService` | Multi-turn tool calling, PDF/URL/text chunking, embeddings (`text-embedding-004`), LangSearch web search |
| **Database** | MariaDB `10.11` (`helpdesk_lara349`) | 165+ core tables + `pharma_kb_documents` & `pharma_kb_chunks` |
| **Containerization** | Docker & Docker Compose (`mariadb:10.11`, `php:8.4-cli`, `node:22-alpine`) | 5-service isolated local stack with auto-SQL initialization |

---

## 3. System Architecture

```mermaid
flowchart TB
    User["User Browser (1440px / Mobile)"]

    subgraph Docker["Docker Compose Network (Hisoft_base)"]
        FE_Pharma["hisoft_frontend_pharma :5175<br/>React 19 + Vite + R3F + Lenis/GSAP"]
        FE_HIS["hisoft_frontend :5173<br/>HIS Website"]
        FE_ERP["hisoft_frontend_erp :5174<br/>ERP Frontend"]
        BE["hisoft_backend :8000<br/>PHP 8.4 + Laravel 12 (php -S)"]
        DB["hisoft_db :3306<br/>MariaDB 10.11 (helpdesk_lara349)"]
    end

    subgraph AI["Backend AI & Grounding Services"]
        Agent["PharmaAgentService<br/>Identity Lock + Multi-turn"]
        Tools["PharmaAgentToolsService<br/>7 Unified Tools"]
        RAG["RagService<br/>smalot/pdfparser + Chunks"]
        Web["WebSearchService<br/>LangSearch API"]
    end

    User -->|"Surface A / & Surface B /dashboard"| FE_Pharma
    FE_Pharma -->|"/api/cms/* (Sanctum Bearer)"| BE
    BE --> Agent
    Agent --> Tools
    Tools --> RAG
    Tools --> Web
    Tools --> DB
    RAG --> DB
    BE --> DB
```

---

## 4. Design System ("Clinical Precision")

Defined in [DESIGN.md](./DESIGN.md) and [index.css](./Hisoft_base/frontend/pharma/src/index.css):

- **Surfaces:**
  - Base Canvas: `#090A0D` (Matte Obsidian — never pure `#000000`)
  - Elevated Surface 1: `#111318` (panels, telemetry, approval cards)
  - Elevated Surface 2: `#181B22` (active nav states, hover surfaces)
  - Structural Hairlines: `rgba(255, 255, 255, 0.07)` (`1px`)
- **Semantic Accents (10% Rule):**
  - **Surgical Emerald (`#10B981`):** Verified RAG citations, primary CTAs, on-track metrics (`>= 85%` TVA), approved DCRs.
  - **Warm Amber (`#F59E0B`):** Overdue Tier-A doctor alerts (`>= 15 days`), policy guardrails, and TVA gaps (`< 85%`).
- **Typography:** `Geist` / `Plus Jakarta Sans` (`-0.03em` to `-0.04em` display tracking) paired with `JetBrains Mono` (`tabular-nums`) for KPIs, TVA %, DCR IDs, and tool traces.
- **Strict Bans Enforced:** Zero neon/cyan glow shadows, zero purple-blue gradients, zero gradient display text, zero icon-in-colored-circle badges, zero nested card-inside-card boxes, zero donut rings.

---

## 5. Frontend Surfaces, Controls & Workflows

### Surface A — Pre-Login Showcase (`/`, Persuade Mode)
Implemented in [PublicLandingPage.jsx](./Hisoft_base/frontend/pharma/src/pages/PublicLandingPage.jsx) and [ParticleCapsule.jsx](./Hisoft_base/frontend/pharma/src/components/ParticleCapsule.jsx):
1. **3D Two-Tone Particle Capsule Hero (`100vh`):**
   - **Uniform Surface Sampling:** Uses `MeshSurfaceSampler` on a subdivided `THREE.CapsuleGeometry` to place **45,000** capsule particles (titanium-white `#F4F4F5` & Surgical Emerald `#10B981` halves + metallic seam at `y = 0`) plus **3,500** ambient dust particles (`48,500` total) — eliminating concentric UV-grid rings.
   - **Custom GLSL Shader:** Soft circular `AdditiveBlending` particles, Fresnel rim lighting (`pow(1.0 - abs(dot(viewNormal, viewDir)), 2.2)`), perspective-scaled sizes, and 3D curl-noise + magnetic cursor repulsion.
   - **Window-Scoped Cursor Tracking:** `window` `pointermove` / `pointerleave` listeners compute aspect-corrected NDC distance (`0.38` radius), parting particles smoothly on hover and holding the revealed `AI PHARMA CRM` heading + `CLINICAL INTELLIGENCE` eyebrow + `Launch Workspace` / `Create Account` CTAs for **~9 seconds** before gently reforming.
   - **Architectural Telemetry Bar:** Bottom hairline bar displaying live status (`IND-01 · 48,500 PARTICLES · ASSEMBLED` / `DISINTEGRATING`).
2. **Sticky 4-Step Scroll-Story Pipeline (`Lenis` + `GSAP ScrollTrigger`):**
   - **Step 01:** Field Visit Voice & Chat (Dr. Rajesh Kulkarni overdue Tier-A alert).
   - **Step 02:** RAG Policy & Compliance Grounding (`HIS-POL-2026` Schedule H 4-sample cap).
   - **Step 03:** Auto-DCR & Follow-Up Orchestration (one-click diff approval).
   - **Step 04:** Territory Target Intelligence (`Indore Metro IND-01` 78.0% TVA gap).
   - **Scroll-Revealed Backdrop:** Grayscale macro network texture ([pharma-network-bg.jpg](./Hisoft_base/frontend/pharma/public/images/pharma-network-bg.jpg)) fades from `0` to `0.60` opacity via `ScrollTrigger`, masked with obsidian/emerald vignettes and a `1px` `64px` architectural grid.
   - **Pinned Right-Hand Ledger:** Translucent (`bg-[#0D0F13]/65 backdrop-blur-md`) flat `<dl>` ledger with `1px` hairlines and clickable `01`–`04` step path buttons.

### Surface B — Agent-First Workspace (`/dashboard` & `/pharma-dashboard`, Operate Mode)
1. **Navigation Shell ([Sidebar.jsx](./Hisoft_base/frontend/pharma/src/components/Sidebar.jsx) & [CommandPalette.jsx](./Hisoft_base/frontend/pharma/src/components/CommandPalette.jsx)):**
   - Sticky desktop sidebar (`lg:sticky lg:top-0 lg:h-screen lg:shrink-0`, collapsible `228px` ↔ `64px`) with zero main-content overlap.
   - **`⌘K` / `Ctrl+K` Command Palette:** Instant keyboard jump across all workspace routes.
   - **4 Focused Groups:**
     1. *Command Center:* `AI Agent` (`/dashboard`, default landing), `Overview` (`/pharma-dashboard`)
     2. *Field & CRM:* `Doctors & Chemists` (`/pharma/people`), `Daily Calls (DCR)` (`/pharma/dcr`), `Tour & Follow-ups` (`/pharma/tour-plans`), `Targets (TVA)` (`/pharma/targets`)
     3. *Catalog & Knowledge:* `Products & Masters` (`/pharma/masters`), `Knowledge Base` (`/pharma/agent`)
     4. *Workspace:* `Reports` (`/reports`), `Team & Users` (`/users`), `Settings` (`/settings`) + collapsible **Admin-only "More (Legacy ERP/CMS)"** drawer.
2. **Primary AI Agent Command Center ([AgentCommandCenter.jsx](./Hisoft_base/frontend/pharma/src/pages/AgentCommandCenter.jsx) & [TelemetryStrip.jsx](./Hisoft_base/frontend/pharma/src/components/TelemetryStrip.jsx)):**
   - **Top Telemetry Strip:** Single hairline-separated strip showing **Today's DCRs**, **Overdue Doctors** (Amber), and **Monthly Target (IND-01) %** (clicking any metric triggers an agent query).
   - **Quiet Conversation Canvas:** Borderless assistant prose on `#090A0D`, flat quick-action prompt chips, Web Speech voice-note mic (`useSpeechRecognition`), collapsible monospace `tool_trace`, clickable `HIS-POL-2026 · View SOP` citation opening a **Slide-Over RAG Policy Drawer** (`GET /pharma/agent/kb`), and **Diff-Style Inline Approval Cards** (`Approve & Write`, `Edit` JSON, `Discard`) wired to `POST /pharma/agent/apply-action`.
3. **Pharma Overview ([PharmaDashboard.jsx](./Hisoft_base/frontend/pharma/src/pages/PharmaDashboard.jsx)):**
   - Supports all 5 role views (`MR`, `ASM`, `RM`, `Director`, `CEO/Admin`) via `/pharma/my-profile` and `/pharma/dashboard/{role}`.
   - Uses a unified 4/5-column `ClinicalTelemetryStrip`, sleek horizontal `ClinicalTvaBar` progress bars, and a `PriorityDoctorsPanel` with `"Ask Agent →"` linking back to `/dashboard`.
4. **Authentication & Supporting Routes ([App.jsx](./Hisoft_base/frontend/pharma/src/App.jsx)):**
   - `/login` (password, OTP, forgot password), `/register`, `/request-access` (for `guest` role), SSO token interceptor (`?his_token=`), and role-guarded CRM/Admin/CMS routes.

---

## 6. Backend AI, RAG & Database Architecture

### Controller & API Surface ([PharmaAgentController.php](./Hisoft_base/backend/app/Http/Controllers/Cms/PharmaAgentController.php))
- **Chat & History:** `chat`, `getMessages`, `clearMessages`, `transcribeAudio`
- **Human-in-the-Loop Execution:** `applyAction`, `parseDcr`, `detailingPitch`
- **RAG Knowledge Base:** `listKbDocuments`, `storeKbDocument` (PDF/text/URL), `destroyKbDocument`
- **Prompt Library & Provider Config:** `getPrompts`, `storePrompt`, `updatePrompt`, `destroyPrompt`, `toggleFavoritePrompt`, `recordPromptUsage`, `getConfig`, `updateConfig`, `testConfig`

### Agent Identity & 7 Unified Tools ([PharmaAgentService.php](./Hisoft_base/backend/app/Services/PharmaAgentService.php), [PharmaAgentToolsService.php](./Hisoft_base/backend/app/Services/PharmaAgentToolsService.php))
- **Identity Lock:** `getGroundedSystemPrompt()` enforces **Hyper Info Soft Pharma AI** (explicitly forbidding Gemini/Gemma/Google self-identification) and Schedule H sample limits.
- **7 Agent Tools:**
  1. `crm_search` — unified search across `people`, `products`, `dcrs`, `samples`, `tour_plans`, `targets`, `territories`, and `overdue_doctors`.
  2. `crm_report` — field & TVA analytics.
  3. `crm_propose_write` — allowlisted create/update/delete proposals on `people`, `products`, `territories`, `targets`, and `samples`.
  4. `draft_dcr_entry` — drafts DCR + sample entries for approval.
  5. `schedule_followup_visit` — queues tour-plan follow-ups.
  6. `search_knowledge_base` — queries `RagService` (`PharmaKbDocument` / `PharmaKbChunk`).
  7. `web_search` — queries `WebSearchService` (`https://api.langsearch.com/v1/web-search`).

### Database & Seeded Demo Dataset ([PharmaDemoSeeder.php](./Hisoft_base/backend/database/seeders/PharmaDemoSeeder.php))
- **Database:** `helpdesk_lara349` (165+ tables imported from [helpdesk_lara349.sql](./DB/helpdesk_lara349.sql)) + migration [2026_12_16_000001_create_pharma_kb_tables.php](./Hisoft_base/backend/database/migrations/2026_12_16_000001_create_pharma_kb_tables.php).
- **Seeded Edge Cases:**
  1. **Overdue Tier-A Doctor:** `Dr. Rajesh Kulkarni` (Cardiology, Indore Metro, last visited 19 days ago).
  2. **78.0% TVA Territory:** `Indore Metro (IND-01)` (`₹7,80,000` achieved vs. `₹10,00,000` target).
  3. **RAG Policy Document (`HIS-POL-2026`):** 3 indexed chunks covering identity governance, Schedule H sample caps (4 max Tier-A / 2 max Tier-B), and 14-day Tier-A visit cadence.

---

## 7. Docker Compose & Repository Hygiene

- **[docker-compose.yml](./Hisoft_base/docker-compose.yml):** Orchestrates `db` (`mariadb:10.11` with [01-import.sh](./Hisoft_base/docker/db/01-import.sh)), `backend` (`php -S 0.0.0.0:8000 -t public` via [docker/backend/Dockerfile](./Hisoft_base/docker/backend/Dockerfile)), `frontend` (`:5173`), `frontend-erp` (`:5174`), and `frontend-pharma` (`:5175` via [docker/frontend/Dockerfile](./Hisoft_base/docker/frontend/Dockerfile)).
- **[.gitignore](./.gitignore):** Excludes `.env*`, `*.env`, `*.zip`, `node_modules/`, `vendor/`, `dist/`, `build/`, logs, and `.impeccable/config.local.json`.
