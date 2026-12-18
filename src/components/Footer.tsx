import React from 'react';
import { Store, ShieldCheck, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

export const Footer: React.FC<{ setCurrentTab: (tab: string) => void }> = ({ setCurrentTab }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center transform rotate-45 shadow">
                <Store className="w-5 h-5 text-slate-900 transform -rotate-45" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Street<span className="text-amber-400">Connect</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Empowering local street vendors with digital identity, municipal registration guidance, and direct customer connectivity across communities.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold bg-slate-800/80 px-3 py-1.5 rounded-lg border border-amber-500/30 w-fit">
              <ShieldCheck className="w-4 h-4" />
              Verified Vendor Registry
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-b border-slate-800 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-amber-400 transition-colors">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('find')} className="hover:text-amber-400 transition-colors">
                  Find Registered Vendors
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('register')} className="hover:text-amber-400 transition-colors">
                  Vendor Digital Registration
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('municipal')} className="hover:text-amber-400 transition-colors">
                  Municipal Guidelines & Schemes
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('support')} className="hover:text-amber-400 transition-colors">
                  Help & Support Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-b border-slate-800 pb-2">
              Popular Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="hover:text-white cursor-pointer" onClick={() => setCurrentTab('find')}>Street Food & Delicacies</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setCurrentTab('find')}>Handloom & Crafts</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setCurrentTab('find')}>Fresh Organic Produce</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setCurrentTab('find')}>Tea & Snacks Corner</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setCurrentTab('find')}>Local Artisans & Services</li>
            </ul>
          </div>

          {/* Contact & Help */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-b border-slate-800 pb-2">
              Contact Support
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Municipal Governance Cell, Civil Lines, New Delhi - 110001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Toll-Free Helpline: 1800-555-STREET</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>support@streetconnect.gov.in</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} StreetConnect Portal. Designed for Street Vendor Digital Inclusion & Empowerment.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
