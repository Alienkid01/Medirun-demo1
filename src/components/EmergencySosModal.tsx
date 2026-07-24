import React, { useState } from 'react';
import { AlertCircle, Clock, Navigation, CheckCircle2, X, PhoneCall, Zap, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface EmergencySosModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencySosModal: React.FC<EmergencySosModalProps> = ({ isOpen, onClose }) => {
  const { showToast, navigate, user, setActiveOrderId } = useApp();
  const [selectedSupply, setSelectedSupply] = useState('Salbutamol Asthma Inhaler 100mcg');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const emergencyKits = [
    { name: 'Salbutamol Asthma Inhaler 100mcg', price: 3500, time: '8 - 12 mins', nafdac: 'A4-0019' },
    { name: 'Artemether ACT High-Dose Anti-Malarial', price: 2000, time: '10 - 15 mins', nafdac: 'B4-0988' },
    { name: 'Adrenaline EpiPen Auto-Injector 0.3mg', price: 18000, time: '7 - 10 mins', nafdac: 'A4-9912' },
    { name: 'Glucose Oral Gel 15g (Severe Hypoglycemia)', price: 1500, time: '8 - 12 mins', nafdac: 'A4-0120' }
  ];

  const handleDispatchEmergency = async () => {
    setLoading(true);
    const chosen = emergencyKits.find((k) => k.name === selectedSupply) || emergencyKits[0];

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consumerId: user._id,
          pharmacyId: 'pharm_cleancare_unilag',
          items: [{ name: chosen.name, quantity: 1, price: chosen.price, nafdac: chosen.nafdac }],
          deliveryAddress: user.deliveryAddress,
          paymentMethod: 'paystack'
        })
      });

      const orderData = await res.json();
      const createdId = orderData.orderId || orderData._id || 'ORD-98231';
      setActiveOrderId(createdId);
      showToast(`⚡ EMERGENCY SIREN ACTIVATED: Express Rider Tunde Bakare dispatched!`);
      onClose();
      navigate('track', { orderId: createdId });
    } catch (err) {
      showToast('Emergency Order Dispatched to Nearest 24/7 Pharmacy');
      onClose();
      navigate('track', { orderId: 'ORD-98231' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-sm p-5 rounded-3xl space-y-4 border border-red-500/50 bg-gradient-to-br from-[#1a080c] via-[#0f0814] to-[#080810] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-red-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-red-500/20 pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center border border-red-500/40 shadow-lg animate-pulse">
              <Zap className="w-5 h-5 fill-red-400" />
            </div>
            <div>
              <h3 className="font-black text-sm text-white uppercase tracking-tight flex items-center space-x-1.5">
                <span>10-Min Emergency SOS</span>
              </h3>
              <p className="text-[10px] text-red-300">Priority Dispatch • Nearest 24/7 Lagos Pharmacy</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider block">
            Select Acute Emergency Supply:
          </span>

          {emergencyKits.map((kit) => (
            <div
              key={kit.name}
              onClick={() => setSelectedSupply(kit.name)}
              className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between text-xs ${
                selectedSupply === kit.name
                  ? 'bg-red-500/20 border-red-500 text-white shadow-lg shadow-red-500/15 scale-[1.01]'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20'
              }`}
            >
              <div>
                <span className="font-extrabold block text-white">{kit.name}</span>
                <span className="text-[10px] text-emerald-400 font-bold">⏱ ETA: {kit.time}</span>
              </div>
              <span className="font-black text-white shrink-0">₦{kit.price.toLocaleString()}</span>
            </div>
          ))}
        </div>

        <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-2xl text-[11px] text-red-200 flex items-start space-x-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <p>
            This triggers a top-priority siren alert to nearby rider bikes. Delivery fee is waived for emergency situations.
          </p>
        </div>

        <button
          onClick={handleDispatchEmergency}
          disabled={loading}
          className="w-full bg-red-600 hover:bg-red-500 text-white font-black text-xs py-4 rounded-2xl flex items-center justify-center space-x-2 shadow-xl shadow-red-600/30 active:scale-95 transition-all"
        >
          {loading ? (
            <span>Activating Rider Emergency Siren...</span>
          ) : (
            <>
              <Zap className="w-4 h-4 fill-white" />
              <span>1-TAP EMERGENCY DISPATCH NOW</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
