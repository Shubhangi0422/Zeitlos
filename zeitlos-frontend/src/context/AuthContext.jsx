import React, { createContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if token in local storage on boot
  useEffect(() => {
    const bootstrapAuth = async () => {
      const token = localStorage.getItem('zeitlos_token');
      if (token) {
        try {
          const profile = await authService.getProfile();
          setUser(profile);
        } catch (error) {
          console.error('Failed to restore session:', error);
          localStorage.removeItem('zeitlos_token');
        }
      }
      setLoading(false);
    };

    bootstrapAuth();
  }, []);

  const loginUser = async (email, password) => {
    setLoading(true);
    try {
      const data = await authService.login(email, password);
      localStorage.setItem('zeitlos_token', data.token);
      setUser({
        id: data.id,
        email: data.email,
        phoneNumber: data.phoneNumber,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
      });
      return data;
    } finally {
      setLoading(false);
    }
  };

  const registerUser = async (email, password, firstName, lastName, phoneNumber) => {
    setLoading(true);
    try {
      const data = await authService.register(email, password, firstName, lastName, phoneNumber);
      localStorage.setItem('zeitlos_token', data.token);
      setUser({
        id: data.id,
        email: data.email,
        phoneNumber: data.phoneNumber,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
      });
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logoutUser = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.warn('Failed to notify backend on logout:', error);
    } finally {
      localStorage.removeItem('zeitlos_token');
      setUser(null);
    }
  };

  const updateProfile = async (profileData) => {
    const updated = await authService.updateProfile(profileData);
    if (updated.token) {
      localStorage.setItem('zeitlos_token', updated.token);
    }
    setUser({
      id: updated.id,
      email: updated.email,
      phoneNumber: updated.phoneNumber,
      firstName: updated.firstName,
      lastName: updated.lastName,
      role: updated.role,
    });
    return updated;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginUser,
        registerUser,
        logoutUser,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
