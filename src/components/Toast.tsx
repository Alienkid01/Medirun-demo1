import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 animate-bounce">
      <div className="glass-card bg-[#121220]/90 text-white px-5 py-3 rounded-full shadow-2xl border border-[#00D37F]/40 flex items-center space-x-3 text-sm font-medium">
        <CheckCircle2 className="w-5 h-5 text-[#00D37F] shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
};
