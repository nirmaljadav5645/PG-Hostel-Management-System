import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";

import HomePage from "./pages/public/HomePage";
import LoginPage from "./pages/public/LoginPage";
import RegisterPage from "./pages/public/RegisterPage";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageRooms from "./pages/admin/ManageRooms";
import ManageBookings from "./pages/admin/ManageBookings";
import ManageRents from "./pages/admin/ManageRents";
import ManageComplaints from "./pages/admin/ManageComplaints";
import ManageNotices from "./pages/admin/ManageNotices";

import StudentDashboard from "./pages/student/StudentDashboard";
import BrowseRooms from "./pages/student/BrowseRooms";
import MyBookings from "./pages/student/MyBookings";
import MyRents from "./pages/student/MyRents";
import MyComplaints from "./pages/student/MyComplaints";
import NoticeBoard from "./pages/student/NoticeBoard";
import ProfilePage from "./pages/student/ProfilePage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/rooms" element={<ProtectedRoute allowedRoles={["ADMIN"]}><ManageRooms /></ProtectedRoute>} />
          <Route path="/admin/bookings" element={<ProtectedRoute allowedRoles={["ADMIN"]}><ManageBookings /></ProtectedRoute>} />
          <Route path="/admin/rents" element={<ProtectedRoute allowedRoles={["ADMIN"]}><ManageRents /></ProtectedRoute>} />
          <Route path="/admin/complaints" element={<ProtectedRoute allowedRoles={["ADMIN"]}><ManageComplaints /></ProtectedRoute>} />
          <Route path="/admin/notices" element={<ProtectedRoute allowedRoles={["ADMIN"]}><ManageNotices /></ProtectedRoute>} />

          <Route path="/student/dashboard" element={<ProtectedRoute allowedRoles={["STUDENT"]}><StudentDashboard /></ProtectedRoute>} />
          <Route path="/student/rooms" element={<ProtectedRoute allowedRoles={["STUDENT"]}><BrowseRooms /></ProtectedRoute>} />
          <Route path="/student/bookings" element={<ProtectedRoute allowedRoles={["STUDENT"]}><MyBookings /></ProtectedRoute>} />
          <Route path="/student/rents" element={<ProtectedRoute allowedRoles={["STUDENT"]}><MyRents /></ProtectedRoute>} />
          <Route path="/student/complaints" element={<ProtectedRoute allowedRoles={["STUDENT"]}><MyComplaints /></ProtectedRoute>} />
          <Route path="/student/notices" element={<ProtectedRoute allowedRoles={["STUDENT"]}><NoticeBoard /></ProtectedRoute>} />
          <Route path="/student/profile" element={<ProtectedRoute allowedRoles={["STUDENT"]}><ProfilePage /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
