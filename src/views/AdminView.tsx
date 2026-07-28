import React from 'react';
import { useApp } from '../context/AppContext';
import { UserCog, AlertTriangle, Users, FileCheck2 } from 'lucide-react';
import { DEMO_USERS } from '../mock/initialData';
import { SecurityEngine } from '../services/securityEngine';

export const AdminView: React.FC = () => {
  const { user, addToast } = useApp();

  const isAllowed = SecurityEngine.checkPermission(user.role, 'admin');

  if (!isAllowed) {
    return (
      <div className="p-8 rounded-3xl glass-panel border border-rose-500/30 text-center space-y-4 max-w-xl mx-auto my-12">
        <AlertTriangle className="w-12 h-12 text-rose-400 mx-auto" />
        <h2 className="text-xl font-bold text-white">RBAC Permission Denied</h2>
        <p className="text-xs text-slate-300">
          Your current session active role <span className="font-mono text-rose-300 font-bold uppercase">{user.role}</span> does not have Administrator privileges.
        </p>
        <p className="text-xs text-slate-400">Use the top Navbar Role Switcher to select "Administrator".</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-slate-900 border border-purple-500/30 shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-300">
          <UserCog className="w-4 h-4 text-purple-400" />
          <span>ENTERPRISE ADMINISTRATOR CONTROL PANEL</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">
          User Quotas, Security Policies & Compliance Ready Suite
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl">
          Manage user storage quotas, audit compliance frameworks (SOC 2, ISO 27001, GDPR), and review system health.
        </p>
      </div>

      {/* User Quota & Role Management Table */}
      <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Users className="w-4 h-4 text-indigo-400" /> Active Enterprise Users & Storage Quotas
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-mono uppercase text-[10px]">
                <th className="pb-3">User</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Storage Used</th>
                <th className="pb-3">Quota</th>
                <th className="pb-3">2FA Status</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {DEMO_USERS.map(u => (
                <tr key={u.id} className="hover:bg-white/5">
                  <td className="py-3 flex items-center gap-3">
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-xl object-cover" />
                    <div>
                      <div className="font-semibold text-white">{u.name}</div>
                      <div className="text-[11px] text-slate-400">{u.email}</div>
                    </div>
                  </td>
                  <td className="py-3 font-mono text-indigo-300 font-bold uppercase">{u.role}</td>
                  <td className="py-3 font-mono text-slate-300">{(u.storageUsed / (1024 * 1024 * 1024)).toFixed(1)} GB</td>
                  <td className="py-3 font-mono text-slate-400">{(u.storageQuota / (1024 * 1024 * 1024)).toFixed(0)} GB</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase font-mono ${
                      u.mfaEnabled ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {u.mfaEnabled ? 'MFA ACTIVE' : 'NO MFA'}
                    </span>
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => addToast('info', 'Quota Updated', `Increased quota limit for ${u.name}`)}
                      className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      Adjust Quota
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Compliance Frameworks Section */}
      <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <FileCheck2 className="w-4 h-4 text-emerald-400" /> Automated Compliance Audits & Evidence
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { framework: 'SOC 2 Type II', status: 'Passed', evidence: 18, desc: 'Zero Trust continuous verification, quarterly KMS rotation, and immutable snapshot backups.' },
            { framework: 'ISO/IEC 27001', status: 'Passed', evidence: 22, desc: 'AES-256 encryption at rest, TLS 1.3 in transit, and continuous audit logging active.' },
            { framework: 'GDPR Compliance', status: 'Passed', evidence: 14, desc: 'Right to erasure, client-side encryption, and explicit data processing consent configured.' },
            { framework: 'HIPAA Mode', status: 'Warning', evidence: 9, desc: 'BAA agreement active. Client-side PHI redaction scanner recommended for public links.' }
          ].map((cmp, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-mono">{cmp.framework}</span>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase font-mono ${
                  cmp.status === 'Passed' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                }`}>
                  {cmp.status}
                </span>
              </div>
              <p className="text-xs text-slate-300">{cmp.desc}</p>
              <span className="text-[10px] text-slate-500 font-mono">Evidence Artifacts: {cmp.evidence} linked</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
