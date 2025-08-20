import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { adminApi, setAuthToken } from '../services/api';

const AuthContext = createContext({
  isAuthenticated: false,
  user: null,
  loading: true,
  login: async () => {},
  logout: () => {},
  error: null,
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Check for existing token on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        if (token) {
          setAuthToken(token);
          // Here you would typically validate the token with the server
          // For now, we'll just assume it's valid
          setIsAuthenticated(true);
          // You might want to fetch the user profile here
          // const userData = await adminApi.getProfile();
          // setUser(userData);
        }
      } catch (err) {
        console.error('Auth check failed', err);
        localStorage.removeItem('adminToken');
        setAuthToken(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login function
  const login = useCallback(async (credentials) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await adminApi.login(credentials);
      
      // Store the token
      localStorage.setItem('adminToken', response.token);
      setAuthToken(response.token);
      
      // Update state
      setUser(response.user);
      setIsAuthenticated(true);
      
      // Redirect to the dashboard or the originally requested page
      const from = location.state?.from?.pathname || '/admin/dashboard';
      navigate(from, { replace: true });
      
      return { success: true };
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [navigate, location]);

  // Logout function
  const logout = useCallback(() => {
    // Clear token from storage
    localStorage.removeItem('adminToken');
    setAuthToken(null);
    
    // Reset state
    setUser(null);
    setIsAuthenticated(false);
    
    // Redirect to login
    navigate('/admin/login');
  }, [navigate]);

  // Context value
  const contextValue = {
    isAuthenticated,
    user,
    loading,
    error,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
