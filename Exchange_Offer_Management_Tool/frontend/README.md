# Unified Multi-Category Sharing Marketplace — React Frontend

**High-performance, modern single-page application built with React 19, Vite, Tailwind CSS, and Redux Toolkit.**

---

## 🎨 Theme & Design System

The application implements a **Light Sky Blue & Navy** visual system crafted specifically for high-trust travel-tech and accommodation marketplaces.

| Semantic Token | Hex Code | Description |
| :--- | :--- | :--- |
| **Primary Navy** | `#123B66` | Strong structural identity, headings, brand logos |
| **Primary Blue** | `#2563EB` | Call-to-actions, primary buttons, links |
| **Sky Blue Accent** | `#0ea5e9` | Badges, active tab highlights, gradients |
| **Accent Teal** | `#14B8A6` | Trust indicators, verified badges |
| **Background** | `#F5F8FC` | Soft, glare-free light slate canvas |
| **Card White** | `#FFFFFF` | Elevated card surfaces with soft shadows |
| **Main Text** | `#172B4D` | Deep high-contrast readable typography |
| **Secondary Text**| `#64748B` | Subtle subtitles, metadata labels |
| **Success** | `#16A34A` | Confirmed agreements, active status |
| **Warning** | `#F59E0B` | Pending verification, cautionary notices |
| **Danger** | `#DC2626` | Rejected reports, cancellation buttons |

---

## 📦 Tech Stack & Packages

- **Build Tool**: Vite 8.3
- **Framework**: React 19.3
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **State Management**: Redux Toolkit + React Redux (Auth, Listings, Train modules)
- **Routing**: React Router DOM v7 (Nested routes, Protected routes, Admin role gates)
- **HTTP Client**: Axios with interceptors for automatic Bearer token injection
- **Icons**: Lucide React
- **Data Visualization**: Recharts (Platform analytics & KPI trends)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
cd SharingMarketplace/frontend
npm install
```

### 2. Configure Environment (`.env`)
Create `.env` in the `frontend` root:
```ini
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

### 3. Run Development Server
```bash
npm run dev
```
The React development server runs at `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
```
Generates a minified production build in `dist/`.

---

## 📁 Source Directory Organization

```
frontend/src/
├── api/
│   └── axios.js               # Centralized Axios instance with auth token interceptors
├── assets/                    # Static brand assets & graphics
├── components/                # Reusable UI components
│   ├── CreateTrainOfferModal  # Modal to publish PNR berth swap
│   ├── EnquiryModal           # Contact host/owner modal
│   ├── FlatmateCard           # Roommate card with compatibility match pill
│   ├── Footer                 # Platform footer with category links & disclaimers
│   ├── ListingCard            # Accommodation card (Rent, amenities, occupancy)
│   ├── Modal                  # Base animated modal dialog
│   ├── Navbar                 # Header navigation with real-time notification badge
│   ├── ProtectedRoute         # Route guard for Authenticated & Admin roles
│   ├── PublicLayout           # Master layout for public pages
│   ├── RailwayDisclaimer      # Compliance notice (Railways Act, 1989)
│   ├── RequestSwapModal       # Propose seat swap modal
│   └── TrainOfferCard         # Berth exchange card (Coach, berth type, route)
├── pages/
│   ├── admin/                 # Administrator Console
│   │   ├── AdminLayout        # Dark-themed Admin sidebar shell
│   │   ├── AdminDashboard     # KPI widgets, recent activity, system charts
│   │   ├── AdminUsers         # User suspension and role management
│   │   ├── AdminListings      # Accommodation moderation queue
│   │   ├── AdminReports       # Abuse and report triage
│   │   ├── AdminVerifications # Identity verification approvals
│   │   ├── AdminAuditLogs     # Live audit log table with JSON payload inspector
│   │   └── AdminSettings      # System settings, compliance toggles
│   ├── dashboard/             # Authenticated User Dashboard
│   │   ├── DashboardLayout    # Left navigation shell with user profile pill
│   │   ├── DashboardOverview  # Quick summary, upcoming journeys, saved listings
│   │   ├── MyListingsPage     # Manage user's accommodations & train offers
│   │   ├── ReceivedRequestsPage # Incoming swap proposals & property enquiries
│   │   ├── SentRequestsPage   # Outgoing swap requests & visit bookings
│   │   ├── MatchesPage        # Compatibility matching engine results
│   │   ├── MessagesPage       # Direct messaging & conversation threads
│   │   ├── WishlistPage       # Saved properties & favorite listings
│   │   ├── NotificationsPage  # Notification center with mark-all-read
│   │   ├── ProfilePage        # User details, gender privacy, flatmate habits
│   │   ├── VerificationPage   # Aadhaar/Govt ID verification upload
│   │   └── SettingsPage       # Password change & account deactivation
│   ├── AboutPage.jsx          # Marketplace mission & vision
│   ├── ContactPage.jsx        # Support enquiry form
│   ├── ExplorePage.jsx        # Comprehensive multi-category search & filters
│   ├── FaqPage.jsx            # Frequently Asked Questions accordion
│   ├── FlatmatesPage.jsx      # Roommate search with lifestyle filters
│   ├── ForgotPasswordPage.jsx # Account recovery screen
│   ├── HomePage.jsx           # Landing page with hero, categories, features
│   ├── HostelsPage.jsx        # Hostel discovery (Curfew, warden, facilities)
│   ├── HowItWorksPage.jsx     # Step-by-step marketplace guide
│   ├── ListingDetailPage.jsx  # Rich accommodation details & schedule visit
│   ├── LoginPage.jsx          # User login
│   ├── PGsPage.jsx            # Paying Guest accommodation (Meals, AC, Sharing)
│   ├── PrivacyPolicyPage.jsx  # Privacy policy & data protection terms
│   ├── RegisterPage.jsx       # Multi-field user registration
│   ├── RoomsPage.jsx          # Flat & private room sharing discovery
│   ├── SafetyCenterPage.jsx   # Trust, safety, and train exchange compliance
│   ├── TermsPage.jsx          # Terms of Service
│   ├── TrainDetailPage.jsx    # Single train berth exchange detail
│   └── TrainExchangePage.jsx  # Live train berth exchange marketplace
├── store/
│   ├── slices/
│   │   ├── authSlice.js       # Authentication state, tokens, profile
│   │   ├── listingSlice.js    # Filter states & cached listings
│   │   └── trainSlice.js      # Train exchange offers & filters
│   └── index.js               # Redux Toolkit root store
├── App.jsx                    # Route hierarchy & global provider setup
├── index.css                  # Tailwind CSS theme utilities
└── main.jsx                   # Entry point
```

---

## 🗺 Application Routes Map

### Public Routes
- `/` — Homepage with search, categories, featured listings, and FAQ
- `/explore` — Unified multi-category search and filtering
- `/trains` / `/train-exchange` — Train seat exchange marketplace
- `/trains/:id` / `/train-exchange/:id` — Train seat offer detail & swap submission
- `/rooms` — Flat and room sharing listings
- `/hostels` — Student & working professional hostel listings
- `/pgs` — PG accommodation with meal and sharing filters
- `/flatmates` — Compatible roommate finder
- `/listings/:id` — Single accommodation listing detail
- `/how-it-works` — Platform user guide
- `/safety` — Safety center & compliance rules
- `/about` — About Unified Sharing
- `/contact` — Support and inquiry page
- `/faqs` — Comprehensive FAQ
- `/terms` — Terms and conditions
- `/privacy` — Privacy policy
- `/login` — User authentication
- `/register` — New account registration
- `/forgot-password` — Password recovery

### User Dashboard (`/dashboard/*`)
- `/dashboard` — Dashboard overview
- `/dashboard/my-listings` — Manage active listings & seat offers
- `/dashboard/requests` — Received swap proposals & enquiries
- `/dashboard/sent-requests` — Sent requests
- `/dashboard/matches` — Roommate compatibility results
- `/dashboard/messages` — Real-time messaging
- `/dashboard/wishlist` — Saved properties
- `/dashboard/notifications` — Notification feed
- `/dashboard/profile` — Profile & lifestyle preferences
- `/dashboard/verification` — ID verification status
- `/dashboard/settings` — Password & account controls

### Admin Console (`/admin/*`)
- `/admin` — Admin analytics dashboard
- `/admin/users` — User management & suspension
- `/admin/listings` — Accommodation moderation
- `/admin/reports` — Community reports triage
- `/admin/verifications` — Document verification approvals
- `/admin/audit-logs` — Audit trail with JSON payloads
- `/admin/settings` — Platform parameters & compliance text
