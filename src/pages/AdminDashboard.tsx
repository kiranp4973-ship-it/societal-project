import React, { useEffect, useState } from 'react';
import { Shield, CheckCircle2, XCircle, Clock, Users, Store, HelpCircle, Search, FileText, Check, X, Send } from 'lucide-react';
import { collection, getDocs, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Vendor, SupportTicket } from '../types';

export const AdminDashboard: React.FC = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'vendors' | 'support'>('vendors');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Admin response modal for support ticket
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [adminResponseText, setAdminResponseText] = useState('');

  useEffect(() => {
    async function loadAdminData() {
      try {
        const vSnap = await getDocs(collection(db, 'vendors'));
        const vList: Vendor[] = [];
        vSnap.forEach(d => vList.push(d.data() as Vendor));
        setVendors(vList);

        const tSnap = await getDocs(collection(db, 'supportTickets'));
        const tList: SupportTicket[] = [];
        tSnap.forEach(d => tList.push(d.data() as SupportTicket));
        setSupportTickets(tList);
      } catch (err) {
        console.warn('Error loading admin data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadAdminData();
  }, []);

  const handleUpdateVendorStatus = async (vendorId: string, newStatus: 'Approved' | 'Rejected') => {
    try {
      const vSnap = await getDocs(collection(db, 'vendors'));
      let targetDocRef = null;
      vSnap.forEach(d => {
        if ((d.data() as Vendor).id === vendorId) {
          targetDocRef = d.ref;
        }
      });

      if (targetDocRef) {
        await updateDoc(targetDocRef, { status: newStatus, updatedAt: new Date().toISOString() });
        setVendors(vendors.map(v => v.id === vendorId ? { ...v, status: newStatus } : v));
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update vendor status.');
    }
  };

  const handleResolveTicket = async (ticketId: string) => {
    if (!adminResponseText.trim()) return;
    try {
      const tSnap = await getDocs(collection(db, 'supportTickets'));
      let targetRef = null;
      tSnap.forEach(d => {
        if ((d.data() as SupportTicket).id === ticketId) {
          targetRef = d.ref;
        }
      });

      if (targetRef) {
        await updateDoc(targetRef, {
          status: 'Resolved',
          adminResponse: adminResponseText,
          updatedAt: new Date().toISOString()
        });
        setSupportTickets(supportTickets.map(t => t.id === ticketId ? { ...t, status: 'Resolved', adminResponse: adminResponseText } : t));
        setSelectedTicket(null);
        setAdminResponseText('');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to resolve ticket.');
    }
  };

  const pendingCount = vendors.filter(v => v.status === 'Pending').length;
  const approvedCount = vendors.filter(v => v.status === 'Approved').length;
  const rejectedCount = vendors.filter(v => v.status === 'Rejected').length;
  const openTicketsCount = supportTickets.filter(t => t.status !== 'Resolved').length;

  const filteredVendors = vendors.filter(v =>
    v.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
        <p className="text-sm text-slate-500 mt-4">Loading Admin Portal...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl space-y-4">
        <span className="bg-blue-500/20 border border-blue-500/35 text-blue-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          Municipal Administrator Portal
        </span>
        <h1 className="text-3xl sm:text-4xl font-black">Vendor Verifications & Support Management</h1>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Review pending street vendor registration applications, approve municipal digital IDs, and manage support tickets.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-xs font-bold text-slate-500 uppercase">Total Vendors</p>
          <p className="text-3xl font-black text-slate-900 mt-2">{vendors.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-200 bg-amber-50/50">
          <p className="text-xs font-bold text-amber-800 uppercase">Pending Review</p>
          <p className="text-3xl font-black text-amber-700 mt-2">{pendingCount}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-200 bg-emerald-50/50">
          <p className="text-xs font-bold text-emerald-800 uppercase">Approved Vendors</p>
          <p className="text-3xl font-black text-emerald-700 mt-2">{approvedCount}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-200 bg-blue-50/50">
          <p className="text-xs font-bold text-blue-800 uppercase">Open Support Tickets</p>
          <p className="text-3xl font-black text-blue-700 mt-2">{openTicketsCount}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <button
          onClick={() => setActiveTab('vendors')}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'vendors' ? 'bg-slate-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Vendor Applications ({vendors.length})
        </button>
        <button
          onClick={() => setActiveTab('support')}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'support' ? 'bg-slate-900 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Support Tickets ({supportTickets.length})
        </button>
      </div>

      {activeTab === 'vendors' ? (
        <div className="space-y-6">
          
          {/* Search bar */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3 max-w-xl">
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search vendor by business name, owner name, or city..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>

          {filteredVendors.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center border border-slate-200">
              <p className="text-sm text-slate-500">No vendor records found.</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                      <th className="p-4">Business Name</th>
                      <th className="p-4">Owner & Contact</th>
                      <th className="p-4">Category & Location</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredVendors.map(v => (
                      <tr key={v.id} className="hover:bg-slate-50">
                        <td className="p-4">
                          <p className="font-bold text-slate-900">{v.businessName}</p>
                          <p className="text-xs text-slate-400">ID: {v.id}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-semibold text-slate-800">{v.fullName}</p>
                          <p className="text-xs text-slate-500">{v.mobile}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-medium text-slate-800">{v.category}</p>
                          <p className="text-xs text-slate-500">{v.location}, {v.city}</p>
                        </td>
                        <td className="p-4">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            v.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                            v.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {v.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          {v.status !== 'Approved' && (
                            <button
                              onClick={() => handleUpdateVendorStatus(v.id, 'Approved')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow"
                            >
                              Approve
                            </button>
                          )}
                          {v.status !== 'Rejected' && (
                            <button
                              onClick={() => handleUpdateVendorStatus(v.id, 'Rejected')}
                              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg shadow"
                            >
                              Reject
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      ) : (
        <div className="space-y-6">
          {supportTickets.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center border border-slate-200">
              <p className="text-sm text-slate-500">No support tickets found.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {supportTickets.map(ticket => (
                <div key={ticket.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold bg-amber-50 text-amber-800 px-2.5 py-1 rounded-md">
                      {ticket.category}
                    </span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      ticket.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {ticket.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-900 text-base">{ticket.subject}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{ticket.description}</p>
                  <p className="text-[11px] text-slate-400">Submitted by: {ticket.userName}</p>

                  {ticket.adminResponse && (
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                      <span className="font-bold text-slate-800">Response:</span> {ticket.adminResponse}
                    </div>
                  )}

                  {ticket.status !== 'Resolved' && (
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
                      <input
                        type="text"
                        placeholder="Type response to resolve ticket..."
                        value={selectedTicket?.id === ticket.id ? adminResponseText : ''}
                        onChange={e => { setSelectedTicket(ticket); setAdminResponseText(e.target.value); }}
                        className="flex-1 px-3 py-2 bg-slate-50 rounded-xl border border-slate-300 text-xs"
                      />
                      <button
                        onClick={() => handleResolveTicket(ticket.id)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow"
                      >
                        Resolve & Reply
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
