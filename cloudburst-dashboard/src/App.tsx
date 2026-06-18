
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layouts
import { AppLayout, DashboardLayout } from './components/layout/Layout';

// Pages
import { Landing } from './pages/Landing';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';

import { DashboardHome } from './pages/dashboard/DashboardHome';
import { ClimateMonitoring } from './pages/dashboard/ClimateMonitoring';
import { RainfallPrediction } from './pages/dashboard/RainfallPrediction';
import { ThunderstormPrediction } from './pages/dashboard/ThunderstormPrediction';
import { AlertSystem } from './pages/dashboard/AlertSystem';
import { TipsPrecautions } from './pages/dashboard/TipsPrecautions';
import { AlarmSystem } from './pages/dashboard/AlarmSystem';
import { LocationMonitoring } from './pages/dashboard/LocationMonitoring';
import { UserProfile } from './pages/dashboard/UserProfile';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route element={<AppLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* Protected Dashboard Routes */}
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardHome />} />
              <Route path="/climate" element={<ClimateMonitoring />} />
              <Route path="/rainfall" element={<RainfallPrediction />} />
              <Route path="/thunderstorm" element={<ThunderstormPrediction />} />
              <Route path="/alerts" element={<AlertSystem />} />
              <Route path="/tips" element={<TipsPrecautions />} />
              <Route path="/alarm" element={<AlarmSystem />} />
              <Route path="/location" element={<LocationMonitoring />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        <ToastContainer position="bottom-right" theme="colored" />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
