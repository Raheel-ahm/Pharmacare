import React, { createContext, useContext, useState, useEffect } from 'react';
import API_URL from '../config/api';

const AuthContext = createContext();
const API = `${API_URL}/api/auth`;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('pharmacare_token'));
  const [loading, setLoading] = useState(true);

  // On mount, if token exists, fetch user profile
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const res = await fetch(`${API}/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (!res.ok) {
            throw new Error('Token invalid');
          }
          const data = await res.json();
          setUser(data.data);
        } catch (err) {
          console.error('Token invalid, logging out');
          logout();
        }
      }
      setLoading(false);
    };
    loadUser();
    // eslint-disable-next-line
  }, []);

  const login = async (email, password) => {
    try {
      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      let data;
      try {
        data = await res.json();
      } catch (jsonErr) {
        throw new Error(`Server returned non-JSON response (Status ${res.status}). Please check API URL.`);
      }
      if (!res.ok) {
        const error = new Error(data?.message || 'Login failed');
        error.response = { data };
        throw error;
      }
      const { token: newToken, ...userData } = data.data;
      localStorage.setItem('pharmacare_token', newToken);
      setToken(newToken);
      setUser(userData);
      return userData;
    } catch (err) {
      console.error('Login request failed:', err);
      throw err;
    }
  };

  const register = async (name, email, password, phone, role = 'user') => {
    try {
      const res = await fetch(`${API}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password, phone, role })
      });
      let data;
      try {
        data = await res.json();
      } catch (jsonErr) {
        throw new Error(`Server returned non-JSON response (Status ${res.status}). Please check API URL.`);
      }
      if (!res.ok) {
        const error = new Error(data?.message || 'Registration failed');
        error.response = { data };
        throw error;
      }
      const { token: newToken, ...userData } = data.data;
      localStorage.setItem('pharmacare_token', newToken);
      setToken(newToken);
      setUser(userData);
      return userData;
    } catch (err) {
      console.error('Registration request failed:', err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('pharmacare_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
