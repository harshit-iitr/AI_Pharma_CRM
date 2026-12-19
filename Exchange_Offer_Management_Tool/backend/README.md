# Unified Multi-Category Sharing Marketplace — Laravel Backend

**Enterprise-grade RESTful API Architecture powered by Laravel 12 & Microsoft SQL Server.**

---

## 🏛 System Architecture & Tech Stack

- **Framework**: Laravel 12.12.2 (PHP 8.2.12 x64)
- **Database**: Microsoft SQL Server 2025 / 2022 Express (`MSSQL$SQLEXPRESS`)
- **Driver**: Microsoft PHP Drivers for SQL Server (`sqlsrv`, `pdo_sqlsrv`) + Microsoft ODBC Driver 18
- **Authentication**: Laravel Sanctum (Stateful & Bearer Token authentication)
- **Matching Engine**: Custom `MatchingService` for Train Berth Pairing & Roommate Lifestyle Compatibility Scoring
- **Audit System**: Real-time `AuditService` logging user actions, moderation decisions, and system configuration updates

---

## 💾 Microsoft SQL Server Database Specifications

- **Database Name**: `SharingMarketplaceDB`
- **Tables (62 tables created across 7 migrations)**:
  - **Core & Access Control**: `users`, `user_profiles`, `roles`, `permissions`, `role_user`, `permission_role`, `user_preferences`, `privacy_settings`, `user_verifications`
  - **Marketplace & Listings**: `categories`, `category_fields`, `listings`, `listing_images`, `listing_amenities`, `amenities`, `listing_status_histories`, `saved_listings`, `listing_views`
  - **Accommodation Modules**: `properties`, `rooms`, `beds`, `room_availability`, `accommodation_rules`, `accommodation_preferences`, `property_facilities`, `property_verifications`, `property_visits`
  - **Train Seat Exchange**: `trains`, `stations`, `train_stations`, `journeys`, `passenger_journeys`, `exchange_offers`, `berth_preferences`, `exchange_requests`, `mutual_agreements`, `agreement_consents`
  - **Flatmate Finder**: `roommate_profiles`, `roommate_preferences`, `compatibility_results`
  - **Interactions & Administration**: `enquiries`, `enquiry_status_histories`, `matches`, `conversations`, `conversation_participants`, `messages`, `notifications`, `reports`, `blocks`, `reviews`, `support_tickets`, `audit_logs`, `system_settings`

---

## 🚀 Prerequisites & SQL Server Configuration

### 1. Windows PHP Extensions
Ensure the following DLLs are loaded in `php.ini`:
```ini
extension=sqlsrv
extension=pdo_sqlsrv
```
Verify via CLI:
```bash
php -m | findstr sqlsrv
# Expected output:
# pdo_sqlsrv
# sqlsrv
```

### 2. Microsoft ODBC Driver 18
Install [Microsoft ODBC Driver 18 for SQL Server (x64)](https://learn.microsoft.com/en-us/sql/connect/odbc/download-odbc-driver-for-sql-server).

### 3. Create the Database in SQL Server
Execute in `sqlcmd` or SQL Server Management Studio (SSMS):
```sql
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'SharingMarketplaceDB')
BEGIN
    CREATE DATABASE [SharingMarketplaceDB]
    COLLATE Latin1_General_100_CI_AS_SC_UTF8;
END
GO
```

---

## ⚙️ Environment Configuration (`.env`)

```ini
APP_NAME="Unified Sharing Marketplace"
APP_ENV=local
APP_KEY=base64:x/c...
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000
FRONTEND_URL=http://localhost:5173

LOG_CHANNEL=stack
LOG_LEVEL=debug

# Microsoft SQL Server Configuration
DB_CONNECTION=sqlsrv
DB_HOST='localhost\SQLEXPRESS'
DB_PORT=1433
DB_DATABASE=SharingMarketplaceDB
DB_USERNAME=
DB_PASSWORD=
DB_ENCRYPT=yes
DB_TRUST_SERVER_CERTIFICATE=true

SESSION_DRIVER=database
QUEUE_CONNECTION=database
```

---

## 🛠 Database Migration & Seeding

```bash
# 1. Run migrations against SQL Server
C:\xampp\php\php.exe artisan migrate

# 2. Seed default categories, demo users, train journeys, listings, and roommate profiles
C:\xampp\php\php.exe artisan db:seed
```

---

## 🧪 Automated Testing

Execute the automated test suite targeting Microsoft SQL Server:
```bash
C:\xampp\php\php.exe artisan test
```
*Current test suite: 14 passing tests, 53 assertions verifying DB connection, Auth, Listings, Enquiries, Admin Moderation, and Train Seat Exchange.*

---

## 🌐 Start Backend Development Server

```bash
C:\xampp\php\php.exe artisan serve --port=8000
```
API endpoints are served at `http://127.0.0.1:8000/api/v1`.

---

## 🔑 Demo User Accounts

| Role | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@sharingmarketplace.com` | `password123` | Full Admin Console, User moderation, Listing triage, Audit logs, Platform settings |
| **Verified Owner** | `owner@sharingmarketplace.com` | `password123` | Post listings, Manage enquiries, Schedule property visits |
| **Regular User** | `user@sharingmarketplace.com` | `password123` | Search, Swap train berths, Send enquiries, Wishlist |
| **Flatmate Seeker** | `flatmate@sharingmarketplace.com` | `password123` | Lifestyle profile, Compatibility score matching |

---

## 📡 REST API Reference (`/api/v1`)

### Health Check
- `GET /health` — Check backend & SQL Server operational status.

### Authentication & User Profile
- `POST /register` — New user registration with profile & preferences.
- `POST /login` — Authenticate and issue Sanctum token.
- `POST /logout` — Invalidate Sanctum token (Auth required).
- `GET /profile` — Retrieve current user profile.
- `PUT /profile` — Update user profile details.
- `PUT /profile/password` — Change password.
- `DELETE /profile` — Deactivate user account.

### Marketplace & Listings
- `GET /categories` — List active sharing categories.
- `GET /listings` — Search & filter listings with pagination (category, city, price, occupancy, amenities).
- `GET /listings/{id}` — Get single listing details with amenities, rules, owner details.
- `POST /listings/{id}/view` — Increment view counter.
- `POST /listings` — Create new listing (Auth required).
- `PUT /listings/{id}` — Update listing (Owner or Admin).
- `DELETE /listings/{id}` — Soft delete listing (Owner or Admin).

### Accommodation Sub-Categories
- `GET /rooms` — Filtered room sharing listings.
- `GET /hostels` — Filtered student/professional hostel listings.
- `GET /pgs` — Filtered Paying Guest (PG) listings.
- `POST /listings/{id}/visits` — Schedule physical property visit.

### Train Seat Exchange Module
- `GET /trains` — Retrieve train master database.
- `GET /stations` — Retrieve railway station master list.
- `GET /train-exchange-offers` — Browse active berth exchange offers.
- `GET /train-exchange-offers/{id}` — View single offer + railway compliance disclaimer.
- `POST /train-exchange-offers` — Create berth exchange offer.
- `POST /train-exchange-offers/{id}/requests` — Submit berth swap proposal.
- `PATCH /train-exchange-requests/{id}/status` — Accept/Reject incoming swap proposal.
- `POST /train-agreements/{id}/consent` — Record mutual physical swap agreement consent.

### Flatmate Finder & Compatibility
- `GET /flatmates` — Browse compatible roommate profiles.
- `GET /flatmate-profile/me` — Current user's flatmate profile.
- `POST /flatmate-profile` — Upsert flatmate lifestyle preferences (habits, diet, sleep, cleanliness).

### Enquiries & Communication
- `POST /listings/{id}/enquiries` — Send enquiry for accommodation.
- `GET /enquiries/received` — Enquiries received by listing owner.
- `GET /enquiries/sent` — Enquiries sent by user.
- `PATCH /enquiries/{id}/status` — Accept/reject enquiry.
- `GET /conversations` — User's message threads.
- `POST /conversations` — Start message thread.
- `GET /conversations/{id}/messages` — Message history.
- `POST /conversations/{id}/messages` — Send message.

### Wishlist & Notifications
- `GET /wishlist` — Saved accommodation and seat listings.
- `POST /wishlist/{id}` — Toggle save listing.
- `GET /notifications` — User notifications list with unread count.
- `PATCH /notifications/{id}/read` — Mark notification read.
- `POST /notifications/read-all` — Mark all notifications read.

### Administrative Console (`/api/v1/admin/*`)
- `GET /admin/dashboard` — Platform KPIs, SQL Server statistics, listing counts.
- `GET /admin/users` — User management with status filtering.
- `PATCH /admin/users/{id}/status` — Ban, suspend, or reactivate user.
- `GET /admin/listings` — Listing moderation queue.
- `PATCH /admin/listings/{id}/moderate` — Approve, pause, or reject listing.
- `GET /admin/reports` — Community reports and complaints triage.
- `PATCH /admin/reports/{id}/resolve` — Resolve report with admin audit notes.
- `GET /admin/verifications` — Government ID verification submissions.
- `PATCH /admin/verifications/{id}/verify` — Verify or reject identity document.
- `GET /admin/audit-logs` — Immutable audit records with JSON diffs.
- `GET /admin/settings` — Read system-wide configuration keys.
- `PUT /admin/settings` — Batch update system configuration.
