import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, getToken, setToken } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));

  // Ao abrir o site, se tiver token salvo, busca quem é o usuário
  useEffect(() => {
    if (!getToken()) return;
    api('/auth/me')
      .then(setUser)
      .catch(() => setToken(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const onLogout = () => setUser(null);
    window.addEventListener('baldup:logout', onLogout);
    return () => window.removeEventListener('baldup:logout', onLogout);
  }, []);

  const signIn = useCallback(async (path, body) => {
    const { user, token } = await api(path, { method: 'POST', body });
    setToken(token);
    setUser(user);
    return user;
  }, []);

  const value = {
    user,
    loading,
    isAdmin: user?.role === 'admin',
    login: (email, password) => signIn('/auth/login', { email, password }),
    register: (name, email, password) => signIn('/auth/register', { name, email, password }),
    logout: () => { setToken(null); setUser(null); },
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
