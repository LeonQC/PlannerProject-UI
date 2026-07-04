export interface CreateProjectRequestDto {
  name: string;
  key: string;
  userId: number;
  description?: string | null;
}

export interface ProjectResponseDto {
  id: number;
  name: string;
  key: string;
  description?: string;
}
