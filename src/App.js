import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import './auth.css';
import './manager.css';

import Home from './pages/Home';
import Medicine from './pages/Medicine';
import DoctorAppointment from './pages/DoctorAppointment';
import Appointments from './pages/Appointments'; 
import Cart from './pages/Cart';
import About from './pages/About';
import Checkout from "./pages/Checkout";
import Login from './pages/Login';
import Register from './pages/Register';
import ManagerDashboard from './pages/ManagerDashboard';

import Navbar from './components/Navbar';

// ✅ Import Context Providers
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Protected route for manager pages
const ManagerRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="mgr-loading"><div className="mgr-loading-spinner"></div></div>;
  if (!user || (user.role !== 'manager' && user.role !== 'admin')) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Protected route for user pages
const UserRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="mgr-loading"><div className="mgr-loading-spinner"></div></div>;
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return (
    <>
      <Navbar />
      {children}
    </>
  );
};

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="mgr-loading"><div className="mgr-loading-spinner"></div></div>;
  }

  return (
    <Routes>
      {/* Default route: go to login if not logged in, otherwise route based on role */}
      <Route path="/" element={!user ? <Navigate to="/login" replace /> : (user.role === 'manager' || user.role === 'admin' ? <Navigate to="/manager" replace /> : <Navigate to="/home" replace />)} />

      {/* Auth pages — no navbar */}
      <Route path="/login" element={user ? (user.role === 'manager' || user.role === 'admin' ? <Navigate to="/manager" replace /> : <Navigate to="/home" replace />) : <Login />} />
      <Route path="/register" element={user ? (user.role === 'manager' || user.role === 'admin' ? <Navigate to="/manager" replace /> : <Navigate to="/home" replace />) : <Register />} />

      {/* Manager dashboard — no navbar */}
      <Route path="/manager" element={<ManagerRoute><ManagerDashboard /></ManagerRoute>} />

      {/* User pages — with navbar */}
      <Route path="/home" element={<UserRoute><Home /></UserRoute>} />
      <Route path="/medicine" element={<UserRoute><Medicine /></UserRoute>} />
      <Route path="/doctor-appointment" element={<UserRoute><DoctorAppointment /></UserRoute>} />
      <Route path="/appointments" element={<UserRoute><Appointments /></UserRoute>} />
      <Route path="/cart" element={<UserRoute><Cart /></UserRoute>} />
      <Route path="/about" element={<UserRoute><About /></UserRoute>} />
      <Route path="/checkout" element={<UserRoute><Checkout /></UserRoute>} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppRoutes />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
