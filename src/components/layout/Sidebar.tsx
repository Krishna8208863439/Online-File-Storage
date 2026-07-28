import React from 'react';
import { useApp, type ActiveTab } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  FolderGit2, 
  Share2, 
  Clock, 
  Star, 
  Trash2, 
  Sparkles, 
  ShieldCheck, 
  UserCog, 
  Code2, 
  CreditCard,
  HardDrive,
  Plus
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, user, setUploadModalOpen } = useApp();

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'files', label: 'My Files & Folders', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'shared', label: 'Shared with Me', icon: <Share2 className="w-4 h-4" /> },
    { id: 'recent', label: 'Recent Activity', icon: <Clock className="w-4 h-4" /> },
    { id: 'favorites', label: 'Starred Files', icon: <Star className="w-4 h-4" /> },
    { id: 'trash', label: 'Trash Bin', icon: <Trash2 className="w-4 h-4" /> },
    { id: 'ai_suite', label: 'AI Engine & OCR', icon: <Sparkles className="w-4 h-4 text-indigo-400" />, badge: 'AI 3.0' },
    { id: 'security', label: 'Zero Trust & Security', icon: <ShieldCheck className="w-4 h-4 text-emerald-400" /> },
    { id: 'admin', label: 'Admin & Compliance', icon: <UserCog className="w-4 h-4 text-purple-400" /> },
    { id: 'api_playground', label: 'API & Developer', icon: <Code2 className="w-4 h-4" /> },
    { id: 'pricing', label: 'Plans & Billing', icon: <CreditCard className="w-4 h-4" /> },
  ];

  const storageUsedGB = (user.storageUsed / (1024 * 1024 * 1024)).toFixed(1);
  const storageQuotaGB = (user.storageQuota / (1024 * 1024 * 1024)).toFixed(0);
  const storagePercent = Math.min(100, Math.round((user.storageUsed / user.storageQuota) * 100));

  return (
    <aside className="w-64 shrink-0 hidden md:flex flex-col border-r border-white/10 bg-[#0b0f19]/90 min-h-[calc(100vh-61px)] p-4 justify-between transition-all">
      <div className="space-y-6">
        
        {/* Quick New Upload button in sidebar */}
        <button
          onClick={() => setUploadModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Upload File or Folder</span>
        </button>

        {/* Navigation Section */}
        <nav className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
            Navigation Menu
          </div>
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/20 text-white border border-indigo-500/30 shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Storage Quota Card */}
      <div className="p-4 rounded-2xl glass-panel border border-white/10 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-indigo-400" />
            <span>Cloud Storage</span>
          </div>
          <span className="text-[11px] text-indigo-400 font-mono font-bold">{storagePercent}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${storagePercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <span>{storageUsedGB} GB Used</span>
          <span>{storageQuotaGB} GB Limit</span>
        </div>

        <button
          onClick={() => setActiveTab('pricing')}
          className="w-full py-1.5 px-3 rounded-lg text-center text-[11px] font-semibold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 transition-colors"
        >
          Upgrade Storage Plan
        </button>
      </div>
    </aside>
  );
};
