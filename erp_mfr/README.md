# ERP Manufacturing Project

Is project ko 2 alag-alag folders me divide kiya gaya hai:

```
erp_mfr_rlakhan_deploy/
├── backend/                  # Laravel Backend Application
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── public/
│   ├── resources/views/      # Blade Views (Inertia shell, emails)
│   ├── routes/
│   ├── storage/
│   ├── vendor/
│   ├── artisan
│   ├── composer.json
│   ├── .env
│   └── run.bat               # Backend-only launcher
│
├── frontend/                 # React + Inertia + Tailwind + Vite Frontend
│   ├── public/
│   │   └── build/            # Production compiled assets (Upload to Shared Server)
│   │       ├── assets/
│   │       └── manifest.json
│   ├── src/
│   │   ├── Components/       # React UI Components
│   │   ├── Contexts/         # React Contexts (e.g. ThemeContext)
│   │   ├── Layouts/          # Authenticated & Guest Layouts
│   │   ├── Pages/            # Inertia Page Components
│   │   ├── css/              # Tailwind app.css
│   │   ├── app.jsx           # Main React Inertia entry point
│   │   ├── bootstrap.js      # Axios setup
│   │   └── ziggy.js          # Ziggy route definitions
│   ├── node_modules/         # Frontend dependencies
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── jsconfig.json
│   └── run.bat               # Frontend-only dev launcher
│
├── run.bat                   # Dono servers (Backend + Frontend) ek sath chalane ke liye
├── Build_Frontend.bat        # Production build generate karne ke liye
└── README.md
```

---

## Kaise Chalayein (How to Run)

### Option 1: Ek click me dono servers chalana (Recommended)
Root folder me `run.bat` file ko double click karke run karein:
- XAMPP (Apache / MySQL) start hoga.
- Laravel Backend `http://127.0.0.1:8000` par start hoga.
- React Frontend `http://localhost:5173` par dev server me start hoga.
- Chrome browser automatically open ho jayega.

### Option 2: Alag-alag chalana
- **Backend:**
  ```cmd
  cd backend
  php artisan serve
  ```
  Ya `backend/run.bat` par double click karein.

- **Frontend:**
  ```cmd
  cd frontend
  npm run dev
  ```
  Ya `frontend/run.bat` par double click karein.

---

## Production Build Banana
Agar aapko production build banana ho:
Root folder me `Build_Frontend.bat` par double click karein, ya:
```cmd
cd frontend
npm run build
```
Vite automatically compile karke `backend/public/build/` me files generate kar dega.
