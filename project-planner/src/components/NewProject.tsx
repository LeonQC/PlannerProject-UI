// src/components/NewProject.tsx
import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import { X, FolderPlus, AlertCircle } from 'lucide-react';
import { projectService } from '../services/projectService';
import type { CreateProjectRequestDto, ProjectResponseDto } from '../types/project';

interface NewProjectProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectCreated: (newProject: ProjectResponseDto) => void;
  userId: number;
}

export const NewProject: React.FC<NewProjectProps> = ({ 
  isOpen,
  onClose,
  onProjectCreated,
  userId }) => {
  const [name, setName] = useState<string>('');
  const [key, setKey] = useState<string>('');
  const [description, setDescription] = useState<string>(''); // Managed state for optional field
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;
  const handleNameChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const val: string = e.target.value;
    setName(val);
    
    const suggestedKey: string = val
      .trim()
      .replace(/[^a-zA-Z0-9]/g, '')
      .substring(0, 3)
      .toUpperCase();
    setKey(suggestedKey);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const cleanedName: string = name.trim();
    const cleanedKey: string = key.trim().toUpperCase();
    const cleanedDescription: string = description.trim();

    if (!cleanedName || !cleanedKey) {
      setError("Both Project Name and Key fields are explicitly required.");
      setIsSubmitting(false);
      return;
    }

    try {
      const payload: CreateProjectRequestDto = {
        name: cleanedName,
        key: cleanedKey,
        userId: userId,
        description: cleanedDescription || null
      };
      console.log(payload);

      const project = await projectService.create(payload);
      
      onProjectCreated(project);
      
      setName('');
      setKey('');
      setDescription('');
      onClose();
    } catch (err: any) {
      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);   // 🔥 THIS IS THE KEY
      console.log("HEADERS:", err.response?.headers);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center select-none pointer-events-none animate-fadeIn">
      
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto cursor-pointer" 
        onClick={!isSubmitting ? onClose : undefined} 
      />

      <div className="relative w-full max-w-md mx-4 p-6 bg-[#1a1d20] border border-[#2c3136] rounded-xl shadow-2xl text-[#deebff] z-10 space-y-4 pointer-events-auto">
        
        <div className="flex items-center justify-between border-b border-[#2c3136] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-600 p-1.5 rounded text-white flex-shrink-0">
              <FolderPlus size={18} />
            </div>
            <h3 className="text-base font-semibold tracking-wide text-white">Create new project</h3>
          </div>
          <button 
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="text-[#99a0a8] hover:text-white transition disabled:opacity-30 disabled:pointer-events-none p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Dynamic Validation Error Alert Banner */}
        {error && (
          <div className="flex items-start gap-2 p-2.5 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-normal">{error}</span>
          </div>
        )}

        {/* Workspace Ingestion Data Entry Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field Group */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#99a0a8] uppercase tracking-wider">Project Name</label>
            <input 
              type="text"
              required
              maxLength={50}
              disabled={isSubmitting}
              value={name}
              onChange={handleNameChange}
              placeholder="Marketing Campaign"
              className="w-full h-9 bg-[#22252a] hover:bg-[#2c3136] focus:bg-[#22252a] border border-[#444c54] focus:border-[#579dff] text-[#deebff] placeholder-[#646d75] px-3 rounded text-sm outline-none transition-all disabled:opacity-40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#99a0a8] uppercase tracking-wider">Key</label>
            <input 
              type="text"
              required
              maxLength={10}
              disabled={isSubmitting}
              value={key}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setKey(e.target.value.toUpperCase())}
              placeholder="MKT"
              className="w-full h-9 bg-[#22252a] hover:bg-[#2c3136] focus:bg-[#22252a] border border-[#444c54] focus:border-[#579dff] text-[#deebff] placeholder-[#646d75] px-3 rounded text-sm outline-none transition-all uppercase tracking-widest font-mono disabled:opacity-40"
            />
            <p className="text-[11px] text-[#8993a4] leading-relaxed">Short, unique prefix used for sorting system tracking tickets (e.g., MKT-101).</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#99a0a8] uppercase tracking-wider">Description</label>
              <span className="text-[10px] text-[#646d75] font-medium italic">Optional</span>
            </div>
            <textarea 
              maxLength={200}
              rows={3}
              disabled={isSubmitting}
              value={description}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
              placeholder="Provide a brief context or objective for this workspace..."
              className="w-full bg-[#22252a] hover:bg-[#2c3136] focus:bg-[#22252a] border border-[#444c54] focus:border-[#579dff] text-[#deebff] placeholder-[#646d75] p-3 rounded text-sm outline-none transition-all disabled:opacity-40 resize-none min-h-[76px]"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#2c3136]">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="h-8 px-3 rounded text-sm font-medium text-[#c1c7d0] hover:bg-[#2c3136] hover:text-white transition disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-8 px-4 bg-[#579dff] hover:bg-[#85b8ff] text-[#1c2b42] font-semibold rounded text-sm flex items-center justify-center transition-colors disabled:opacity-50 select-none shadow-lg shadow-blue-500/5"
            >
              {isSubmitting ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};