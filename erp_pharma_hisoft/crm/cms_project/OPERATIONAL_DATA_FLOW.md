# CMS / CRM System - Operational Data Flow Specification

## 1. Architectural Overview & Data Scoping

The system operates as an integrated **Customer Management, Content Management (CMS), and ERP-Lite Operations System**. 

- **Multi-Tenant Architecture**: Every operational entity (Leads, Customers, Orders, Projects, Users) is tied to a `company_id` to enforce strict data isolation between companies.
- **Role-Based Governance**: Access control is managed through user roles (`admin`, standard staff, department heads) mapped across `departments` and `designations`.
- **Public vs. Protected API Layer**: Public visitors access read-only marketing data, while internal operational data requires Bearer Token authentication via Laravel Sanctum.

---

```mermaid
flowchart TD
    subgraph PUBLIC ["1. Public Web & Lead Generation"]
        A[Website Visitor / Lead] -->|Views Blogs, Banners, FAQs| CMS[Public CMS Engine]
        A -->|Submits Contact Form| LEAD[Lead Created]
    end

    subgraph SALES ["2. Sales & Lead Nurturing"]
        LEAD -->|Assigned to User| NOTIF[Push Notification Sent]
        LEAD -->|Schedule & Log Calls/Meetings| FUP[Follow-up Management]
        LEAD -->|Generate Pricing| QUOTE[Quotation Created]
        QUOTE -->|Deal Won| CONVERT[Lead Conversion Trigger]
    end

    subgraph CUSTOMER ["3. Customer Onboarding & Commercials"]
        CONVERT -->|Auto-creates| CUST[Customer Record Created]
        CUST -->|Generate Sale| ORD[Order Issued]
        ORD -->|Compute Tax| GST[GST Calculation]
        ORD -->|Initiate Gateway| PAY[Razorpay Payment Verification]
    end

    subgraph OPS ["4. Project Execution & Fulfillment"]
        CUST -->|Initiate Delivery| PROJ[Project Created]
        PROJ -->|Divide Milestones| MILE[Milestone Tracking]
        PROJ -->|Assign Team| MEM[Project Members]
        PROJ -->|Delegate Action Items| TASK[Task Management]
    end

    subgraph POST_SALES ["5. Post-Sales, Support & AMC"]
        CUST -->|Raise Issue| TICKET[Support Ticket Created]
        TICKET -->|Threaded Replies| MSG[Support Messages]
        CUST -->|Post-Delivery| WAR[Warranty Tracking]
        WAR -->|Annual Contracts| AMC[AMC Renewal System]
    end

    subgraph GOV ["6. Auditing & Reporting"]
        LEAD & CUST & ORD & PROJ & TICKET -->|Track Operations| LOG[Activity & Login Logs]
        LEAD & ORD & PROJ -->|Aggregated Analytics| RPT[Executive Dashboard & Reports]
    end
```

---

## 2. Step-by-Step Operational Workflows

### Phase 1: Lead Capture & Assignment Workflow
1. **Lead Generation**:
   - Inbound requests come through contact forms, marketing channels, or manual entry by sales agents.
   - Endpoint: `POST /api/leads`
   - Attributes: `name`, `email`, `phone`, `source`, `category`, `priority`, `status`, `lead_value`, `expected_close_date`.
2. **Automated Notification**:
   - When `assigned_user_id` is passed, `NotificationController::notify()` immediately dispatches an in-app notification to the assigned staff member.

### Phase 2: CRM Pre-Sales & Lead Conversion Workflow
1. **Interactions & Follow-ups**:
   - Staff schedule calls/meetings via `POST /api/followups`.
   - Tracked stats available at `GET /api/followups-stats`.
2. **Quotation Generation**:
   - Commercial proposals created via `POST /api/quotations`.
3. **Lead Conversion**:
   - Endpoint: `POST /api/leads/{id}/convert`
   - Operation:
     - Automatically updates Lead status to `Won`.
     - Creates a new `Customer` record linking `name`, `email`, `mobile`, `company_id`, and `user_id`.

### Phase 3: Commercials, Billing & Payment Processing
1. **Order Booking**:
   - Order created for customer via `POST /api/orders`.
2. **GST Compliance**:
   - Tax breakdown processed via `POST /api/gst`.
3. **Online Payment Gateway (Razorpay)**:
   - Client/Admin initiates payment via `POST /api/orders/{order}/payment/create`.
   - Server creates a Razorpay Order ID.
   - Client completes payment on frontend and submits signature payload to `POST /api/payment/verify`.
   - On HMAC-SHA256 signature verification success, payment record is inserted into `payments` table and Order status updates to `paid`.

### Phase 4: Operational Delivery & Project Execution
1. **Project Initiation**:
   - Project created for converted customer via `POST /api/projects`.
2. **Team Assignment & Milestones**:
   - Members attached via `POST /api/projects/{id}/members`.
   - Milestones configured via `POST /api/projects/{id}/milestones`.
   - Documents & project notes attached via `POST /api/projects/{id}/documents` and `POST /api/projects/{id}/notes`.
3. **Task Delegation**:
   - Actionable work items created via `POST /api/tasks` with priorities, deadlines, and assigned team members.

### Phase 5: Post-Sales, Support & Asset Management
1. **Support Desk**:
   - Customer or agent logs ticket via `POST /api/tickets`.
   - Continuous ticket dialogue logged via `POST /api/support-messages`.
2. **Warranty & AMC Maintenance**:
   - Product warranties tracked via `POST /api/warranty` (`WarrantyRecord`).
   - Expiring warranties or service contracts converted to Annual Maintenance Contracts via `POST /api/amc` (`AmcRecord`).

### Phase 6: Public Content Management (CMS)
1. **Dynamic Content Delivery**:
   - Public read endpoints supply website content (`/api/banners`, `/api/blogs`, `/api/faqs`, `/api/testimonials`, `/api/gallery-albums`).
2. **Back-Office Content Management**:
   - Protected admin routes manage dynamic assets (`POST /api/banners`, `POST /api/blogs`, etc.).

### Phase 7: System Auditing, Logging & Executive Analytics
1. **Audit Trail**:
   - All critical write/update actions stream to `ActivityLog` via `GET /api/activity-logs`.
   - User authentication attempts logged to `login_logs` via `GET /api/login-logs`.
2. **Executive Reports & KPIs**:
   - Real-time aggregation endpoints:
     - `GET /api/reports/dashboard`
     - `GET /api/reports/leads`
     - `GET /api/reports/sales`
     - `GET /api/reports/projects`
     - `GET /api/reports/user-performance`

---

## 3. Database Entity & API Endpoint Reference Table

| Operational Module | Core Models | Primary API Endpoints | Key Operational Trigger |
| :--- | :--- | :--- | :--- |
| **Leads** | `Lead`, `LeadSource`, `LeadCategory` | `apiResource('leads')`, `/leads/{id}/convert` | Form Submission / Assignment Notification |
| **Pre-Sales** | `Followup`, `Quotation` | `apiResource('followups')`, `apiResource('quotations')` | Call/Meeting Logging & Pricing Quote |
| **Customers** | `Customer`, `CustomerNote`, `CustomerDocument` | `apiResource('customers')`, `/customers/{id}/notes` | Lead Conversion / Manual Onboarding |
| **Billing & Taxes** | `Order`, `Payment`, `GstAnnuPort` | `apiResource('orders')`, `/orders/{id}/payment/create` | Order Booking & Razorpay Payment Verification |
| **Projects** | `Project`, `ProjectMilestone`, `ProjectMember` | `apiResource('projects')`, `/projects/{id}/milestones` | Milestone Tracking & Team Allocation |
| **Tasks** | `Task` | `apiResource('tasks')` | Deliverable Delegation |
| **Support & AMC** | `SupportTicket`, `SupportMessage`, `WarrantyRecord`, `AmcRecord` | `apiResource('tickets')`, `/warranty`, `/amc` | Issue Resolution & Contract Renewal |
| **Public CMS** | `Banner`, `Blog`, `Faq`, `Testimonial`, `GalleryAlbum` | `/banners`, `/blogs`, `/faqs`, `/gallery-albums` | Marketing Content Delivery |
| **Auditing & BI** | `ActivityLog`, `Notification`, `User` | `/notifications`, `/activity-logs`, `/reports/dashboard` | Event Dispatching & Executive Analytics |
