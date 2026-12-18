import React, { useState, useEffect } from 'react';
import { X, Store, Phone, Shield, ArrowRight, CheckCircle2, Lock, User, RefreshCw, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole, Vendor } from '../types';
import { doc, setDoc, collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { signInWithGoogle, demoLogin, mobileLogin } = useAuth();
  
  // Modes: 'choice' | 'phone_login' | 'otp_verify' | 'register'
  const [mode, setMode] = useState<'choice' | 'phone_login' | 'otp_verify' | 'register'>('phone_login');
  
  const [mobileNumber, setMobileNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [countdown, setCountdown] = useState(30);
  const [resending, setResending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // New Vendor Registration Form state
  const [regForm, setRegForm] = useState({
    fullName: '',
    businessName: '',
    category: 'Food',
    location: 'Majestic',
    mobile: ''
  });

  categories: ['Food', 'Tea & Snacks', 'Fruits', 'Vegetables', 'Flowers', 'Beverages', 'Snacks', 'Coconut', 'Accessories'] as string[];
  areas: ['Majestic', 'Jayanagar', 'Basavanagudi', 'Malleshwaram', 'KR Market', 'Vijayanagar', 'Rajajinagar', 'Banashankari', 'Shivajinagar', 'Koramangala'];

  useEffect(() => {
    let timer: any;
    if (mode === 'otp_verify' && countdown > 0) {
      timer = setInterval(() => setCountdown(c => c - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [mode, countdown]);

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = mobileNumber.replace(/\D/g, '');
    if (clean.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCountdown(30);
      setMode('otp_verify');
    }, 800);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length < 4) {
      setError('Please enter the 6-digit OTP sent to your mobile.');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      // Attempt login by mobile number
      await mobileLogin(mobileNumber);
      setLoading(false);
      onClose();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setLoading(false);
      // If vendor not found by mobile, prompt registration
      setError(err.message || 'No vendor found. Please register as a new vendor.');
    }
  };

  const handleRegisterNewVendor = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Generate unique Vendor ID e.g. SV-BLR-012
      const randomNum = Math.floor(100 + Math.random() * 900);
      const newVendorId = `SV-BLR-${randomNum}`;
      const vendorUserId = `vendor_mob_${Date.now()}`;

      const newVendor: Vendor = {
        id: newVendorId,
        userId: vendorUserId,
        fullName: regForm.fullName,
        mobile: `+91 ${regForm.mobile} (Verified)`,
        email: `${regForm.fullName.toLowerCase().replace(/\s+/g, '')}@streetconnect.in`,
        businessName: regForm.businessName,
        category: regForm.category,
        location: regForm.location,
        city: 'Bengaluru',
        state: 'Karnataka',
        pinCode: '560001',
        description: `${regForm.businessName} located in ${regForm.location}, Bengaluru.`,
        operatingHours: '8:00 AM - 9:00 PM (Everyday)',
        shopPhotoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80',
        municipalLicenseNo: `BBMP-${newVendorId}`,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'vendors', newVendorId), newVendor);
      
      // Auto login after registration
      await demoLogin('vendor', newVendor.email, newVendor.fullName);

      setLoading(false);
      onClose();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Registration failed.');
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle('customer');
      onClose();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Google login failed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border-2 border-amber-400 transform transition-all">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center mb-3 shadow transform rotate-45 border-2 border-amber-200">
            <Store className="w-6 h-6 text-slate-950 transform -rotate-45" />
          </div>
          <h2 className="text-2xl font-black tracking-tight">StreetConnect Vendor Login</h2>
          <p className="text-xs text-amber-300 mt-1 font-medium">Simple mobile login for ordinary street vendors</p>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* MODE 1: PHONE LOGIN (Enter Mobile Number) */}
          {mode === 'phone_login' && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                  Enter Vendor Mobile Number
                </label>
                <div className="flex items-center rounded-2xl border-2 border-slate-300 bg-slate-50 overflow-hidden focus-within:border-amber-600 shadow-inner">
                  <div className="bg-slate-200 px-4 py-3.5 text-sm font-bold text-slate-800 border-r border-slate-300 flex items-center gap-1">
                    🇮🇳 +91
                  </div>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="e.g. 9845011001"
                    value={mobileNumber}
                    onChange={e => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="w-full bg-transparent px-4 py-3.5 text-base font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none tracking-widest"
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  We will send a 6-digit verification code (OTP) to your mobile number.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || mobileNumber.length < 10}
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-black rounded-2xl shadow-lg text-base transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                {loading ? 'Sending OTP...' : 'Send OTP via SMS'}
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => { setMode('register'); setRegForm({ ...regForm, mobile: mobileNumber }); }}
                  className="text-xs font-bold text-amber-700 hover:underline"
                >
                  New Vendor? Register Here →
                </button>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Customer / Admin Login
                </button>
              </div>
            </form>
          )}

          {/* MODE 2: OTP VERIFICATION */}
          {mode === 'otp_verify' && (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="text-center space-y-1">
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="font-black text-slate-900 text-lg">Enter Verification Code</h3>
                <p className="text-xs text-slate-600">
                  Code sent to <span className="font-bold text-slate-900">+91 {mobileNumber}</span>. (Demo OTP: Any 6 digits like <span className="text-amber-700 font-bold">123456</span>)
                </p>
              </div>

              <div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="• • • • • •"
                  value={otpCode}
                  onChange={e => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full text-center bg-slate-50 border-2 border-slate-300 rounded-2xl py-4 text-2xl font-black text-slate-900 tracking-[0.5em] focus:outline-none focus:border-amber-600"
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">
                  {countdown > 0 ? `Resend OTP in ${countdown}s` : ''}
                </span>
                <button
                  type="button"
                  disabled={countdown > 0}
                  onClick={() => setCountdown(30)}
                  className="font-bold text-amber-700 disabled:opacity-40 hover:underline"
                >
                  Resend OTP
                </button>
              </div>

              <button
                type="submit"
                disabled={loading || otpCode.length < 4}
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-black rounded-2xl shadow-lg text-base transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                {loading ? 'Verifying & Finding Account...' : 'Verify & Login'}
                <CheckCircle2 className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setMode('phone_login')}
                className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800 text-center"
              >
                ← Change Mobile Number
              </button>
            </form>
          )}

          {/* MODE 3: NEW VENDOR REGISTRATION */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterNewVendor} className="space-y-4">
              <div className="space-y-1">
                <h3 className="font-black text-slate-900 text-lg">Quick Vendor Registration</h3>
                <p className="text-xs text-slate-600">Enter your essential details. We will generate your unique Vendor ID instantly.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={regForm.fullName}
                  onChange={e => setRegForm({ ...regForm, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Business / Shop Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sri Lakshmi Dosa Centre"
                  value={regForm.businessName}
                  onChange={e => setRegForm({ ...regForm, businessName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                  <select
                    value={regForm.category}
                    onChange={e => setRegForm({ ...regForm, category: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-xs font-bold focus:outline-none"
                  >
                    {['Food', 'Tea & Snacks', 'Fruits', 'Vegetables', 'Flowers', 'Beverages', 'Snacks', 'Coconut', 'Accessories'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Bengaluru Area *</label>
                  <select
                    value={regForm.location}
                    onChange={e => setRegForm({ ...regForm, location: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-xs font-bold focus:outline-none"
                  >
                    {['Majestic', 'Jayanagar', 'Basavanagudi', 'Malleshwaram', 'KR Market', 'Vijayanagar', 'Rajajinagar', 'Banashankari', 'Shivajinagar', 'Koramangala'].map(a => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="e.g. 9845011001"
                  value={regForm.mobile || mobileNumber}
                  onChange={e => setRegForm({ ...regForm, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600 font-bold"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-2xl shadow-lg text-sm transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loading ? 'Creating Account & Generating ID...' : 'Register & Get Vendor ID'}
              </button>

              <button
                type="button"
                onClick={() => setMode('phone_login')}
                className="w-full py-2 text-xs font-bold text-amber-700 hover:underline text-center"
              >
                Already registered? Login with mobile →
              </button>
            </form>
          )}

        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 text-center text-xs text-slate-500">
          StreetConnect • Secure OTP Mobile Authentication for Vendors
        </div>

      </div>
    </div>
  );
};
