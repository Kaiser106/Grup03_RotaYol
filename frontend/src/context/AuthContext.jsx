import React, { createContext, useContext, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('rotayol_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const saveSession = (data) => {
    localStorage.setItem('rotayol_token', data.token);
    const userInfo = {
      fullName: data.fullName,
      email: data.email,
      role: data.role
    };
    localStorage.setItem('rotayol_user', JSON.stringify(userInfo));
    setUser(userInfo);
  };

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    saveSession(res.data);
    return res.data;
  };

  const register = async (fullName, email, password) => {
    const res = await api.post('/auth/register', { fullName, email, password });
    saveSession(res.data);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('rotayol_token');
    localStorage.removeItem('rotayol_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin: user?.role === 'Admin' }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
