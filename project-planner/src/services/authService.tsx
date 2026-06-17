// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
// ✅ FIXED: Imported AuthResponseDto to satisfy ts(2339) property validation
import { userService, type AuthResponseDto, type LoginRequestDto, type UserResponseDto } from '../services/userService';

interface AuthContextType {
  user: UserResponseDto | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequestDto) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 1. Handshake verification on App Startup/Refresh
  useEffect(() => {
    const initializeAuth = async () => {
      // ✅ FIXED: Changed from 'token' to 'accessToken' to match api.tsx
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        // Verify token against /users/me endpoint
        const currentUser = await userService.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error("Session re-authentication restoration failed:", error);
        logout(); // Clear corrupt/expired tokens cleanly
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // 2. 🎯 Standardize your context login lifecycle orchestrator hook
  const login = async (credentials: LoginRequestDto) => {
    setIsLoading(true);
    try {
      // ✅ FIXED: Added AuthResponseDto type assignment to eliminate ts(2339)
      const data: AuthResponseDto = await userService.login(credentials);
      
      // ✅ FIXED: Maps accessToken securely straight to localStorage fields matching api.tsx
      if (data && data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);
        
        // Commit profile states locally to automatically alter React Router route guards
        setUser(data.user);
      } else {
        throw new Error("Invalid authentication payload context layout returned.");
      }
    } catch (error) {
      logout();
      throw error; // Rethrow so your LoginPage component can catch and print errors
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    // ✅ FIXED: Clears the correct keys on logout
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook for easy component consumption
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be running wrapped cleanly within an AuthProvider.');
  return context;
};