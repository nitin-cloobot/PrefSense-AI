/**
 * Authentication related types for PrefSense AI
 */

export interface User {
  id: number;
  email: string;
  gemini_api_key?: string;
  pref_summary?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (credentials: SignupCredentials) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => Promise<void>;
  setApiKey: (apiKey: string) => Promise<void>;
  clearError: () => void;
}
