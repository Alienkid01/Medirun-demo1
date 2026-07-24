import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bike,
  Navigation,
  Phone,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Clock,
  TrendingUp,
  Thermometer,
  Zap,
  Check
} from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export const RiderView: React.FC = () => {
  const { user, showToast, navigate } = useApp();
  const [isOnDuty, setIsOnDuty] = useState(true);
  const [activeStep, setActiveStep] = useState<number>(1); // 1: Arrived at Pharmacy, 2: Picked Up, 3: En Route, 4: Delivered
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  // Demo active trip details
  const [trip, setTrip] = useState({
    orderId: 'ORD-98231',
    pharmacyName: 'CleanCare Pharmacy Unilag',
    pharmacyAddress: 'University Road, Akoka, Lagos',
    customerName: 'David Ikolo',
    customerPhone: '+234 812 345 6789',
    customerAddress: '7 Akoka Road, Unilag, Lagos',
    items: 'Amoxicillin 500mg, Paracetamol 500mg',
    totalFee: 1500,
    distKm: 1.8,
    pharmacyCoords: { lat: 6.5158, lng: 3.3883 },
    customerCoords: { lat: 6.5096, lng: 3.3738 }
  });

  const riderMarkerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false,
      }).setView([6.5127, 3.3810], 14);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
      }).addTo(map);

      const createCustomIcon = (color: string, label: string, pulse: boolean = false) => {
        return L.divIcon({
          className: 'custom-leaflet-rider-marker',
          html: `<div style="position: relative; width: 38px; height: 38px;">
            ${pulse ? `<div style="position: absolute; inset: -4px; border-radius: 50%; background-color: ${color}; opacity: 0.5; animation: ping 1.5s infinite;"></div>` : ''}
            <div style="
              position: relative;
              background-color: ${color};
              width: 38px;
              height: 38px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 900;
              font-size: 13px;
              color: #000;
              box-shadow: 0 0 20px ${color};
              border: 3px solid #080810;
              z-index: 10;
            ">${label}</div>
          </div>`,
          iconSize: [38, 38],
          iconAnchor: [19, 19],
        });
      };

      // Pharmacy Pin
      L.marker([trip.pharmacyCoords.lat, trip.pharmacyCoords.lng], {
        icon: createCustomIcon('#38bdf8', '🏥')
      }).addTo(map).bindPopup('CleanCare Pharmacy');

      // Customer Pin
      L.marker([trip.customerCoords.lat, trip.customerCoords.lng], {
        icon: createCustomIcon('#00D37F', '🏠')
      }).addTo(map).bindPopup('Customer Doorstep');

      // Live Rider Pin
      const riderMarker = L.marker([trip.pharmacyCoords.lat, trip.pharmacyCoords.lng], {
        icon: createCustomIcon('#F59E0B', '🏍️', true)
      }).addTo(map).bindPopup('Your Live Location');
      riderMarkerRef.current = riderMarker;

      // Polyline Path
      L.polyline([
        [trip.pharmacyCoords.lat, trip.pharmacyCoords.lng],
        [trip.customerCoords.lat, trip.customerCoords.lng]
      ], {
        color: '#00D37F',
        weight: 5,
        dashArray: '8, 8'
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    // Move Rider Marker based on step
    if (riderMarkerRef.current) {
      const stepPositions = [
        [trip.pharmacyCoords.lat, trip.pharmacyCoords.lng], // Step 1: Pharmacy
        [trip.pharmacyCoords.lat, trip.pharmacyCoords.lng], // Step 2: Sealed at Pharmacy
        [6.5127, 3.3810], // Step 3: En route midpoint
        [trip.customerCoords.lat, trip.customerCoords.lng] // Step 4: Delivered
      ];
      const targetPos = stepPositions[activeStep - 1] as [number, number];
      riderMarkerRef.current.setLatLng(targetPos);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.panTo(targetPos);
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [trip, activeStep]);

  const handleNextStep = () => {
    if (activeStep < 4) {
      const next = activeStep + 1;
      setActiveStep(next);
      if (next === 2) showToast('Sealed pharmaceutical package verified & picked up!');
      if (next === 3) showToast('En route to customer doorstep. Live GPS active!');
      if (next === 4) showToast('Delivery completed! ₦1,500 credited to wallet.');
    }
  };

  return (
    <div className="pb-36 pt-2 px-4 max-w-md mx-auto space-y-5">
      {/* Rider Header */}
      <div className="glass-card p-4 rounded-3xl border border-white/10 space-y-3 bg-gradient-to-br from-[#0a121e] via-[#080810] to-[#0d1c1a] shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#00D37F] to-emerald-400 text-black flex items-center justify-center font-extrabold shadow-lg shadow-[#00D37F]/25">
              <Bike className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-white">Tunde Bakare</h1>
              <span className="text-[11px] text-slate-300 block">Honda CB125 • Lag-890-YK</span>
            </div>
          </div>

          <button
            onClick={() => {
              setIsOnDuty(!isOnDuty);
              showToast(isOnDuty ? 'Rider toggled to Offline' : 'Rider toggled to On Duty');
            }}
            className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold flex items-center space-x-1.5 transition-all active:scale-95 ${
              isOnDuty ? 'bg-[#00D37F] text-black shadow-lg shadow-[#00D37F]/20' : 'bg-white/10 text-slate-400'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isOnDuty ? 'bg-black animate-pulse' : 'bg-slate-500'}`} />
            <span>{isOnDuty ? 'On Duty' : 'Offline'}</span>
          </button>
        </div>

        {/* Cold Box Thermal Status */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center space-x-1.5 text-emerald-400 font-bold">
            <Thermometer className="w-4 h-4" />
            <span>Cold-Storage Box: 18°C Sealed</span>
          </div>
          <span className="text-[10px] text-slate-400 font-bold bg-white/5 px-2 py-0.5 rounded-full">
            NAFDAC Handler
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="glass-card p-3 rounded-2xl border border-white/10 text-center space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Trips Today</span>
          <span className="text-lg font-black text-white">9</span>
        </div>
        <div className="glass-card p-3 rounded-2xl border border-[#00D37F]/30 text-center space-y-1 bg-[#00D37F]/5">
          <span className="text-[10px] text-[#00D37F] font-bold uppercase tracking-wider block">Today's Pay</span>
          <span className="text-lg font-black text-[#00D37F]">₦14,500</span>
        </div>
        <div className="glass-card p-3 rounded-2xl border border-white/10 text-center space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">On-Time</span>
          <span className="text-sm font-extrabold text-white">99.2%</span>
        </div>
      </div>

      {/* Map Telemetry Box */}
      <div className="relative h-48 w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
        <div ref={mapContainerRef} className="w-full h-full z-0" />
        <div className="absolute top-3 left-3 bg-[#080810]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[10px] font-extrabold text-[#00D37F] flex items-center space-x-1">
          <span className="w-2 h-2 rounded-full bg-[#00D37F] animate-ping" />
          <span>Live GPS Telemetry</span>
        </div>
      </div>

      {/* Active Trip Details */}
      <div className="glass-card p-4 rounded-3xl border border-white/10 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <span className="text-[10px] font-extrabold text-[#00D37F] uppercase tracking-widest block">Assigned Express Order</span>
            <h2 className="text-sm font-black text-white">#{trip.orderId}</h2>
          </div>
          <span className="text-xs font-black text-white bg-emerald-500/10 px-3 py-1 rounded-full border border-[#00D37F]/30">
            Fee: ₦1,500
          </span>
        </div>

        {/* Pickup & Dropoff Timeline */}
        <div className="space-y-3 text-xs">
          <div className="flex items-start space-x-3">
            <div className="w-7 h-7 rounded-full bg-[#00D37F]/20 text-[#00D37F] flex items-center justify-center font-bold shrink-0 mt-0.5">
              1
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Pick-Up Pharmacy</span>
              <p className="font-extrabold text-white">{trip.pharmacyName}</p>
              <p className="text-[11px] text-slate-400">{trip.pharmacyAddress}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-7 h-7 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold shrink-0 mt-0.5">
              2
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Customer Doorstep</span>
              <p className="font-extrabold text-white">{trip.customerName}</p>
              <p className="text-[11px] text-slate-400">{trip.customerAddress}</p>
            </div>
          </div>
        </div>

        {/* Customer Call CTA */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between">
          <div className="text-xs">
            <span className="text-[10px] text-slate-400 block font-bold">Meds: {trip.items}</span>
          </div>
          <a
            href={`tel:${trip.customerPhone}`}
            className="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#00D37F]" />
            <span>Call Customer</span>
          </a>
        </div>

        {/* Action Button Stepper */}
        <button
          onClick={handleNextStep}
          disabled={activeStep === 4}
          className={`w-full font-extrabold text-xs py-4 rounded-2xl shadow-xl flex items-center justify-center space-x-2 transition-all active:scale-95 ${
            activeStep === 4
              ? 'bg-emerald-500/20 text-[#00D37F] border border-[#00D37F]/50 cursor-default'
              : 'bg-[#00D37F] hover:bg-[#00c073] text-black shadow-[#00D37F]/25'
          }`}
        >
          {activeStep === 1 && (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>1. Confirm Arrived at Pharmacy</span>
            </>
          )}
          {activeStep === 2 && (
            <>
              <ShieldCheck className="w-4 h-4" />
              <span>2. Confirm Sealed Package Picked Up</span>
            </>
          )}
          {activeStep === 3 && (
            <>
              <Navigation className="w-4 h-4 animate-pulse" />
              <span>3. Confirm En Route to Customer</span>
            </>
          )}
          {activeStep === 4 && (
            <>
              <Check className="w-4 h-4" />
              <span>4. Order Delivered Successfully!</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
