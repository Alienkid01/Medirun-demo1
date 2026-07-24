import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';
import confetti from 'canvas-confetti';
import {
  Bike,
  Phone,
  CheckCircle2,
  Clock,
  ChevronUp,
  ChevronDown,
  MapPin,
  Store,
  ShieldCheck,
  PackageCheck,
  Navigation,
} from 'lucide-react';

export const TrackingView: React.FC = () => {
  const { viewParams, navigate, goBack } = useApp();
  const orderId = viewParams.orderId || 'ORD-DEMO123';

  const [order, setOrder] = useState<Order | null>(null);
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<any>(null);
  const riderMarkerRef = useRef<any>(null);
  const consumerMarkerRef = useRef<any>(null);
  const pharmacyMarkerRef = useRef<any>(null);

  // Poll order status every 3 seconds for demo live tracking
  useEffect(() => {
    let isMounted = true;

    const fetchOrderStatus = async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`);
        if (res.ok) {
          const data: Order = await res.json();
          if (isMounted) {
            setOrder(data);

            // Trigger confetti on delivery
            if (data.status === 'delivered' && !hasCelebrated) {
              setHasCelebrated(true);
              confetti({
                particleCount: 120,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#00D37F', '#10B981', '#34D399', '#FFFFFF'],
              });
            }
          }
        }
      } catch (err) {
        console.error('Failed to fetch order status:', err);
      }
    };

    fetchOrderStatus();
    const interval = setInterval(fetchOrderStatus, 800);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [orderId, hasCelebrated]);

  const [mapStyle, setMapStyle] = useState<'dark' | 'satellite' | 'light'>('dark');
  const tileLayerRef = useRef<any>(null);
  const routePolylineRef = useRef<any>(null);
  const traveledPolylineRef = useRef<any>(null);

  const mapTileUrls = {
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    light: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
  };

  // Switch Tile Layer when style changes
  useEffect(() => {
    if (leafletMapRef.current && tileLayerRef.current) {
      const L = (window as any).L;
      if (!L) return;
      leafletMapRef.current.removeLayer(tileLayerRef.current);
      const newLayer = L.tileLayer(mapTileUrls[mapStyle], { maxZoom: 19 }).addTo(leafletMapRef.current);
      tileLayerRef.current = newLayer;
    }
  }, [mapStyle]);

  // Fast forward rider simulation for demo
  const handleFastForwardDemo = async () => {
    try {
      const res = await fetch(`/api/orders/${orderId}`);
      if (res.ok) {
        const currentData: Order = await res.json();
        const nextStep = currentData.status === 'delivered' ? 0 : 3;
        const statusMap = ['confirmed', 'preparing', 'picked_up', 'delivered'];
        await fetch(`/api/orders/${orderId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: statusMap[nextStep], progressStep: nextStep })
        });
        const updatedRes = await fetch(`/api/orders/${orderId}`);
        if (updatedRes.ok) {
          const updatedData = await updatedRes.json();
          setOrder(updatedData);
        }
      }
    } catch (e) {
      console.log('Fast forward error', e);
    }
  };

  // Center Map on all 3 markers
  const handleFitBounds = () => {
    if (leafletMapRef.current && order) {
      const L = (window as any).L;
      if (!L) return;
      const bounds = L.latLngBounds([
        [order.pharmacyCoordinates.lat, order.pharmacyCoordinates.lng],
        [order.riderCoordinates.lat, order.riderCoordinates.lng],
        [order.deliveryCoordinates.lat, order.deliveryCoordinates.lng],
      ]);
      leafletMapRef.current.fitBounds(bounds, { padding: [40, 40] });
    }
  };

  // Initialize and update Leaflet map
  useEffect(() => {
    if (!order || !mapContainerRef.current) return;

    const L = (window as any).L;
    if (!L) return;

    if (!leafletMapRef.current) {
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false,
      }).setView([order.riderCoordinates.lat, order.riderCoordinates.lng], 14);

      const tileLayer = L.tileLayer(mapTileUrls[mapStyle], {
        maxZoom: 19,
      }).addTo(map);
      tileLayerRef.current = tileLayer;

      leafletMapRef.current = map;

      const createCustomIcon = (color: string, iconHtml: string, pulse: boolean = false) => {
        return L.divIcon({
          className: 'custom-leaflet-marker',
          html: `<div style="position: relative; width: 42px; height: 42px;">
            ${pulse ? `<div style="position: absolute; inset: -6px; border-radius: 50%; background-color: ${color}; opacity: 0.4; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>` : ''}
            <div style="
              position: relative;
              background: linear-gradient(135deg, ${color}, #080810);
              width: 42px;
              height: 42px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 18px;
              box-shadow: 0 0 25px ${color};
              border: 3px solid #080810;
              z-index: 10;
            ">${iconHtml}</div>
          </div>`,
          iconSize: [42, 42],
          iconAnchor: [21, 21],
        });
      };

      // 1. Pharmacy Pin
      pharmacyMarkerRef.current = L.marker(
        [order.pharmacyCoordinates.lat, order.pharmacyCoordinates.lng],
        { icon: createCustomIcon('#3B82F6', '🏥') }
      ).addTo(map).bindPopup(`<b>${order.pharmacyName}</b><br/>Cold Storage Certified`);

      // 2. Consumer Pin
      consumerMarkerRef.current = L.marker(
        [order.deliveryCoordinates.lat, order.deliveryCoordinates.lng],
        { icon: createCustomIcon('#00D37F', '🏠') }
      ).addTo(map).bindPopup(`<b>Delivery Address</b><br/>${order.deliveryAddress}`);

      // 3. Rider Pin
      riderMarkerRef.current = L.marker(
        [order.riderCoordinates.lat, order.riderCoordinates.lng],
        { icon: createCustomIcon('#F59E0B', '🏍️', true) }
      ).addTo(map).bindPopup(`<b>Rider: ${order.riderName}</b><br/>Speed: 32 km/h • Cold Box: 4.1°C`);

      // Draw Full Route Polyline
      routePolylineRef.current = L.polyline([
        [order.pharmacyCoordinates.lat, order.pharmacyCoordinates.lng],
        [order.deliveryCoordinates.lat, order.deliveryCoordinates.lng]
      ], {
        color: '#38bdf8',
        weight: 4,
        dashArray: '8, 8',
        opacity: 0.7
      }).addTo(map);

      // Traveled Segment
      traveledPolylineRef.current = L.polyline([
        [order.pharmacyCoordinates.lat, order.pharmacyCoordinates.lng],
        [order.riderCoordinates.lat, order.riderCoordinates.lng]
      ], {
        color: '#00D37F',
        weight: 6,
        opacity: 0.95
      }).addTo(map);

    } else {
      // Update markers and polyline
      if (riderMarkerRef.current && order.riderCoordinates) {
        riderMarkerRef.current.setLatLng([
          order.riderCoordinates.lat,
          order.riderCoordinates.lng,
        ]);

        if (traveledPolylineRef.current) {
          traveledPolylineRef.current.setLatLngs([
            [order.pharmacyCoordinates.lat, order.pharmacyCoordinates.lng],
            [order.riderCoordinates.lat, order.riderCoordinates.lng]
          ]);
        }

        leafletMapRef.current.panTo([
          order.riderCoordinates.lat,
          order.riderCoordinates.lng,
        ]);
      }
    }
  }, [order]);

  if (!order) {
    return (
      <div className="py-24 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-[#00D37F] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400">Connecting to rider GPS feed...</p>
      </div>
    );
  }

  // Stepper calculations
  const steps = [
    { label: 'Confirmed', desc: 'Pharmacy received', step: 0 },
    { label: 'Preparing', desc: 'Seal verified', step: 1 },
    { label: 'Picked Up', desc: 'Rider en route', step: 2 },
    { label: 'Delivered', desc: 'At destination', step: 3 },
  ];

  const currentStep = order.progressStep || 0;

  return (
    <div className="relative min-h-screen bg-[#080810] text-slate-100 flex flex-col justify-between overflow-hidden">
      {/* Top Map Display (55% height) */}
      <div className="relative h-[55vh] w-full bg-slate-900">
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Floating Top Header Bar */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
          <div className="glass-card bg-[#080810]/80 px-3.5 py-2 rounded-full flex items-center space-x-2 pointer-events-auto shadow-2xl border border-white/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D37F] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00D37F]"></span>
            </span>
            <span className="text-xs font-extrabold text-white tracking-tight">Live Telemetry GPS</span>
          </div>

          <div className="glass-card bg-[#080810]/80 px-3.5 py-2 rounded-full text-[11px] font-extrabold text-[#00D37F] pointer-events-auto border border-[#00D37F]/30 shadow-2xl">
            Order #{order._id}
          </div>
        </div>

        {/* Floating Map Action Toolbar */}
        <div className="absolute top-16 right-4 z-20 flex flex-col space-y-2 pointer-events-auto">
          {/* Map Style Selector */}
          <div className="glass-card bg-[#080810]/90 p-1.5 rounded-2xl border border-white/10 shadow-2xl flex flex-col space-y-1 text-[10px] font-extrabold">
            <button
              onClick={() => setMapStyle('dark')}
              className={`px-2.5 py-1 rounded-xl transition-all ${mapStyle === 'dark' ? 'bg-[#00D37F] text-black shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Dark
            </button>
            <button
              onClick={() => setMapStyle('satellite')}
              className={`px-2.5 py-1 rounded-xl transition-all ${mapStyle === 'satellite' ? 'bg-[#00D37F] text-black shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Satellite
            </button>
            <button
              onClick={() => setMapStyle('light')}
              className={`px-2.5 py-1 rounded-xl transition-all ${mapStyle === 'light' ? 'bg-[#00D37F] text-black shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Light
            </button>
          </div>

          {/* Fit Bounds Button */}
          <button
            onClick={handleFitBounds}
            className="glass-card bg-[#080810]/90 hover:bg-white/10 text-white p-2.5 rounded-2xl border border-white/10 shadow-2xl text-xs font-extrabold flex items-center justify-center space-x-1"
            title="Recenter Route"
          >
            <MapPin className="w-4 h-4 text-[#00D37F]" />
          </button>

          {/* Demo Instant Complete Button */}
          <button
            onClick={handleFastForwardDemo}
            className="glass-card bg-[#00D37F]/20 hover:bg-[#00D37F]/30 text-[#00D37F] border border-[#00D37F]/40 p-2.5 rounded-2xl shadow-2xl text-[10px] font-extrabold flex flex-col items-center justify-center active:scale-95 transition-all"
            title="Toggle Fast Forward"
          >
            <span className="text-[11px] font-black">⚡</span>
            <span>{order.status === 'delivered' ? 'Restart 15s' : 'Finish 15s'}</span>
          </button>
        </div>

        {/* Live Status Pill Overlay */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
          <div className="glass-card bg-[#101424]/95 px-5 py-2.5 rounded-full border border-[#00D37F]/50 shadow-2xl flex items-center space-x-2.5">
            <Bike className="w-4 h-4 text-[#00D37F] animate-bounce" />
            <span className="text-xs font-extrabold text-white tracking-tight">
              {order.status === 'delivered'
                ? '🎉 Medication Delivered & Verified!'
                : `⚡ 15s Live Demo Express: ~${Math.max(1, 15 - (order.currentStepIndex || 0))}s left`}
            </span>
          </div>
        </div>
      </div>

      {/* Draggable/Collapsible Bottom Sheet */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-30 glass-card bg-[#0a0d18]/95 backdrop-blur-3xl border-t border-white/15 rounded-t-[32px] transition-all duration-300 ${
          sheetExpanded ? 'h-[65vh]' : 'h-[44vh]'
        } max-w-md mx-auto flex flex-col shadow-2xl`}
      >
        {/* Drag Handle Header */}
        <button
          onClick={() => setSheetExpanded(!sheetExpanded)}
          className="w-full py-3 flex flex-col items-center justify-center space-y-1 cursor-pointer focus:outline-none"
        >
          <div className="w-12 h-1.5 rounded-full bg-white/20" />
          <div className="flex items-center space-x-1 text-[11px] font-bold text-slate-400">
            <span>{sheetExpanded ? 'Collapse Details' : 'Expand Order Details'}</span>
            {sheetExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </div>
        </button>

        {/* Content Container */}
        <div className="px-5 pb-32 space-y-4 overflow-y-auto no-scrollbar flex-1">
          {/* Status Stepper */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-extrabold uppercase text-slate-400 tracking-widest">
              <span>Delivery Status</span>
              <span className="text-[#00D37F] font-black">{order.status.replace('_', ' ').toUpperCase()}</span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {steps.map((st) => {
                const isDone = currentStep >= st.step;
                return (
                  <div key={st.step} className="space-y-1.5 text-center">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        isDone ? 'bg-[#00D37F] shadow-lg shadow-[#00D37F]/50' : 'bg-white/10'
                      }`}
                    />
                    <span className={`text-[10px] font-bold block ${isDone ? 'text-white' : 'text-slate-500'}`}>
                      {st.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rider Info Card */}
          <div className="glass-card p-3.5 rounded-3xl border border-white/10 flex items-center justify-between shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#00D37F] to-emerald-400 flex items-center justify-center text-black font-extrabold shadow-md shadow-[#00D37F]/20">
                <Bike className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xs text-white">{order.riderName}</h3>
                <p className="text-[10px] text-slate-400 font-medium">{order.riderVehicle}</p>
                <div className="flex items-center space-x-1 text-[9px] text-[#00D37F] font-bold mt-0.5">
                  <ShieldCheck className="w-3 h-3" />
                  <span>NAFDAC Certified Handler</span>
                </div>
              </div>
            </div>

            <a
              href={`tel:${order.riderPhone}`}
              className="w-10 h-10 rounded-2xl bg-[#00D37F] text-black flex items-center justify-center hover:bg-[#00c073] transition-all active:scale-90 shadow-lg shadow-[#00D37F]/25"
              title="Call Rider"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          {/* Expanded Itemization & Receipt */}
          {sheetExpanded && (
            <div className="space-y-3 pt-2 border-t border-white/10 animate-fadeIn">
              <div className="space-y-1.5">
                <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                  Ordered Medications
                </h4>
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs py-1">
                    <span className="text-white font-medium">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="text-slate-300 font-bold">₦{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-xs pt-2 border-t border-white/5 text-slate-400">
                <div className="flex justify-between">
                  <span>Pharmacy</span>
                  <span className="text-white font-semibold">{order.pharmacyName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Address</span>
                  <span className="text-white font-semibold">{order.deliveryAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-white font-semibold">₦{order.deliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-extrabold text-white pt-1 text-sm border-t border-white/10">
                  <span>Total Paid</span>
                  <span className="text-[#00D37F]">₦{order.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => goBack()}
            className="w-full bg-white/10 hover:bg-white/15 text-white font-extrabold text-xs py-3.5 rounded-2xl transition-all active:scale-95"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
};
