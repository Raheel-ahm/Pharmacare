import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './pages/Home';
import Medicine from './pages/Medicine';
import DoctorAppointment from './pages/DoctorAppointment';
import Appointments from './pages/Appointments'; 
import Cart from './pages/Cart';
import About from './pages/About';
import Checkout from "./pages/Checkout";

import Navbar from './components/Navbar';

// ✅ Import CartContext Provider
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar /> {/* Navbar stays outside Routes */}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/medicine" element={<Medicine />} />
          <Route path="/doctor-appointment" element={<DoctorAppointment />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
