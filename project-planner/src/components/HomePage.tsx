import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, UserPlus, BarChart2 } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-4">
      
      {/* Main Content Card */}
      <div className="w-full max-w-md p-8 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-center space-y-8">
        
        {/* App Logo/Header */}
        <div className="flex flex-col items-center space-y-3">
          {/* Swapped out the shield container for a chart container */}
          <div className="p-3 bg-blue-600/10 border border-blue-500/30 rounded-xl text-blue-400 shadow-inner">
            <BarChart2 className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Project Planner
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Please choose an option to continue
            </p>
          </div>
        </div>

        <hr className="border-slate-800" />

        {/* Auth Action Buttons */}
        <div className="flex flex-col gap-3">
          {/* Login Button */}
          <button 
            onClick={() => navigate('/login')}
            className="group flex items-center justify-center gap-3 w-full px-5 py-3 font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20 active:scale-[0.98]"
          >
            <LogIn className="w-5 h-5 text-blue-200 group-hover:translate-x-0.5 transition-transform" />
            Sign In to Account
          </button>

          {/* Register Button */}
          <button 
            onClick={() => navigate('/register')}
            className="group flex items-center justify-center gap-3 w-full px-5 py-3 font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-slate-200 rounded-xl transition-all duration-200 active:scale-[0.98]"
          >
            <UserPlus className="w-5 h-5 text-slate-400 group-hover:scale-105 transition-transform" />
            Create New Account
          </button>
        </div>

      </div>

      {/* Footer Note */}
      <p className="text-xs text-slate-600 mt-6 tracking-wide">
        Lorem ipsum dolor sit amet consectetur adipiscing elit.
      </p>
    </div>
  );
};