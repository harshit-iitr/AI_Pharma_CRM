# CMS & CRM System — User Operating Manual (Step-by-Step Guide)

## 🚀 Quick Start: How to Run the System

### 1. Backend Server Run (Laravel API)
Open Terminal/PowerShell in `cms-project/backend`:
```bash
cd cms-project/backend
php artisan serve
```
*(Runs backend at `http://127.0.0.1:8000`)*

### 2. Frontend Server Run (React + Vite)
Open a new Terminal/PowerShell in `cms-project/frontend`:
```bash
cd cms-project/frontend
npm run dev
```
*(Runs UI at `http://localhost:5173`)*

---

## 👤 Step 1: Login & User Setup

1. **Open Login Page**: Go to `http://localhost:5173/login`.
2. **Admin Credentials**: Enter registered admin email & password.
3. **Company & User Roles**:
   - **Admin**: Full access to all modules, companies, users, and reports.
   - **Staff / Sales / Manager**: Scoped to their respective `Company` and assigned data.
4. **Setup Master Data** (First Time Setup):
   - **Companies**: Go to `Companies` page -> Add Company Name & details.
   - **Departments & Designations**: Go to `Departments` page -> Setup Sales, IT, Support departments.
   - **Users**: Go to `Users` page -> Create account for team members and assign role & department.

---

## 📊 Step 2: Pre-Sales — Managing Leads & Follow-ups

### A. Creating a New Lead
1. Open **Leads** menu (`/leads`).
2. Click **"Add New Lead"** button.
3. Fill details:
   - Name, Phone, Email, Company Name
   - Lead Source (Website, Reference, Cold Call, Social Media)
   - Lead Category & Priority (High / Medium / Low)
   - Estimated Lead Value (₹) & Assigned Sales Agent
4. Click **Save**. *The assigned sales agent will instantly get an in-app notification!*

### B. Scheduling & Logging Follow-ups
1. Go to **Follow-ups** (`/followups`) or open specific Lead details.
2. Click **"Schedule Follow-up"**.
3. Select Next Follow-up Date/Time, Call Type (Call / Meeting / Email), and write Notes.
4. Update status to *Completed*, *Pending*, or *Rescheduled*.

---

## 🤝 Step 3: Closing Deals — Lead Conversion & Quotations

### A. Creating Quotations
1. Go to **Quotations** page (`/quotations`).
2. Click **"Create Quotation"** -> Select Lead or Customer.
3. Add item breakdown, rates, and terms. Save & send quotation to client.

### B. Converting Lead to Customer
1. Open **Leads** page (`/leads`).
2. Select the winning lead and click **"Convert to Customer"** button.
3. The system automatically:
   - Changes Lead status to `Won`.
   - Creates a permanent entry in **Customers** (`/customers`).
   - Copies mobile, email, and company assignment.

---

## 💰 Step 4: Billing, Orders & Razorpay Payments

### A. Creating Orders & Invoicing
1. Go to **Orders** (`/orders`).
2. Click **"Create Order"** -> Select Customer.
3. Configure items, quantities, and GST details (`/gst`).
4. Save the order as *Pending Payment* or *Confirmed*.

### B. Online Payment Collection (Razorpay)
1. Go to **Payments** (`/payments`) or open Order view.
2. Click **"Pay via Razorpay"**.
3. Complete transaction online using UPI / Card / NetBanking.
4. System automatically verifies HMAC signature, records transaction, and updates Order status to **Paid**.

---

## 🏗️ Step 5: Project Management & Task Execution

### A. Creating a Project
1. Go to **Projects** page (`/projects`).
2. Click **"New Project"** -> Select Customer & set Start/End Dates.
3. Add **Project Members** (team staff assigned to work on this project).

### B. Setting Milestones & Tasks
1. Open Project Details -> Click **Milestones** tab -> Add key milestones (e.g. Design Phase, Testing, Final Delivery).
2. Go to **Tasks** (`/tasks`) or Project Tasks:
   - Click **"Add Task"**.
   - Assign task to team member with Priority and Due Date.
   - Team members view tasks in their **Calendar** (`/calendar`) and update status (*In Progress*, *Completed*).

---

## 🛠️ Step 6: Post-Sales Support, Warranty & AMC Maintenance

### A. Customer Support Tickets
1. Go to **Support Tickets** (`/tickets`).
2. Click **"Raise Ticket"** when customer reports an issue.
3. Open ticket details (`/support-messages`) to chat with customer/staff in a threaded conversation until issue is *Resolved*.

### B. Warranty & AMC Renewal Tracking
1. Go to **Warranty & AMC** (`/warranty-amc`).
2. **Warranty**: Add purchased asset details, warranty start date, and expiry date.
3. **AMC (Annual Maintenance Contract)**:
   - Track active maintenance contracts.
   - System flags upcoming expirations so sales/support can renew AMC before contract ends.

---

## 🌐 Step 7: Public CMS Content Management (Website Admin)

Admin can update public landing page content from the dashboard:

1. **Banners** (`/banners`): Upload hero images/promotions for website front page.
2. **Blogs** (`/blogs`): Publish blogs, articles, and SEO content.
3. **FAQs** (`/faqs`): Add common Questions & Answers for visitors.
4. **Testimonials** (`/testimonials`): Add customer reviews and ratings.
5. **Gallery** (`/gallery`): Upload project photo albums and showcase items.

---

## 📈 Step 8: Reports, Activity Logs & Notifications

1. **Reports Dashboard** (`/reports`): View graphs for Lead Conversion Rate, Monthly Sales Revenue, Active Projects Status, and Team Member Performance.
2. **Notifications** (`/notifications`): View real-time system alerts (new lead assigned, task due, payment received).
3. **Activity Logs** (`/activity-logs`): Audit trail showing who created/updated/deleted any record.

---

## 🤖 Step 9: Pharma Agent CRM — AI Copilot & Prompts Help Facility

The system is now fully upgraded to **Pharma-Agent CRM** with autonomous LLM capabilities grounded in your field database:

### A. Pharma AI Agent Command Hub (`/pharma/agent`)
1. **Interactive Conversational Console**:
   - Accepts free-form text or simulated voice dictation from Medical Representatives (MRs).
   - Context-aware reasoning loaded with your CRM's active Doctors, Products, Chemists, Territories, and TVA targets.
2. **Instant Voice / Text-to-DCR Synthesizer**:
   - Speak or paste rough field notes (e.g. *"Met Dr. Arun Sharma at 11am, detailed Cardio-50, gave 2 sample strips. Visited Apollo Pharmacy nearby, booked 15 boxes POB."*).
   - Agent parses doctor visits, products, samples, chemist POB, and next follow-up dates into structured JSON.
   - Click **"Apply to Today's DCR"** to save it directly into the CRM database as a draft.
3. **Doctor Detailing Pitch & Scientific Objection Handler**:
   - Generates tailored 90-second pitches, Mode of Action (MoA) clinical highlights, and answers doctor objections regarding generic substitution and price differences.
4. **Target vs Achievement (TVA) Diagnostics**:
   - Enter targets, current sales, and remaining billing days; AI calculates the required daily secondary run rate and closing strategy.
5. **LLM Provider Options**:
   - Works immediately out-of-the-box with the built-in **PharmaBrain Local Domain Engine** (no external API keys needed).
   - Or click **AI Settings** to plug in Google Gemini (`gemini-1.5-flash`, `gemini-1.5-pro`) or OpenAI (`gpt-4o-mini`, `gpt-4o`).

### B. Pharma Prompts Help Library Facility (`/pharma/prompts`)
1. **Curated Cheatsheet & Library of 18+ Pharma Prompts**:
   - Categorized by:
     - 🩺 **Doctor Detailing & Pitches**
     - 📋 **Voice & DCR Parsing**
     - 🗺️ **Tour & Beat Planning**
     - 🎯 **TVA & Sales Targets**
     - 💊 **Chemist RCPA & Competitor Intel**
     - 👥 **ASM Coaching & Reviews**
     - 🔍 **CRM Data Insights & Audits**
2. **Interactive Variable Filler Modal**:
   - Prompts with placeholders (`{{doctor_name}}`, `{{product}}`, `{{territory_name}}`) open a smart configuration modal with dropdowns populated from your live database.
3. **1-Click Execution & Copy**:
   - Click **"Use in Agent"** to run instantly, or **"Copy Prompt"** with one tap.
   - Star favorite prompts or click **"Add Prompt"** to save custom team prompts.

### C. Global Floating AI Copilot Drawer
- Click the floating **✨ Pharma AI Copilot** button at the bottom-right corner of any screen (`/pharma-dashboard`, `/pharma/dcr`, `/pharma/tour-plans`, `/pharma/targets`, `/pharma/masters`) to ask quick questions or parse voice notes without leaving your page.

