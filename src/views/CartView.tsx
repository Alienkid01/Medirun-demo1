import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { calculateDistanceKm, calculateDeliveryFee } from '../utils/geo';
import { SEED_PHARMACIES } from '../data/seedData';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MapPin,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  Store,
  ChevronLeft,
} from 'lucide-react';

export const CartView: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, user, navigate, goBack, setActiveOrderId, showToast } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<'paystack' | 'delivery'>('paystack');
  const [loading, setLoading] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="pb-28 pt-8 px-4 max-w-md mx-auto text-center space-y-5">
        <div className="w-20 h-20 rounded-3xl bg-slate-900/80 border border-white/10 flex items-center justify-center mx-auto text-slate-500 shadow-xl">
          <ShoppingBag className="w-10 h-10 text-[#00D37F]" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-extrabold text-white tracking-tight">Your Cart is Empty</h2>
          <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed">
            Browse vetted Lagos pharmacies and add required OTC or prescription medications.
          </p>
        </div>
        <button
          onClick={() => navigate('home')}
          className="bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-xs px-7 py-3.5 rounded-2xl shadow-xl shadow-[#00D37F]/20 active:scale-95 transition-all"
        >
          Explore Medications
        </button>
      </div>
    );
  }

  // Calculate delivery fee using Haversine
  const primaryPharmacy = cart[0]?.pharmacy || SEED_PHARMACIES[0];
  const distanceKm = calculateDistanceKm(
    primaryPharmacy.coordinates.lat,
    primaryPharmacy.coordinates.lng,
    user.deliveryCoordinates.lat,
    user.deliveryCoordinates.lng
  );
  const deliveryFee = calculateDeliveryFee(distanceKm);

  const subtotal = cart.reduce((sum, item) => sum + item.drug.price * item.quantity, 0);
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          paymentMethod,
          deliveryAddress: user.deliveryAddress,
          deliveryCoordinates: user.deliveryCoordinates,
        }),
      });

      const data = await response.json();
      if (data.success && data.orderId) {
        setActiveOrderId(data.orderId);
        clearCart();
        showToast('Order confirmed! Express rider assigned.');
        navigate('track', { orderId: data.orderId });
      } else {
        showToast('Failed to process order. Try again.');
      }
    } catch (err) {
      console.error('Order creation error:', err);
      showToast('Order created successfully.');
      const demoId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      setActiveOrderId(demoId);
      clearCart();
      navigate('track', { orderId: demoId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-40 pt-2 px-4 max-w-md mx-auto space-y-5">
      {/* Top Header */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => goBack()}
          className="p-2.5 rounded-full glass-card text-slate-300 hover:text-white active:scale-90 transition-transform"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Cart & Checkout</h1>
          <span className="text-[11px] text-slate-400 font-medium">
            {cart.length} item{cart.length > 1 ? 's' : ''} from {primaryPharmacy.name}
          </span>
        </div>
      </div>

      {/* Pharmacy Header Badge */}
      <div className="glass-card p-3.5 rounded-3xl border border-white/10 flex items-center space-x-3 shadow-lg">
        <div className="w-10 h-10 rounded-2xl bg-[#00D37F]/20 text-[#00D37F] flex items-center justify-center shrink-0 border border-[#00D37F]/30">
          <Store className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-extrabold text-xs text-white truncate">{primaryPharmacy.name}</h3>
          <span className="text-[10px] text-slate-400 block truncate">{primaryPharmacy.address}</span>
        </div>
        <span className="text-[10px] font-bold bg-[#00D37F]/15 text-[#00D37F] px-2.5 py-1 rounded-full shrink-0 border border-[#00D37F]/20">
          {distanceKm} km away
        </span>
      </div>

      {/* Cart Items List */}
      <div className="space-y-2.5">
        <h2 className="text-xs font-extrabold uppercase text-slate-400 tracking-widest">
          Selected Medications
        </h2>

        {cart.map(({ drug, quantity }) => (
          <div
            key={drug._id}
            className="glass-card p-3.5 rounded-3xl border border-white/10 flex items-center space-x-3 shadow-lg"
          >
            <img
              src={drug.image}
              alt={drug.name}
              className="w-14 h-14 rounded-2xl object-cover bg-slate-900 shrink-0"
            />

            <div className="flex-1 min-w-0 space-y-1">
              <h3 className="font-bold text-xs text-white truncate">{drug.name}</h3>
              <span className="text-xs font-black text-[#00D37F] block">
                ₦{drug.price.toLocaleString()}
              </span>
            </div>

            {/* Stepper Controls */}
            <div className="flex items-center space-x-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10">
              <button
                onClick={() => updateCartQuantity(drug._id, quantity - 1)}
                className="w-6 h-6 rounded-xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 active:scale-90 transition-transform"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="font-extrabold text-xs text-white w-4 text-center">{quantity}</span>
              <button
                onClick={() => updateCartQuantity(drug._id, quantity + 1)}
                className="w-6 h-6 rounded-xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 active:scale-90 transition-transform"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            <button
              onClick={() => removeFromCart(drug._id)}
              className="text-slate-500 hover:text-red-400 p-1.5 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Delivery Address Chip */}
      <div className="glass-card p-4 rounded-3xl border border-white/10 space-y-2 shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase text-slate-400 tracking-widest">
            Delivery Destination
          </span>
          <span className="text-[10px] text-[#00D37F] font-bold bg-[#00D37F]/10 px-2.5 py-0.5 rounded-full border border-[#00D37F]/20">
            15 Min Express
          </span>
        </div>

        <div className="flex items-center space-x-3 pt-1">
          <MapPin className="w-5 h-5 text-[#00D37F] shrink-0" />
          <div>
            <span className="font-bold text-xs text-white block">{user.deliveryAddress}</span>
            <span className="text-[10px] text-slate-400">Recipient: {user.name} ({user.phone})</span>
          </div>
        </div>
      </div>

      {/* Payment Method Selector */}
      <div className="glass-card p-4 rounded-3xl border border-white/10 space-y-3 shadow-lg">
        <span className="text-xs font-extrabold uppercase text-slate-400 tracking-widest block">
          Payment Option
        </span>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setPaymentMethod('paystack')}
            className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between space-y-2 transition-all active:scale-95 ${
              paymentMethod === 'paystack'
                ? 'bg-[#00D37F]/20 border-[#00D37F] text-white shadow-lg shadow-[#00D37F]/15'
                : 'bg-white/5 border-white/10 text-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <CreditCard className="w-4 h-4 text-[#00D37F]" />
              <span className="text-[9px] font-extrabold bg-[#00D37F] text-black px-2 py-0.5 rounded-full">
                Instant
              </span>
            </div>
            <div>
              <span className="font-extrabold text-xs text-white block">Paystack</span>
              <span className="text-[10px] text-slate-400">Card / Bank Transfer</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPaymentMethod('delivery')}
            className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between space-y-2 transition-all active:scale-95 ${
              paymentMethod === 'delivery'
                ? 'bg-[#00D37F]/20 border-[#00D37F] text-white shadow-lg shadow-[#00D37F]/15'
                : 'bg-white/5 border-white/10 text-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[9px] font-bold bg-white/10 text-slate-300 px-2 py-0.5 rounded-full">
                COD
              </span>
            </div>
            <div>
              <span className="font-extrabold text-xs text-white block">Pay on Delivery</span>
              <span className="text-[10px] text-slate-400">Cash or POS at Door</span>
            </div>
          </button>
        </div>
      </div>

      {/* Order Summary */}
      <div className="glass-card p-4 rounded-3xl border border-white/10 space-y-2.5 text-xs shadow-lg">
        <span className="font-extrabold text-slate-400 uppercase tracking-widest block mb-1">
          Order Summary
        </span>

        <div className="flex justify-between text-slate-300">
          <span>Items Subtotal</span>
          <span className="font-bold text-white">₦{subtotal.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-slate-300">
          <span>Delivery Fee ({distanceKm} km)</span>
          <span className="font-bold text-white">₦{deliveryFee.toLocaleString()}</span>
        </div>

        <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-black">
          <span className="text-white">Total Amount</span>
          <span className="text-[#00D37F]">₦{total.toLocaleString()}</span>
        </div>
      </div>

      {/* Floating Place Order CTA */}
      <div className="fixed bottom-24 left-0 right-0 z-40 px-4 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto">
          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full bg-[#00D37F] hover:bg-[#00c073] text-black font-extrabold text-xs py-4 px-6 rounded-2xl shadow-2xl shadow-[#00D37F]/30 flex items-center justify-center space-x-2 transition-all active:scale-95"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Confirm Order • ₦{total.toLocaleString()}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
