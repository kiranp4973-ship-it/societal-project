import React, { useState } from 'react';
import { Store, Shield, User as UserIcon, LogOut, Menu, X, PlusCircle, Search, HelpCircle, BookOpen, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  openLoginModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, openLoginModal }) => {
  const { userProfile, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: string) => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNav('home')}>
            <div className="w-11 h-11 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-md transform rotate-45 border-2 border-amber-200">
              <Store className="w-6 h-6 text-white transform -rotate-45" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900">
                Street<span className="text-amber-600">Connect</span>
              </span>
              <p className="text-[10px] uppercase tracking-widest font-semibold text-slate-500">
                Vendor Digital Portal
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => handleNav('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentTab === 'home' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNav('find')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${
                currentTab === 'find' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Search className="w-4 h-4 text-amber-600" />
              Find Vendors
            </button>
            <button
              onClick={() => handleNav('register')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${
                currentTab === 'register' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <PlusCircle className="w-4 h-4 text-amber-600" />
              Register Vendor
            </button>
            <button
              onClick={() => handleNav('municipal')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${
                currentTab === 'municipal' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-amber-600" />
              Municipal Info
            </button>
            <button
              onClick={() => handleNav('support')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${
                currentTab === 'support' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-amber-600" />
              Support
            </button>

            {userProfile?.role === 'vendor' && (
              <button
                onClick={() => handleNav('vendor_dashboard')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${
                  currentTab === 'vendor_dashboard' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-amber-600" />
                Dashboard
              </button>
            )}

            {userProfile?.role === 'admin' && (
              <button
                onClick={() => handleNav('admin_dashboard')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 bg-amber-600 text-white shadow-sm hover:bg-amber-700 transition-colors`}
              >
                <Shield className="w-4 h-4" />
                Admin Portal
              </button>
            )}
          </nav>

          {/* Right Action / Auth */}
          <div className="hidden md:flex items-center gap-3">
            {userProfile ? (
              <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-800">{userProfile.displayName}</p>
                  <p className="text-xs uppercase tracking-wider font-medium text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded inline-block">
                    {userProfile.role}
                  </p>
                </div>
                <button
                  onClick={() => logout()}
                  title="Logout"
                  className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={openLoginModal}
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl font-medium text-sm shadow-md hover:bg-slate-800 transition-all transform active:scale-95"
              >
                <UserIcon className="w-4 h-4 text-amber-400" />
                Sign In / Login
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            {userProfile ? (
              <button
                onClick={() => logout()}
                className="p-2 rounded-lg bg-slate-100 text-slate-700"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={openLoginModal}
                className="px-3 py-1.5 bg-amber-600 text-white rounded-lg text-xs font-bold"
              >
                Login
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top duration-200">
          <button
            onClick={() => handleNav('home')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${
              currentTab === 'home' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNav('find')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 ${
              currentTab === 'find' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Search className="w-4 h-4 text-amber-600" />
            Find Vendors
          </button>
          <button
            onClick={() => handleNav('register')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 ${
              currentTab === 'register' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <PlusCircle className="w-4 h-4 text-amber-600" />
            Register Vendor
          </button>
          <button
            onClick={() => handleNav('municipal')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 ${
              currentTab === 'municipal' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-600" />
            Municipal Info
          </button>
          <button
            onClick={() => handleNav('support')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 ${
              currentTab === 'support' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-amber-600" />
            Support
          </button>

          {userProfile?.role === 'vendor' && (
            <button
              onClick={() => handleNav('vendor_dashboard')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 ${
                currentTab === 'vendor_dashboard' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-amber-600" />
              Vendor Dashboard
            </button>
          )}

          {userProfile?.role === 'admin' && (
            <button
              onClick={() => handleNav('admin_dashboard')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 bg-amber-600 text-white`}
            >
              <Shield className="w-4 h-4" />
              Admin Portal
            </button>
          )}

          {!userProfile && (
            <div className="pt-2">
              <button
                onClick={() => { setMobileMenuOpen(false); openLoginModal(); }}
                className="w-full py-2.5 bg-slate-900 text-white rounded-xl font-medium text-sm shadow text-center"
              >
                Sign In / Login
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
