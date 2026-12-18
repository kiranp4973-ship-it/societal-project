import React, { useEffect, useState } from 'react';
import { Store, ShoppingBag, MessageSquare, PlusCircle, CheckCircle2, Clock, AlertCircle, Trash2, Edit3, Save, X, Phone, MapPin, QrCode, Download, Printer, Copy, Check, User, DollarSign, HelpCircle, LogOut } from 'lucide-react';
import { collection, getDocs, query, where, doc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { Vendor, Product, Enquiry } from '../types';

export const VendorDashboard: React.FC<{ setCurrentTab: (tab: string) => void }> = ({ setCurrentTab }) => {
  const { firebaseUser, userProfile, logout } = useAuth();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  // Active simple navigation tab for ordinary vendors
  const [activeTab, setActiveTab] = useState<'profile' | 'products' | 'prices' | 'hours' | 'status' | 'enquiries' | 'support'>('products');

  // Add Product Modal state
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: 50,
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
    category: 'Food',
    isAvailable: true
  });
  const [submittingProduct, setSubmittingProduct] = useState(false);

  // Edit profile state
  const [editForm, setEditForm] = useState<Partial<Vendor>>({});
  const [copiedLink, setCopiedLink] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  useEffect(() => {
    async function fetchVendorData() {
      if (!firebaseUser) {
        setLoading(false);
        return;
      }
      try {
        const q = query(collection(db, 'vendors'), where('userId', '==', firebaseUser.uid));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const vData = snap.docs[0].data() as Vendor;
          setVendor(vData);
          setEditForm(vData);

          // Fetch products for this vendor
          const pQuery = query(collection(db, 'products'), where('vendorId', '==', vData.id));
          const pSnap = await getDocs(pQuery);
          const pList: Product[] = [];
          pSnap.forEach(pDoc => {
            pList.push(pDoc.data() as Product);
          });
          setProducts(pList);

          // Fetch enquiries for this vendor
          const eQuery = query(collection(db, 'enquiries'), where('vendorId', '==', vData.id));
          const eSnap = await getDocs(eQuery);
          const eList: Enquiry[] = [];
          eSnap.forEach(eDoc => {
            eList.push(eDoc.data() as Enquiry);
          });
          setEnquiries(eList);
        }
      } catch (err) {
        console.warn('Error loading vendor dashboard:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchVendorData();
  }, [firebaseUser]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendor) return;
    try {
      const vRef = doc(db, 'vendors', vendor.id);
      await updateDoc(vRef, {
        ...editForm,
        updatedAt: new Date().toISOString()
      });
      setVendor({ ...vendor, ...editForm } as Vendor);
      alert('Business profile updated successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to update profile.');
    }
  };

  const handleUpdatePrice = async (prodId: string, newPrice: number) => {
    try {
      const pSnap = await getDocs(query(collection(db, 'products'), where('id', '==', prodId)));
      pSnap.forEach(async (d) => {
        await updateDoc(d.ref, { price: newPrice });
      });
      setProducts(products.map(p => p.id === prodId ? { ...p, price: newPrice } : p));
    } catch (err) {
      console.error(err);
      alert('Failed to update price.');
    }
  };

  const handleToggleAvailability = async (prodId: string, currentStatus: boolean) => {
    try {
      const pSnap = await getDocs(query(collection(db, 'products'), where('id', '==', prodId)));
      pSnap.forEach(async (d) => {
        await updateDoc(d.ref, { isAvailable: !currentStatus });
      });
      setProducts(products.map(p => p.id === prodId ? { ...p, isAvailable: !currentStatus } : p));
    } catch (err) {
      console.error(err);
      alert('Failed to update availability.');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendor) return;
    setSubmittingProduct(true);
    try {
      const prodId = `prod_${Date.now()}`;
      const productObj: Product = {
        id: prodId,
        vendorId: vendor.id,
        ...newProduct,
        createdAt: new Date().toISOString()
      };
      await addDoc(collection(db, 'products'), productObj);
      setProducts([productObj, ...products]);
      setShowAddProductModal(false);
      setNewProduct({
        name: '',
        price: 50,
        description: '',
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
        category: 'Food',
        isAvailable: true
      });
    } catch (err) {
      console.error(err);
      alert('Failed to add product.');
    } finally {
      setSubmittingProduct(false);
    }
  };

  const handleDeleteProduct = async (prodId: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      const pSnap = await getDocs(query(collection(db, 'products'), where('id', '==', prodId)));
      pSnap.forEach(async (d) => {
        await deleteDoc(d.ref);
      });
      setProducts(products.filter(p => p.id !== prodId));
    } catch (err) {
      console.error(err);
      alert('Failed to delete product.');
    }
  };

  const getPublicProfileUrl = () => {
    if (!vendor) return '';
    const baseUrl = window.location.origin;
    return `${baseUrl}/?vendorId=${vendor.id}`;
  };

  const getQrCodeImageUrl = () => {
    const url = getPublicProfileUrl();
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;
  };

  const handleCopyLink = () => {
    const url = getPublicProfileUrl();
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full mx-auto"></div>
        <p className="text-sm text-slate-500 mt-4">Loading vendor dashboard...</p>
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto">
          <Store className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900">No Vendor Profile Found</h2>
        <p className="text-slate-600 text-sm">
          Please log in using your registered mobile number or create a new vendor account.
        </p>
        <button
          onClick={() => setCurrentTab('register')}
          className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-sm shadow transition-all"
        >
          Register as Street Vendor Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Banner with Vendor Name, ID, and Registration Status */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b-4 border-amber-500">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="bg-amber-500 text-slate-950 font-black text-xs px-3.5 py-1 rounded-full shadow">
              {vendor.id}
            </span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
              vendor.status === 'Approved' ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-slate-950 font-black'
            }`}>
              Status: {vendor.status}
            </span>
          </div>
          <h1 className="text-3xl font-black">{vendor.businessName}</h1>
          <p className="text-slate-300 text-sm flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" /> {vendor.location}, {vendor.city}, {vendor.state}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowQrModal(true)}
            className="px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-2xl text-sm shadow flex items-center gap-2 transition-all transform active:scale-95"
          >
            <QrCode className="w-5 h-5" />
            My Stall QR Code
          </button>
          <button
            onClick={() => logout()}
            className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-2xl text-sm transition-all flex items-center gap-2 border border-slate-700"
          >
            <LogOut className="w-4 h-4 text-red-400" />
            Logout
          </button>
        </div>
      </div>

      {/* Simple Navigation Tabs for Vendors */}
      <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'products' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ShoppingBag className="w-4 h-4" /> My Products / Menu ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('prices')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'prices' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <DollarSign className="w-4 h-4" /> Update Prices
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'profile' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <User className="w-4 h-4" /> My Profile
        </button>
        <button
          onClick={() => setActiveTab('hours')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'hours' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Clock className="w-4 h-4" /> Business Hours
        </button>
        <button
          onClick={() => setActiveTab('status')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'status' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" /> Registration Status
        </button>
        <button
          onClick={() => setActiveTab('enquiries')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'enquiries' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <MessageSquare className="w-4 h-4" /> Customer Enquiries ({enquiries.length})
        </button>
        <button
          onClick={() => setActiveTab('support')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'support' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <HelpCircle className="w-4 h-4" /> Help & Support
        </button>
      </div>

      {/* TAB CONTENT: 1. MY PRODUCTS / MENU */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-900">My Products & Menu Items</h2>
              <p className="text-xs text-slate-500 mt-1">Manage items displayed to customers when they scan your QR code or search.</p>
            </div>
            <button
              onClick={() => setShowAddProductModal(true)}
              className="px-5 py-3 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-2xl shadow transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" /> Add New Menu Item
            </button>
          </div>

          {products.length === 0 ? (
            <div className="bg-white p-16 rounded-3xl text-center border border-slate-200 space-y-4">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-bold text-slate-800 text-lg">No products or menu items added yet</h3>
              <p className="text-xs text-slate-500">Click "Add New Menu Item" to start showcasing your offerings.</p>
              <button
                onClick={() => setShowAddProductModal(true)}
                className="px-6 py-3 bg-amber-600 text-white font-bold text-xs rounded-xl shadow"
              >
                Add First Item
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(prod => (
                <div key={prod.id} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="flex gap-4 items-center">
                    <img src={prod.imageUrl} alt={prod.name} className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-100" />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{prod.name}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          prod.isAvailable !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {prod.isAvailable !== false ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">{prod.description}</p>
                      <p className="text-sm font-black text-amber-700">₹{prod.price}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => handleToggleAvailability(prod.id, prod.isAvailable !== false)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-colors ${
                        prod.isAvailable !== false ? 'bg-amber-50 text-amber-800 hover:bg-amber-100' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      }`}
                    >
                      {prod.isAvailable !== false ? 'Mark Unavailable' : 'Mark Available'}
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="text-red-600 hover:text-red-700 p-2 rounded-xl hover:bg-red-50 transition-colors"
                      title="Delete Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: 2. UPDATE PRICES */}
      {activeTab === 'prices' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Update Item Prices</h2>
            <p className="text-xs text-slate-500 mt-1">Quickly update pricing for your menu items in Indian Rupees (₹).</p>
          </div>

          {products.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No products available to update pricing.</p>
          ) : (
            <div className="space-y-4">
              {products.map(prod => (
                <div key={prod.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={prod.imageUrl} alt={prod.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{prod.name}</h4>
                      <p className="text-xs text-slate-500">{prod.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <span className="text-sm font-bold text-slate-700">₹</span>
                    <input
                      type="number"
                      defaultValue={prod.price}
                      onBlur={e => handleUpdatePrice(prod.id, Number(e.target.value))}
                      className="w-28 px-3 py-2 bg-white rounded-xl border border-slate-300 text-sm font-black text-slate-900 focus:outline-none focus:border-amber-600"
                    />
                    <span className="text-xs text-emerald-600 font-bold">Saved on blur</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: 3. MY PROFILE */}
      {activeTab === 'profile' && (
        <form onSubmit={handleUpdateProfile} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">My Business Profile</h2>
            <p className="text-xs text-slate-500 mt-1">Update your shop name, contact number, and Bengaluru locality.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Business Name</label>
              <input
                type="text"
                value={editForm.businessName || ''}
                onChange={e => setEditForm({ ...editForm, businessName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Owner Full Name</label>
              <input
                type="text"
                value={editForm.fullName || ''}
                onChange={e => setEditForm({ ...editForm, fullName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
              <input
                type="text"
                value={editForm.mobile || ''}
                onChange={e => setEditForm({ ...editForm, mobile: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bengaluru Locality / Area</label>
              <input
                type="text"
                value={editForm.location || ''}
                onChange={e => setEditForm({ ...editForm, location: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Business Description</label>
              <textarea
                rows={3}
                value={editForm.description || ''}
                onChange={e => setEditForm({ ...editForm, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 leading-relaxed"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-sm shadow transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" /> Save Profile Changes
          </button>
        </form>
      )}

      {/* TAB CONTENT: 4. MY BUSINESS HOURS */}
      {activeTab === 'hours' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">My Business Hours</h2>
            <p className="text-xs text-slate-500 mt-1">Set the opening and closing timings of your street stall.</p>
          </div>

          <div className="max-w-xl space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Operating Hours</label>
              <input
                type="text"
                value={editForm.operatingHours || ''}
                onChange={e => setEditForm({ ...editForm, operatingHours: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
              />
            </div>
            <button
              onClick={handleUpdateProfile}
              className="px-6 py-3 bg-amber-600 text-white font-bold rounded-xl text-sm shadow"
            >
              Update Hours
            </button>
          </div>
        </div>
      )}

      {/* TAB CONTENT: 5. REGISTRATION STATUS */}
      {activeTab === 'status' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Municipal Registration Status</h2>
            <p className="text-xs text-slate-500 mt-1">Check your digital ID badge and municipal verification status.</p>
          </div>

          <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 space-y-4 max-w-2xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800">Unique Vendor ID:</span>
              <span className="bg-slate-900 text-amber-400 font-black px-3 py-1 rounded-lg text-sm">{vendor.id}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800">Verification Status:</span>
              <span className="bg-amber-400 text-slate-950 font-black px-3 py-1 rounded-full text-xs uppercase">{vendor.status}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800">Municipal License No:</span>
              <span className="text-sm font-bold text-slate-700">{vendor.municipalLicenseNo || 'BBMP-SV-BLR'}</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: 6. CUSTOMER ENQUIRIES */}
      {activeTab === 'enquiries' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Customer Enquiries ({enquiries.length})</h2>
            <p className="text-xs text-slate-500 mt-1">Messages and orders sent by local customers.</p>
          </div>

          {enquiries.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No customer enquiries received yet.</p>
          ) : (
            <div className="space-y-4">
              {enquiries.map(enq => (
                <div key={enq.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">{enq.customerName}</span>
                    <span className="text-[11px] text-slate-400">{new Date(enq.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-amber-800 font-medium">
                    Phone: {enq.customerPhone} ({enq.customerEmail})
                  </p>
                  <p className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                    "{enq.message}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: 7. HELP & SUPPORT */}
      {activeTab === 'support' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6 max-w-2xl">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Help & Support for Vendors</h2>
            <p className="text-xs text-slate-500 mt-1">Get assistance with municipal licensing, loans, and technical queries.</p>
          </div>

          <div className="space-y-3 text-sm text-slate-700 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <p className="font-bold text-slate-900">Municipal Vendor Helpline</p>
            <p>Toll-Free: 1800-555-STREET</p>
            <p>Email: support@streetconnect.gov.in</p>
            <p className="text-xs text-slate-500 pt-2">Available Mon - Sat (9:00 AM - 6:00 PM)</p>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl space-y-6 border-2 border-amber-400 text-center relative">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Official Stall QR ID
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">{vendor.businessName}</h2>
              <p className="text-xs text-slate-500 mt-1">{vendor.location}, Bengaluru, Karnataka</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-amber-300 inline-block shadow-inner mx-auto">
              <img
                src={getQrCodeImageUrl()}
                alt="Vendor QR Code"
                className="w-56 h-56 mx-auto object-contain rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">Scan to browse products & connect</p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleCopyLink}
                  className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs shadow transition-all flex items-center justify-center gap-2"
                >
                  {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedLink ? 'Link Copied!' : 'Copy Profile Link'}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-6 border border-amber-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900">Add New Menu Item</h3>
              <button onClick={() => setShowAddProductModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Item Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Masala Dosa or Special Tea"
                  value={newProduct.name}
                  onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹)</label>
                <input
                  type="number"
                  required
                  value={newProduct.price}
                  onChange={e => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  required
                  value={newProduct.description}
                  onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Photograph URL</label>
                <input
                  type="url"
                  required
                  value={newProduct.imageUrl}
                  onChange={e => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <button
                type="submit"
                disabled={submittingProduct}
                className="w-full py-3.5 bg-amber-600 text-white font-black rounded-xl text-sm shadow"
              >
                {submittingProduct ? 'Adding...' : 'Add Item to Menu'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
