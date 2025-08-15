import React, { createContext, useState, useEffect, useContext } from 'react';
import { api, setAccessToken } from '../lib/api';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Try to refresh on mount to restore session
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await api.post('/auth/refresh');
        setAccessToken(data.accessToken);
        setUser(data.user);
      } catch (e) {
        setUser(null);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  const login = async ({ emailOrUsername, password }) => {
    const { data } = await api.post('/auth/login', { emailOrUsername, password });
    setAccessToken(data.accessToken);
    setUser(data.user);
    return data;
  };

  const register = async ({ email, username, password }) => {
    const { data } = await api.post('/auth/register', { email, username, password });
    setAccessToken(data.accessToken);
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // ignore
    }
    setAccessToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};