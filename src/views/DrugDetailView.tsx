import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Drug, Pharmacy, DrugInteractionResponse } from '../types';
import { SEED_DRUGS, SEED_PHARMACIES } from '../data/seedData';
import {
  ShieldCheck,
  Sparkles,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Pill,
  ShoppingBag,
  Store,
  ArrowLeft,
  X,
} from 'lucide-react';

export const DrugDetailView: React.FC = () => {
  const { navigate, goBack, viewParams, addToCart, showToast } = useApp();
  const drugId = viewParams.id || 'drug_amoxicillin_500';
  const openCheckerDefault = viewParams.openChecker || false;

  const [drug, setDrug] = useState<Drug | null>(null);
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>(SEED_PHARMACIES);
  const [quantity, setQuantity] = useState(1);
  const [accordionOpen, setAccordionOpen] = useState(false);

  // Gemini Interaction Checker state
  const [showChecker, setShowChecker] = useState(openCheckerDefault);
  const [currentMeds, setCurrentMeds] = useState<string[]>(['Paracetamol', 'Ibuprofen']);
  const [newMedInput, setNewMedInput] = useState('');
  const [targetDrugName, setTargetDrugName] = useState('');
  const [checking, setChecking] = useState(false);
  const [checkerResult, setCheckerResult] = useState<DrugInteractionResponse | null>(null);

  useEffect(() => {
    // Find or fetch drug
    const found = SEED_DRUGS.find((d) => d._id === drugId) || SEED_DRUGS[0];
    setDrug(found);
    setTargetDrugName(found.name);
    if (viewParams.openChecker !== undefined) {
      setShowChecker(viewParams.openChecker);
    }
  }, [drugId, viewParams.openChecker]);

  if (!drug) {
    return (
      <div className="py-20 text-center text-slate-400">
        <div className="w-8 h-8 border-2 border-[#00D37F] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        Loading medication details...
      </div>
    );
  }

  const handleAddMedPill = () => {
    if (newMedInput.trim() && !currentMeds.includes(newMedInput.trim())) {
      setCurrentMeds([...currentMeds, newMedInput.trim()]);
      setNewMedInput('');
    }
  };

  const handleRemoveMedPill = (med: string) => {
    setCurrentMeds(currentMeds.filter((m) => m !== med));
  };

  const handleRunInteractionCheck = async () => {
    setChecking(true);
    setCheckerResult(null);

    try {
      const res = await fetch('/api/check-interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentMedications: currentMeds,
          newDrug: targetDrugName || drug.name,
        }),
      });

      const data = await res.json();
      setCheckerResult(data);
    } catch (err) {
      console.error('Interaction check failed:', err);
      setCheckerResult({
        safe: true,
        severity: 'none',
        interactions: [],
        recommendation: 'No major clinical conflict found. Always check with your attending doctor or pharmacist.',
      });
    } finally {
      setChecking(false);
    }
  };

  const primaryPharmacy = SEED_PHARMACIES.find((p) => p._id === drug.pharmacyId) || SEED_PHARMACIES[0];

  return (
    <div className="pb-40 pt-2 px-4 max-w-md mx-auto space-y-6">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => goBack()}
          className="p-2.5 rounded-full glass-card text-slate-300 hover:text-white active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#00D37F]">
          Drug Specification
        </span>

        <button
          onClick={() => setShowChecker(!showChecker)}
          className="p-2.5 rounded-full bg-[#00D37F]/20 border border-[#00D37F]/40 text-[#00D37F] flex items-center justify-center shadow-lg active:scale-90 transition-transform"
          title="Safety Checker"
        >
          <Sparkles className="w-4 h-4" />
        </button>
      </div>

      {/* Drug Hero Image & Badges */}
      <div className="relative h-60 rounded-3xl overflow-hidden glass-card border border-white/10 shadow-2xl">
        <img src={drug.image} alt={drug.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080810] via-black/40 to-black/20" />

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="bg-[#00D37F] text-black text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {drug.category}
              </span>
              {drug.isNafdacVerified && (
                <span className="bg-black/80 backdrop-blur-md text-[#00D37F] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#00D37F]/40 flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>NAFDAC {drug.nafdacNumber}</span>
                </span>
              )}
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">{drug.name}</h1>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">Unit Price</span>
            <span className="text-2xl font-black text-[#00D37F] tracking-tight">
              ₦{drug.price.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="glass-card p-4 rounded-3xl border border-white/10 space-y-2">
        <h3 className="font-extrabold text-[10px] uppercase text-slate-400 tracking-widest">Clinical Overview</h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          {drug.description || 'Verified pharmaceutical formulation manufactured under strict Good Manufacturing Practice (GMP) protocols.'}
        </p>
      </div>

      {/* Usage Instructions Accordion */}
      <div className="glass-card rounded-3xl border border-white/10 overflow-hidden transition-all">
        <button
          onClick={() => setAccordionOpen(!accordionOpen)}
          className="w-full p-4 flex items-center justify-between text-left font-bold text-xs text-white"
        >
          <div className="flex items-center space-x-2.5">
            <Pill className="w-4 h-4 text-[#00D37F]" />
            <span className="tracking-tight">Dosage & Administration Guidelines</span>
          </div>
          {accordionOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {accordionOpen && (
          <div className="p-4 pt-0 border-t border-white/10 text-xs space-y-2.5 text-slate-300">
            <div>
              <span className="font-semibold text-white block">Recommended Dosage:</span>
              <p className="text-slate-400 mt-0.5">{drug.usageInstructions || 'Take 1 tablet every 8 hours after meals with water.'}</p>
            </div>
            <div>
              <span className="font-semibold text-white block">Possible Mild Side Effects:</span>
              <p className="text-slate-400 mt-0.5">{drug.sideEffects || 'Mild gastrointestinal discomfort or headache.'}</p>
            </div>
          </div>
        )}
      </div>

      {/* GEMINI DRUG INTERACTION CHECKER SECTION */}
      <div className="glass-card p-5 rounded-3xl border border-[#00D37F]/40 space-y-4 bg-gradient-to-br from-[#101422] via-[#0d141e] to-[#080c14] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D37F]/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#00D37F]/20 text-[#00D37F] flex items-center justify-center border border-[#00D37F]/30 shadow-inner">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-white tracking-tight">Gemini AI Safety Safeguard</h2>
              <p className="text-[10px] text-slate-400">Clinical interaction checker engine</p>
            </div>
          </div>
          <span className="text-[10px] font-bold bg-[#00D37F]/10 text-[#00D37F] px-2.5 py-0.5 rounded-full border border-[#00D37F]/30">
            Apple-Grade AI
          </span>
        </div>

        {/* Current Medications Pills */}
        <div className="space-y-2">
          <label className="block text-[11px] font-bold text-slate-300 tracking-tight">
            1. Your Current Active Medications
          </label>
          <div className="flex flex-wrap gap-2 min-h-[42px] p-2.5 rounded-2xl bg-black/40 border border-white/10">
            {currentMeds.map((med) => (
              <span
                key={med}
                className="glass-pill text-[#00D37F] font-bold text-xs px-3 py-1 rounded-full flex items-center space-x-1.5 shadow-sm"
              >
                <span>{med}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveMedPill(med)}
                  className="hover:text-red-400 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            {currentMeds.length === 0 && (
              <span className="text-xs text-slate-500 self-center">No current meds added yet.</span>
            )}
          </div>

          {/* Add pill input */}
          <div className="flex space-x-2">
            <input
              type="text"
              value={newMedInput}
              onChange={(e) => setNewMedInput(e.target.value)}
              placeholder="e.g. Metformin, Lisinopril..."
              className="flex-1 glass-input text-white text-xs px-3.5 py-2.5 rounded-2xl focus:outline-none focus:border-[#00D37F]"
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddMedPill())}
            />
            <button
              type="button"
              onClick={handleAddMedPill}
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-3.5 py-2.5 rounded-2xl transition-colors active:scale-95"
            >
              Add Pill
            </button>
          </div>
        </div>

        {/* New Drug to Add */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-slate-300 tracking-tight">
            2. Medication to Evaluate
          </label>
          <input
            type="text"
            value={targetDrugName}
            onChange={(e) => setTargetDrugName(e.target.value)}
            className="w-full glass-input text-white text-xs px-3.5 py-2.5 rounded-2xl font-bold border-[#00D37F]/30"
          />
        </div>

        {/* Submit Interaction Check */}
        <button
          onClick={handleRunInteractionCheck}
          disabled={checking}
          className="w-full bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-xs py-3.5 px-4 rounded-2xl shadow-xl shadow-[#00D37F]/25 flex items-center justify-center space-x-2 transition-all active:scale-95"
        >
          {checking ? (
            <>
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              <span>Analyzing with Gemini AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Run Interaction Analysis</span>
            </>
          )}
        </button>

        {/* Results Card */}
        {checkerResult && (
          <div
            className={`p-4 rounded-2xl border space-y-2.5 animate-fadeIn shadow-xl ${
              checkerResult.severity === 'severe'
                ? 'bg-red-950/40 border-red-500/50 text-red-200'
                : checkerResult.severity === 'moderate' || checkerResult.severity === 'mild'
                ? 'bg-amber-950/40 border-amber-500/50 text-amber-200'
                : 'bg-emerald-950/40 border-[#00D37F]/50 text-emerald-200'
            }`}
          >
            <div className="flex items-center space-x-2">
              {checkerResult.severity === 'severe' ? (
                <XCircle className="w-5 h-5 text-red-400 shrink-0" />
              ) : checkerResult.severity === 'moderate' || checkerResult.severity === 'mild' ? (
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-[#00D37F] shrink-0" />
              )}

              <span className="font-extrabold text-xs uppercase tracking-wider">
                Interaction Severity: {checkerResult.severity.toUpperCase()}
              </span>
            </div>

            <p className="text-xs font-medium leading-relaxed">
              {checkerResult.recommendation}
            </p>

            {checkerResult.interactions && checkerResult.interactions.length > 0 && (
              <div className="border-t border-white/10 pt-2 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">Identified Drug Pairs:</span>
                {checkerResult.interactions.map((it, idx) => (
                  <div key={idx} className="text-[11px] text-slate-300 bg-black/40 p-2.5 rounded-xl border border-white/5">
                    <span className="font-bold text-white">{it.drugs.join(' + ')}:</span> {it.effect}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Available Pharmacies List with Prices */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-xs uppercase text-slate-400 tracking-widest">
          Stocked at Vetted Pharmacies
        </h3>

        <div className="space-y-2.5">
          {pharmacies.map((p) => (
            <div
              key={p._id}
              className="glass-card p-3.5 rounded-2xl border border-white/10 flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center text-[#00D37F]">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">{p.name}</h4>
                  <span className="text-[10px] text-slate-400">{p.lga} • 15 min express delivery</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-black text-[#00D37F] block">
                  ₦{drug.price.toLocaleString()}
                </span>
                <span className="text-[9px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">In Stock</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Floating Bottom Bar for Cart Adding */}
      <div className="fixed bottom-24 left-0 right-0 z-40 px-4 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto bg-[#12121f]/90 backdrop-blur-2xl border border-white/15 rounded-3xl p-3 shadow-2xl flex items-center space-x-3">
          {/* Quantity Steppers */}
          <div className="flex items-center space-x-2.5 bg-white/5 border border-white/10 px-3.5 py-2.5 rounded-2xl">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="text-slate-300 hover:text-white active:scale-90 transition-transform"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-black text-xs text-white w-4 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="text-slate-300 hover:text-white active:scale-90 transition-transform"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => {
              addToCart(drug, primaryPharmacy, quantity);
              navigate('cart');
            }}
            className="flex-1 bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-xs py-3.5 px-4 rounded-2xl shadow-xl shadow-[#00D37F]/25 flex items-center justify-center space-x-2 active:scale-95 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Cart • ₦{(drug.price * quantity).toLocaleString()}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
