import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import { Home } from './pages/Home';
import { FindVendors } from './pages/FindVendors';
import { VendorRegister } from './pages/VendorRegister';
import { MunicipalInfo } from './pages/MunicipalInfo';
import { Support } from './pages/Support';
import { VendorDashboard } from './pages/VendorDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [selectedVendorId, setSelectedVendorId] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const vId = params.get('vendorId');
    if (vId) {
      setSelectedVendorId(vId);
      setCurrentTab('find');
    }
  }, []);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-amber-500 selection:text-slate-950">
        
        {/* Navigation Bar */}
        <Navbar
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          openLoginModal={() => setLoginModalOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {currentTab === 'home' && (
            <Home
              setCurrentTab={setCurrentTab}
              setSelectedVendorId={setSelectedVendorId}
            />
          )}

          {currentTab === 'find' && (
            <FindVendors
              selectedVendorId={selectedVendorId}
              setSelectedVendorId={setSelectedVendorId}
            />
          )}

          {currentTab === 'register' && (
            <VendorRegister
              setCurrentTab={setCurrentTab}
            />
          )}

          {currentTab === 'municipal' && (
            <MunicipalInfo />
          )}

          {currentTab === 'support' && (
            <Support />
          )}

          {currentTab === 'vendor_dashboard' && (
            <VendorDashboard
              setCurrentTab={setCurrentTab}
            />
          )}

          {currentTab === 'admin_dashboard' && (
            <AdminDashboard />
          )}
        </main>

        {/* Footer */}
        <Footer setCurrentTab={setCurrentTab} />

        {/* Login Modal */}
        <LoginModal
          isOpen={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
        />

      </div>
    </AuthProvider>
  );
}
