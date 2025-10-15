/**
 * Authentication context provider for PrefSense AI
 */
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';
import { 
  AuthContextType, 
  User, 
  LoginCredentials, 
  SignupCredentials 
} from '../types/auth';
import { get, post, put } from '../services/api';
import { TokenResponse, ApiKeyRequest } from '../types/api';

// Create context with default values
const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
  loading: true,
  error: null,
  login: async () => {},
  signup: async () => {},
  logout: () => {},
  updateUser: async () => {},
  setApiKey: async () => {},
  clearError: () => {},
});

// Provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check for existing token on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Decode token to get user ID
          const decoded: any = jwtDecode(token);
          
          // Fetch user data
          const userData = await getUserData(decoded.sub);
          setUser(userData);
          setIsAuthenticated(true);
        } catch (err) {
          console.error('Auth token invalid:', err);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Get user data from API
  const getUserData = async (userId: number): Promise<User> => {
    try {
      return await get<User>(`/users/${userId}`);
    } catch (err) {
      throw new Error('Failed to fetch user data');
    }
  };

  // Login user
  const login = async (credentials: LoginCredentials) => {
    try {
      setLoading(true);
      setError(null);
      
      // Get token from API (using form data for OAuth2PasswordRequestForm)
      const formData = new URLSearchParams();
      formData.append('username', credentials.email);
      formData.append('password', credentials.password);
      
      const tokenData = await post<TokenResponse>('/auth/token', formData);
      
      // Store token
      localStorage.setItem('token', tokenData.access_token);
      
      // Decode token to get user ID
      const decoded: any = jwtDecode(tokenData.access_token);
      
      // Fetch user data
      const userData = await getUserData(decoded.sub);
      
      setUser(userData);
      setIsAuthenticated(true);
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Login failed. Please check your credentials.';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Signup user
  const signup = async (credentials: SignupCredentials) => {
    try {
      setLoading(true);
      setError(null);
      
      // Validate passwords match
      if (credentials.password !== credentials.confirmPassword) {
        setError('Passwords do not match');
        throw new Error('Passwords do not match');
      }
      
      // Register user
      await post('/auth/register', {
        email: credentials.email,
        password: credentials.password,
      });
      
      // Login after successful registration
      await login({
        email: credentials.email,
        password: credentials.password,
      });
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Registration failed. Please try again.';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
  };

  // Update user data
  const updateUser = async (userData: Partial<User>) => {
    try {
      setLoading(true);
      setError(null);
      
      if (!user) {
        throw new Error('No user logged in');
      }
      
      // Update user data
      const updatedUser = await put<User>(`/users/${user.id}`, userData);
      setUser(updatedUser);
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to update user data';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Set Gemini API key
  const setApiKey = async (apiKey: string) => {
    try {
      setLoading(true);
      setError(null);
      
      if (!user) {
        throw new Error('No user logged in');
      }
      
      // Set API key
      const request: ApiKeyRequest = { gemini_api_key: apiKey };
      await put(`/users/${user.id}/api-key`, request);
      
      // Update user data
      setUser(prev => prev ? { ...prev, gemini_api_key: apiKey } : null);
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to set API key';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Clear error
  const clearError = () => {
    setError(null);
  };

  // Context value
  const value: AuthContextType = {
    isAuthenticated,
    user,
    loading,
    error,
    login,
    signup,
    logout,
    updateUser,
    setApiKey,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => useContext(AuthContext);
