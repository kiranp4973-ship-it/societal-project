import React, { useEffect, useState } from 'react';
import { Search, MapPin, Store, Filter, Phone, Mail, CheckCircle2, X, Send, ShoppingBag, Clock, ArrowLeft, Star, Info, RefreshCw } from 'lucide-react';
import { collection, getDocs, query, where, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Vendor, Product } from '../types';
import { checkAndSeedDatabase } from '../utils/seedData';

interface FindVendorsProps {
  selectedVendorId: string | null;
  setSelectedVendorId: (id: string | null) => void;
}

export const FindVendors: React.FC<FindVendorsProps> = ({ selectedVendorId, setSelectedVendorId }) => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  
  // Modal / Detail view state for vendor
  const [activeVendor, setActiveVendor] = useState<Vendor | null>(null);
  const [vendorProducts, setVendorProducts] = useState<Product[]>([]);
  
  // Enquiry form state
  const [enquiryForm, setEnquiryForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [enquirySent, setEnquirySent] = useState(false);
  const [sendingEnquiry, setSendingEnquiry] = useState(false);

  const categories = ['All', 'Food', 'Tea & Snacks', 'Fruits', 'Vegetables', 'Flowers', 'Beverages', 'Accessories', 'Street Food', 'Handloom & Crafts'];
  const areas = ['All', 'Majestic', 'Jayanagar', 'Basavanagudi', 'Malleshwaram', 'KR Market', 'Vijayanagar', 'Rajajinagar', 'Banashankari', 'Shivajinagar', 'Koramangala'];

  useEffect(() => {
    async function fetchVendorsAndProducts() {
      try {
        await checkAndSeedDatabase();
        
        const vSnap = await getDocs(collection(db, 'vendors'));
        const vList: Vendor[] = [];
        vSnap.forEach(docSnap => {
          const data = docSnap.data() as Vendor;
          vList.push(data);
        });
        setVendors(vList);

        const pSnap = await getDocs(collection(db, 'products'));
        const pList: Product[] = [];
        pSnap.forEach(docSnap => {
          pList.push(docSnap.data() as Product);
        });
        setProducts(pList);

        if (selectedVendorId) {
          const found = vList.find(v => v.id === selectedVendorId);
          if (found) {
            setActiveVendor(found);
            setVendorProducts(pList.filter(p => p.vendorId === found.id || p.vendorId === found.userId));
          }
        }
      } catch (err) {
        console.warn('Error fetching vendors/products:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchVendorsAndProducts();
  }, [selectedVendorId]);

  const handleSelectVendor = (vendor: Vendor) => {
    setActiveVendor(vendor);
    const matchingProducts = products.filter(p => p.vendorId === vendor.id || p.vendorId === vendor.userId);
    setVendorProducts(matchingProducts);
    setEnquirySent(false);
  };

  const handleSendEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeVendor) return;
    setSendingEnquiry(true);
    try {
      await addDoc(collection(db, 'enquiries'), {
        vendorId: activeVendor.id,
        customerName: enquiryForm.name,
        customerEmail: enquiryForm.email,
        customerPhone: enquiryForm.phone,
        message: enquiryForm.message,
        status: 'New',
        createdAt: new Date().toISOString()
      });
      setEnquirySent(true);
      setEnquiryForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Error sending enquiry:', err);
      alert('Failed to send enquiry. Please try again.');
    } finally {
      setSendingEnquiry(false);
    }
  };

  const filteredVendors = vendors.filter(v => {
    // 5. Block vendors outside Bengaluru from appearing
    const isBengaluru = v.city === 'Bengaluru' || v.id.startsWith('SV-BLR-');
    if (!isBengaluru) return false;

    // 1. Search logic: case-insensitive, ignores unnecessary spaces, matches name, businessName, vendorId, category, locality
    const queryText = searchQuery.trim().toLowerCase();
    const matchesSearch = !queryText ||
      v.businessName.toLowerCase().includes(queryText) ||
      v.fullName.toLowerCase().includes(queryText) ||
      v.id.toLowerCase().includes(queryText) ||
      v.location.toLowerCase().includes(queryText) ||
      v.category.toLowerCase().includes(queryText) ||
      (v.description && v.description.toLowerCase().includes(queryText));

    // 2. Category filter matching
    const matchesCategory = selectedCategory === 'All' ||
      v.category.toLowerCase() === selectedCategory.toLowerCase() ||
      (selectedCategory === 'Tea & Snacks' && (v.category.toLowerCase().includes('tea') || v.category.toLowerCase().includes('snack')));

    // 3. Bengaluru location / locality filter matching
    const matchesArea = selectedArea === 'All' ||
      v.location.toLowerCase() === selectedArea.toLowerCase() ||
      v.location.toLowerCase().includes(selectedArea.toLowerCase());

    const matchesCity = selectedCity === 'All' || v.city.toLowerCase() === selectedCity.toLowerCase();

    return matchesSearch && matchesCategory && matchesArea && matchesCity;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Detail Modal / View if activeVendor is set */}
      {activeVendor ? (
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in duration-200">
          
          {/* Top Bar */}
          <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => { setActiveVendor(null); setSelectedVendorId(null); }}
              className="flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 bg-slate-800 px-3.5 py-2 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Bengaluru Directory
            </button>
            <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow">
              DEMO PROFILE • {activeVendor.id}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10">
            
            {/* Left Column: Photo & Business Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 h-72 sm:h-80 bg-slate-100">
                <img
                  src={activeVendor.shopPhotoUrl || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80'}
                  alt={activeVendor.businessName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-amber-50/70 p-6 rounded-2xl border border-amber-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider text-amber-900">Vendor Contact Details</h4>
                  <span className="bg-slate-900 text-amber-400 font-black text-xs px-2.5 py-1 rounded-md">{activeVendor.id}</span>
                </div>
                <div className="space-y-2 text-sm text-slate-700">
                  <p className="flex items-center gap-2">
                    <span className="font-semibold">Owner:</span> {activeVendor.fullName}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                    <span className="text-amber-800 font-bold">{activeVendor.mobile}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{activeVendor.location}, {activeVendor.city}, {activeVendor.state} - {activeVendor.pinCode || '560001'}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{activeVendor.operatingHours}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Description, Menu & Pricing, and Enquiry Form */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-amber-700 font-bold text-xs uppercase tracking-widest bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200">
                  {activeVendor.category}
                </span>
                <h1 className="text-3xl font-black text-slate-900 mt-3">{activeVendor.businessName}</h1>
                <p className="text-slate-600 text-sm mt-3 leading-relaxed">{activeVendor.description}</p>
              </div>

              {/* Menu & Pricing Section */}
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                  <ShoppingBag className="w-6 h-6 text-amber-600" />
                  Menu & Pricing ({vendorProducts.length} items)
                </h3>
                {vendorProducts.length === 0 ? (
                  <div className="bg-slate-50 p-6 rounded-2xl text-center border border-slate-200">
                    <p className="text-sm text-slate-600 font-medium">No menu items or products available for this vendor currently.</p>
                    <p className="text-xs text-slate-400 mt-1">You can contact the vendor directly using the demo phone number provided.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {vendorProducts.map(prod => (
                      <div key={prod.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex gap-4 items-center hover:shadow-md transition-all">
                        <img
                          src={prod.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&auto=format&fit=crop&q=80'}
                          alt={prod.name}
                          className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-100"
                        />
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <h5 className="font-bold text-slate-900 text-sm line-clamp-1">{prod.name}</h5>
                            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                              prod.isAvailable !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {prod.isAvailable !== false ? 'Available' : 'Unavailable'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{prod.description}</p>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-sm font-black text-amber-700">₹{prod.price}</span>
                            <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                              {prod.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Contact / Send Enquiry Form */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                <h3 className="font-bold text-slate-900 text-base">Send Enquiry or Order Message to Bengaluru Vendor</h3>
                {enquirySent ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Enquiry sent successfully!
                  </div>
                ) : (
                  <form onSubmit={handleSendEnquiry} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Priya Sharma"
                          value={enquiryForm.name}
                          onChange={e => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                          className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={enquiryForm.phone}
                          onChange={e => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                          className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. priya@gmail.com"
                        value={enquiryForm.email}
                        onChange={e => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Message / Order details</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Inquire about items, bulk order, or stall timing..."
                        value={enquiryForm.message}
                        onChange={e => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                        className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={sendingEnquiry}
                      className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-sm shadow transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      {sendingEnquiry ? 'Sending...' : 'Send Message to Vendor'}
                    </button>
                  </form>
                )}
              </div>

            </div>

          </div>

        </div>
      ) : (
        /* Vendors List & Search View */
        <div className="space-y-8">
          
          {/* Header & Search Bar */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-10 text-white shadow-xl space-y-6">
            <div>
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-500/20 px-3 py-1 rounded-full border border-amber-500/30">
                Bengaluru Exclusive Vendor Directory
              </span>
              <h1 className="text-3xl sm:text-4xl font-black mt-3">Find Verified Street Vendors</h1>
              <p className="text-slate-300 text-sm mt-2 max-w-2xl">
                Displaying all 10 Bengaluru demo vendors. Search instantly by name, business name, locality, or Vendor ID (SV-BLR-001 to SV-BLR-010).
              </p>
            </div>

            {/* 1. Search Bar with Clear Button */}
            <div className="bg-white p-2.5 rounded-2xl shadow-xl flex items-center gap-3 max-w-2xl border border-slate-200">
              <Search className="w-5 h-5 text-amber-600 ml-2 shrink-0" />
              <input
                type="text"
                placeholder="Search by name, business, area, or Vendor ID (e.g. SV-BLR-001)..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none py-1.5"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors mr-1"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filters Bar */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Filter className="w-4 h-4 text-amber-600" /> Filter by Category & Bengaluru Locality
            </div>

            {/* 2. Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat ? 'bg-amber-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* 3. Bengaluru Location / Locality Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-slate-100 pb-1">
              <span className="text-xs font-bold text-slate-500 shrink-0 mr-1">Bengaluru Locality:</span>
              <button
                onClick={() => setSelectedArea('All')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedArea === 'All' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Bengaluru
              </button>
              {areas.filter(a => a !== 'All').map(area => (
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
            <div className="bg-white p-16 rounded-3xl text-center border border-slate-200 space-y-4">
              <Store className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">No vendors found</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                No Bengaluru street vendors match your search "{searchQuery}" with the selected category or locality.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedArea('All'); }}
                className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow transition-all flex items-center gap-2 mx-auto"
              >
                <RefreshCw className="w-4 h-4" /> Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVendors.map(vendor => (
                <div
                  key={vendor.id}
                  onClick={() => handleSelectVendor(vendor)}
                  className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-200 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <img
                        src={vendor.shopPhotoUrl || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80'}
                        alt={vendor.businessName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-slate-900 text-amber-400 font-black text-xs px-2.5 py-1 rounded-lg shadow">
                        {vendor.id}
                      </span>
                      <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-2.5 py-1 rounded-full shadow">
                        {vendor.category}
                      </span>
                      <span className="absolute bottom-3 left-3 bg-amber-500 text-slate-950 text-[11px] font-black px-3 py-1 rounded-full shadow uppercase tracking-wider">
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
                    <button className="w-full py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs rounded-xl transition-colors border border-amber-200">
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

    </div>
  );
};
