import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import ArtisanDashboard from "./pages/ArtisanDashboard";
import Services from "./pages/Services";
import Artisans from "./pages/Artisans";
import Jobs from "./pages/Jobs";
import BookingDetails from "./pages/BookingDetails";
import Profile from "./pages/Profile";
import ProtectedRoute, { PublicOnlyRoute } from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
      <Route path="/customer" element={<ProtectedRoute role="customer"><CustomerDashboard /></ProtectedRoute>} />
      <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
      <Route path="/artisan" element={<ProtectedRoute role="artisan"><ArtisanDashboard /></ProtectedRoute>} />
      <Route path="/artisans" element={<ProtectedRoute><Artisans /></ProtectedRoute>} />
      <Route path="/bookings" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
      <Route path="/bookings/:bookingId" element={<ProtectedRoute><BookingDetails /></ProtectedRoute>} />
      <Route path="/my-bookings" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
      <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
      <Route path="/jobs/:bookingId" element={<ProtectedRoute><BookingDetails /></ProtectedRoute>} />
      <Route path="/my-jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;
