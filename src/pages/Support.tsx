import React, { useEffect, useState } from 'react';
import { HelpCircle, Send, CheckCircle2, Clock, AlertCircle, PlusCircle, MessageSquare } from 'lucide-react';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { SupportTicket } from '../types';

export const Support: React.FC = () => {
  const { userProfile, firebaseUser } = useAuth();
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    category: 'Municipal License' as SupportTicket['category'],
    subject: '',
    description: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories: SupportTicket['category'][] = ['Municipal License', 'Loan & Credit', 'Technical Support', 'General Enquiry'];

  useEffect(() => {
    async function loadTickets() {
      if (!firebaseUser) {
        setLoading(false);
        return;
      }
      try {
        const q = query(collection(db, 'supportTickets'), where('userId', '==', firebaseUser.uid));
        const snap = await getDocs(q);
        const list: SupportTicket[] = [];
        snap.forEach(docSnap => {
          list.push(docSnap.data() as SupportTicket);
        });
        setTickets(list);
      } catch (err) {
        console.warn('Error loading support tickets:', err);
      } finally {
        setLoading(false);
      }
    }
    loadTickets();
  }, [firebaseUser]);

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) {
      setError('Please sign in first to submit a support ticket.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const ticketId = `ticket_${Date.now()}`;
      const newTicket: SupportTicket = {
        id: ticketId,
        userId: firebaseUser.uid,
        userName: userProfile?.displayName || firebaseUser.email || 'User',
        category: form.category,
        subject: form.subject,
        description: form.description,
        status: 'Open',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await addDoc(collection(db, 'supportTickets'), newTicket);
      setTickets([newTicket, ...tickets]);
      setForm({ category: 'Municipal License', subject: '', description: '' });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to submit support ticket.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-10 text-white shadow-xl space-y-4">
        <span className="bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          Help & Support Portal
        </span>
        <h1 className="text-3xl sm:text-4xl font-black">Support Tickets & Assistance</h1>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Submit questions, complaints, or municipal licensing inquiries and track their resolution status in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Submit Ticket Form */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-amber-600" /> Submit New Support Request
          </h3>

          {!firebaseUser && (
            <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl text-xs">
              Please sign in / login to submit support tickets and track responses.
            </div>
          )}

          {success && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Support ticket submitted successfully!
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmitTicket} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Support Category</label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value as SupportTicket['category'] })}
                className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:border-amber-600"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Subject / Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Issue regarding municipal vending ID renewal"
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Description</label>
              <textarea
                rows={4}
                required
                placeholder="Describe your issue or question in detail..."
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || !firebaseUser}
              className="w-full py-3 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-bold rounded-xl text-sm shadow transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Submitting...' : 'Submit Support Ticket'}
            </button>
          </form>
        </div>

        {/* Tickets List & Status Tracking */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-amber-600" /> Your Support Tickets ({tickets.length})
          </h3>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(n => (
                <div key={n} className="bg-slate-100 h-32 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : tickets.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center border border-slate-200 space-y-3">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="font-bold text-slate-800">No support tickets submitted yet</h4>
              <p className="text-xs text-slate-500">Submit a ticket using the form on the left if you need assistance.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tickets.map(ticket => (
                <div key={ticket.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold bg-amber-50 text-amber-800 px-2.5 py-1 rounded-md">
                      {ticket.category}
                    </span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      ticket.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' :
                      ticket.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {ticket.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-900 text-base">{ticket.subject}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{ticket.description}</p>

                  {ticket.adminResponse && (
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1 mt-3">
                      <p className="text-xs font-bold text-amber-900">Municipal Admin Response:</p>
                      <p className="text-xs text-slate-700">{ticket.adminResponse}</p>
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Ticket ID: {ticket.id}</span>
                    <span>Submitted: {new Date(ticket.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
