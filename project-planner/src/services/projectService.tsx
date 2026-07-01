import type { CreateProjectRequestDto, ProjectResponseDto } from '../types/project';
import apiClient from './api';

export const projectService = {
  create: async (data: CreateProjectRequestDto): Promise<ProjectResponseDto> => {
    const response = await apiClient.post<ProjectResponseDto>('/projects', data);
    return response.data;
  },

  getAll: async (): Promise<ProjectResponseDto[]> => {
    const response = await apiClient.get<ProjectResponseDto[]>('/projects');
    return response.data;
  },

  getById: async (id: number): Promise<ProjectResponseDto> => {
    const response = await apiClient.get<ProjectResponseDto>(`/projects/${id}`);
    return response.data;
  }
};