'use client';

import { createContext, useContext, useState, useMemo, useEffect, useCallback } from 'react';
import axios from 'axios';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const api = useMemo(() => {
    const instance = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    });

    instance.interceptors.request.use((config) => {
      if (typeof window !== 'undefined') {
        const currentToken = localStorage.getItem('token');
        if (currentToken) {
          config.headers.Authorization = `Bearer ${currentToken}`;
        }
      }
      return config;
    });

    return instance;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);

    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.location.href = '/';
    }
  }, []);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');

    if (!storedToken) {
      setLoadingAuth(false);
      return;
    }


    setToken(storedToken);

    async function validateStoredToken() {
      try {
        await api.get('/users/profile');
      } catch (error) {
        console.warn('Sessão expirada ou token inválido.');
        logout();
      } finally {
        setLoadingAuth(false);
      }
    }

    validateStoredToken();
  }, [api, logout]);

  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  return (
    <AuthContext.Provider value={{ api, token, login, logout, isAuthenticated: !!token, loadingAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);