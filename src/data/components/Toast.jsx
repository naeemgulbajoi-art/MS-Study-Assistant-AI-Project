import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from './Icons.jsx';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  let bgStyle = 'bg-slate-900 border-slate-700 text-white';
  let Icon = Info;
  let iconColor = 'text-indigo-400';

  if (toast.type === 'success') {
    bgStyle = 'bg-emerald-950/90 border-emerald-500/50 text-emerald-100';
    Icon = CheckCircle2;
    iconColor = 'text-emerald-400';
  } else if (toast.type === 'error') {
    bgStyle = 'bg-rose-950/90 border-rose-500/50 text-rose-100';
    Icon = AlertCircle;
    iconColor = 'text-rose-400';
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounceIn max-w-sm w-full">
      <div className={`p-4 rounded-2xl border shadow-2xl backdrop-blur-md flex items-center justify-between space-x-3 ${bgStyle}`}>
        <div className="flex items-center space-x-2.5">
          <Icon className={`w-5 h-5 flex-shrink-0 ${iconColor}`} />
          <span className="text-xs font-semibold">{toast.message}</span>
        </div>
        <button onClick={onClose} className="p-1 hover:opacity-70">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
