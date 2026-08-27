'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole, User } from '@/types';
import { mockUsers } from './mock-db';

interface RoleContextType {
  isAuthenticated: boolean;
  currentUser: User | null;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  login: (user: User) => void;
  logout: () => void;
}

const RoleContext = createContext<RoleContextType>({
  isAuthenticated: false,
  currentUser: null,
  currentRole: 'ADMIN',
  setCurrentRole: () => {},
  login: () => {},
  logout: () => {},
});

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRole, setRoleState] = useState<UserRole>('ADMIN');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUserStr = localStorage.getItem('nexstaff_logged_user');
      if (savedUserStr) {
        try {
          const user = JSON.parse(savedUserStr);
          setCurrentUser(user);
          setRoleState(user.role || 'ADMIN');
          setIsAuthenticated(true);
        } catch (e) {
          localStorage.removeItem('nexstaff_logged_user');
        }
      }
    }
    setLoading(false);
  }, []);

  const login = (user: User) => {
    setCurrentUser(user);
    setRoleState(user.role);
    setIsAuthenticated(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nexstaff_logged_user', JSON.stringify(user));
      localStorage.setItem('nexstaff_active_role', user.role);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('nexstaff_logged_user');
      localStorage.removeItem('nexstaff_active_role');
    }
  };

  const setCurrentRole = (role: UserRole) => {
    setRoleState(role);
    if (currentUser) {
      const updated = { ...currentUser, role };
      setCurrentUser(updated);
      if (typeof window !== 'undefined') {
        localStorage.setItem('nexstaff_logged_user', JSON.stringify(updated));
        localStorage.setItem('nexstaff_active_role', role);
      }
    }
  };

  return (
    <RoleContext.Provider
      value={{
        isAuthenticated,
        currentUser: currentUser || mockUsers[0],
        currentRole,
        setCurrentRole,
        login,
        logout,
      }}
    >
      {!loading && children}
    </RoleContext.Provider>
  );
}

export function useUserRole() {
  return useContext(RoleContext);
}
