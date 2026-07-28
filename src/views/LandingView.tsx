import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Sparkles, Lock, RotateCcw, ArrowRight, CheckCircle } from 'lucide-react';

export const LandingView: React.FC = () => {
  const { setActiveTab, setUploadModalOpen } = useApp();

  return (
    <div className="space-y-16 py-6 max-w-6xl mx-auto px-4">
      
      {/* Hero Banner */}
      <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-b from-indigo-900/40 via-slate-900/80 to-slate-900 border border-white/10 overflow-hidden text-center space-y-6 shadow-2xl">
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold animate-pulse">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>SECURECLOUD AI 3.0 ENTERPRISE PLATFORM</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl mx-auto">
          Next-Generation Enterprise Cloud Storage & Zero-Trust Intelligence
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Store, synchronize, and protect enterprise data with continuous Zero-Trust device verification, client-side AES-256-GCM encryption, AI-powered semantic search, and immutable ransomware snapshot recovery.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95"
          >
            <span>Launch Storage Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setUploadModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm backdrop-blur-md transition-all"
          >
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>Try Encrypted Upload</span>
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs text-slate-400 font-mono border-t border-white/10">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Zero-Trust Architecture</span>
          <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-indigo-400" /> AES-256 Envelope KMS</span>
          <span className="flex items-center gap-1.5"><RotateCcw className="w-4 h-4 text-purple-400" /> Ransomware Snapshot Rollback</span>
          <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-amber-400" /> FAISS Vector AI Search</span>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: <Sparkles className="w-6 h-6 text-indigo-400" />,
            title: 'AI Smart Search & OCR',
            desc: 'Search naturally e.g. "Invoices from last month". Extract metadata, dates, total amounts, and text using embedded Tesseract OCR.'
          },
          {
            icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
            title: 'Zero Trust & AES-256 Encryption',
            desc: 'Never trust, always verify. Client-side envelope encryption with automated 90-day AWS KMS / Azure Key Vault rotation.'
          },
          {
            icon: <RotateCcw className="w-6 h-6 text-purple-400" />,
            title: 'Ransomware Snapshot Rollback',
            desc: 'Immutable workspace snapshots trap malicious encryption attempts and allow 1-click workspace point-in-time recovery.'
          }
        ].map((card, i) => (
          <div key={i} className="p-6 rounded-2xl glass-panel glass-panel-hover border border-white/10 space-y-3">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 w-fit">{card.icon}</div>
            <h3 className="text-base font-bold text-white">{card.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Security Architecture Interactive Showcase */}
      <div className="p-8 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">Enterprise Compliance & Security Standards</h2>
            <p className="text-xs text-slate-400 mt-1">Built to satisfy demanding SOC 2 Type II, ISO 27001, GDPR, and HIPAA audits.</p>
          </div>
          <button
            onClick={() => setActiveTab('security')}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/40 transition-colors"
          >
            View Security Hub
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {['GDPR Compliant', 'ISO 27001 Certified', 'SOC 2 Type II Certified', 'HIPAA Mode Ready'].map((standard, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs font-semibold text-slate-200">{standard}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
