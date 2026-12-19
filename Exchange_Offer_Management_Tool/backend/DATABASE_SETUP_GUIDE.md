# Microsoft SQL Server Database Setup & Configuration Guide

This guide provides end-to-end instructions for configuring Microsoft SQL Server (Developer, Standard, or Express Edition) with Laravel 12 and the official Microsoft PHP SQL Server drivers.

---

## 1. System Requirements & Compatibility

- **Database Engine**: Microsoft SQL Server 2019, 2022, or 2025 Express / Developer Edition
- **PHP Version**: PHP 8.2 or 8.3 (64-bit Architecture, Thread Safe / Non-Thread Safe matching your web server)
- **ODBC Driver**: Microsoft ODBC Driver 18 for SQL Server (x64)
- **PHP Extensions**:
  - `php_sqlsrv.dll`
  - `php_pdo_sqlsrv.dll`

---

## 2. SQL Server Installation & Instance Verification

### Inspecting Existing Instances
In PowerShell:
```powershell
Get-Service -Name "*MSSQL*"
```
Common service names:
- `MSSQLSERVER` (Default instance: `localhost` or `127.0.0.1`)
- `MSSQL$SQLEXPRESS` (Named instance: `localhost\SQLEXPRESS` or `127.0.0.1\SQLEXPRESS`)

### Enabling TCP/IP Protocols
If connecting over network or specific ports:
1. Open **SQL Server Configuration Manager**.
2. Expand **SQL Server Network Configuration** > **Protocols for SQLEXPRESS** (or MSSQLSERVER).
3. Ensure **TCP/IP** is **Enabled**.
4. Right-click **TCP/IP** > **Properties** > **IP Addresses** tab.
5. In **IPAll**, set **TCP Port** to `1433` (or note dynamic port).
6. Restart the **SQL Server (SQLEXPRESS)** service.

---

## 3. Database Creation

Run the setup SQL script located at `database/sqlserver_setup.sql` via `sqlcmd`:
```powershell
sqlcmd -S "localhost\SQLEXPRESS" -E -C -i "database\sqlserver_setup.sql"
```
Or via SQL Server Management Studio (SSMS):
1. Connect to `localhost\SQLEXPRESS`.
2. Open `database/sqlserver_setup.sql` and click **Execute (F5)**.

---

## 4. PHP SQL Server Driver Setup for Windows

1. Download the official Microsoft Drivers for PHP for SQL Server (Version 5.12+ for PHP 8.2):
   [Microsoft Download Center: Drivers for PHP for SQL Server](https://learn.microsoft.com/en-us/sql/connect/php/download-drivers-php-sql-server)
2. Extract `php_sqlsrv_82_ts_x64.dll` and `php_pdo_sqlsrv_82_ts_x64.dll` into your PHP `ext/` directory (e.g. `C:\xampp\php\ext`).
3. Add the following lines to `C:\xampp\php\php.ini`:
   ```ini
   extension=sqlsrv
   extension=pdo_sqlsrv
   ```
4. Verify in terminal:
   ```powershell
   php -m | Select-String "sqlsrv"
   ```

---

## 5. Laravel `.env` Connection Parameters

Configure the `sqlsrv` driver in `backend/.env`:
```ini
DB_CONNECTION=sqlsrv
DB_HOST='localhost\SQLEXPRESS'
DB_PORT=1433
DB_DATABASE=SharingMarketplaceDB
DB_USERNAME=
DB_PASSWORD=
DB_ENCRYPT=yes
DB_TRUST_SERVER_CERTIFICATE=true
```

> **Note on Windows Authentication**: When using Windows Integrated Authentication (current logged-in Windows user), leave `DB_USERNAME` and `DB_PASSWORD` blank. When using SQL Server Authentication (`sa`), supply `DB_USERNAME=sa` and `DB_PASSWORD=YourPassword`.

---

## 6. Running Migrations & Seeders

```powershell
cd SharingMarketplace\backend

# Execute all 7 migrations (62 tables)
C:\xampp\php\php.exe artisan migrate

# Seed baseline categories, demo users, train exchange offers, listings, and roommate profiles
C:\xampp\php\php.exe artisan db:seed
```

---

## 7. Key SQL Server Specifics Handled in this Project

1. **Cycle or Multiple Cascade Path Prevention (Error 1785)**:
   SQL Server prevents multiple cascading paths from parents to child tables (e.g., `saved_listings`, `reviews`, `messages`). In this project, secondary relationships use `noActionOnDelete()` to adhere strictly to SQL Server referential integrity rules.
2. **Unicode Data Types**:
   All text columns use `NVARCHAR` and `NVARCHAR(MAX)` for full Unicode and multilingual support.
3. **Date and Time Precision**:
   All timestamps utilize `DATETIME2` for microsecond accuracy and SQL Server standard compliance.
4. **Boolean Representation**:
   SQL Server `BIT` flags are used for boolean fields (`is_featured`, `is_active`, `is_verified`).
5. **Read Committed Snapshot Isolation (RCSI)**:
   Enabled to prevent readers from blocking writers in high-throughput marketplace operations.
