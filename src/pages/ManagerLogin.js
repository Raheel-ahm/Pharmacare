import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ManagerLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userData = await login(email, password);

      // Strict role check for manager portal
      if (userData.role !== 'manager' && userData.role !== 'admin') {
        logout(); // Discard token and user state immediately
        setError('Access Denied: This portal is restricted to Pharmacy Managers only.');
        return;
      }

      navigate('/manager');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page manager-portal-theme">
      {/* Animated background elements */}
      <div className="auth-bg-shapes">
        <div className="shape shape-1" style={{ background: 'rgba(0, 128, 128, 0.15)' }}></div>
        <div className="shape shape-2" style={{ background: 'rgba(0, 102, 102, 0.1)' }}></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>

      <div className="auth-container">
        {/* Left side - branding */}
        <div className="auth-branding" style={{ background: 'linear-gradient(135deg, #004d4d 0%, #008080 100%)' }}>
          <div className="auth-branding-content">
            <div className="auth-logo-wrapper">
              <div className="auth-logo-icon bg-transparent">
                <img src="/assets/icons/shield.svg" alt="Logo" width="40" height="40" style={{ filter: 'invert(100%)' }} />
              </div>
              <span className="auth-logo-text">Operations</span>
            </div>

            <h1 className="auth-branding-title">Manager Portal</h1>
            <p className="auth-branding-desc">
              Authorized access only. Log in here to manage the inventory catalog, handle restock controls, and track incoming customer orders.
            </p>

            <div className="auth-features">
              <div className="auth-feature-item">
                <div className="auth-feature-icon fs-3">
                  <img src="/assets/icons/box.svg" alt="Inventory" width="24" height="24" style={{ filter: 'invert(100%)' }} />
                </div>
                <div>
                  <strong>Catalog Management</strong>
                  <p>Add, edit, restock, or remove pharmacy products</p>
                </div>
              </div>
              <div className="auth-feature-item">
                <div className="auth-feature-icon fs-3">
                  <img src="/assets/icons/activity.svg" alt="Orders" width="24" height="24" style={{ filter: 'invert(100%)' }} />
                </div>
                <div>
                  <strong>Order Tracking</strong>
                  <p>Process customer checkouts and update logistics</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - form */}
        <div className="auth-form-section">
          <div className="auth-form-wrapper">
            <div className="auth-form-header">
              <h2>Manager Sign In</h2>
              <p>Enter administrative credentials to proceed</p>
            </div>

            {error && (
              <div className="auth-alert auth-alert-error d-flex align-items-center gap-2">
                <img src="/assets/icons/x-circle.svg" alt="Error" width="16" height="16" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} id="manager-login-form">
              <div className="auth-input-group">
                <label htmlFor="login-email">Manager Email</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon d-flex align-items-center ms-2" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}>
                    <img src="/assets/icons/mail.svg" alt="Email" width="18" height="18" style={{ filter: 'invert(60%)' }} />
                  </span>
                  <input
                    type="email"
                    id="login-email"
                    className="form-control ps-5 py-2"
                    placeholder="enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group mt-3">
                <label htmlFor="login-password">Password</label>
                <div className="auth-input-wrapper position-relative">
                  <span className="auth-input-icon d-flex align-items-center ms-2" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                    <img src="/assets/icons/lock.svg" alt="Lock" width="18" height="18" style={{ filter: 'invert(60%)' }} />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="login-password"
                    className="form-control ps-5 pe-5 py-2"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    className="auth-toggle-password border-0 bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)' }}
                  >
                    {showPassword ? (
                      <img src="/assets/icons/eye-off.svg" alt="Hide" width="18" height="18" style={{ filter: 'invert(50%)' }} />
                    ) : (
                      <img src="/assets/icons/eye.svg" alt="Show" width="18" height="18" style={{ filter: 'invert(50%)' }} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn w-100 mt-4 d-flex justify-content-center align-items-center gap-2"
                id="manager-login-submit"
                disabled={loading}
                style={{ background: '#008080' }}
              >
                {loading ? (
                  <span className="auth-spinner spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <>
                    Access Operations Dashboard
                    <img src="/assets/icons/chevron-left.svg" alt="Arrow" width="18" height="18" style={{ filter: 'invert(100%)', transform: 'rotate(180deg)' }} />
                  </>
                )}
              </button>
            </form>

            <div className="auth-divider my-4 d-flex align-items-center">
              <span className="border-top flex-grow-1"></span>
              <span className="mx-3 text-muted">or</span>
              <span className="border-top flex-grow-1"></span>
            </div>

            <p className="auth-switch-text text-center">
              Looking for client shopping?{' '}
              <Link to="/login" className="auth-switch-link text-decoration-none fw-bold" style={{ color: '#008080' }}>Customer Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerLogin;
