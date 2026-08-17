import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiRequest } from '../api/client';

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  avatarUrl?: string;
  coverUrl?: string;
  bio?: string;
  primaryRole: string;
  secondaryRoles?: string[];
  skills?: string[];
  yearsOfExperience: number;
  languages?: string[];
  genres?: string[];
  country: string;
  state: string;
  city: string;
  basedIn: string;
  availability: string;
  isVerified: boolean;
  verificationBadge?: string;
  experiences?: any[];
  portfolioItems?: any[];
  credits?: any[];
}

export interface User {
  id: string;
  email: string;
  role: string;
  profile?: UserProfile;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: () => {},
  logout: () => {},
  refreshUser: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    const token = localStorage.getItem('cinehub_token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await apiRequest('/auth/me');
      if (res.success && res.user) {
        setUser(res.user);
      } else {
        localStorage.removeItem('cinehub_token');
        setUser(null);
      }
    } catch {
      localStorage.removeItem('cinehub_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = (token: string, userData: User) => {
    localStorage.setItem('cinehub_token', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('cinehub_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
