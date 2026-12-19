import React, { useEffect, useState, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchProfile } from './store/slices/authSlice';
import { WifiOff } from 'lucide-react';

// Layouts & Guards (Eagerly loaded for instant root rendering)
import PublicLayout from './components/PublicLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Home Page (Eagerly loaded for fast first-paint)
import HomePage from './pages/HomePage';

// Lazy-Loaded Public Pages (Route-level Code Splitting)
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const TrainExchangePage = lazy(() => import('./pages/TrainExchangePage'));
const TrainDetailPage = lazy(() => import('./pages/TrainDetailPage'));
const RoomsPage = lazy(() => import('./pages/RoomsPage'));
const FlatsPage = lazy(() => import('./pages/FlatsPage'));
const OfficesPage = lazy(() => import('./pages/OfficesPage'));
const BuySellPage = lazy(() => import('./pages/BuySellPage'));
const HostelsPage = lazy(() => import('./pages/HostelsPage'));
const PGsPage = lazy(() => import('./pages/PGsPage'));
const FlatmatesPage = lazy(() => import('./pages/FlatmatesPage'));
const ListingDetailPage = lazy(() => import('./pages/ListingDetailPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const SafetyCenterPage = lazy(() => import('./pages/SafetyCenterPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));

// Lazy-Loaded Smart Sharing Tools
const RentSplitCalculatorPage = lazy(() => import('./pages/RentSplitCalculatorPage'));
const RoommateAgreementPage = lazy(() => import('./pages/RoommateAgreementPage'));
const PnrStatusPage = lazy(() => import('./pages/PnrStatusPage'));
const ParcelSharingPage = lazy(() => import('./pages/ParcelSharingPage'));
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage'));
const TrainFoodSharePage = lazy(() => import('./pages/TrainFoodSharePage'));
const RoommateQuizPage = lazy(() => import('./pages/RoommateQuizPage'));
const RoomInventoryPage = lazy(() => import('./pages/RoomInventoryPage'));
const ItemSharingPage = lazy(() => import('./pages/ItemSharingPage'));
const DigitalIdPage = lazy(() => import('./pages/DigitalIdPage'));
const CommuteRadarPage = lazy(() => import('./pages/CommuteRadarPage'));
const DepositSettlementPage = lazy(() => import('./pages/DepositSettlementPage'));
const ChoreWheelPage = lazy(() => import('./pages/ChoreWheelPage'));
const ShiftingPoolPage = lazy(() => import('./pages/ShiftingPoolPage'));
const CookSharePage = lazy(() => import('./pages/CookSharePage'));
const EvChargingPage = lazy(() => import('./pages/EvChargingPage'));
const CabPoolPage = lazy(() => import('./pages/CabPoolPage'));
const FurnitureSwapPage = lazy(() => import('./pages/FurnitureSwapPage'));
const ScamShieldPage = lazy(() => import('./pages/ScamShieldPage'));
const RentReceiptsPage = lazy(() => import('./pages/RentReceiptsPage'));
const CoachPositionPage = lazy(() => import('./pages/CoachPositionPage'));
const LiveTrainStatusPage = lazy(() => import('./pages/LiveTrainStatusPage'));
const SosSafetyPage = lazy(() => import('./pages/SosSafetyPage'));
const TatkalRadarPage = lazy(() => import('./pages/TatkalRadarPage'));
const PoliceVerificationPage = lazy(() => import('./pages/PoliceVerificationPage'));
const RentBudgetPage = lazy(() => import('./pages/RentBudgetPage'));
const MessMenuPage = lazy(() => import('./pages/MessMenuPage'));
const CoolieRatePage = lazy(() => import('./pages/CoolieRatePage'));
const WifiSplitPage = lazy(() => import('./pages/WifiSplitPage'));
const VacatingNoticePage = lazy(() => import('./pages/VacatingNoticePage'));
const PetSittingPage = lazy(() => import('./pages/PetSittingPage'));
const AcElectricitySplitPage = lazy(() => import('./pages/AcElectricitySplitPage'));
const MedicineSwapPage = lazy(() => import('./pages/MedicineSwapPage'));
const PlatformTicketPage = lazy(() => import('./pages/PlatformTicketPage'));
const BoxSwapPage = lazy(() => import('./pages/BoxSwapPage'));
const MaidTrackerPage = lazy(() => import('./pages/MaidTrackerPage'));
const WaterSplitPage = lazy(() => import('./pages/WaterSplitPage'));
const StationFoodPage = lazy(() => import('./pages/StationFoodPage'));
const NightChemistPage = lazy(() => import('./pages/NightChemistPage'));
const TteQuickPortalPage = lazy(() => import('./pages/TteQuickPortalPage'));

// Lazy-Loaded Dashboard Pages
const DashboardLayout = lazy(() => import('./pages/dashboard/DashboardLayout'));
const DashboardOverview = lazy(() => import('./pages/dashboard/DashboardOverview'));
const AllAppsPage = lazy(() => import('./pages/AllAppsPage'));
const CmsHubPage = lazy(() => import('./pages/dashboard/CmsHubPage'));
const MyListingsPage = lazy(() => import('./pages/dashboard/MyListingsPage'));
const ReceivedRequestsPage = lazy(() => import('./pages/dashboard/ReceivedRequestsPage'));
const SentRequestsPage = lazy(() => import('./pages/dashboard/SentRequestsPage'));
const MatchesPage = lazy(() => import('./pages/dashboard/MatchesPage'));
const MessagesPage = lazy(() => import('./pages/dashboard/MessagesPage'));
const WishlistPage = lazy(() => import('./pages/dashboard/WishlistPage'));
const NotificationsPage = lazy(() => import('./pages/dashboard/NotificationsPage'));
const ProfilePage = lazy(() => import('./pages/dashboard/ProfilePage'));
const VerificationPage = lazy(() => import('./pages/dashboard/VerificationPage'));
const SettingsPage = lazy(() => import('./pages/dashboard/SettingsPage'));

// Lazy-Loaded Admin Pages
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminRolesPermissions = lazy(() => import('./pages/admin/AdminRolesPermissions'));
const AdminListings = lazy(() => import('./pages/admin/AdminListings'));
const AdminTrainSwaps = lazy(() => import('./pages/admin/AdminTrainSwaps'));
const AdminTrainPricingPage = lazy(() => import('./pages/admin/AdminTrainPricingPage'));
const AdminReports = lazy(() => import('./pages/admin/AdminReports'));
const AdminVerifications = lazy(() => import('./pages/admin/AdminVerifications'));
const AdminAuditLogs = lazy(() => import('./pages/admin/AdminAuditLogs'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminQADashboard = lazy(() => import('./pages/admin/AdminQADashboard'));

// Route-aware Dynamic Page Title & Scroll-to-Top
function ScrollToTopAndTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const titleMap = {
      '/': 'Unified Sharing | India\'s Travel & Stays Network',
      '/explore': 'Explore Marketplace & Verified Stays | Unified Sharing',
      '/trains': 'Train Seat Exchange & Berth Swap | Unified Sharing',
      '/train-exchange': 'Train Seat Exchange & Berth Swap | Unified Sharing',
      '/live-train-status': 'Live Train Running Status & Delay Alert | Unified Sharing',
      '/coach-position': 'Platform Coach Position Locator | Unified Sharing',
      '/sos-safety': '24x7 Night Travel SOS & Safety Hub | Unified Sharing',
      '/tatkal-radar': 'IRCTC Tatkal Radar & Booking Timer | Unified Sharing',
      '/police-verification': 'Tenant Police Verification Form Generator | Unified Sharing',
      '/rent-budget': 'Tier-1 City Rent & Salary Budget Planner | Unified Sharing',
      '/mess-menu': 'Weekly Mess Menu & Grocery Kitty | Unified Sharing',
      '/coolie-rate': 'Coolie (Porter) Rate Card & Luggage Pool | Unified Sharing',
      '/wifi-split': 'Flatmate Wi-Fi Speed Test & Broadband Bill Splitter | Unified Sharing',
      '/vacating-notice': '30-Day Legal Move-Out Notice Generator | Unified Sharing',
      '/pet-sitting': 'Society Pet & Plant Sitting Swap | Unified Sharing',
      '/ac-electricity-split': 'Flatmate AC & Electricity Bill Splitter | Unified Sharing',
      '/medicine-swap': 'Society Midnight First-Aid & Emergency Kit | Unified Sharing',
      '/platform-ticket': 'IRCTC Platform Ticket 2-Hour Timer & Gate Guide | Unified Sharing',
      '/box-swap': 'Society Shifting Cartons & Packaging Box Swap | Unified Sharing',
      '/maid-tracker': 'Maid & Cook Attendance Salary Tracker | Unified Sharing',
      '/water-split': 'Water Tanker & Maintenance Splitter | Unified Sharing',
      '/station-food': 'Famous Railway Station Food & Chai Guide | Unified Sharing',
      '/night-chemist': '24x7 Midnight Chemist & Pharmacy Finder | Unified Sharing',
      '/rooms': 'Find Verified Rooms & Flatshares | Unified Sharing',
      '/flats': 'Flats & Apartments on Rent (OLX Style) | Unified Sharing',
      '/offices': 'Office, Co-working & Commercial Rent | Unified Sharing',
      '/buy-sell': 'Buy & Sell Pre-Loved Items (OLX Style) | Unified Sharing',
      '/flatmates': 'Find Compatible Flatmates | Unified Sharing',
      '/hostels': 'Verified Student Hostels | Unified Sharing',
      '/pgs': 'Executive PGs & Co-Living | Unified Sharing',
      '/rent-receipts': 'HRA Rent Receipts Generator (Sec 10(13A)) | Unified Sharing',
      '/scam-shield': 'Landlord & Broker Scam Shield | Unified Sharing',
      '/cab-pool': 'Station Cab & Auto Sharing Pool | Unified Sharing',
      '/furniture-swap': 'Flatmate Furniture & Appliance Swap | Unified Sharing',
      '/ev-charging': 'EV Scooter 15A Socket Sharing | Unified Sharing',
      '/cook-share': 'Society Cook & Maid Sharing | Unified Sharing',
      '/shifting-pool': 'Shifting Tempo & Porter Pool | Unified Sharing',
      '/chore-wheel': 'Roommate Chore & Duty Wheel | Unified Sharing',
      '/commute-radar': 'Office & Metro Commute Radar | Unified Sharing',
      '/deposit-settlement': 'Deposit Settlement & Move-Out Slip | Unified Sharing',
      '/calculator': 'Rent & Utility Split Khata Calculator | Unified Sharing',
      '/agreement': 'Legal Rental Deed & E-Sign Pad | Unified Sharing',
      '/digital-id': 'Verified Digital Pass & Karma ID | Unified Sharing',
      '/leaderboard': 'Karma Leaderboard & Champions | Unified Sharing',
      '/pnr-status': 'IRCTC PNR Status Checker | Unified Sharing',
      '/parcel-sharing': 'Train Parcel Sharing Network | Unified Sharing',
      '/train-food-share': 'Train Food & Chai Pooling | Unified Sharing',
      '/roommate-quiz': '60-Second Roommate Match Quiz | Unified Sharing',
      '/room-inventory': 'Deposit Protection Room Inventory Audit | Unified Sharing',
      '/tools': 'Society Tool & Appliance Sharing | Unified Sharing',
      '/login': 'Sign In | Unified Sharing',
      '/register': 'Create Account | Unified Sharing',
      '/safety': 'Safety Center & Verification Guidelines | Unified Sharing',
      '/all-apps': 'All Apps: CMS, Train & Buy-Sell | Unified Sharing',
      '/dashboard/cms': 'CMS Studio | Unified Sharing App',
      '/dashboard/all-apps': 'All Apps Hub | Unified Sharing App',
      '/dashboard': 'My Dashboard | Unified Sharing',
      '/admin': 'Admin Control Center | Unified Sharing'
    };

    const matchedKey = Object.keys(titleMap).find((k) => (k === '/' ? pathname === '/' : pathname.startsWith(k)));
    document.title = matchedKey ? titleMap[matchedKey] : 'Unified Sharing Marketplace';
  }, [pathname]);

  return null;
}

// Sleek Loading Fallback Spinner for Suspense
function PageLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
      <div className="w-10 h-10 border-3 border-sky-200 border-t-sky-600 rounded-full animate-spin mb-3" />
      <span className="text-xs font-bold text-slate-400 tracking-wide uppercase">
        Loading module...
      </span>
    </div>
  );
}

// 404 Fallback component
function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-3xl bg-sky-100 text-sky-600 flex items-center justify-center text-2xl font-black mb-4">
        404
      </div>
      <h1 className="text-2xl font-black text-slate-800 tracking-tight mb-2">
        Page Not Found
      </h1>
      <p className="text-xs text-slate-500 max-w-sm mb-6">
        The sharing resource, train exchange listing, or dashboard panel you are searching for does not exist or has been relocated.
      </p>
      <Link
        to="/"
        className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition"
      >
        Return to Home Marketplace
      </Link>
    </div>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  // Validate active session profile on initial app load if token exists
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(fetchProfile());
    }
  }, [dispatch]);

  // Online / Offline Connectivity Detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      <ScrollToTopAndTitle />

      {/* Ambient Offline Banner for traveling users */}
      {!isOnline && (
        <div className="sticky top-0 z-[100] bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold flex items-center justify-center space-x-2 shadow-md">
          <WifiOff className="w-4 h-4 animate-pulse" />
          <span>You are currently offline. You can still browse previously cached train and accommodation data.</span>
        </div>
      )}

      <Suspense fallback={<PageLoadingFallback />}>
        <Routes>
          {/* PUBLIC ROUTES (With Header & Footer) */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/trains" element={<TrainExchangePage />} />
            <Route path="/train-exchange" element={<TrainExchangePage />} />
            <Route path="/trains/:id" element={<TrainDetailPage />} />
            <Route path="/train-exchange/:id" element={<TrainDetailPage />} />
            <Route path="/tte-portal" element={<TteQuickPortalPage />} />
            <Route path="/tte" element={<TteQuickPortalPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/flats" element={<FlatsPage />} />
            <Route path="/offices" element={<OfficesPage />} />
            <Route path="/commercial" element={<OfficesPage />} />
            <Route path="/buy-sell" element={<BuySellPage />} />
            <Route path="/marketplace" element={<BuySellPage />} />
            <Route path="/hostels" element={<HostelsPage />} />
            <Route path="/pgs" element={<PGsPage />} />
            <Route path="/flatmates" element={<FlatmatesPage />} />
            <Route path="/listings/:id" element={<ListingDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ForgotPasswordPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/safety" element={<SafetyCenterPage />} />
            <Route path="/safety-center" element={<SafetyCenterPage />} />
            <Route path="/faqs" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/calculator" element={<RentSplitCalculatorPage />} />
            <Route path="/agreement" element={<RoommateAgreementPage />} />
            <Route path="/pnr-status" element={<PnrStatusPage />} />
            <Route path="/pnr" element={<PnrStatusPage />} />
            <Route path="/parcel-sharing" element={<ParcelSharingPage />} />
            <Route path="/parcels" element={<ParcelSharingPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/train-food-share" element={<TrainFoodSharePage />} />
            <Route path="/food-share" element={<TrainFoodSharePage />} />
            <Route path="/roommate-quiz" element={<RoommateQuizPage />} />
            <Route path="/room-inventory" element={<RoomInventoryPage />} />
            <Route path="/item-sharing" element={<ItemSharingPage />} />
            <Route path="/tools" element={<ItemSharingPage />} />
            <Route path="/digital-id" element={<DigitalIdPage />} />
            <Route path="/verified-pass" element={<DigitalIdPage />} />
            <Route path="/commute-radar" element={<CommuteRadarPage />} />
            <Route path="/commute" element={<CommuteRadarPage />} />
            <Route path="/deposit-settlement" element={<DepositSettlementPage />} />
            <Route path="/deposit-claim" element={<DepositSettlementPage />} />
            <Route path="/settlement" element={<DepositSettlementPage />} />
            <Route path="/chore-wheel" element={<ChoreWheelPage />} />
            <Route path="/chores" element={<ChoreWheelPage />} />
            <Route path="/shifting-pool" element={<ShiftingPoolPage />} />
            <Route path="/porter-share" element={<ShiftingPoolPage />} />
            <Route path="/cook-share" element={<CookSharePage />} />
            <Route path="/cooks" element={<CookSharePage />} />
            <Route path="/ev-charging" element={<EvChargingPage />} />
            <Route path="/ev-socket" element={<EvChargingPage />} />
            <Route path="/cab-pool" element={<CabPoolPage />} />
            <Route path="/station-taxi" element={<CabPoolPage />} />
            <Route path="/furniture-swap" element={<FurnitureSwapPage />} />
            <Route path="/furniture" element={<FurnitureSwapPage />} />
            <Route path="/scam-shield" element={<ScamShieldPage />} />
            <Route path="/fraud-check" element={<ScamShieldPage />} />
            <Route path="/rent-receipts" element={<RentReceiptsPage />} />
            <Route path="/receipts" element={<RentReceiptsPage />} />
            <Route path="/hra-receipts" element={<RentReceiptsPage />} />
            <Route path="/coach-position" element={<CoachPositionPage />} />
            <Route path="/train-coach" element={<CoachPositionPage />} />
            <Route path="/rake-composition" element={<CoachPositionPage />} />
            <Route path="/live-train-status" element={<LiveTrainStatusPage />} />
            <Route path="/live-status" element={<LiveTrainStatusPage />} />
            <Route path="/train-status" element={<LiveTrainStatusPage />} />
            <Route path="/sos-safety" element={<SosSafetyPage />} />
            <Route path="/emergency-sos" element={<SosSafetyPage />} />
            <Route path="/safety-sos" element={<SosSafetyPage />} />
            <Route path="/tatkal-radar" element={<TatkalRadarPage />} />
            <Route path="/tatkal" element={<TatkalRadarPage />} />
            <Route path="/police-verification" element={<PoliceVerificationPage />} />
            <Route path="/tenant-verification" element={<PoliceVerificationPage />} />
            <Route path="/rent-budget" element={<RentBudgetPage />} />
            <Route path="/budget-planner" element={<RentBudgetPage />} />
            <Route path="/mess-menu" element={<MessMenuPage />} />
            <Route path="/meal-planner" element={<MessMenuPage />} />
            <Route path="/coolie-rate" element={<CoolieRatePage />} />
            <Route path="/porter-charges" element={<CoolieRatePage />} />
            <Route path="/coolie" element={<CoolieRatePage />} />
            <Route path="/wifi-split" element={<WifiSplitPage />} />
            <Route path="/broadband-bill" element={<WifiSplitPage />} />
            <Route path="/vacating-notice" element={<VacatingNoticePage />} />
            <Route path="/moveout-notice" element={<VacatingNoticePage />} />
            <Route path="/pet-sitting" element={<PetSittingPage />} />
            <Route path="/plant-sitting" element={<PetSittingPage />} />
            <Route path="/ac-electricity-split" element={<AcElectricitySplitPage />} />
            <Route path="/electricity-split" element={<AcElectricitySplitPage />} />
            <Route path="/medicine-swap" element={<MedicineSwapPage />} />
            <Route path="/emergency-firstaid" element={<MedicineSwapPage />} />
            <Route path="/platform-ticket" element={<PlatformTicketPage />} />
            <Route path="/platform-timer" element={<PlatformTicketPage />} />
            <Route path="/box-swap" element={<BoxSwapPage />} />
            <Route path="/carton-swap" element={<BoxSwapPage />} />
            <Route path="/maid-tracker" element={<MaidTrackerPage />} />
            <Route path="/cook-attendance" element={<MaidTrackerPage />} />
            <Route path="/water-split" element={<WaterSplitPage />} />
            <Route path="/water-tanker" element={<WaterSplitPage />} />
            <Route path="/station-food" element={<StationFoodPage />} />
            <Route path="/railway-food" element={<StationFoodPage />} />
            <Route path="/night-chemist" element={<NightChemistPage />} />
            <Route path="/24x7-chemist" element={<NightChemistPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/all-apps" element={<AllAppsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* AUTHENTICATED USER DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardOverview />} />
            <Route path="cms" element={<CmsHubPage />} />
            <Route path="all-apps" element={<AllAppsPage insideDashboard />} />
            <Route path="my-listings" element={<MyListingsPage />} />
            <Route path="requests" element={<ReceivedRequestsPage />} />
            <Route path="received-requests" element={<ReceivedRequestsPage />} />
            <Route path="sent-requests" element={<SentRequestsPage />} />
            <Route path="matches" element={<MatchesPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="messages/:id" element={<MessagesPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="verification" element={<VerificationPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* SECURE ADMIN AUDIT & QA PORTAL */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="roles" element={<AdminRolesPermissions />} />
            <Route path="listings" element={<AdminListings />} />
            <Route path="train-swaps" element={<AdminTrainSwaps />} />
            <Route path="train-pricing" element={<AdminTrainPricingPage />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="verifications" element={<AdminVerifications />} />
            <Route path="audit-logs" element={<AdminAuditLogs />} />
            <Route path="qa" element={<AdminQADashboard />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
