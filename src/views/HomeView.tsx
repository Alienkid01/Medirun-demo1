import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Drug, Pharmacy } from '../types';
import { SEED_PHARMACIES, SEED_DRUGS } from '../data/seedData';
import { Search, MapPin, Sparkles, Star, Plus, ShieldCheck, ChevronRight, Zap, FileText, Bot, AlertTriangle, Shield } from 'lucide-react';
import { NafdacMASModal } from '../components/NafdacMASModal';
import { AiHealthAssistantModal } from '../components/AiHealthAssistantModal';
import { EmergencySosModal } from '../components/EmergencySosModal';

export const HomeView: React.FC = () => {
  const { navigate, user, addToCart, showToast } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>(SEED_PHARMACIES);
  const [drugs, setDrugs] = useState<Drug[]>(SEED_DRUGS);
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  // Hackathon Modals
  const [showNafdacModal, setShowNafdacModal] = useState(false);
  const [showAiAssistantModal, setShowAiAssistantModal] = useState(false);
  const [showEmergencySosModal, setShowEmergencySosModal] = useState(false);

  const categories = ['All', 'OTC', 'Antibiotics', 'Pain Relief', 'Vitamins', 'Malaria', 'Diabetes'];

  useEffect(() => {
    // Fetch nearby pharmacies from server
    fetch('/api/pharmacies/nearby?lat=6.5158&lng=3.3883')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setPharmacies(data);
      })
      .catch((err) => console.log('Pharmacy load error', err));
  }, []);

  const filteredDrugs = selectedCategory === 'All'
    ? drugs
    : drugs.filter((d) => d.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="pb-28 pt-2 px-4 max-w-md mx-auto space-y-5">
      {/* Top Greeting & Address Chip */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] font-semibold text-slate-400 tracking-wide">Good day 👋</div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">{user.name}</h1>
        </div>

        {/* Tappable Delivery Address Chip */}
        <button
          onClick={() => setAddressModalOpen(true)}
          className="glass-card bg-emerald-950/20 hover:bg-emerald-900/30 border-[#00D37F]/30 px-3.5 py-1.5 rounded-full flex items-center space-x-2 transition-all active:scale-95 text-left shadow-lg"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D37F] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00D37F]"></span>
          </span>
          <div className="max-w-[120px] truncate">
            <span className="text-[11px] font-bold text-slate-100 block truncate">
              {user.deliveryAddress}
            </span>
          </div>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
        </button>
      </div>

      {/* Tappable Search Bar */}
      <div 
        onClick={() => navigate('search')}
        className="glass-card p-3.5 rounded-2xl flex items-center space-x-3 cursor-pointer border border-white/10 hover:border-[#00D37F]/50 transition-all shadow-xl group active:scale-[0.99]"
      >
        <Search className="w-4 h-4 text-slate-400 group-hover:text-[#00D37F] transition-colors" />
        <span className="text-xs text-slate-400 font-medium tracking-tight">Search medications, NAFDAC IDs, or active ingredients...</span>
      </div>

      {/* Hackathon Innovation Grid (4 High-Impact Features) */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => setShowNafdacModal(true)}
          className="glass-card p-3 rounded-2xl border border-[#00D37F]/30 bg-[#00D37F]/5 hover:bg-[#00D37F]/10 text-left space-y-1 transition-all active:scale-95 shadow-lg group"
        >
          <div className="w-8 h-8 rounded-xl bg-[#00D37F]/20 text-[#00D37F] flex items-center justify-center border border-[#00D37F]/40">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-extrabold text-white block leading-tight group-hover:text-[#00D37F]">
            NAFDAC Anti-Fake
          </span>
          <span className="text-[9px] text-slate-400 block font-bold">MAS Scratch Code</span>
        </button>

        <button
          onClick={() => setShowAiAssistantModal(true)}
          className="glass-card p-3 rounded-2xl border border-teal-500/30 bg-teal-500/5 hover:bg-teal-500/10 text-left space-y-1 transition-all active:scale-95 shadow-lg group"
        >
          <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/40">
            <Bot className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-extrabold text-white block leading-tight group-hover:text-teal-400">
            Dr. MediRun AI
          </span>
          <span className="text-[9px] text-slate-400 block font-bold">English & Pidgin</span>
        </button>

        <button
          onClick={() => setShowEmergencySosModal(true)}
          className="glass-card p-3 rounded-2xl border border-red-500/40 bg-red-500/10 hover:bg-red-500/20 text-left space-y-1 transition-all active:scale-95 shadow-lg group relative overflow-hidden"
        >
          <div className="w-8 h-8 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center border border-red-500/50 animate-pulse">
            <Zap className="w-4 h-4 fill-red-400" />
          </div>
          <span className="text-[11px] font-extrabold text-white block leading-tight group-hover:text-red-400">
            10-Min SOS
          </span>
          <span className="text-[9px] text-red-300 block font-extrabold">Emergency Siren</span>
        </button>
      </div>

      {/* Safety Banner (Gemini Drug Interaction Checker CTA) */}
      <div 
        onClick={() => navigate('drug-detail', { id: 'drug_amoxicillin_500', openChecker: true })}
        className="relative overflow-hidden rounded-3xl p-4 bg-gradient-to-br from-emerald-950/90 via-[#0d131f] to-teal-950/90 border border-[#00D37F]/40 shadow-2xl cursor-pointer group hover:border-[#00D37F] transition-all active:scale-[0.99]"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D37F]/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex items-start justify-between relative z-10">
          <div className="space-y-1.5 max-w-[85%]">
            <div className="inline-flex items-center space-x-1.5 bg-[#00D37F]/20 border border-[#00D37F]/40 text-[#00D37F] px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-tight">
              <Sparkles className="w-3 h-3" />
              <span>Apple-Grade Intelligence</span>
            </div>
            <h3 className="font-extrabold text-sm text-white group-hover:text-[#00D37F] transition-colors tracking-tight">
              Gemini AI Drug Interaction Safeguard
            </h3>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Verify if new prescriptions safely react with your current medications in real-time.
            </p>
          </div>
          <Zap className="w-5 h-5 text-[#00D37F] shrink-0 animate-pulse mt-1" />
        </div>
      </div>

      {/* Category Horizontal Scroll */}
      <div className="space-y-2.5">
        <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
          Categories
        </h2>
        <div className="flex space-x-2.5 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all active:scale-95 ${
                  isSelected
                    ? 'bg-[#00D37F] text-black shadow-lg shadow-[#00D37F]/25 scale-105'
                    : 'glass-card text-slate-300 hover:text-white border-white/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pharmacies Near You Horizontal Scroll */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
            Vetted Pharmacies Near You
          </h2>
          <span className="text-[10px] font-bold text-[#00D37F] bg-[#00D37F]/10 px-2.5 py-0.5 rounded-full border border-[#00D37F]/20">
            Lagos Vetted
          </span>
        </div>

        <div className="flex space-x-3.5 overflow-x-auto no-scrollbar py-1">
          {pharmacies.map((pharm) => (
            <div
              key={pharm._id}
              onClick={() => navigate('search', { pharmacyId: pharm._id })}
              className="glass-card glass-card-hover min-w-[220px] p-3 rounded-3xl border border-white/10 cursor-pointer space-y-2.5 shrink-0 group"
            >
              <div className="relative h-28 rounded-2xl overflow-hidden bg-slate-800">
                <img
                  src={pharm.image}
                  alt={pharm.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold text-amber-300 flex items-center space-x-1 border border-white/10">
                  <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                  <span>{pharm.rating}</span>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xs text-white truncate group-hover:text-[#00D37F] transition-colors">{pharm.name}</h3>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                  <span>{pharm.lga}</span>
                  <span className="text-emerald-400 font-semibold">{pharm.distanceKm ? `${pharm.distanceKm} km` : '1.2 km'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Drug Discovery Two-Column Grid */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
            Medications & Essentials
          </h2>
          <button 
            onClick={() => navigate('search')}
            className="text-[11px] font-bold text-[#00D37F] hover:underline"
          >
            See All ({drugs.length})
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {filteredDrugs.map((drug) => (
            <div
              key={drug._id}
              className="glass-card glass-card-hover p-3 rounded-3xl border border-white/10 flex flex-col justify-between space-y-2.5 group"
            >
              {/* Drug Image & Badge */}
              <div 
                onClick={() => navigate('drug-detail', { id: drug._id })}
                className="relative h-32 rounded-2xl overflow-hidden bg-slate-900 cursor-pointer"
              >
                <img
                  src={drug.image}
                  alt={drug.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {(drug.isNafdacVerified ?? true) && (
                  <div className="absolute top-2 left-2 bg-[#00D37F] text-black text-[9px] font-extrabold px-2 py-0.5 rounded-full flex items-center space-x-1 shadow-md">
                    <ShieldCheck className="w-3 h-3" />
                    <span>NAFDAC {drug.nafdacNumber || 'VERIFIED'}</span>
                  </div>
                )}
              </div>

              {/* Drug Details */}
              <div 
                onClick={() => navigate('drug-detail', { id: drug._id })}
                className="space-y-1 cursor-pointer"
              >
                <span className="text-[10px] uppercase font-bold text-[#00D37F] tracking-wider">
                  {drug.category}
                </span>
                <h3 className="font-extrabold text-xs text-white line-clamp-1 group-hover:text-[#00D37F] transition-colors">
                  {drug.name}
                </h3>
                <div className="text-[10px] text-slate-400 line-clamp-1">
                  {drug.pharmacyName}
                </div>
              </div>

              {/* Price & Add Button */}
              <div className="flex items-center justify-between pt-1 border-t border-white/10">
                <span className="text-sm font-extrabold text-white">
                  ₦{drug.price.toLocaleString()}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const pharm = SEED_PHARMACIES.find((p) => p._id === drug.pharmacyId) || SEED_PHARMACIES[0];
                    addToCart(drug, pharm);
                  }}
                  className="w-8 h-8 rounded-full bg-[#00D37F] hover:bg-[#00c073] text-black flex items-center justify-center transition-all shadow-md shadow-[#00D37F]/20 active:scale-90"
                  aria-label="Add to cart"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Address Edit Modal */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-sm p-6 rounded-3xl space-y-4 border border-white/20 shadow-2xl">
            <h3 className="font-extrabold text-base text-white">Delivery Address</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Select or edit your current delivery location in Lagos State:
            </p>
            <input
              type="text"
              defaultValue={user.deliveryAddress}
              className="w-full glass-input text-white text-xs p-3.5 rounded-2xl focus:outline-none focus:border-[#00D37F]"
            />
            <div className="flex space-x-2 pt-2">
              <button
                onClick={() => setAddressModalOpen(false)}
                className="flex-1 bg-white/10 hover:bg-white/15 text-white font-bold text-xs py-3 rounded-2xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setAddressModalOpen(false);
                  showToast('Delivery location updated');
                }}
                className="flex-1 bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-xs py-3 rounded-2xl transition-all shadow-lg shadow-[#00D37F]/20"
              >
                Save Address
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hackathon Modals */}
      <NafdacMASModal isOpen={showNafdacModal} onClose={() => setShowNafdacModal(false)} />
      <AiHealthAssistantModal isOpen={showAiAssistantModal} onClose={() => setShowAiAssistantModal(false)} />
      <EmergencySosModal isOpen={showEmergencySosModal} onClose={() => setShowEmergencySosModal(false)} />
    </div>
  );
};
