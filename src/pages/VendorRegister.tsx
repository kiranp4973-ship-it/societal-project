import React, { useState } from 'react';
import { Store, Upload, CheckCircle2, ShieldCheck, AlertCircle, FileText, Clock, MapPin, ArrowRight } from 'lucide-react';
import { collection, doc, setDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { Vendor } from '../types';

interface VendorRegisterProps {
  setCurrentTab: (tab: string) => void;
}

export const VendorRegister: React.FC<VendorRegisterProps> = ({ setCurrentTab }) => {
  const { userProfile, firebaseUser } = useAuth();
  
  const [formData, setFormData] = useState({
    fullName: userProfile?.displayName || '',
    mobile: userProfile?.mobile || '',
    email: userProfile?.email || '',
    businessName: '',
    category: 'Street Food',
    location: '',
    city: 'Chandigarh',
    state: 'Punjab',
    pinCode: '',
    description: '',
    operatingHours: '9:00 AM - 9:00 PM (Everyday)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: '',
    documentUrl: ''
  });

  const [presetPhotos] = useState([
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1590736969955-71cc94901fa5?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80'
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories = ['Street Food', 'Handloom & Crafts', 'Fresh Produce', 'Tea & Snacks', 'Services', 'Flowers & Pooja'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) {
      setError('Please sign in / login first before submitting vendor registration.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const vendorId = `vendor_${Date.now()}`;
      const newVendor: Vendor = {
        id: vendorId,
        userId: firebaseUser.uid,
        ...formData,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'vendors', vendorId), newVendor);
      setSuccess(true);
    } catch (err: any) {
      console.error('Error registering vendor:', err);
      setError(err.message || 'Failed to submit registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 text-center border border-amber-200 space-y-6">
          <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="bg-amber-50 text-amber-800 text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
            Application Status: Pending Review
          </span>
          <h2 className="text-3xl font-black text-slate-900">Registration Submitted Successfully!</h2>
          <p className="text-slate-600 text-sm max-w-lg mx-auto leading-relaxed">
            Your vendor application for <span className="font-bold text-slate-800">{formData.businessName}</span> has been securely submitted to the municipal verification portal.
          </p>
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2 max-w-md mx-auto text-xs text-slate-600">
            <p className="font-bold text-slate-900">Next Steps:</p>
            <p>1. Municipal officers will verify your stall location and details.</p>
            <p>2. Once approved, your profile will be publicly listed on StreetConnect.</p>
            <p>3. You can manage your products and view enquiries in your Vendor Dashboard.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setCurrentTab('vendor_dashboard')}
              className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-sm shadow transition-all"
            >
              Go to Vendor Dashboard
            </button>
            <button
              onClick={() => setCurrentTab('home')}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-all"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-10 text-white shadow-xl space-y-4">
        <span className="bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          Vendor Digital Onboarding
        </span>
        <h1 className="text-3xl sm:text-4xl font-black">Street Vendor Registration Form</h1>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Register your business to receive digital identity, municipal recognition, and customer visibility on StreetConnect.
        </p>
      </div>

      {!firebaseUser && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-center gap-3 text-amber-900 text-sm">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>Note: You are currently not signed in. Please sign in before submitting so your registration is correctly linked to your account.</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm font-semibold">
          {error}
        </div>
      )}

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-10 space-y-8">
        
        {/* Personal Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <span className="w-7 h-7 bg-amber-500 text-slate-950 font-black rounded-lg flex items-center justify-center text-xs">1</span>
            Personal & Contact Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Ramesh Kumar"
                value={formData.fullName}
                onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
              <input
                type="tel"
                required
                placeholder="e.g. +91 98231 45678"
                value={formData.mobile}
                onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
              <input
                type="email"
                required
                placeholder="e.g. ramesh@streetconnect.in"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
          </div>
        </div>

        {/* Business Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <span className="w-7 h-7 bg-amber-500 text-slate-950 font-black rounded-lg flex items-center justify-center text-xs">2</span>
            Business & Stall Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Business / Shop Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Shri Balaji Famous Chaat & Pani Puri"
                value={formData.businessName}
                onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Business Category *</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600 font-medium"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Operating Hours *</label>
              <input
                type="text"
                required
                placeholder="e.g. 4:00 PM - 10:30 PM (Mon - Sun)"
                value={formData.operatingHours}
                onChange={e => setFormData({ ...formData, operatingHours: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Business Description *</label>
              <textarea
                rows={3}
                required
                placeholder="Describe what you sell, specialties, years in business, hygiene standards..."
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
          </div>
        </div>

        {/* Location Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <span className="w-7 h-7 bg-amber-500 text-slate-950 font-black rounded-lg flex items-center justify-center text-xs">3</span>
            Stall / Market Location
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Street / Market Location / Stall Number *</label>
              <input
                type="text"
                required
                placeholder="e.g. Sector 17 Market Plaza, Stall #14"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">City *</label>
              <input
                type="text"
                required
                placeholder="e.g. Chandigarh"
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">State *</label>
              <input
                type="text"
                required
                placeholder="e.g. Punjab"
                value={formData.state}
                onChange={e => setFormData({ ...formData, state: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">PIN Code *</label>
              <input
                type="text"
                required
                placeholder="e.g. 160017"
                value={formData.pinCode}
                onChange={e => setFormData({ ...formData, pinCode: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Municipal Registration / License Number (Optional)</label>
              <input
                type="text"
                placeholder="e.g. MNC-SV-2023-8941"
                value={formData.municipalLicenseNo}
                onChange={e => setFormData({ ...formData, municipalLicenseNo: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>
          </div>
        </div>

        {/* Shop Photo Selection */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <span className="w-7 h-7 bg-amber-500 text-slate-950 font-black rounded-lg flex items-center justify-center text-xs">4</span>
            Shop / Stall Photograph
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Shop Photograph URL or Preset Select</label>
            <input
              type="url"
              required
              value={formData.shopPhotoUrl}
              onChange={e => setFormData({ ...formData, shopPhotoUrl: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600 mb-3"
            />
            <div className="grid grid-cols-5 gap-3">
              {presetPhotos.map((url, i) => (
                <div
                  key={i}
                  onClick={() => setFormData({ ...formData, shopPhotoUrl: url })}
                  className={`h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    formData.shopPhotoUrl === url ? 'border-amber-600 ring-2 ring-amber-300' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt={`preset ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 flex items-center justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-black rounded-2xl shadow-lg transition-all transform active:scale-95 flex items-center gap-2"
          >
            {submitting ? 'Submitting Application...' : 'Submit Vendor Registration'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </form>

    </div>
  );
};
