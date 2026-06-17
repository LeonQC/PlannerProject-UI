import React from 'react';
import { Search, Plus } from 'lucide-react';
import { ProfileDropdown } from './ProfileDropdown';
import type { UserResponseDto } from '../types/user';

interface TopbarProps {
  user: UserResponseDto | null;
  isLoading?: boolean;
  onLogout: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ user, isLoading = false, onLogout }) => {
  return (
    <header className="h-12 bg-[#1a1d20] border-b border-[#2c3136] flex items-center justify-between px-4 w-full select-none">
      
      <div className="flex items-center gap-4">
        {/* Sidebar header alignment spacer */}
      </div>

      {/* CENTER: Search Bar & Create Button */}
      <div className="flex items-center gap-3 max-w-2xl w-full mx-4">
        {/* Search Input Container */}
        <div className="relative flex-1">
          <Search 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99a0a8]" 
            size={16} 
          />
          <input
            type="text"
            placeholder="Search"
            className="w-full h-8 bg-[#22252a] hover:bg-[#2c3136] focus:bg-[#22252a] border border-[#444c54] focus:border-[#579dff] text-[#deebff] placeholder-[#99a0a8] pl-9 pr-3 rounded text-sm outline-none transition-all"
          />
        </div>

        {/* Create Button */}
        <button className="h-8 bg-[#579dff] hover:bg-[#85b8ff] text-[#1c2b42] font-semibold px-3 rounded text-sm flex items-center gap-1.5 transition-colors whitespace-nowrap active:scale-[0.98]">
          <Plus size={16} strokeWidth={2.5} />
          <span>Create</span>
        </button>
      </div>

      {/* RIGHT SIDE: Dynamic Backend-driven Profile Dropdown */}
      <div className="flex items-center">
        <ProfileDropdown 
          user={user} 
          isLoading={isLoading} 
          onLogout={onLogout} 
        />
      </div>

    </header>
  );
};