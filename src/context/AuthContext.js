import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API = 'http://localhost:5000/api/auth';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('pharmacare_token'));
  const [loading, setLoading] = useState(true);

  // On mount, if token exists, fetch user profile
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const res = await axios.get(`${API}/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(res.data.data);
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
    const res = await axios.post(`${API}/login`, { email, password });
    const { token: newToken, ...userData } = res.data.data;
    localStorage.setItem('pharmacare_token', newToken);
    setToken(newToken);
    setUser(userData);
    return userData;
  };

  const register = async (name, email, password, phone, role = 'user') => {
    const res = await axios.post(`${API}/register`, { name, email, password, phone, role });
    const { token: newToken, ...userData } = res.data.data;
    localStorage.setItem('pharmacare_token', newToken);
    setToken(newToken);
    setUser(userData);
    return userData;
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
