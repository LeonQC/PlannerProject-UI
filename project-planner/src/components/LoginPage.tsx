import React, { useState } from "react";
import { LogIn, User, Lock, ArrowLeft, AlertCircle } from "lucide-react";
import type { LoginRequestDto } from "../types/user";

interface LoginProps {
  onLogin: (credentials: LoginRequestDto) => Promise<void>;
}

export const LoginPage: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError(null);
    setIsSubmitting(true);

    const credentials: LoginRequestDto = {
      username: username.trim(),
      password: password,
    };

    try {
      await onLogin(credentials);
    } catch (err: any) {
      console.error("Login Error:", err);
      if (err?.response?.data) {
        const data = err.response.data;

        if (data.errors && typeof data.errors === "object") {
          const validationMessages = Object.values(data.errors)
            .flat()
            .join(", ");
          setGlobalError(validationMessages);
          return;
        }

        if (data.title || data.message) {
          setGlobalError(data.title || data.message);
          return;
        }
      }

      setGlobalError(err?.message || "Invalid username or password.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-slate-900 text-slate-100 overflow-hidden select-none">
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
      </div>

      <div className="relative z-10 w-full max-w-md mx-4 p-8 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl space-y-6">
        <button
          onClick={() => (window.location.href = "/")}
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors disabled:opacity-50"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Sign In
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Welcome back! Access your project dashboard.
          </p>
        </div>

        {globalError && (
          <div className="flex items-start gap-2 p-3 text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-snug">{globalError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                required
                disabled={isSubmitting}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="johndoe123"
                autoComplete="username"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-sm transition-colors text-slate-100 placeholder:text-slate-600 disabled:opacity-50"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="password"
                required
                disabled={isSubmitting}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-sm transition-colors text-slate-100 placeholder:text-slate-600 disabled:opacity-50"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 w-full mt-2 px-4 py-3 font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all duration-200 active:scale-[0.99] shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:pointer-events-none"
          >
            <LogIn className="w-4 h-4" />
            {isSubmitting ? "Verifying profile..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-400">
          Don't have an account yet?{" "}
          <button
            onClick={() => (window.location.href = "/register")}
            disabled={isSubmitting}
            className="text-blue-400 hover:underline font-medium disabled:opacity-50"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};
