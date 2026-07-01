import React, { useState, useRef, useEffect } from 'react';
import { 
  User, 
  Settings, 
  Maximize2, 
  Users, 
  LogOut, 
  Bell, 
  HelpCircle} from 'lucide-react';

// Use your exact backend data structure
export interface UserResponseDto {
  id: number;
  username: string;
  email: string;
  rowVersion: number;
}

interface ProfileDropdownProps {
  user: UserResponseDto | null;
  isLoading?: boolean;
  onLogout?: () => void;
}

export const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ 
  user, 
  isLoading = false, 
  onLogout 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute initials from username (e.g., "htao" -> "HT", "henry" -> "HE")
  const getUserInitials = () => {
    if (!user?.username) return 'U';
    return user.username.trim().substring(0, 2).toUpperCase();
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Top Navbar Action Group */}
      <div className="flex items-center gap-4">
        <button className="text-slate-400 hover:text-slate-200 transition-colors p-1.5 rounded-lg hover:bg-slate-800/50" aria-label="Notifications">
          <Bell className="w-4 h-4" />
        </button>
        <button className="text-slate-400 hover:text-slate-200 transition-colors p-1.5 rounded-lg hover:bg-slate-800/50" aria-label="Help">
          <HelpCircle className="w-4 h-4" />
        </button>
        <button className="text-slate-400 hover:text-slate-200 transition-colors p-1.5 rounded-lg hover:bg-slate-800/50" aria-label="Settings">
          <Settings className="w-4 h-4" />
        </button>

        {/* User Interactive Avatar Button */}
        <button
          onClick={() => !isLoading && setIsOpen(!isOpen)}
          disabled={isLoading}
          className="relative focus:outline-none transition-transform active:scale-95 disabled:opacity-50"
        >
          <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-slate-300 font-semibold text-sm hover:border-blue-500 transition-colors overflow-hidden">
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              getUserInitials()
            )}
          </div>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#16181a] rounded-full" />
        </button>
      </div>

      {/* Dropdown Menu Overlay */}
      {isOpen && !isLoading && user && (
        <div className="absolute right-0 mt-2 w-72 bg-[#1e2022] border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden animate-fadeIn py-1">
          
          {/* User Details Context Card Block using dynamic backend properties */}
          <div className="p-4 border-b border-slate-800/60 bg-slate-900/20 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 text-lg font-medium">
                {getUserInitials()}
              </div>
            </div>
            
            <div className="space-y-0.5">
              <h4 className="text-sm font-semibold text-white tracking-wide truncate">
                {user.username}
              </h4>
              <p className="text-xs text-slate-400 truncate">
                {user.email}
              </p>
            </div>
          </div>
          <div className="p-1.5 space-y-0.5 border-b border-slate-800/60">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/60 transition-all group text-left">
              <User className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              <span className="flex-1">Profile</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/60 transition-all group text-left">
              <Settings className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              <span className="flex-1">Account settings</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/60 transition-all group text-left">
              <Maximize2 className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              <span className="flex-1">Open Quickstart</span>
            </button>
          </div>

          {/* Session Footer Links */}
          <div className="p-1.5 space-y-0.5">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/60 transition-all group text-left">
              <Users className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              <span className="flex-1">Switch account</span>
            </button>
            <button 
              onClick={() => {
                setIsOpen(false);
                if (onLogout) onLogout();
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-400 hover:text-rose-300 rounded-lg hover:bg-rose-500/5 transition-all group text-left"
            >
              <LogOut className="w-4 h-4 text-rose-500/60 group-hover:text-rose-400 transition-colors" />
              <span className="flex-1 font-medium">Log out</span>
            </button>
          </div>

        </div>
      )}
    </div>
  );
};