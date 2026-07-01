import type { AuthResponseDto, LoginRequestDto, RegisterRequestDto, UserResponseDto } from '../types/user';
import apiClient from './api';

export interface ValidationErrorDictionary {
  [key: string]: string[];
}

export const userService = {
  getCurrentUser: async (): Promise<UserResponseDto> => {
    const response = await apiClient.get<UserResponseDto>('/users/me');
    return response.data;
  },
  login: async (credentials: LoginRequestDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>('/users/login', credentials);
    return response.data;
  },
  register: async (data: RegisterRequestDto): Promise<UserResponseDto> => {
    const response = await apiClient.post<UserResponseDto>('/users/register', data);
    return response.data;
  }
};