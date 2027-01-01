import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, ask the server whether this browser is already logged in
  useEffect(() => {
    api('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function send(path, method, body) {
    const data = await api(path, { method, body });
    setUser(data?.user ?? null);
  }

  const value = {
    user,
    loading,
    signup: (details) => send('/auth/signup', 'POST', details),
    login: (details) => send('/auth/login', 'POST', details),
    logout: () => api('/auth/logout', { method: 'POST' }),
    updateProfile: (details) => send('/auth/me', 'PATCH', details),
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  return useContext(AuthContext);
}