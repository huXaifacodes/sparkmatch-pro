import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { UserProfile } from '@/types';

interface AuthUser {
  email: string;
  name: string;
}

interface AuthContextType {
  user: AuthUser | null;
  profile: UserProfile | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  saveProfile: (profile: UserProfile) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('spark_user');
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      const p = localStorage.getItem(`spark_profile_${u.email}`);
      if (p) setProfile(JSON.parse(p));
    }
  }, []);

  const signup = useCallback((name: string, email: string, password: string) => {
    const existing = localStorage.getItem(`spark_cred_${email}`);
    if (existing) return false;
    localStorage.setItem(`spark_cred_${email}`, JSON.stringify({ name, email, password }));
    const u = { name, email };
    localStorage.setItem('spark_user', JSON.stringify(u));
    setUser(u);
    return true;
  }, []);

  const login = useCallback((email: string, password: string) => {
    const stored = localStorage.getItem(`spark_cred_${email}`);
    if (!stored) return false;
    const cred = JSON.parse(stored);
    if (cred.password !== password) return false;
    const u = { name: cred.name, email };
    localStorage.setItem('spark_user', JSON.stringify(u));
    setUser(u);
    const p = localStorage.getItem(`spark_profile_${email}`);
    if (p) setProfile(JSON.parse(p));
    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('spark_user');
    setUser(null);
    setProfile(null);
  }, []);

  const saveProfile = useCallback((p: UserProfile) => {
    if (!user) return;
    localStorage.setItem(`spark_profile_${user.email}`, JSON.stringify(p));
    setProfile(p);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, profile, login, signup, logout, saveProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
