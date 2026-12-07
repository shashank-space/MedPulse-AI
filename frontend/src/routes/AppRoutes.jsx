import { Routes, Route, Navigate } from "react-router-dom";

// Public pages
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Services from "../pages/public/Services";
import Contact from "../pages/public/Contact";
import FAQ from "../pages/public/FAQ";
import Privacy from "../pages/public/Privacy";

// Shared pages
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";
import Unauthorized from "../pages/Unauthorized";

// Auth pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import VerifyEmail from "../pages/auth/VerifyEmail";

// Layouts & guards
import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";

// Citizen pages
import CitizenDashboard from "../pages/citizen/Dashboard";
import MedicineSearch from "../pages/citizen/MedicineSearch";
import MedicineDetails from "../pages/citizen/MedicineDetails";
import MedicineRequests from "../pages/citizen/MedicineRequests";
import Recommendations from "../pages/citizen/Recommendations";
import NearbyPharmacies from "../pages/citizen/NearbyPharmacies";
import Prescriptions from "../pages/citizen/Prescriptions";
import Reminders from "../pages/citizen/Reminders";
import Chatbot from "../pages/citizen/Chatbot";
import FindDoctors from "../pages/citizen/FindDoctors";
import MyDoctors from "../pages/citizen/MyDoctors";
import CitizenTranslation from "../pages/citizen/Translation";
import CitizenSettings from "../pages/citizen/Settings";
import CitizenNotifications from "../pages/citizen/Notifications";

// Pharmacy pages
import PharmacyDashboard from "../pages/pharmacy/Dashboard";
import PharmacyInventory from "../pages/pharmacy/Inventory";
import PharmacyMedicines from "../pages/pharmacy/Medicines";
import PharmacyTransfers from "../pages/pharmacy/Transfers";
import PharmacyTransferRequests from "../pages/pharmacy/TransferRequests";
import PharmacyBatches from "../pages/pharmacy/Batches";
import PharmacyExpiry from "../pages/pharmacy/ExpiryManagement";
import PharmacyRecommendations from "../pages/pharmacy/Recommendations";
import PharmacyReports from "../pages/pharmacy/Reports";
import PharmacyNotifications from "../pages/pharmacy/Notifications";
import PharmacySettings from "../pages/pharmacy/Settings";

// PHC pages
import PHCDashboard from "../pages/phc/Dashboard";
import PHCInventory from "../pages/phc/Inventory";
import PHCMedicineRequests from "../pages/phc/MedicineRequests";
import PHCTransfers from "../pages/phc/Transfers";
import PHCPatients from "../pages/phc/Patients";
import PHCReports from "../pages/phc/Reports";
import PHCNotifications from "../pages/phc/Notifications";
import PHCSettings from "../pages/phc/Settings";

// Delivery Partner pages
import DeliveryDashboard from "../pages/delivery/Dashboard";
import AssignedDeliveries from "../pages/delivery/AssignedDeliveries";
import DeliveryDetails from "../pages/delivery/DeliveryDetails";
import DeliveryHistory from "../pages/delivery/DeliveryHistory";
import DeliveryReports from "../pages/delivery/Reports";
import DeliveryNotifications from "../pages/delivery/Notifications";
import DeliverySettings from "../pages/delivery/Settings";

// Doctor pages
import DoctorDashboard from "../pages/doctor/Dashboard";
import DoctorAppointments from "../pages/doctor/Appointments";
import DoctorPatients from "../pages/doctor/Patients";
import DoctorConnectionRequests from "../pages/doctor/ConnectionRequests";
import DoctorPatientDetails from "../pages/doctor/PatientDetails";
import DoctorPrescriptions from "../pages/doctor/Prescriptions";
import DoctorSchedule from "../pages/doctor/Schedule";
import DoctorReports from "../pages/doctor/Reports";
import DoctorNotifications from "../pages/doctor/Notifications";
import DoctorSettings from "../pages/doctor/Settings";

// Admin pages
import AdminDashboard from "../pages/admin/Dashboard";
import AdminUsers from "../pages/admin/Users";
import AdminPharmacies from "../pages/admin/Pharmacies";
import AdminPHCs from "../pages/admin/PHCs";
import AdminInventory from "../pages/admin/Inventory";
import AdminShortages from "../pages/admin/Shortages";
import AdminTransfers from "../pages/admin/Transfers";
import AdminAnalytics from "../pages/admin/Analytics";
import AdminAIInsights from "../pages/admin/AIInsights";
import AdminReports from "../pages/admin/Reports";
import AdminNotifications from "../pages/admin/Notifications";
import AdminSettings from "../pages/admin/Settings";
import AdminAuditLogs from "../pages/admin/AuditLogs";
import AdminChatbotAnalytics from "../pages/admin/ChatbotAnalytics";
import AdminDemandForecast from "../pages/admin/DemandForecast";
import AdminDiseaseTrends from "../pages/admin/DiseaseTrends";
import AdminExpiry from "../pages/admin/Expiry";

const roleRoutesConfig = [
  {
    role: "CITIZEN",
    routes: [
      ["/citizen/dashboard", CitizenDashboard],
      ["/citizen/medicine-search", MedicineSearch],
      ["/citizen/medicine-details/:id", MedicineDetails],
      ["/citizen/medicine-requests", MedicineRequests],
      ["/citizen/recommendations", Recommendations],
      ["/citizen/pharmacies", NearbyPharmacies],
      ["/citizen/prescriptions", Prescriptions],
      ["/citizen/reminders", Reminders],
      ["/citizen/chatbot", Chatbot],
      ["/citizen/find-doctors", FindDoctors],
      ["/citizen/my-doctors", MyDoctors],
      ["/citizen/translation", CitizenTranslation],
      ["/citizen/notifications", CitizenNotifications],
      ["/citizen/profile", Profile],
      ["/citizen/settings", CitizenSettings],
    ],
  },
  {
    role: "PHARMACY",
    routes: [
      ["/pharmacy/dashboard", PharmacyDashboard],
      ["/pharmacy/inventory", PharmacyInventory],
      ["/pharmacy/medicines", PharmacyMedicines],
      ["/pharmacy/batches", PharmacyBatches],
      ["/pharmacy/expiry", PharmacyExpiry],
      ["/pharmacy/recommendations", PharmacyRecommendations],
      ["/pharmacy/transfers", PharmacyTransfers],
      ["/pharmacy/transfer-requests", PharmacyTransferRequests],
      ["/pharmacy/reports", PharmacyReports],
      ["/pharmacy/notifications", PharmacyNotifications],
      ["/pharmacy/profile", Profile],
      ["/pharmacy/settings", PharmacySettings],
    ],
  },
  {
    role: "PHC",
    routes: [
      ["/phc/dashboard", PHCDashboard],
      ["/phc/inventory", PHCInventory],
      ["/phc/medicine-requests", PHCMedicineRequests],
      ["/phc/transfers", PHCTransfers],
      ["/phc/patients", PHCPatients],
      ["/phc/reports", PHCReports],
      ["/phc/notifications", PHCNotifications],
      ["/phc/profile", Profile],
      ["/phc/settings", PHCSettings],
    ],
  },
  {
    role: "DELIVERY",
    routes: [
      ["/delivery/dashboard", DeliveryDashboard],
      ["/delivery/assigned-deliveries", AssignedDeliveries],
      ["/delivery/delivery-details", DeliveryDetails],
      ["/delivery/delivery-history", DeliveryHistory],
      ["/delivery/reports", DeliveryReports],
      ["/delivery/notifications", DeliveryNotifications],
      ["/delivery/profile", Profile],
      ["/delivery/settings", DeliverySettings],
    ],
  },
  {
    role: "DOCTOR",
    routes: [
      ["/doctor/dashboard", DoctorDashboard],
      ["/doctor/appointments", DoctorAppointments],
      ["/doctor/my-patients", DoctorPatients],
      ["/doctor/connection-requests", DoctorConnectionRequests],
      ["/doctor/patient-details", DoctorPatientDetails],
      ["/doctor/prescriptions", DoctorPrescriptions],
      ["/doctor/schedule", DoctorSchedule],
      ["/doctor/reports", DoctorReports],
      ["/doctor/notifications", DoctorNotifications],
      ["/doctor/profile", Profile],
      ["/doctor/settings", DoctorSettings],
    ],
  },
  {
    role: "ADMIN",
    routes: [
      ["/admin/dashboard", AdminDashboard],
      ["/admin/users", AdminUsers],
      ["/admin/pharmacies", AdminPharmacies],
      ["/admin/phcs", AdminPHCs],
      ["/admin/inventory", AdminInventory],
      ["/admin/shortages", AdminShortages],
      ["/admin/transfers", AdminTransfers],
      ["/admin/analytics", AdminAnalytics],
      ["/admin/ai-insights", AdminAIInsights],
      ["/admin/demand-forecast", AdminDemandForecast],
      ["/admin/disease-trends", AdminDiseaseTrends],
      ["/admin/chatbot-analytics", AdminChatbotAnalytics],
      ["/admin/expiry", AdminExpiry],
      ["/admin/audit-logs", AdminAuditLogs],
      ["/admin/reports", AdminReports],
      ["/admin/notifications", AdminNotifications],
      ["/admin/profile", Profile],
      ["/admin/settings", AdminSettings],
    ],
  },
];

function AppRoutes() {
  return (
    <Routes>
      {/* Public pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<Privacy />} />
      </Route>

      {/* Authentication pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />

      {/* Role-based protected pages */}
      {roleRoutesConfig.map((section) => (
        <Route
          key={section.role}
          element={<ProtectedRoute allowedRoles={[section.role]} />}
        >
          {section.routes.map(([path, PageComponent]) => (
            <Route
              key={path}
              path={path}
              element={
                <DashboardLayout>
                  <PageComponent />
                </DashboardLayout>
              }
            />
          ))}
        </Route>
      ))}

      {/* Redirects & error pages */}
      <Route path="/dashboard" element={<Navigate to="/" replace />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
