import React, { useEffect, useState } from 'react';
import { Store, Search, ShieldCheck, MapPin, Users, Award, ArrowRight, CheckCircle2, ChevronRight, Phone, Star, Sparkles, Filter, Info } from 'lucide-react';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { Vendor } from '../types';
import { checkAndSeedDatabase } from '../utils/seedData';

interface HomeProps {
  setCurrentTab: (tab: string) => void;
  setSelectedVendorId: (id: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setCurrentTab, setSelectedVendorId }) => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [stats, setStats] = useState({ vendorsCount: 1420, citiesCount: 1, customersCount: 25000, complianceRate: 98 });
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Food', 'Vegetables', 'Tea and Snacks', 'Fruits', 'Flowers', 'Beverages', 'Snacks', 'Coconut', 'Accessories'];
  const areas = ['All', 'Majestic', 'Jayanagar', 'Basavanagudi', 'Malleshwaram', 'KR Market', 'Vijayanagar', 'Rajajinagar', 'Banashankari', 'Shivajinagar', 'Koramangala'];

  useEffect(() => {
    async function loadHomeData() {
      try {
        await checkAndSeedDatabase();
        const snap = await getDocs(collection(db, 'vendors'));
        const list: Vendor[] = [];
        snap.forEach((docSnap) => {
          list.push(docSnap.data() as Vendor);
        });
        setVendors(list);

        if (list.length > 0) {
          setStats(prev => ({ ...prev, vendorsCount: list.length + 1400 }));
        }
      } catch (err) {
        console.warn('Home data load error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  const filteredVendors = vendors.filter(v => {
    // Bengaluru only requirement
    const isBengaluru = v.city === 'Bengaluru' || v.id.startsWith('SV-BLR-');
    if (!isBengaluru) return false;

    const q = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery || 
      v.businessName.toLowerCase().includes(q) ||
      v.fullName.toLowerCase().includes(q) ||
      v.id.toLowerCase().includes(q) ||
      v.location.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === 'All' || v.category === selectedCategory;
    const matchesArea = selectedArea === 'All' || v.location === selectedArea;
    return matchesSearch && matchesCategory && matchesArea;
  });

  return (
    <div className="space-y-16 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white pt-20 pb-28">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 text-amber-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Bengaluru Exclusive • Street Vendor Digital Portal
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Empowering Bengaluru Vendors, <span className="text-amber-400 underline decoration-amber-500/50">Connecting Communities</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                Register your business, secure municipal identification, showcase your products to local Bengaluru customers, and grow your livelihood with dignity.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setCurrentTab('register')}
                  className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center gap-2"
                >
                  <Store className="w-5 h-5" />
                  Register as Vendor
                </button>
                <button
                  onClick={() => setCurrentTab('municipal')}
                  className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-all flex items-center gap-2"
                >
                  <Award className="w-5 h-5 text-amber-400" />
                  Municipal Guidelines
                </button>
              </div>

            </div>

            {/* Hero Image Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 to-amber-300 rounded-3xl blur-lg opacity-40 animate-pulse"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80"
                    alt="Bengaluru Street Vendor"
                    className="w-full h-80 sm:h-96 object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                    <span className="bg-amber-500 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full w-fit mb-2">
                      Bengaluru Exclusive Showcase
                    </span>
                    <h3 className="text-xl font-bold text-white">Sri Lakshmi Dosa Centre</h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" /> Majestic, Bengaluru, Karnataka
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Platform Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-6 sm:p-8">
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
              <Store className="w-6 h-6" />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-slate-900">10 Exclusive</p>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Bengaluru Demo Vendors</p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
              <MapPin className="w-6 h-6" />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-slate-900">10 Localities</p>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Across Bengaluru</p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
              <Users className="w-6 h-6" />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-slate-900">25,000+</p>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Monthly Customers</p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-slate-900">100%</p>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">Bengaluru Focused</p>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL SECTION: FIND VERIFIED STREET VENDORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-700 text-xs font-bold uppercase tracking-widest bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200">
            Bengaluru Exclusive Registry
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">Find Verified Street Vendors</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            All 10 sample vendors are located exclusively in Bengaluru, Karnataka. Search by vendor name, area, or unique Vendor ID (e.g. SV-BLR-001).
          </p>
        </div>

        {/* Disclaimer Notice */}
        <div className="bg-amber-50/90 border-2 border-amber-300 p-4 rounded-2xl flex items-center gap-3 text-xs sm:text-sm text-amber-900 max-w-3xl mx-auto shadow-sm">
          <Info className="w-5 h-5 text-amber-600 shrink-0" />
          <span><strong>DEMO PROFILE NOTICE:</strong> All 10 sample records are exclusively located in Bengaluru and are strictly labelled <strong>DEMO PROFILE</strong>. They are not official government-verified records.</span>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="w-full md:w-96 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-2xl border border-slate-200">
              <Search className="w-5 h-5 text-amber-600 shrink-0" />
              <input
                type="text"
                placeholder="Search by area, name, ID (SV-BLR-001)..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>

            {/* Category Filter */}
            <div className="w-full md:w-auto flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              <Filter className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="text-xs font-bold text-slate-700 shrink-0">Category:</span>
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-600"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Bengaluru Locality Filter tags */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-500 shrink-0 mr-1">Bengaluru Locality:</span>
            {areas.map(area => (
              <button
                key={area}
                onClick={() => setSelectedArea(area)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedArea === area ? 'bg-amber-600 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Vendors Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="bg-slate-100 h-80 rounded-3xl animate-pulse"></div>
            ))}
          </div>
        ) : filteredVendors.length === 0 ? (
          <div className="bg-white p-16 rounded-3xl text-center border border-slate-200 space-y-3">
            <Store className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-bold text-slate-800 text-lg">No Bengaluru vendors found matching your search</h3>
            <p className="text-xs text-slate-500">Try searching for another Bengaluru area or Vendor ID (e.g. SV-BLR-001).</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVendors.map(vendor => (
              <div
                key={vendor.id}
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-200 hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    <img
                      src={vendor.shopPhotoUrl}
                      alt={vendor.businessName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                      <span className="bg-slate-900/90 backdrop-blur-md text-amber-400 font-black text-xs px-2.5 py-1 rounded-lg shadow">
                        {vendor.id}
                      </span>
                    </div>
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-2.5 py-1 rounded-full shadow">
                      {vendor.category}
                    </span>
                    <span className="absolute bottom-3 left-3 bg-amber-500 text-slate-950 text-[11px] font-black px-3 py-1 rounded-full shadow tracking-wider uppercase">
                      DEMO PROFILE
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-amber-700 transition-colors line-clamp-1">
                      {vendor.businessName}
                    </h3>
                    <p className="text-xs font-semibold text-slate-700">
                      Owner: {vendor.fullName}
                    </p>
                    <p className="text-xs text-slate-600 flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="line-clamp-1">{vendor.location}, {vendor.city}, {vendor.state}</span>
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {vendor.description}
                    </p>
                    <p className="text-xs text-amber-800 font-semibold pt-1">
                      {vendor.mobile}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => { setSelectedVendorId(vendor.id); setCurrentTab('find'); }}
                    className="w-full py-2.5 bg-amber-50 hover:bg-amber-150 text-amber-900 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm border border-amber-200"
                  >
                    View Vendor Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-amber-600 text-xs font-bold uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl font-black text-slate-900 mt-3">How StreetConnect Works</h2>
          <p className="text-slate-600 text-sm mt-2">Designed with simplicity for ordinary street vendors and local citizens.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 relative group hover:shadow-xl transition-all">
            <div className="w-14 h-14 bg-amber-500 text-slate-950 font-black rounded-2xl flex items-center justify-center text-xl mb-6 shadow-md group-hover:scale-110 transition-transform">
              01
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Register Your Business</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fill out the simple digital registration form with your shop details, category, operating hours, and stall photograph.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 relative group hover:shadow-xl transition-all">
            <div className="w-14 h-14 bg-amber-500 text-slate-950 font-black rounded-2xl flex items-center justify-center text-xl mb-6 shadow-md group-hover:scale-110 transition-transform">
              02
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Municipal Verification</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Municipal authorities review your application details and issue verified digital registration status and QR ID badge.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 relative group hover:shadow-xl transition-all">
            <div className="w-14 h-14 bg-amber-500 text-slate-950 font-black rounded-2xl flex items-center justify-center text-xl mb-6 shadow-md group-hover:scale-110 transition-transform">
              03
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Connect & Grow</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Local customers discover your stall, view products, pricing, and contact you directly to boost your daily earnings.
            </p>
          </div>

        </div>
      </section>

      {/* Government Scheme & Municipal Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              PM SVANidhi & Municipal Support
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">Are you a street vendor looking for micro-credit and digital onboarding?</h2>
            <p className="text-amber-100 text-sm leading-relaxed">
              Access collateral-free working capital loans up to ₹50,000, digital transaction cashback rewards, and official municipal vending certificates.
            </p>
          </div>
          <button
            onClick={() => setCurrentTab('municipal')}
            className="px-8 py-4 bg-white text-slate-950 font-black rounded-2xl shadow-lg hover:bg-slate-100 transition-all transform active:scale-95 shrink-0"
          >
            Explore Guidelines & Schemes
          </button>
        </div>
      </section>

    </div>
  );
};
