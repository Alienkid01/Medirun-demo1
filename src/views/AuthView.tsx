import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { User, Store, Bike, ArrowRight, Lock, Mail, ShieldCheck } from 'lucide-react';

export const AuthView: React.FC = () => {
  const { navigate, setUser, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signup');
  const [selectedRole, setSelectedRole] = useState<UserRole>('consumer');
  const [email, setEmail] = useState('david.ikolo@unilag.edu.ng');
  const [password, setPassword] = useState('••••••••••••');
  const [fullName, setFullName] = useState('David Ikolo');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setUser((prev) => ({
        ...prev,
        name: fullName || (selectedRole === 'pharmacy' ? 'CleanCare Pharmacist' : selectedRole === 'rider' ? 'Tunde Bakare' : 'David Ikolo'),
        email: email || 'david.ikolo@unilag.edu.ng',
        role: selectedRole,
      }));
      setLoading(false);
      showToast(`Logged in as ${selectedRole.toUpperCase()}!`);
      if (selectedRole === 'pharmacy') navigate('pharmacy-dashboard');
      else if (selectedRole === 'rider') navigate('rider-dashboard');
      else navigate('home');
    }, 600);
  };

  const handleGoogleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      setUser((prev) => ({
        ...prev,
        name: selectedRole === 'pharmacy' ? 'CleanCare Pharmacist' : selectedRole === 'rider' ? 'Tunde Bakare' : 'David Ikolo',
        email: 'david.ikolo@unilag.edu.ng',
        role: selectedRole,
      }));
      setLoading(false);
      showToast(`Authenticated as ${selectedRole.toUpperCase()}`);
      if (selectedRole === 'pharmacy') navigate('pharmacy-dashboard');
      else if (selectedRole === 'rider') navigate('rider-dashboard');
      else navigate('home');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#080810] text-slate-100 py-8 px-4 max-w-md mx-auto flex flex-col justify-center space-y-6">
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-3xl bg-gradient-to-tr from-[#00D37F] to-emerald-400 text-black font-black text-2xl shadow-2xl shadow-[#00D37F]/30 mb-1">
          M
        </div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Welcome to MediRun</h1>
        <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed">
          Sign in or create your account to order verified pharmaceuticals in Lagos
        </p>
      </div>

      {/* Glass Auth Card */}
      <div className="glass-card p-6 rounded-[32px] border border-white/10 space-y-5 shadow-2xl">
        {/* Sign In / Sign Up Tabs */}
        <div className="grid grid-cols-2 p-1 bg-white/5 rounded-2xl border border-white/5 text-xs font-extrabold">
          <button
            type="button"
            onClick={() => setActiveTab('signin')}
            className={`py-2.5 rounded-xl transition-all ${
              activeTab === 'signin'
                ? 'bg-[#00D37F] text-black shadow-lg shadow-[#00D37F]/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('signup')}
            className={`py-2.5 rounded-xl transition-all ${
              activeTab === 'signup'
                ? 'bg-[#00D37F] text-black shadow-lg shadow-[#00D37F]/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Primary Google OAuth Button */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading}
          className="w-full bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-xs py-3.5 px-4 rounded-2xl flex items-center justify-center space-x-3 transition-all shadow-md active:scale-95"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center justify-center my-2">
          <div className="border-t border-white/10 w-full" />
          <span className="bg-[#121220] px-3 text-[10px] uppercase font-bold text-slate-500 shrink-0">
            Or with email
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === 'signup' && (
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1 tracking-tight">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. David Ikolo"
                  className="w-full glass-input text-white text-xs px-3.5 py-3 rounded-2xl focus:outline-none focus:border-[#00D37F]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1 tracking-tight">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full glass-input text-white text-xs px-3.5 py-3 rounded-2xl focus:outline-none focus:border-[#00D37F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1 tracking-tight">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full glass-input text-white text-xs px-3.5 py-3 rounded-2xl focus:outline-none focus:border-[#00D37F]"
              />
            </div>
          </div>

          {/* Role selector */}
          <div className="space-y-2 pt-1">
            <label className="block text-[11px] font-bold text-slate-300 tracking-tight flex items-center justify-between">
              <span>Select Login Role</span>
              <span className="text-[10px] text-[#00D37F] font-extrabold capitalize">{selectedRole} Portal</span>
            </label>

            <div className="grid grid-cols-3 gap-2">
              {/* Consumer Card */}
              <div
                onClick={() => setSelectedRole('consumer')}
                className={`cursor-pointer p-3 rounded-2xl border flex flex-col items-center text-center space-y-1 transition-all active:scale-95 ${
                  selectedRole === 'consumer'
                    ? 'bg-[#00D37F]/20 border-[#00D37F] text-[#00D37F] shadow-lg shadow-[#00D37F]/15'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <User className="w-5 h-5" />
                <span className="text-[10px] font-extrabold">Consumer</span>
              </div>

              {/* Pharmacy Card */}
              <div
                onClick={() => setSelectedRole('pharmacy')}
                className={`cursor-pointer p-3 rounded-2xl border flex flex-col items-center text-center space-y-1 transition-all active:scale-95 ${
                  selectedRole === 'pharmacy'
                    ? 'bg-[#00D37F]/20 border-[#00D37F] text-[#00D37F] shadow-lg shadow-[#00D37F]/15'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <Store className="w-5 h-5" />
                <span className="text-[10px] font-extrabold">Pharmacy</span>
              </div>

              {/* Rider Card */}
              <div
                onClick={() => setSelectedRole('rider')}
                className={`cursor-pointer p-3 rounded-2xl border flex flex-col items-center text-center space-y-1 transition-all active:scale-95 ${
                  selectedRole === 'rider'
                    ? 'bg-[#00D37F]/20 border-[#00D37F] text-[#00D37F] shadow-lg shadow-[#00D37F]/15'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <Bike className="w-5 h-5" />
                <span className="text-[10px] font-extrabold">Rider</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-xs py-3.5 px-4 rounded-2xl shadow-xl shadow-[#00D37F]/25 flex items-center justify-center space-x-2 transition-all mt-2 active:scale-95"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>{activeTab === 'signup' ? 'Create Account' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>

      <div className="text-center text-[11px] text-slate-500">
        By proceeding, you accept MediRun's Terms of Service & Privacy Policy.
      </div>
    </div>
  );
};
