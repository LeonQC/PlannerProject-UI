import React, { createContext, useContext, useState, useEffect } from 'react';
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

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          const profile = await userService.getCurrentUser();
          setUser(profile);
        } catch (error) {
          logout();
        }
      }
      setIsLoading(false);
    };
    initializeAuth();
  }, []);

  const login = async (credentials: LoginRequestDto) => {
    setIsLoading(true);

    try {
      const data = await userService.login(credentials);

      console.log("Login response:", data);

      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);

      // optional immediate state
      setUser(data.user ?? null);

      // source of truth refresh
      const profile = await userService.getCurrentUser();
      setUser(profile);

      console.log("User after setUser:", profile);
    } catch (error) {
      console.error("AuthContext login failed:", error);
      logout();
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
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

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be wrapped inside an AuthProvider');
  return context;
};