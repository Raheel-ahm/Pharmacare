import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'user',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const userData = await register(
        formData.name,
        formData.email,
        formData.password,
        formData.phone,
        formData.role
      );

      if (userData.role === 'manager' || userData.role === 'admin') {
        navigate('/manager');
      } else {
        navigate('/home');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Animated background */}
      <div className="auth-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>

      <div className="auth-container">
        {/* Left side - branding */}
        <div className="auth-branding">
          <div className="auth-branding-content">
            <div className="auth-logo-wrapper">
              <div className="auth-logo-icon bg-transparent">
                <img src="/assets/icons/pill.svg" alt="Logo" width="40" height="40" style={{ filter: 'invert(100%)' }} />
              </div>
              <span className="auth-logo-text">PharmaCare</span>
            </div>
            
            <h1 className="auth-branding-title">Join PharmaCare</h1>
            <p className="auth-branding-desc">
              Create your account and start your healthcare journey. Explore our wide 
              catalog of medicines and health essentials.
            </p>

            <div className="auth-features">
              <div className="auth-feature-item">
                <div className="auth-feature-icon fs-3">
                  <img src="/assets/icons/user.svg" alt="User" width="24" height="24" style={{ filter: 'invert(100%)' }} />
                </div>
                <div>
                  <strong>User Account</strong>
                  <p>Browse and buy medicines online</p>
                </div>
              </div>
              <div className="auth-feature-item">
                <div className="auth-feature-icon fs-3">
                  <img src="/assets/icons/shopping-cart.svg" alt="Cart" width="24" height="24" style={{ filter: 'invert(100%)' }} />
                </div>
                <div>
                  <strong>Express Delivery</strong>
                  <p>Get medications delivered straight to your door</p>
                </div>
              </div>
              <div className="auth-feature-item">
                <div className="auth-feature-icon fs-3">
                  <img src="/assets/icons/shield.svg" alt="Shield" width="24" height="24" style={{ filter: 'invert(100%)' }} />
                </div>
                <div>
                  <strong>Secure & Private</strong>
                  <p>Your health data is encrypted and protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - form */}
        <div className="auth-form-section">
          <div className="auth-form-wrapper">
            <div className="auth-form-header">
              <h2>Create Account</h2>
              <p>Fill in the details below to get started</p>
            </div>

            {error && (
              <div className="auth-alert auth-alert-error d-flex align-items-center gap-2">
                <img src="/assets/icons/x-circle.svg" alt="Error" width="16" height="16" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} id="register-form">

              <div className="auth-form-grid">
                <div className="auth-input-group">
                  <label htmlFor="register-name">Full Name</label>
                  <div className="auth-input-wrapper position-relative">
                    <span className="auth-input-icon d-flex align-items-center ms-2" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                      <img src="/assets/icons/user.svg" alt="User" width="18" height="18" style={{ filter: 'invert(60%)' }} />
                    </span>
                    <input
                      type="text"
                      id="register-name"
                      name="name"
                      className="form-control ps-5 py-2"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="auth-input-group">
                  <label htmlFor="register-phone">Phone Number</label>
                  <div className="auth-input-wrapper position-relative">
                    <span className="auth-input-icon d-flex align-items-center ms-2" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                      <img src="/assets/icons/phone.svg" alt="Phone" width="18" height="18" style={{ filter: 'invert(60%)' }} />
                    </span>
                    <input
                      type="tel"
                      id="register-phone"
                      name="phone"
                      className="form-control ps-5 py-2"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className="auth-input-group mt-3">
                <label htmlFor="register-email">Email Address</label>
                <div className="auth-input-wrapper position-relative">
                  <span className="auth-input-icon d-flex align-items-center ms-2" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                    <img src="/assets/icons/mail.svg" alt="Mail" width="18" height="18" style={{ filter: 'invert(60%)' }} />
                  </span>
                  <input
                    type="email"
                    id="register-email"
                    name="email"
                    className="form-control ps-5 py-2"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-form-grid mt-1">
                <div className="auth-input-group">
                  <label htmlFor="register-password">Password</label>
                  <div className="auth-input-wrapper position-relative">
                    <span className="auth-input-icon d-flex align-items-center ms-2" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                      <img src="/assets/icons/lock.svg" alt="Lock" width="18" height="18" style={{ filter: 'invert(60%)' }} />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="register-password"
                      name="password"
                      className="form-control ps-5 pe-4 py-2"
                      placeholder="Enter secure password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <div className="auth-input-group">
                  <label htmlFor="register-confirm-password">Confirm Password</label>
                  <div className="auth-input-wrapper position-relative">
                    <span className="auth-input-icon d-flex align-items-center ms-2" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                      <img src="/assets/icons/lock.svg" alt="Lock" width="18" height="18" style={{ filter: 'invert(60%)' }} />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="register-confirm-password"
                      name="confirmPassword"
                      className="form-control ps-5 pe-5 py-2"
                      placeholder="Confirm password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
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
              </div>

              <button
                type="submit"
                className="auth-submit-btn w-100 mt-4 d-flex justify-content-center align-items-center gap-2"
                id="register-submit"
                disabled={loading}
              >
                {loading ? (
                  <span className="auth-spinner spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <>
                    Create Account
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
              Already have an account?{' '}
              <Link to="/login" className="auth-switch-link text-decoration-none fw-bold">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
