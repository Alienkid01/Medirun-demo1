import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, MapPin, CreditCard, Search, PackageCheck, Bike, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const LandingView: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="min-h-screen bg-[#080810] text-slate-100 pb-24 pt-4 px-4 max-w-md mx-auto flex flex-col justify-between">
      {/* Top Banner / Hero */}
      <div className="space-y-8 mt-2">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500/10 via-[#00D37F]/10 to-teal-500/10 border border-[#00D37F]/30 px-3.5 py-1.5 rounded-full shadow-lg backdrop-blur-xl">
          <Sparkles className="w-3.5 h-3.5 text-[#00D37F] animate-spin" style={{ animationDuration: '6s' }} />
          <span className="text-xs font-bold text-[#00D37F] tracking-tight">Nigeria's #1 Express Pharmacy Network</span>
        </div>

        {/* Headline */}
        <div className="space-y-3">
          <h1 className="text-4xl font-extrabold text-white tracking-tight leading-[1.15]">
            Essential Health. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D37F] via-emerald-300 to-teal-200">
              Delivered in Minutes.
            </span>
          </h1>
          <p className="text-sm text-slate-300 font-normal leading-relaxed">
            Instant connection to NAFDAC-certified pharmacies across Lagos with real-time GPS tracking and Gemini AI interaction safety checks.
          </p>
        </div>

        {/* Main CTA */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('auth')}
            className="w-full bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-sm py-4 px-6 rounded-2xl shadow-xl shadow-[#00D37F]/25 flex items-center justify-center space-x-2 transition-all active:scale-95 group"
          >
            <span>Get Started with MediRun</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => navigate('home')}
            className="w-full glass-card hover:bg-white/10 text-slate-200 font-semibold text-xs py-3.5 px-4 rounded-xl border border-white/10 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Explore App as Guest</span>
          </button>
        </div>

        {/* Three Trust Badges */}
        <div className="grid grid-cols-3 gap-2.5 pt-2">
          <div className="glass-card glass-card-hover p-3 rounded-2xl flex flex-col items-center text-center space-y-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00D37F]/20 to-emerald-500/10 border border-[#00D37F]/30 text-[#00D37F] flex items-center justify-center shadow-inner">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-slate-200 leading-snug">NAFDAC Verified</span>
          </div>

          <div className="glass-card glass-card-hover p-3 rounded-2xl flex flex-col items-center text-center space-y-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-inner">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-slate-200 leading-snug">Live GPS Tracking</span>
          </div>

          <div className="glass-card glass-card-hover p-3 rounded-2xl flex flex-col items-center text-center space-y-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500/20 to-cyan-500/10 border border-teal-500/30 text-teal-300 flex items-center justify-center shadow-inner">
              <CreditCard className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-slate-200 leading-snug">Pay on Delivery</span>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 flex items-center gap-2">
              <span>How MediRun Works</span>
            </h2>
            <span className="text-[10px] text-[#00D37F] font-bold bg-[#00D37F]/10 px-2 py-0.5 rounded-full">3 Easy Steps</span>
          </div>

          <div className="space-y-3">
            {/* Step 1 */}
            <div className="glass-card glass-card-hover p-4 rounded-2xl flex items-center space-x-4 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00D37F] to-emerald-400 text-black font-black flex items-center justify-center shrink-0 shadow-lg shadow-[#00D37F]/20 text-base">
                1
              </div>
              <div className="space-y-0.5">
                <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                  <span>Search & Verify</span>
                  <Search className="w-3.5 h-3.5 text-[#00D37F]" />
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Browse OTC & prescription meds. Run Gemini AI interaction checks instantly.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="glass-card glass-card-hover p-4 rounded-2xl flex items-center space-x-4 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-black font-black flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20 text-base">
                2
              </div>
              <div className="space-y-0.5">
                <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                  <span>Pharmacy Prepares</span>
                  <PackageCheck className="w-3.5 h-3.5 text-emerald-400" />
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Licensed pharmacists package your prescription with anti-counterfeit seals.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="glass-card glass-card-hover p-4 rounded-2xl flex items-center space-x-4 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-400 to-cyan-300 text-black font-black flex items-center justify-center shrink-0 shadow-lg shadow-teal-400/20 text-base">
                3
              </div>
              <div className="space-y-0.5">
                <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                  <span>Rider Express Delivery</span>
                  <Bike className="w-3.5 h-3.5 text-cyan-400" />
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Track your rider live on an Apple-quality vector map right to your doorstep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="mt-8 text-center text-[11px] text-slate-500 border-t border-white/5 pt-4 space-y-1">
        <div className="flex items-center justify-center gap-2 text-slate-400">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#00D37F]" />
          <span>Lagos State Pharmacists Council Approved</span>
        </div>
        <p>&copy; 2026 MediRun Health Technologies Ltd.</p>
      </div>
    </div>
  );
};
