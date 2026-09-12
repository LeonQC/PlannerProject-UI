import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserPlus,
  User,
  Mail,
  Lock,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import {
  userService,
  type ValidationErrorDictionary,
} from "../services/userService";

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [globalError, setGlobalError] = useState<string | null>(null);

  // State for capturing key-specific server dictionary validations (FluentValidation mapping)
  const [fieldErrors, setFieldErrors] = useState<ValidationErrorDictionary>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError(null);
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      await userService.register({ username, email, password });
      navigate("/login");
    } catch (err: any) {
      console.error("Intercepted Registration Error Object:", err);

      if (!err) {
        setGlobalError("An unknown error occurred on the server.");
        return;
      }

      // 1. Capture and print the raw backend response body if it exists
      if (err.response && err.response.data) {
        const serverData = err.response.data;

        // If it's a validation dictionary, we map it to the fields
        const validationErrors = serverData.errors || serverData;
        if (
          err.response.status === 400 &&
          typeof validationErrors === "object" &&
          !validationErrors.title
        ) {
          setFieldErrors(validationErrors as ValidationErrorDictionary);
          return;
        }

        // If the backend returns a custom error message string (like "Email already exists")
        // or a standard .NET ProblemDetails object, print it on screen here:
        const responseBodyMessage =
          typeof serverData === "string"
            ? serverData
            : serverData.message ||
              serverData.title ||
              JSON.stringify(serverData); // Fallback to print the raw JSON payload on screen

        setGlobalError(`Backend Response: ${responseBodyMessage}`);
        return;
      }

      // 2. Fallback for network issues (like local port mismatches)
      setGlobalError(`Network Error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-4">
      <div className="w-full max-w-md p-8 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl space-y-6">
        <button
          onClick={() => navigate("/")}
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors disabled:opacity-50"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Create Account
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Get started with your collaborative workspace setup today.
          </p>
        </div>

        {/* Global Connection / Hardware Exception Banner */}
        {globalError && (
          <div className="flex items-center gap-2 p-3 text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{globalError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username Input Container */}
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
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-950 border rounded-xl focus:outline-none focus:border-blue-500 text-sm transition-colors text-slate-100 ${
                  fieldErrors.Username
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-slate-800"
                }`}
              />
            </div>
            {/* Dynamic context warning reading array from FluentValidation */}
            {fieldErrors.Username && (
              <span className="text-xs text-rose-400 flex items-center gap-1.5 mt-1 animate-fadeIn">
                <AlertCircle className="w-3.5 h-3.5" />{" "}
                {fieldErrors.Username[0]}
              </span>
            )}
          </div>

          {/* Email Input Container */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                required
                disabled={isSubmitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-950 border rounded-xl focus:outline-none focus:border-blue-500 text-sm transition-colors text-slate-100 ${
                  fieldErrors.Email
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-slate-800"
                }`}
              />
            </div>
            {/* If backend says string12 is not an email, it shows cleanly here */}
            {fieldErrors.Email && (
              <span className="text-xs text-rose-400 flex items-center gap-1.5 mt-1 animate-fadeIn">
                <AlertCircle className="w-3.5 h-3.5" /> {fieldErrors.Email[0]}
              </span>
            )}
          </div>

          {/* Password Input Container */}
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
                placeholder="Minimum 6 characters"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-950 border rounded-xl focus:outline-none focus:border-blue-500 text-sm transition-colors text-slate-100 ${
                  fieldErrors.Password
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-slate-800"
                }`}
              />
            </div>
            {fieldErrors.Password && (
              <span className="text-xs text-rose-400 flex items-center gap-1.5 mt-1 animate-fadeIn">
                <AlertCircle className="w-3.5 h-3.5" />{" "}
                {fieldErrors.Password[0]}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 w-full mt-2 px-4 py-3 font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all duration-200 active:scale-[0.99] shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:pointer-events-none"
          >
            <UserPlus className="w-4 h-4" />
            {isSubmitting ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-400">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            disabled={isSubmitting}
            className="text-blue-400 hover:underline font-medium disabled:opacity-50"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};
