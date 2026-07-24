import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, X, Search, Sparkles, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NafdacMASModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NafdacMASModal: React.FC<NafdacMASModalProps> = ({ isOpen, onClose }) => {
  const { showToast } = useApp();
  const [scratchCode, setScratchCode] = useState('7738-9921-4402');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scratchCode) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/nafdac-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scratchCode })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      showToast('Error connecting to NAFDAC Central Registry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-sm p-5 rounded-3xl space-y-4 border border-[#00D37F]/40 bg-gradient-to-br from-[#0c1420] via-[#080b12] to-[#0d1816] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-[#00D37F]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#00D37F]/20 text-[#00D37F] flex items-center justify-center border border-[#00D37F]/40 shadow-lg">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">NAFDAC Anti-Fake Scanner</h3>
              <p className="text-[10px] text-slate-300">Mobile Authentication Service (MAS)</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleVerify} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center justify-between">
              <span>Scratch-Off Code (10 to 12 digits):</span>
              <button
                type="button"
                onClick={() => setScratchCode('0000-0000-0000')}
                className="text-[9px] text-amber-400 font-bold underline"
              >
                Test Fake Code
              </button>
            </label>
            <input
              type="text"
              value={scratchCode}
              onChange={(e) => setScratchCode(e.target.value)}
              placeholder="e.g. 7738-9921-4402"
              className="w-full glass-input text-white text-center text-sm font-mono tracking-widest p-3 rounded-2xl border-[#00D37F]/30 focus:border-[#00D37F]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold py-3.5 rounded-2xl flex items-center justify-center space-x-2 shadow-xl shadow-[#00D37F]/25 active:scale-95 transition-all"
          >
            {loading ? (
              <span>Connecting to NAFDAC MAS Registry...</span>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Verify Anti-Counterfeit Scratch PIN</span>
              </>
            )}
          </button>
        </form>

        {result && (
          <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2.5 animate-fadeIn text-xs">
            {result.verified ? (
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-[#00D37F]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="font-extrabold text-xs">{result.status}</span>
                </div>
                <div className="space-y-1 text-slate-300 text-[11px] bg-white/5 p-2.5 rounded-xl border border-white/5">
                  <p><strong className="text-white">Product:</strong> {result.productName}</p>
                  <p><strong className="text-white">NAFDAC Reg:</strong> {result.nafdacNumber}</p>
                  <p><strong className="text-white">Manufacturer:</strong> {result.manufacturer}</p>
                  <p><strong className="text-white">Batch:</strong> {result.batchNumber} • Expiry: {result.expiryDate}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-red-400">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <span className="font-black text-xs">{result.status}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-200 bg-red-950/40 p-2.5 rounded-xl border border-red-500/30">
                  {result.message}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
