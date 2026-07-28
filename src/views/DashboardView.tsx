import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  HardDrive, 
  Lock, 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  Upload, 
  Clock, 
  Eye, 
  Share2, 
  Trash2, 
  ArrowUpRight
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { 
    user, 
    files, 
    folders, 
    aiInsights, 
    auditLogs, 
    setActiveTab, 
    setUploadModalOpen, 
    setPreviewFile,
    setShareModalItem,
    softDeleteFile
  } = useApp();

  const activeFiles = files.filter(f => !f.isTrash);
  const encryptedCount = activeFiles.filter(f => f.isEncrypted).length;
  const recentFiles = [...activeFiles].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  const storageUsedGB = (user.storageUsed / (1024 * 1024 * 1024)).toFixed(1);
  const storageQuotaGB = (user.storageQuota / (1024 * 1024 * 1024)).toFixed(0);

  return (
    <div className="space-y-6">
      
      {/* Top Welcome & Quick Upload Callout */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-indigo-900/50 via-slate-900 to-slate-900 border border-white/10 shadow-xl">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            Welcome back, {user.name} 👋
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Enterprise Cloud Storage Dashboard • {user.department || 'Security & SRE'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setUploadModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
          >
            <Upload className="w-4 h-4" />
            <span>Quick Upload</span>
          </button>

          <button
            onClick={() => setActiveTab('ai_suite')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 font-semibold text-xs transition-colors"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>AI Search Suite</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Storage Capacity</span>
            <HardDrive className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-xl font-bold text-white font-mono">{storageUsedGB} GB</div>
          <p className="text-[11px] text-slate-400 font-mono">Of {storageQuotaGB} GB Quota</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Active Cloud Files</span>
            <FileText className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-white font-mono">{activeFiles.length} Files</div>
          <p className="text-[11px] text-slate-400 font-mono">{folders.length} Folders Organized</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>AES-256 Encrypted</span>
            <Lock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-400 font-mono">{encryptedCount} Encrypted</div>
          <p className="text-[11px] text-slate-400 font-mono">Web Crypto API GCM</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Zero Trust Risk</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-white font-mono">Score 0.02</div>
          <p className="text-[11px] text-emerald-400 font-mono font-semibold">Continuous Auth SAFE</p>
        </div>

      </div>

      {/* AI Recommendations & Duplicate Banner */}
      {aiInsights.length > 0 && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/60 to-purple-950/40 border border-indigo-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                AI Intelligence & Storage Insights
              </h3>
            </div>
            <button
              onClick={() => setActiveTab('ai_suite')}
              className="text-xs text-indigo-300 hover:underline font-semibold flex items-center gap-1"
            >
              <span>View All Insights ({aiInsights.length})</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {aiInsights.slice(0, 2).map(insight => (
              <div key={insight.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10 flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{insight.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{insight.description}</p>
                </div>
                <button
                  onClick={() => setActiveTab('ai_suite')}
                  className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0 hover:bg-indigo-500/30 transition-colors"
                >
                  {insight.actionLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Files & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Files Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-400" /> Recent Uploaded Files
            </h3>
            <button
              onClick={() => setActiveTab('files')}
              className="text-xs text-indigo-400 hover:underline font-semibold"
            >
              View All Files
            </button>
          </div>

          <div className="space-y-2">
            {recentFiles.map(file => (
              <div
                key={file.id}
                className="group flex items-center justify-between p-3.5 rounded-2xl glass-panel glass-panel-hover border border-white/10"
              >
                <div className="flex items-center gap-3 truncate cursor-pointer" onClick={() => setPreviewFile(file)}>
                  <div className="p-2 rounded-xl bg-slate-900 border border-white/10 text-indigo-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors truncate">
                      {file.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-mono">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB • {file.type.toUpperCase()} • {new Date(file.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setPreviewFile(file)}
                    title="Preview"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setShareModalItem({ item: file, isFolder: false })}
                    title="Share"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-purple-300 hover:bg-white/10 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => softDeleteFile(file.id)}
                    title="Delete"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-white/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Audit Feed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" /> Audit Log Stream
            </h3>
            <button
              onClick={() => setActiveTab('security')}
              className="text-xs text-indigo-400 hover:underline font-semibold"
            >
              SIEM Logs
            </button>
          </div>

          <div className="p-4 rounded-2xl glass-panel border border-white/10 space-y-3 max-h-80 overflow-y-auto pr-1">
            {auditLogs.slice(0, 6).map(log => (
              <div key={log.id} className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-indigo-300 uppercase">{log.action}</span>
                  <span className="text-slate-400">{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-xs font-semibold text-slate-200 truncate">{log.resource}</p>
                <p className="text-[11px] text-slate-400 leading-tight">{log.details}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
