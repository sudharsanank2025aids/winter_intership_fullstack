import { useCallback, useEffect, useMemo, useState } from 'react';
import AuthContext from './authContext.js';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');
  const [sessionError, setSessionError] = useState('');

  useEffect(() => {
    let active = true;

    const loadSession = async () => {
      try {
        const response = await fetch('/api/auth/me', { credentials: 'same-origin' });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || 'Unable to verify your session.');
        }

        if (active) {
          setUser(result.user || null);
          setStatus(result.user ? 'authenticated' : 'guest');
        }
      } catch (error) {
        if (active) {
          setSessionError(error instanceof Error ? error.message : 'Unable to verify your session.');
          setStatus('error');
        }
      }
    };

    loadSession();
    return () => {
      active = false;
    };
  }, []);

  const logout = useCallback(async () => {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'same-origin',
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Unable to log out.');
    }

    setUser(null);
    setStatus('guest');
  }, []);

  const setAuthenticatedUser = useCallback((authenticatedUser) => {
    setUser(authenticatedUser);
    setSessionError('');
    setStatus('authenticated');
  }, []);

  const value = useMemo(
    () => ({ user, status, sessionError, setAuthenticatedUser, logout }),
    [user, status, sessionError, setAuthenticatedUser, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
