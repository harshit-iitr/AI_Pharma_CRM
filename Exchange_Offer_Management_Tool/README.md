# Unified Multi-Category Sharing Marketplace (Exchange Offer Management Tool)

[![React 19](https://img.shields.io/badge/React-19.3-blue.svg)](https://react.dev/)
[![Laravel 12](https://img.shields.io/badge/Laravel-12.12-red.svg)](https://laravel.com/)
[![Microsoft SQL Server](https://img.shields.io/badge/Database-MSSQL%20Server%202025-0078D4.svg)](https://www.microsoft.com/sql-server)
[![Tailwind CSS v4](https://img.shields.io/badge/TailwindCSS-v4.3-38B2AC.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An enterprise-grade, travel-tech and accommodation sharing marketplace connecting passengers for voluntary railway berth adjustments, flatmates for lifestyle-compatible living, and seekers to verified rooms, hostels, and PGs.

---

## 🏛 Core Categories & Modules

1. **🚆 Train Seat Exchange**:
   - PNR berth swap proposals (*Lower Berth, Middle, Upper, Side Lower, Side Upper*).
   - Real-time train coaches & berth matching on trains like *Mumbai Tejas Rajdhani Express*, *Vande Bharat*, *Shatabdi Express*.
   - **Indian Railways Act, 1989** regulatory compliance notice & mutual physical presence consent workflow.

2. **🏠 Room Sharing**:
   - Single & Double occupancy flat sharing with rent, security deposit, bills breakdown, and visit scheduling.

3. **🏢 Hostels**:
   - Boys, Girls, and Mixed hostels with curfew, warden, and biometric security filters.

4. **🛏 PG Accommodation**:
   - Single/Double/Triple sharing rooms with 3 meals, AC, laundry, and housekeeping.

5. **🤝 Flatmate Compatibility Finder**:
   - Multi-variable lifestyle compatibility scoring (0–100%) factoring in budget, cleanliness, sleep schedules, food habits, smoking, and pet policies.

6. **🛡 Administrative Console (`/admin`)**:
   - Real-time KPI analytics, user suspension/activation, listing moderation queue, dispute triage, ID verification approvals, and immutable Microsoft SQL Server audit logs.

---

## 🚀 One-Click Launch (Windows)

Simply double-click **`run_marketplace.bat`** in this directory, or run via terminal:

```powershell
# Terminal 1: Backend
cd backend
C:\xampp\php\php.exe artisan serve --host=127.0.0.1 --port=8000

# Terminal 2: Frontend
cd frontend
npm run dev -- --host 127.0.0.1 --port 5173
```

Open browser: **`http://localhost:5173`**

---

## 🔑 Demo Login Accounts

| Role | Email | Password | Access Highlights |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@sharingmarketplace.com` | `password123` | Full Admin Console, SQL Audit Logs, Moderation, Settings |
| **Property Owner** | `owner@sharingmarketplace.com` | `password123` | Create listings, Manage enquiries, Schedule visits |
| **Regular User** | `user@sharingmarketplace.com` | `password123` | Train Seat Swap, Accommodations, Wishlist |
| **Flatmate Seeker** | `flatmate@sharingmarketplace.com` | `password123` | Roommate Compatibility Matching |

---

## 💾 Microsoft SQL Server Details

- **Database**: `SharingMarketplaceDB` (62 Relational Tables)
- **Engine**: Microsoft SQL Server 2025 / 2022 Express (`localhost\SQLEXPRESS`)
- **PHP Extensions**: `sqlsrv`, `pdo_sqlsrv` (PHP 8.2.12 x64) + Microsoft ODBC Driver 18
- **Concurrency**: Read Committed Snapshot Isolation (RCSI) enabled
- **Setup Scripts**:
  - Setup Guide: [`backend/DATABASE_SETUP_GUIDE.md`](file:///c:/xampp/htdocs/Hisoft/Exchange_Offer_Management_Tool/backend/DATABASE_SETUP_GUIDE.md)
  - SQL Script: [`backend/database/sqlserver_setup.sql`](file:///c:/xampp/htdocs/Hisoft/Exchange_Offer_Management_Tool/backend/database/sqlserver_setup.sql)
