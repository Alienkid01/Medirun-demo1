import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SEED_DRUGS, SEED_PHARMACIES } from '../data/seedData';
import { Drug } from '../types';
import {
  Store,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Package,
  Plus,
  Sparkles,
  TrendingUp,
  Thermometer,
  AlertCircle,
  FileText,
  Search,
  Zap,
  Check,
  X
} from 'lucide-react';
import { ShieldCheck as ShieldIcon, Store as StoreIcon, PackageCheck, AlertTriangle } from 'lucide-react';

export const PharmacyView: React.FC = () => {
  const { user, showToast, navigate, viewParams } = useApp();
  const [activeTab, setActiveTab] = useState<'orders' | 'inventory' | 'clinical' | 'compliance'>(
    viewParams.tab || 'orders'
  );

  useEffect(() => {
    if (viewParams.tab) {
      setActiveTab(viewParams.tab);
    }
  }, [viewParams.tab]);
  
  // Demo orders state
  const [orders, setOrders] = useState<any[]>([
    {
      _id: 'ORD-98231',
      consumerName: 'David Ikolo',
      consumerPhone: '+234 812 345 6789',
      deliveryAddress: '7 Akoka Road, Unilag, Lagos',
      items: [
        { name: 'Amoxicillin 500mg', quantity: 1, price: 1200, nafdac: 'A4-0192' },
        { name: 'Paracetamol 500mg', quantity: 2, price: 300, nafdac: 'A4-0012' }
      ],
      total: 2300,
      status: 'confirmed', // confirmed -> preparing (sealed) -> picked_up -> delivered
      hasPrescription: true,
      time: '12 mins ago'
    },
    {
      _id: 'ORD-77102',
      consumerName: 'Amina Bello',
      consumerPhone: '+234 802 991 3320',
      deliveryAddress: '12 Commercial Ave, Yaba, Lagos',
      items: [
        { name: 'Artemether Lumefantrine (ACT)', quantity: 1, price: 1500, nafdac: 'B4-0988' }
      ],
      total: 2000,
      status: 'preparing',
      hasPrescription: false,
      time: '28 mins ago'
    }
  ]);

  // Inventory state
  const [inventory, setInventory] = useState<Drug[]>(SEED_DRUGS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDrug, setNewDrug] = useState({
    name: '',
    category: 'OTC',
    nafdacNumber: '',
    price: '',
    stockQuantity: ''
  });

  // Clinical AI state
  const [clinicalMeds, setClinicalMeds] = useState<string>('Warfarin 5mg, Metformin 850mg');
  const [clinicalNewDrug, setClinicalNewDrug] = useState<string>('Aspirin 100mg');
  const [clinicalResult, setClinicalResult] = useState<any>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          setOrders((prev) => {
            const combined = [...data, ...prev];
            const unique = Array.from(new Map(combined.map(item => [item._id, item])).values());
            return unique;
          });
        }
      }
    } catch (err) {
      console.log('Orders fetch note:', err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateOrderStatus = async (orderId: string, nextStatus: string) => {
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
    } catch (e) {
      // fallback local update
    }

    setOrders((prev) =>
      prev.map((o) => (o._id === orderId ? { ...o, status: nextStatus } : o))
    );
    showToast(`Order #${orderId} status updated to ${nextStatus.toUpperCase()}`);
  };

  const handleAddInventory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDrug.name || !newDrug.price) {
      showToast('Please fill in drug name and price');
      return;
    }

    const created: Drug = {
      _id: 'drug_custom_' + Date.now(),
      pharmacyId: 'pharm_cleancare_unilag',
      pharmacyName: 'CleanCare Pharmacy Unilag',
      name: newDrug.name,
      category: newDrug.category as any,
      nafdacNumber: newDrug.nafdacNumber || 'A4-' + Math.floor(1000 + Math.random() * 9000),
      price: parseFloat(newDrug.price) || 1000,
      stockQuantity: parseInt(newDrug.stockQuantity) || 100,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
      isNafdacVerified: true,
      isAvailable: true,
      description: 'Newly registered pharmaceutical inventory item.'
    };

    setInventory([created, ...inventory]);
    setShowAddModal(false);
    setNewDrug({ name: '', category: 'OTC', nafdacNumber: '', price: '', stockQuantity: '' });
    showToast(`${created.name} added to pharmacy inventory`);
  };

  const handleRunClinicalCheck = async () => {
    if (!clinicalNewDrug) return;
    setAnalyzing(true);
    setClinicalResult(null);

    try {
      const res = await fetch('/api/check-interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentMedications: clinicalMeds.split(',').map((s) => s.trim()).filter(Boolean),
          newDrug: clinicalNewDrug
        })
      });

      const data = await res.json();
      setClinicalResult(data);
    } catch (err) {
      showToast('Error connecting to Gemini Clinical Engine');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="pb-36 pt-2 px-4 max-w-md mx-auto space-y-5">
      {/* Pharmacy Header & License Status */}
      <div className="glass-card p-4 rounded-3xl border border-[#00D37F]/30 bg-gradient-to-br from-[#0c141e] via-[#080810] to-[#0a1816] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D37F]/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-[#00D37F]/20 text-[#00D37F] flex items-center justify-center border border-[#00D37F]/40 shadow-lg">
              <StoreIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h1 className="text-base font-extrabold text-white tracking-tight">CleanCare Pharmacy</h1>
                <ShieldIcon className="w-4 h-4 text-[#00D37F]" />
              </div>
              <p className="text-[11px] text-slate-300">License #PCN-99812 • Yaba, Lagos</p>
            </div>
          </div>

          <div className="text-right">
            <span className="inline-flex items-center space-x-1 bg-[#00D37F]/15 border border-[#00D37F]/30 text-[#00D37F] px-2.5 py-1 rounded-full text-[10px] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#00D37F] animate-pulse"></span>
              <span>Online</span>
            </span>
          </div>
        </div>

        {/* Cold-Chain Telemetry Chip */}
        <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
            <Thermometer className="w-4 h-4" />
            <span>Cold-Chain Box: 4.1°C (Optimal)</span>
          </div>
          <span className="text-[10px] text-slate-400 font-bold bg-white/5 px-2 py-0.5 rounded-full">
            NAFDAC Certified
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="glass-card p-3 rounded-2xl border border-white/10 text-center space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Today's Orders</span>
          <span className="text-lg font-black text-white">18</span>
        </div>
        <div className="glass-card p-3 rounded-2xl border border-[#00D37F]/30 text-center space-y-1 bg-[#00D37F]/5">
          <span className="text-[10px] text-[#00D37F] font-bold uppercase tracking-wider block">Pending Seal</span>
          <span className="text-lg font-black text-[#00D37F]">
            {orders.filter(o => o.status === 'confirmed').length}
          </span>
        </div>
        <div className="glass-card p-3 rounded-2xl border border-white/10 text-center space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Gross Revenue</span>
          <span className="text-sm font-extrabold text-white">₦184.5k</span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="grid grid-cols-4 p-1 bg-white/5 rounded-2xl border border-white/10 text-[11px] font-extrabold">
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-2 rounded-xl transition-all ${
            activeTab === 'orders' ? 'bg-[#00D37F] text-black shadow-lg shadow-[#00D37F]/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          Orders
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`py-2 rounded-xl transition-all ${
            activeTab === 'inventory' ? 'bg-[#00D37F] text-black shadow-lg shadow-[#00D37F]/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          Inventory
        </button>
        <button
          onClick={() => setActiveTab('clinical')}
          className={`py-2 rounded-xl transition-all ${
            activeTab === 'clinical' ? 'bg-[#00D37F] text-black shadow-lg shadow-[#00D37F]/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          Clinical AI
        </button>
        <button
          onClick={() => setActiveTab('compliance')}
          className={`py-2 rounded-xl transition-all ${
            activeTab === 'compliance' ? 'bg-[#00D37F] text-black shadow-lg shadow-[#00D37F]/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          NAFDAC
        </button>
      </div>

      {/* TAB 1: INCOMING ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-extrabold uppercase text-slate-400 tracking-widest">
              Live Customer Dispensing Queue
            </h2>
            <span className="text-[10px] text-[#00D37F] font-bold">Auto-Syncing</span>
          </div>

          {orders.map((ord) => (
            <div key={ord._id} className="glass-card p-4 rounded-3xl border border-white/10 space-y-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div>
                  <span className="text-xs font-extrabold text-white">{ord.consumerName}</span>
                  <span className="text-[10px] text-slate-400 block">{ord.deliveryAddress}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-[#00D37F] block">
                    ₦{ord.total ? ord.total.toLocaleString() : '2,300'}
                  </span>
                  <span className="text-[9px] text-slate-400 font-bold">{ord.time || 'Just now'}</span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">Prescription / OTC Items:</span>
                {ord.items?.map((it: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between bg-black/30 p-2 rounded-xl border border-white/5 text-xs">
                    <span className="font-bold text-slate-200">{it.name} (x{it.quantity})</span>
                    <span className="text-[10px] text-[#00D37F] bg-[#00D37F]/10 px-2 py-0.5 rounded-md font-mono">
                      NAFDAC {it.nafdac || 'Verified'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-1 flex items-center justify-between gap-2">
                {ord.status === 'confirmed' ? (
                  <button
                    onClick={() => handleUpdateOrderStatus(ord._id, 'preparing')}
                    className="flex-1 bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-xs py-2.5 rounded-2xl flex items-center justify-center space-x-1.5 shadow-lg shadow-[#00D37F]/20 active:scale-95 transition-all"
                  >
                    <PackageCheck className="w-4 h-4" />
                    <span>Verify & Seal Package</span>
                  </button>
                ) : ord.status === 'preparing' ? (
                  <button
                    onClick={() => handleUpdateOrderStatus(ord._id, 'picked_up')}
                    className="flex-1 bg-emerald-500/20 border border-[#00D37F]/50 text-[#00D37F] font-extrabold text-xs py-2.5 rounded-2xl flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Ready for Express Rider</span>
                  </button>
                ) : (
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/30">
                    Order Picked Up by Express Courier
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: INVENTORY & STOCK MANAGEMENT */}
      {activeTab === 'inventory' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-extrabold uppercase text-slate-400 tracking-widest">
              Pharmacy Stock ({inventory.length} Meds)
            </h2>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-[#00D37F] text-black font-extrabold text-xs px-3 py-1.5 rounded-full flex items-center space-x-1 shadow-md hover:bg-[#00c073]"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
              <span>Add Drug</span>
            </button>
          </div>

          <div className="space-y-2">
            {inventory.map((drug) => (
              <div key={drug._id} className="glass-card p-3 rounded-2xl border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3 min-w-0">
                  <img src={drug.image} alt={drug.name} className="w-12 h-12 rounded-xl object-cover bg-slate-800 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="font-bold text-xs text-white truncate">{drug.name}</h3>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-0.5">
                      <span className="text-[#00D37F] font-bold">NAFDAC {drug.nafdacNumber}</span>
                      <span>• Stock: {drug.stockQuantity}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-white block">₦{drug.price.toLocaleString()}</span>
                  <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Add Drug Modal */}
          {showAddModal && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
              <form onSubmit={handleAddInventory} className="glass-card w-full max-w-sm p-6 rounded-3xl space-y-4 border border-white/20 shadow-2xl">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-base text-white">Add New Pharmaceutical Stock</h3>
                  <button type="button" onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Medication Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ciprofloxacin 500mg"
                      value={newDrug.name}
                      onChange={(e) => setNewDrug({ ...newDrug, name: e.target.value })}
                      className="w-full glass-input text-white p-3 rounded-xl focus:border-[#00D37F]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-300 font-bold mb-1">Category</label>
                      <select
                        value={newDrug.category}
                        onChange={(e) => setNewDrug({ ...newDrug, category: e.target.value })}
                        className="w-full bg-slate-900 text-white p-3 rounded-xl border border-white/10"
                      >
                        <option value="OTC">OTC</option>
                        <option value="Antibiotics">Antibiotics</option>
                        <option value="Pain Relief">Pain Relief</option>
                        <option value="Malaria">Malaria</option>
                        <option value="Vitamins">Vitamins</option>
                        <option value="Diabetes">Diabetes</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-bold mb-1">NAFDAC Reg No.</label>
                      <input
                        type="text"
                        placeholder="A4-8839"
                        value={newDrug.nafdacNumber}
                        onChange={(e) => setNewDrug({ ...newDrug, nafdacNumber: e.target.value })}
                        className="w-full glass-input text-white p-3 rounded-xl focus:border-[#00D37F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-300 font-bold mb-1">Unit Price (₦)</label>
                      <input
                        type="number"
                        required
                        placeholder="1500"
                        value={newDrug.price}
                        onChange={(e) => setNewDrug({ ...newDrug, price: e.target.value })}
                        className="w-full glass-input text-white p-3 rounded-xl focus:border-[#00D37F]"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-bold mb-1">Stock Quantity</label>
                      <input
                        type="number"
                        placeholder="100"
                        value={newDrug.stockQuantity}
                        onChange={(e) => setNewDrug({ ...newDrug, stockQuantity: e.target.value })}
                        className="w-full glass-input text-white p-3 rounded-xl focus:border-[#00D37F]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 bg-white/10 text-white font-bold text-xs py-3 rounded-2xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-xs py-3 rounded-2xl shadow-lg shadow-[#00D37F]/20"
                  >
                    Save Stock Item
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CLINICAL AI ASSISTANT FOR PHARMACIST */}
      {activeTab === 'clinical' && (
        <div className="glass-card p-5 rounded-3xl border border-[#00D37F]/40 space-y-4 bg-gradient-to-br from-[#101422] via-[#0d141e] to-[#080c14] shadow-2xl">
          <div className="flex items-center space-x-3 border-b border-white/10 pb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00D37F]/20 text-[#00D37F] flex items-center justify-center border border-[#00D37F]/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">Pharmacist Clinical Interaction Checker</h3>
              <p className="text-[10px] text-slate-400">Powered by Gemini AI Clinical Model</p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-bold mb-1">Patient Existing Regimen:</label>
              <input
                type="text"
                value={clinicalMeds}
                onChange={(e) => setClinicalMeds(e.target.value)}
                className="w-full glass-input text-white p-3 rounded-2xl focus:border-[#00D37F]"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Drug to Dispense:</label>
              <input
                type="text"
                value={clinicalNewDrug}
                onChange={(e) => setClinicalNewDrug(e.target.value)}
                className="w-full glass-input text-white p-3 rounded-2xl font-bold border-[#00D37F]/40"
              />
            </div>

            <button
              onClick={handleRunClinicalCheck}
              disabled={analyzing}
              className="w-full bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold py-3.5 rounded-2xl flex items-center justify-center space-x-2 shadow-xl shadow-[#00D37F]/25 active:scale-95 transition-all"
            >
              {analyzing ? (
                <span>Gemini Analyzing Clinical Contraindications...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Run Pharmacist Interaction Review</span>
                </>
              )}
            </button>

            {clinicalResult && (
              <div className="p-4 rounded-2xl bg-black/40 border border-[#00D37F]/40 space-y-2 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="font-black text-white uppercase text-[11px]">Clinical Verdict:</span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    clinicalResult.severity === 'severe' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-[#00D37F]'
                  }`}>
                    {clinicalResult.severity.toUpperCase()} RISK
                  </span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">{clinicalResult.recommendation}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: COMPLIANCE & NAFDAC REGISTRY */}
      {activeTab === 'compliance' && (
        <div className="glass-card p-5 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h3 className="font-extrabold text-sm text-white">NAFDAC Regulatory Compliance Log</h3>
              <p className="text-[10px] text-slate-400">Pharmacists Council of Nigeria (PCN) Standard</p>
            </div>
            <ShieldIcon className="w-6 h-6 text-[#00D37F]" />
          </div>

          <div className="space-y-2 text-xs">
            <div className="bg-black/30 p-3 rounded-2xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">PCN Pharmacy License</span>
                <span className="text-[10px] text-slate-400">License ID: PCN-2026-99812</span>
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-[#00D37F] font-bold px-2.5 py-1 rounded-full border border-[#00D37F]/30">
                VERIFIED
              </span>
            </div>

            <div className="bg-black/30 p-3 rounded-2xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Cold-Chain Log Audit</span>
                <span className="text-[10px] text-slate-400">24h Temperature Trace (2°C - 8°C)</span>
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-[#00D37F] font-bold px-2.5 py-1 rounded-full border border-[#00D37F]/30">
                100% PASS
              </span>
            </div>

            <div className="bg-black/30 p-3 rounded-2xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Batch Expiry Tracking</span>
                <span className="text-[10px] text-slate-400">0 expired medications flagged</span>
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-[#00D37F] font-bold px-2.5 py-1 rounded-full border border-[#00D37F]/30">
                CLEAN
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
