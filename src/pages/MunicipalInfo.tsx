import React, { useState } from 'react';
import { BookOpen, ShieldCheck, FileText, CheckCircle2, HelpCircle, ExternalLink, Download, Award, ChevronDown, ChevronUp } from 'lucide-react';

export const MunicipalInfo: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Who is eligible to register as a street vendor on StreetConnect?",
      a: "Any individual engaged in vending of articles, goods, wares, food items or everyday merchandise of daily use to the general public in a street, footpath, pavement or public place, holding a survey slip or vending certificate issued by municipal urban local bodies."
    },
    {
      q: "What is the PM SVANidhi Scheme and how can vendors benefit?",
      a: "Pradhan Mantri Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi) is a micro-credit scheme providing collateral-free working capital loans starting from ₹10,000 up to ₹50,000 with interest subsidies and digital transaction cashbacks."
    },
    {
      q: "Is registration on StreetConnect official municipal licensing?",
      a: "StreetConnect is a digital facilitator portal. While we assist with digital profiles and municipal guideline navigation, formal vending licenses and certificates of vending are officially issued by respective Municipal Corporations / Urban Local Bodies."
    },
    {
      q: "What documents are required for municipal vending verification?",
      a: "1. Aadhaar Card, 2. Voter ID or Mobile Number linked to Aadhaar, 3. Passport-size photograph, 4. Previous survey receipt or local association recommendation (if applicable)."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-4">
        <span className="bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          Government & Municipal Guidance
        </span>
        <h1 className="text-3xl sm:text-4xl font-black">Municipal Registration & Scheme Information</h1>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Comprehensive guidance on street vending rights, PM SVANidhi micro-credit loans, required documents, and urban local body compliance.
        </p>
      </div>

      {/* Important Disclaimer Notice */}
      <div className="bg-amber-50 border-2 border-amber-300 p-6 rounded-3xl shadow-sm flex items-start gap-4">
        <ShieldCheck className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs sm:text-sm text-amber-900">
          <p className="font-bold">Important Notice & Transparency Disclosure</p>
          <p className="leading-relaxed">
            StreetConnect is an independent digital registry and support portal designed to assist street vendors with digital literacy and accessibility. We do not invent government rules, nor do we replace official municipal authorities. All formal vending licenses and credit approvals are governed strictly by municipal corporation bylaws and government guidelines.
          </p>
        </div>
      </div>

      {/* Grid: Registration Procedure & Required Documents */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Procedure */}
        <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200 space-y-6">
          <div className="w-12 h-12 bg-amber-500 text-slate-950 rounded-2xl flex items-center justify-center font-black text-lg shadow">
            01
          </div>
          <h3 className="text-xl font-bold text-slate-900">Municipal Registration Procedure</h3>
          <ul className="space-y-4 text-sm text-slate-600">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Step 1:</strong> Complete online digital profile registration on StreetConnect with shop name, category, and operating hours.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Step 2:</strong> Municipal authorities verify stall location against vending zones (Vending Zone, Non-Vending Zone, Restricted Zone).</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Step 3:</strong> Issuance of Certificate of Vending and smart ID card with unique QR code for digital verification.</span>
            </li>
          </ul>
        </div>

        {/* Required Documents */}
        <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200 space-y-6">
          <div className="w-12 h-12 bg-amber-500 text-slate-950 rounded-2xl flex items-center justify-center font-black text-lg shadow">
            02
          </div>
          <h3 className="text-xl font-bold text-slate-900">Required Verification Documents</h3>
          <ul className="space-y-4 text-sm text-slate-600">
            <li className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Aadhaar Card:</strong> Primary identification proof for identity matching.</span>
            </li>
            <li className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Survey Slip / ID:</strong> Previous municipal survey document or vending ID card if issued earlier.</span>
            </li>
            <li className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Bank Passbook / UPI:</strong> Active bank account details for direct benefit transfers and PM SVANidhi micro-loans.</span>
            </li>
          </ul>
        </div>

      </div>

      {/* PM SVANidhi Loan Scheme Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-6">
        <div className="inline-flex items-center gap-2 bg-amber-500/25 border border-amber-500/40 text-amber-400 px-4 py-1.5 rounded-full text-xs font-bold">
          <Award className="w-4 h-4" /> Government Micro-Credit Scheme
        </div>
        <h2 className="text-2xl sm:text-3xl font-black">PM SVANidhi: Micro-Credit Facility for Street Vendors</h2>
        <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
          Launched by the Ministry of Housing and Urban Affairs, Government of India. Provides affordable working capital loans in three tranches:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
            <span className="text-amber-400 text-xs font-bold uppercase">1st Tranche</span>
            <p className="text-2xl font-black mt-1">₹10,000</p>
            <p className="text-xs text-slate-400 mt-2">Repayable in 1 year with 7% interest subsidy on timely repayment.</p>
          </div>
          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
            <span className="text-amber-400 text-xs font-bold uppercase">2nd Tranche</span>
            <p className="text-2xl font-black mt-1">₹20,000</p>
            <p className="text-xs text-slate-400 mt-2">Available upon successful repayment of the first loan.</p>
          </div>
          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
            <span className="text-amber-400 text-xs font-bold uppercase">3rd Tranche</span>
            <p className="text-2xl font-black mt-1">₹50,000</p>
            <p className="text-xs text-slate-400 mt-2">Advanced growth credit for established vendors.</p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-md border border-slate-200 space-y-6">
        <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-amber-600" /> Frequently Asked Questions
        </h3>
        <div className="space-y-4 pt-2">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden transition-all">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left font-bold text-slate-900 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-base"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-5 h-5 text-amber-600" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {openFaq === idx && (
                <div className="p-5 text-sm text-slate-600 bg-white border-t border-slate-200 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Official Government Links */}
      <div className="bg-slate-100 rounded-3xl p-8 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="font-bold text-slate-900 text-lg">Official Government Portals & Resources</h4>
          <p className="text-xs text-slate-600 mt-1">Access central ministry portals for official scheme applications and guidelines.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://pmsvanidhi.mohua.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow flex items-center gap-2"
          >
            PM SVANidhi Portal <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
          </a>
          <a
            href="https://mohua.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold text-xs rounded-xl shadow-sm flex items-center gap-2"
          >
            MoHUA Ministry <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
          </a>
        </div>
      </div>

    </div>
  );
};
