import React, { useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { AiHealthAssistantModal } from './AiHealthAssistantModal';
import { useApp } from '../context/AppContext';

export const AiHealthConciergeFAB: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentView, user } = useApp();

  // Hide FAB on rider or pharmacy dashboard view if desired, or show for consumer views
  if (user.role === 'rider' || user.role === 'pharmacy') return null;
  if (currentView === 'landing' || currentView === 'auth') return null;

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-4 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="relative group bg-gradient-to-tr from-[#00D37F] via-emerald-400 to-teal-300 text-black p-3.5 rounded-full shadow-2xl shadow-[#00D37F]/40 border-2 border-[#080810] flex items-center space-x-2 active:scale-90 hover:scale-105 transition-all duration-300"
          title="Open AI Health Concierge"
        >
          {/* Animated pulsing glow effect ring */}
          <div className="absolute -inset-1 bg-[#00D37F] rounded-full blur-md opacity-60 group-hover:opacity-100 transition duration-300 animate-pulse" />

          {/* Icon & Label */}
          <div className="relative flex items-center space-x-1.5 z-10 font-black text-xs">
            <Bot className="w-5 h-5 text-black" />
            <span className="hidden sm:inline-block font-extrabold pr-0.5">AI Concierge</span>
            <div className="w-2 h-2 rounded-full bg-black animate-ping" />
          </div>
        </button>
      </div>

      {/* AI Health Assistant Modal Chat Interface */}
      <AiHealthAssistantModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};
