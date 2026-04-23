import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 sticky-top shadow">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center fw-bold" to="/">
          <i className="bi bi-capsule-pill fs-2 me-2" style={{ color: '#348e9e' }}></i>
          <span style={{ color: '#2c3e50' }}>Pharma<span style={{ color: '#348e9e' }}>Care</span></span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-bold small">
            <li className="nav-item"><Link className="nav-link px-3 text-primary" to="/Home">Home</Link></li>
            <li className="nav-item"><Link className="nav-link px-3" to="/Medicine">Medicines</Link></li>
            <li className="nav-item"><Link className="nav-link px-3" to="/doctor-appointment">Doctor Appointment</Link></li>
            <li className="nav-item"><Link className="nav-link px-3" to="/appointments">Appointment </Link></li>
            <li className="nav-item"><Link className="nav-link px-3" to="/cart">Cart</Link></li>
            <li className="nav-item"><Link className="nav-link px-3" to="/About">About Us</Link></li>
          </ul>
          
          <div className="d-flex align-items-center gap-3">
            
            <Link 
              to="/Medicine" 
              className="btn rounded-pill px-4 shadow-sm"
              style={{
                backgroundColor: '#ffebee',
                color: '#35dcc0ff',
                fontWeight: '600',
                border: '2px solid #ffcdd2',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#35dcc0ff';
                e.currentTarget.style.color = '#ffffffff';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(220, 53, 69, 0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#ffebee';
                e.currentTarget.style.color = '#000000ff';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
              }}
            >
              <i className="bi bi-person-circle me-2"></i>
              Shop now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
