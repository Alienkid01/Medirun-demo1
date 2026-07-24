import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Drug } from '../types';
import { Search as SearchIcon, Filter, ShieldCheck, Plus, PackageX, X, ArrowLeft } from 'lucide-react';

export const SearchView: React.FC = () => {
  const { navigate, goBack, addToCart, viewParams } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(viewParams.category || 'All');
  const [nafdacOnly, setNafdacOnly] = useState(true);
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [results, setResults] = useState<Drug[]>([]);
  const [loading, setLoading] = useState(false);

  // 300ms debounce for search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Fetch results whenever filters change
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (debouncedQuery) params.append('q', debouncedQuery);
    if (selectedCategory && selectedCategory !== 'All') params.append('category', selectedCategory);
    if (nafdacOnly) params.append('nafdacOnly', 'true');

    fetch(`/api/drugs?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // Filter by price client side
          const priceFiltered = data.filter((d: Drug) => d.price <= maxPrice);
          setResults(priceFiltered);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Search error:', err);
        setLoading(false);
      });
  }, [debouncedQuery, selectedCategory, nafdacOnly, maxPrice]);

  const categories = ['All', 'OTC', 'Antibiotics', 'Pain Relief', 'Vitamins', 'Malaria', 'Diabetes'];

  return (
    <div className="pb-24 pt-3 px-4 max-w-md mx-auto space-y-4">
      {/* Search Header */}
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => goBack()}
            className="p-2.5 rounded-full glass-card text-slate-300 hover:text-white active:scale-90 transition-transform"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-xl font-extrabold text-white">Drug Search & Discovery</h1>
        </div>

        {/* Input Bar */}
        <div className="relative flex items-center">
          <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search drugs, active ingredients, categories..."
            className="w-full glass-input text-white text-xs pl-10 pr-10 py-3.5 rounded-2xl focus:outline-none focus:border-[#00D37F]"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filters Section */}
      <div className="glass-card p-4 rounded-2xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-slate-300">
          <div className="flex items-center space-x-1.5">
            <Filter className="w-4 h-4 text-[#00D37F]" />
            <span>Refine Search</span>
          </div>
          {/* NAFDAC Toggle */}
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={nafdacOnly}
              onChange={(e) => setNafdacOnly(e.target.checked)}
              className="sr-only"
            />
            <div className={`w-8 h-4 rounded-full transition-colors relative ${nafdacOnly ? 'bg-[#00D37F]' : 'bg-slate-700'}`}>
              <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-transform ${nafdacOnly ? 'translate-x-4.5' : 'translate-x-0.5'}`} />
            </div>
            <span className="text-[11px] text-slate-300 font-bold">100% NAFDAC Verified Only</span>
          </label>
        </div>

        {/* Categories Pills */}
        <div className="flex space-x-1.5 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#00D37F] text-black shadow-sm'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Price Filter Slider */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between text-[11px] font-semibold text-slate-400">
            <span>Maximum Price:</span>
            <span className="text-[#00D37F] font-bold">₦{maxPrice.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="300"
            max="3000"
            step="100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-[#00D37F] cursor-pointer"
          />
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="py-12 flex flex-col items-center justify-center space-y-2">
          <div className="w-8 h-8 border-2 border-[#00D37F] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-slate-400 font-medium">Searching verified pharmacies...</span>
        </div>
      )}

      {/* Results Grid */}
      {!loading && results.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {results.map((drug) => (
            <div
              key={drug._id}
              className="glass-card p-3 rounded-2xl border border-white/10 hover:border-[#00D37F]/40 transition-all flex flex-col justify-between space-y-2 group"
            >
              <div
                onClick={() => navigate('drug-detail', { id: drug._id })}
                className="relative h-28 rounded-xl overflow-hidden bg-slate-900 cursor-pointer"
              >
                <img
                  src={drug.image}
                  alt={drug.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {(drug.isNafdacVerified ?? true) && (
                  <div className="absolute top-1.5 left-1.5 bg-[#00D37F] text-black text-[9px] font-extrabold px-1.5 py-0.5 rounded-md flex items-center space-x-1 shadow-md">
                    <ShieldCheck className="w-2.5 h-2.5" />
                    <span>NAFDAC {drug.nafdacNumber || 'VERIFIED'}</span>
                  </div>
                )}
              </div>

              <div
                onClick={() => navigate('drug-detail', { id: drug._id })}
                className="space-y-1 cursor-pointer"
              >
                <span className="text-[10px] font-bold text-[#00D37F] uppercase tracking-wide">
                  {drug.category}
                </span>
                <h3 className="font-bold text-xs text-white line-clamp-1 group-hover:text-[#00D37F] transition-colors">
                  {drug.name}
                </h3>
                <p className="text-[10px] text-slate-400 line-clamp-1">{drug.pharmacyName}</p>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-white/5">
                <span className="text-sm font-extrabold text-white">
                  ₦{drug.price.toLocaleString()}
                </span>
                <button
                  onClick={() => {
                    const pharm = {
                      _id: drug.pharmacyId,
                      name: drug.pharmacyName || 'CleanCare Pharmacy',
                      address: 'Lagos',
                      lga: 'Somolu',
                      coordinates: { lat: 6.5158, lng: 3.3883 },
                      isApproved: true,
                      isOpen: true,
                      rating: 4.9,
                    };
                    addToCart(drug, pharm);
                  }}
                  className="w-8 h-8 rounded-xl bg-[#00D37F] hover:bg-[#00c073] text-black flex items-center justify-center transition-transform active:scale-90"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State Illustration */}
      {!loading && results.length === 0 && (
        <div className="glass-card py-12 px-6 rounded-3xl text-center space-y-4 border border-white/10 mt-4">
          <div className="w-16 h-16 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
            <PackageX className="w-8 h-8 text-emerald-500/60" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-white">No Medications Found</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              We couldn't find any drugs matching your search query or price limit. Try clearing filters or searching for OTC basics like "Paracetamol" or "Vitamin C".
            </p>
          </div>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setNafdacOnly(false);
              setMaxPrice(3000);
            }}
            className="bg-[#00D37F] text-black font-extrabold text-xs px-5 py-2.5 rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
