import { ShieldCheck } from 'lucide-react';

export default function PrivacyGuard() {
  return (
    <div className="flex items-center space-x-2 bg-slate-800/50 border border-slate-700 rounded-full px-4 py-1.5 shadow-sm">
      <ShieldCheck className="w-4 h-4 text-emerald-400" />
      <span className="text-xs font-medium text-slate-300">
        Privacy Guard: Zero Data Leaves Your Browser
      </span>
    </div>
  );
}
