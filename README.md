# AI Pharma CRM

An agent-first Pharmaceutical Field-Force CRM and operations platform built with **React 19 + Vite**, **Three.js / React Three Fiber**, **Laravel 12**, **MariaDB**, and a **RAG-grounded AI Copilot**.

For full architecture, shader details, agent tools, and design tokens, see [ARCHITECTURE.md](./ARCHITECTURE.md) and [DESIGN.md](./DESIGN.md).

---

## Key Capabilities

- **Interactive 3D Showcase (`/`):** 48,500-particle WebGL capsule with magnetic cursor parting, Fresnel rim lighting, and a sticky 4-step scroll story (`Lenis` + `GSAP ScrollTrigger`).
- **Agent-First Workspace (`/dashboard`):** Conversational AI Command Center with voice input, `⌘K` quick-jump palette, collapsible tool traces, RAG policy drawer, and diff-style inline approval cards.
- **Role-Based Pharma Overview (`/pharma-dashboard`):** Live telemetry strip, Target vs. Achievement (TVA) progress bars, and overdue Tier-A doctor tracking across MR, ASM, RM, Director, and CEO views.
- **RAG & Tool Calling:** 7 unified CRM/knowledge tools (`crm_search`, `crm_report`, `crm_propose_write`, `draft_dcr_entry`, `schedule_followup_visit`, `search_knowledge_base`, `web_search`) grounded in company SOPs (`HIS-POL-2026`).

---

## Quick Start (Docker)

```bash
cd Hisoft_base
docker compose up -d --build
```

| Service | Port | Description |
| :--- | :--- | :--- |
| **Pharma Portal (Main UI)** | `http://localhost:5175` | Pre-login 3D showcase (`/`) & Agent CRM (`/dashboard`) |
| **Laravel API Backend** | `http://localhost:8000` | PHP 8.4 REST API, Sanctum Auth, AI Agent & RAG |
| **HIS Website** | `http://localhost:5173` | Core web frontend |
| **ERP Frontend** | `http://localhost:5174` | ERP Vite dev server |
| **MariaDB** | `localhost:3306` | Auto-imports `DB/helpdesk_lara349.sql` on first boot |

---

## Repository Structure

```text
.
├── README.md                          # Project overview & path structure
├── ARCHITECTURE.md                    # Full technical, design & AI architecture report
├── DESIGN.md                          # "Clinical Precision" design system & tokens
├── PRODUCT.md                         # Product scope, users & constraints
├── DB/
│   └── helpdesk_lara349.sql           # MariaDB database dump (165+ tables)
└── Hisoft_base/
    ├── docker-compose.yml             # 5-service Docker Compose orchestration
    ├── docker/
    │   ├── backend/Dockerfile         # PHP 8.4 + Composer + extensions
    │   ├── frontend/Dockerfile        # Node 22 Alpine Vite runner
    │   └── db/01-import.sh            # MariaDB auto-import entrypoint
    ├── backend/                       # Laravel 12 API & AI services
    │   ├── app/Http/Controllers/Cms/PharmaAgentController.php
    │   ├── app/Services/
    │   │   ├── PharmaAgentService.php
    │   │   ├── PharmaAgentToolsService.php
    │   │   ├── RagService.php
    │   │   └── WebSearchService.php
    │   ├── database/migrations/2026_12_16_000001_create_pharma_kb_tables.php
    │   └── database/seeders/PharmaDemoSeeder.php
    └── frontend/
        └── pharma/                    # AI Pharma CRM React + Vite app
            ├── public/images/pharma-network-bg.jpg
            └── src/
                ├── App.jsx
                ├── index.css
                ├── components/
                │   ├── ParticleCapsule.jsx
                │   ├── Sidebar.jsx
                │   ├── CommandPalette.jsx
                │   └── TelemetryStrip.jsx
                └── pages/
                    ├── PublicLandingPage.jsx
                    ├── AgentCommandCenter.jsx
                    ├── PharmaDashboard.jsx
                    └── PharmaAgentPage.jsx
```

---

Made by Harshit Agrawal for Hyperinfosoft
