# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Medical Representatives (MRs) and Field Managers (ASM/RM) logging doctor and chemist visits, checking company SOPs, and tracking territory targets on the go.
- **Secondary:** Pharma Admins and Operations Managers reviewing compliance, managing RAG policy documents, and monitoring Target vs. Achievement (TVA) analytics.

## Product Purpose

Streamline pharmaceutical field-force operations by turning daily reporting (DCR), tour planning, follow-up scheduling, and policy lookups into a fast, unified workflow backed by live CRM data and company knowledge documents. Success means reps spend less time navigating forms and managers get accurate, policy-compliant field intelligence.

## Positioning

**Agent-first Pharma CRM:** One conversational AI assistant drives Daily Call Report (DCR) drafting, follow-up scheduling, overdue doctor lookup, and RAG-grounded policy verification with human-in-the-loop confirmation before any CRM write.

## Operating Context

- **Stack & Runtime:** React + Vite frontend (`Hisoft_base/frontend/pharma`) backed by Laravel + MariaDB (`Hisoft_base/backend`) and `RagService` (`PharmaKbDocument` / `PharmaKbChunk` + `smalot/pdfparser`), running locally via Docker Compose.
- **Field Workflows:** Daily Call Reports (DCR), Tour Plans, Target vs. Achievement (TVA), Doctor/Chemist/Product Masters, and RAG Policy Documents.
- **Agent Tools:** `crm_search`, `crm_report`, `crm_propose_write`, `draft_dcr_entry`, `schedule_followup_visit`, `search_knowledge_base`, and `web_search`.

## Capabilities and Constraints

- Pre-login public landing page at `/` showcases the AI Pharma CRM workflow; `/login` and `/register` gate the authenticated workspace.
- AI Agent must strictly identify as **Hyper Info Soft Pharma AI** (never Gemini or a generic assistant) and ground answers in ingested company SOPs/RAG documents.
- All agent-proposed CRM mutations (`crm_propose_write`, `draft_dcr_entry`, `schedule_followup_visit`) require explicit user confirmation.
- Preserve existing Laravel Sanctum auth, role-based access control, and `/api/cms` endpoints.

## Brand Commitments

- **Brand Name:** Hyper Info Soft Pharma (`HiSoft Pharma`)
- **Identity Constraint:** Product-focused, clinical-grade Pharma AI CRM; avoid generic placeholder/AI-slop framing.

## Evidence on Hand

- Existing Laravel + MariaDB schema (`DB/helpdesk_lara349.sql`, 165 tables) and Pharma backend services (`PharmaAgentService.php`, `PharmaAgentToolsService.php`, `RagService.php`, `WebSearchService.php`).
- Current database has sparse/dummy entries; a realistic Pharma demo dataset and Company Rules RAG document are planned to be seeded so agent responses and analytics reflect real-world scenarios (do not fabricate live customer metrics or testimonials on the public site).

## Product Principles

1. **Agent-First, Human-Confirmed:** Let natural language initiate CRM queries and drafts, with one-click human approval for writes.
2. **Policy-Grounded Truth:** Anchor agent answers in company RAG documents and live CRM records rather than generic LLM priors.
3. **Field-Force Focus:** Prioritize Pharma CRM workflows (DCR, Tour Plans, Doctors/Chemists, TVA, RAG) and keep unrelated legacy ERP/CMS clutter out of the primary flow.
4. **Clarity Over Clutter:** Surface only the controls and data needed for the current task.
