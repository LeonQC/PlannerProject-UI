import { Loader2 } from "lucide-react";

export function LoadingOverlay() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#1d2125] px-6 py-4 rounded-lg shadow-xl text-[#99a0a8] flex items-center gap-3 border border-[#2c3136]">
        <Loader2 className="animate-spin text-[#0747a6]" size={20} />
        <span className="text-sm font-medium">Loading details...</span>
      </div>
    </div>
  );
}
