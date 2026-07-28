import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  RotateCcw, 
  Clock, 
  Key, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  FileSpreadsheet,
  FileCode
} from 'lucide-react';
import { SecurityEngine } from '../services/securityEngine';

export const SecurityView: React.FC = () => {
  const { 
    zeroTrustReport, 
    encryptionKeys, 
    rotateKey, 
    snapshots, 
    rollbackSnapshot, 
    auditLogs
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'zerotrust' | 'keys' | 'snapshots' | 'siem'>('zerotrust');
  const [logFilterAction] = useState<string>('all');
  const [logSearch, setLogSearch] = useState('');

  // Filter SIEM Audit Logs
  let filteredLogs = auditLogs;
  if (logFilterAction !== 'all') {
    filteredLogs = filteredLogs.filter(l => l.action === logFilterAction);
  }
  if (logSearch.trim()) {
    const q = logSearch.toLowerCase();
    filteredLogs = filteredLogs.filter(l => l.resource.toLowerCase().includes(q) || l.details.toLowerCase().includes(q) || l.userName.toLowerCase().includes(q));
  }

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-900 border border-emerald-500/30 shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>ENTERPRISE ZERO-TRUST & KMS ENVELOPE ENCRYPTION</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">
          Zero-Trust Security Center & Ransomware Recovery
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl">
          Continuous device verification telemetry, AES-256 envelope key rotation, immutable snapshot recovery, and SIEM event streaming.
        </p>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2 text-xs font-bold overflow-x-auto">
        {[
          { id: 'zerotrust', label: '1. Zero-Trust Risk Telemetry', icon: <ShieldCheck className="w-4 h-4 text-emerald-400" /> },
          { id: 'keys', label: `2. KMS Encryption Keys (${encryptionKeys.length})`, icon: <Key className="w-4 h-4 text-indigo-400" /> },
          { id: 'snapshots', label: `3. Ransomware Rollback (${snapshots.length})`, icon: <RotateCcw className="w-4 h-4 text-purple-400" /> },
          { id: 'siem', label: `4. SIEM Audit Stream (${auditLogs.length})`, icon: <Clock className="w-4 h-4 text-amber-400" /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all whitespace-nowrap ${
              activeSubTab === tab.id
                ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300 font-bold'
                : 'border-white/10 bg-slate-900/40 text-slate-400 hover:text-white'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 1. Zero-Trust Risk Telemetry Tab */}
      {activeSubTab === 'zerotrust' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">Continuous Session Risk Evaluation</h3>
                <p className="text-xs text-slate-400">Evaluated every 30 seconds across IP, MFA, and device fingerprint.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-400">Overall Score:</span>
                <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-sm font-mono font-extrabold">
                  {zeroTrustReport.score} ({zeroTrustReport.status.toUpperCase()})
                </span>
              </div>
            </div>

            {/* Factors Breakdown */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                Security Telemetry Evaluation Factors
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {zeroTrustReport.factors.map((f, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-900/70 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {f.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      )}
                      <span className="text-xs font-medium text-slate-200">{f.factor}</span>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-400">
                      +{f.score} Risk
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Key Management Tab */}
      {activeSubTab === 'keys' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Key className="w-4 h-4 text-indigo-400" /> Envelope Encryption Master KMS Keys
                </h3>
                <p className="text-xs text-slate-400">AWS KMS / Azure Key Vault Hardware Security Module (HSM) key rotation management.</p>
              </div>
            </div>

            <div className="space-y-3">
              {encryptionKeys.map(key => (
                <div key={key.id} className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{key.alias}</span>
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded font-mono ${
                        key.status === 'active' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        {key.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono mt-1">
                      {key.algorithm} ({key.keyLength}-bit) • Usage: {key.usageCount} encryptions
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                      Fingerprint: {key.fingerprint}
                    </p>
                  </div>

                  {key.status === 'active' && (
                    <button
                      onClick={() => rotateKey(key.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/40 transition-colors shrink-0"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Rotate Key Now</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Ransomware Snapshot Rollback Tab */}
      {activeSubTab === 'snapshots' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-purple-400" /> Immutable Ransomware Workspace Snapshots
            </h3>
            <p className="text-xs text-slate-400">
              Select any snapshot checkpoint below to immediately roll back workspace state and neutralize unauthorized bulk changes or encryption attacks.
            </p>

            <div className="space-y-3">
              {snapshots.map(snp => (
                <div key={snp.id} className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-purple-200">{snp.label}</h4>
                    <p className="text-xs text-slate-300 mt-1">{snp.changesSummary}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-1">
                      {new Date(snp.timestamp).toLocaleString()} • {snp.fileCount} Files Baseline ({(snp.totalSize / (1024 * 1024)).toFixed(1)} MB)
                    </p>
                  </div>

                  <button
                    onClick={() => rollbackSnapshot(snp)}
                    className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30 transition-all shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Rollback Workspace</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. SIEM Audit Logs Tab */}
      {activeSubTab === 'siem' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
            
            {/* Log Controls & Export */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  placeholder="Search logs by keyword..."
                  className="px-3.5 py-1.5 text-xs rounded-xl glass-input w-full sm:w-64"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => SecurityEngine.exportAuditLogs(filteredLogs, 'csv')}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> Export CSV
                </button>

                <button
                  onClick={() => SecurityEngine.exportAuditLogs(filteredLogs, 'json')}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  <FileCode className="w-3.5 h-3.5 text-indigo-400" /> Export SIEM JSON
                </button>
              </div>
            </div>

            {/* Audit Log Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 font-mono uppercase text-[10px]">
                    <th className="pb-3">Timestamp</th>
                    <th className="pb-3">User</th>
                    <th className="pb-3">Action</th>
                    <th className="pb-3">Resource</th>
                    <th className="pb-3">IP Address</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredLogs.map(log => (
                    <tr key={log.id} className="hover:bg-white/5">
                      <td className="py-2.5 font-mono text-[11px] text-slate-400">{new Date(log.timestamp).toLocaleTimeString()}</td>
                      <td className="py-2.5 font-semibold text-slate-200">{log.userName}</td>
                      <td className="py-2.5 font-mono text-indigo-300 font-bold uppercase">{log.action}</td>
                      <td className="py-2.5 text-slate-300 truncate max-w-xs">{log.resource}</td>
                      <td className="py-2.5 font-mono text-[11px] text-slate-400">{log.ipAddress}</td>
                      <td className="py-2.5">
                        <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase font-mono ${
                          log.status === 'success' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
