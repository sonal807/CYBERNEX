import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from 'react';

import { authService } from '../services/authService';
import { getErrorMessage } from '../services/api';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    // Ensure state updates happen asynchronously.
    await Promise.resolve();

    const token = localStorage.getItem('cybernex_access_token');

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const profile = await authService.me();
      setUser(profile);
    } catch {
      localStorage.removeItem('cybernex_access_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const initialize = async () => {
      await loadUser();

      if (!active) return;
    };

    initialize();

    const handleSessionExpired = () => {
      setUser(null);
      setLoading(false);
    };

    window.addEventListener(
      'cybernex:session-expired',
      handleSessionExpired
    );

    return () => {
      active = false;
      window.removeEventListener(
        'cybernex:session-expired',
        handleSessionExpired
      );
    };
  }, [loadUser]);

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      setUser(response.user);
      return response;
    } catch (error) {
      throw new Error(getErrorMessage(error), {
        cause: error,
      });
    }
  };

  const register = async (details) => {
    try {
      return await authService.register(details);
    } catch (error) {
      throw new Error(getErrorMessage(error), {
        cause: error,
      });
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
    refreshUser: loadUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}