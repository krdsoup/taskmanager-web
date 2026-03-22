import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { post, get, setAuthExpiredHandler } from '../api/request';

const AuthContext = createContext(null);

const TOKEN_KEY = 'tm_access_token';
const REFRESH_KEY = 'tm_refresh_token';
const USER_ID_KEY = 'tm_user_id';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearAuth = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(USER_ID_KEY);
    setUser(null);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
  }, [clearAuth]);

  useEffect(() => {
    setAuthExpiredHandler(() => {
      clearAuth();
    });
  }, [clearAuth]);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }

    get('/auth/me')
      .then((data) => {
        if (data?.userId) {
          setUser(data);
        } else {
          clearAuth();
        }
      })
      .catch(() => {
        clearAuth();
      })
      .finally(() => {
        setLoading(false);
      });
  }, [clearAuth]);

  const login = useCallback(async (loginId, password) => {
    const data = await post('/auth/login', { loginId, password });
    const result = data;
    if (result?.accessToken) {
      localStorage.setItem(TOKEN_KEY, result.accessToken);
      if (result.refreshToken) {
        localStorage.setItem(REFRESH_KEY, result.refreshToken);
      }
      if (result.userId) {
        localStorage.setItem(USER_ID_KEY, result.userId);
      }
      const userData = {
        userId: result.userId,
        loginId: result.loginId,
        userName: result.userName,
        email: result.email,
      };
      setUser(userData);
      return userData;
    }
    throw new Error('Invalid response from server');
  }, []);

  const register = useCallback(async (formData) => {
    const data = await post('/auth/register', formData);
    return data;
  }, []);

  const value = {
    user,
    loading,
    login,
    logout,
    register,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
