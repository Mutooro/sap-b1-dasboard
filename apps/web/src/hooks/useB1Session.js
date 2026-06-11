import { useState, useEffect } from 'react';

/**
 * Manage B1 session / JWT token
 */
export function useB1Session() {
  const [token, setToken] = useState(() => localStorage.getItem('b1_token'));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('b1_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (newToken, userData) => {
    localStorage.setItem('b1_token', newToken);
    localStorage.setItem('b1_user', JSON.stringify(userData));
    setToken(newToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('b1_token');
    localStorage.removeItem('b1_user');
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = !!token;

  return { token, user, isAuthenticated, login, logout };
}
