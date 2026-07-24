import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { ShoppingBag, ShieldCheck, User as UserIcon, Sparkles, Store, Bike, ChevronDown } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentView, navigate, cartCount, user, setUser, showToast } = useApp();
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const handleSwitchRole = (newRole: UserRole) => {
    setUser((prev) => ({
      ...prev,
      role: newRole,
      name: newRole === 'pharmacy' ? 'CleanCare Pharmacist' : newRole === 'rider' ? 'Tunde Bakare' : 'David Ikolo'
    }));
    setShowRoleMenu(false);
    showToast(`Switched to ${newRole.toUpperCase()} Portal`);
    if (newRole === 'pharmacy') navigate('pharmacy-dashboard');
    else if (newRole === 'rider') navigate('rider-dashboard');
    else navigate('home');
  };

  if (currentView === 'landing' || currentView === 'auth') {
    return (
      <header className="sticky top-0 z-50 px-4 pt-3 pb-2 transition-all">
        <div className="max-w-md mx-auto flex items-center justify-between px-4 py-2.5 rounded-full glass-card border border-white/10 shadow-2xl backdrop-blur-2xl">
          <div 
            onClick={() => navigate('landing')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00D37F] via-emerald-400 to-teal-300 flex items-center justify-center text-black font-black text-sm shadow-lg shadow-[#00D37F]/30 group-hover:scale-105 transition-transform">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1">
                Medi<span className="text-[#00D37F]">Run</span>
              </span>
              <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-widest -mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00D37F] animate-pulse"></span>
                NAFDAC Verified
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigate('auth')}
              className="bg-white text-black font-semibold text-xs px-4 py-2 rounded-full transition-all shadow-lg hover:bg-slate-100 active:scale-95 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Sign In
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 pb-2 transition-all">
      <div className="max-w-md mx-auto flex items-center justify-between px-4 py-2.5 rounded-full glass-card border border-white/10 shadow-2xl backdrop-blur-2xl relative">
        <div 
          onClick={() => {
            if (user.role === 'pharmacy') navigate('pharmacy-dashboard');
            else if (user.role === 'rider') navigate('rider-dashboard');
            else navigate('home');
          }}
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00D37F] via-emerald-400 to-teal-300 flex items-center justify-center text-black font-black text-sm shadow-lg shadow-[#00D37F]/30 group-hover:scale-105 transition-transform">
            M
          </div>
          <span className="font-extrabold text-base text-white tracking-tight">Medi<span className="text-[#00D37F]">Run</span></span>
        </div>

        {/* Quick Role Switcher Pill for Demo */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="bg-[#00D37F]/15 border border-[#00D37F]/30 text-[#00D37F] px-3 py-1 rounded-full text-[10px] font-extrabold flex items-center space-x-1 hover:bg-[#00D37F]/25 transition-all"
          >
            {user.role === 'consumer' && <UserIcon className="w-3 h-3" />}
            {user.role === 'pharmacy' && <Store className="w-3 h-3" />}
            {user.role === 'rider' && <Bike className="w-3 h-3" />}
            <span className="capitalize">{user.role}</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {/* Role Dropdown Menu */}
          {showRoleMenu && (
            <div className="absolute top-10 right-0 w-40 glass-card bg-[#0d1322]/95 border border-white/20 rounded-2xl p-2 shadow-2xl z-50 animate-fadeIn space-y-1 text-xs font-bold">
              <span className="text-[9px] uppercase text-slate-400 px-2 block font-extrabold tracking-wider">
                Switch Role View
              </span>
              <button
                onClick={() => handleSwitchRole('consumer')}
                className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2 transition-colors ${
                  user.role === 'consumer' ? 'bg-[#00D37F] text-black font-extrabold' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Consumer</span>
              </button>
              <button
                onClick={() => handleSwitchRole('pharmacy')}
                className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2 transition-colors ${
                  user.role === 'pharmacy' ? 'bg-[#00D37F] text-black font-extrabold' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Pharmacy</span>
              </button>
              <button
                onClick={() => handleSwitchRole('rider')}
                className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2 transition-colors ${
                  user.role === 'rider' ? 'bg-[#00D37F] text-black font-extrabold' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Bike className="w-3.5 h-3.5" />
                <span>Express Rider</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          {user.role === 'consumer' && (
            <button
              onClick={() => navigate('cart')}
              className="relative p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white active:scale-95"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-slate-200" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#00D37F] text-black font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-lg shadow-[#00D37F]/40 border border-slate-900 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          <button
            onClick={() => navigate('auth')}
            className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 border border-white/20 flex items-center justify-center text-slate-200 overflow-hidden hover:border-[#00D37F]/50 transition-all"
            title={user.name}
          >
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <UserIcon className="w-4 h-4 text-emerald-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
