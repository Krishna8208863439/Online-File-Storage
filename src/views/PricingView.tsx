import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CreditCard, Check, Zap } from 'lucide-react';

export const PricingView: React.FC = () => {
  const { addToast, triggerConfetti } = useApp();
  const [sliderGB, setSliderGB] = useState(500);

  const estimatedCost = (sliderGB * 0.04).toFixed(2);

  const handleUpgrade = (planName: string) => {
    addToast('success', 'Plan Upgraded!', `Successfully upgraded your workspace to ${planName}.`);
    triggerConfetti();
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-4">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold">
          <CreditCard className="w-3.5 h-3.5 text-indigo-400" />
          <span>FLEXIBLE ENTERPRISE PRICING</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">
          Simple, Transparent Cloud Storage Plans
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          All plans include AES-256 client encryption, Zero-Trust security, AI auto-classification, and ransomware recovery snapshots.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Starter Plan */}
        <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Starter Developer</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white font-mono">$0</span>
              <span className="text-xs text-slate-400">/ forever free</span>
            </div>
            <p className="text-xs text-slate-300">Perfect for individual users and small demo projects.</p>

            <ul className="space-y-2 text-xs text-slate-300 border-t border-white/10 pt-4">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 15 GB Free Storage</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> AI Natural Language Search</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Basic AES-256 Encryption</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Standard 3 Versions</li>
            </ul>
          </div>

          <button
            onClick={() => handleUpgrade('Starter Free')}
            className="w-full py-2.5 rounded-xl text-xs font-bold border border-white/15 bg-white/5 hover:bg-white/10 text-white transition-colors"
          >
            Current Active Baseline
          </button>
        </div>

        {/* Pro Plan */}
        <div className="relative p-6 rounded-3xl bg-gradient-to-b from-indigo-900/60 via-slate-900 to-slate-900 border-2 border-indigo-500 shadow-2xl space-y-6 flex flex-col justify-between transform scale-[1.02]">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-[10px] font-bold text-white uppercase tracking-wider font-mono">
            MOST POPULAR FOR TEAMS
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Pro Team Workspaces</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white font-mono">$12</span>
              <span className="text-xs text-slate-400">/ user / month</span>
            </div>
            <p className="text-xs text-slate-300">Ideal for growing teams requiring collaborative security.</p>

            <ul className="space-y-2 text-xs text-slate-300 border-t border-white/10 pt-4">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 2 TB Storage per User</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Tesseract OCR Extractor</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Automated KMS Key Rotation</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Ransomware Snapshot Rollback</li>
            </ul>
          </div>

          <button
            onClick={() => handleUpgrade('Pro Team Workspace')}
            className="w-full py-3 rounded-xl text-xs font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/30 transition-all"
          >
            Upgrade to Pro Workspace
          </button>
        </div>

        {/* Enterprise Plan */}
        <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Enterprise Zero Trust</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white font-mono">Custom</span>
            </div>
            <p className="text-xs text-slate-300">Dedicated multi-cloud infrastructure with SOC 2 & HIPAA SLAs.</p>

            <ul className="space-y-2 text-xs text-slate-300 border-t border-white/10 pt-4">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited Cloud Quota</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Custom YARA Rule Sandboxing</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> SIEM Log Stream Export</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 24/7 Priority Support & BAA</li>
            </ul>
          </div>

          <button
            onClick={() => handleUpgrade('Enterprise Plan')}
            className="w-full py-2.5 rounded-xl text-xs font-bold border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition-colors"
          >
            Contact Sales Team
          </button>
        </div>

      </div>

      {/* Interactive Storage Calculator */}
      <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" /> Pay-As-You-Go Custom Storage Estimator
        </h3>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">Selected Storage: <strong className="text-indigo-400">{sliderGB} GB</strong></span>
            <span className="text-slate-300">Estimated Cost: <strong className="text-emerald-400">${estimatedCost} / month</strong></span>
          </div>
          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={sliderGB}
            onChange={(e) => setSliderGB(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>
      </div>

    </div>
  );
};
