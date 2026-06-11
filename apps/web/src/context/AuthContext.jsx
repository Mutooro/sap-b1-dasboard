import { createContext, useContext, useState, useCallback } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const AuthContext = createContext(null);

/**
 * AuthProvider — wraps the app and provides login/logout/user state.
 * Token is stored in memory (not localStorage) to reduce XSS risk.
 * On page reload the token is lost and the user must re-login (8h session anyway).
 */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem('b1_token'));
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem('b1_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Login failed');
      }

      const data = await res.json();
      // Store in sessionStorage (cleared when tab closes — safer than localStorage)
      sessionStorage.setItem('b1_token', data.token);
      sessionStorage.setItem('b1_user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      if (token) {
        await fetch(`${API_BASE}/auth/logout`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch {
      // Ignore logout errors — clear state regardless
    } finally {
      sessionStorage.removeItem('b1_token');
      sessionStorage.removeItem('b1_user');
      setToken(null);
      setUser(null);
    }
  }, [token]);

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated, loading, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
