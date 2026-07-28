import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { UserRole } from '../../types';
import { 
  ShieldCheck, 
  Search, 
  Upload, 
  Sparkles, 
  Bell, 
  RotateCcw, 
  ShieldAlert, 
  ChevronDown,
  User as UserIcon,
  Lock
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    user, 
    setUserRole, 
    searchQuery, 
    setSearchQuery, 
    setActiveTab, 
    setUploadModalOpen,
    zeroTrustReport,
    resetDatabase,
    securityEvents
  } = useApp();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const unresolvedAlerts = securityEvents.filter(e => !e.resolved);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0b0f19]/80 backdrop-blur-xl px-4 lg:px-8 py-3 transition-all">
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        
        {/* Brand Logo & Tag */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('dashboard')}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-emerald-500 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
            <ShieldCheck className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg text-white tracking-wider font-mono">SecureCloud</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 font-mono">
                AI 3.0
              </span>
            </div>
            <p className="text-[10px] text-slate-400 tracking-wider">ENTERPRISE ZERO-TRUST</p>
          </div>
        </div>

        {/* AI Natural Language Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl relative">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setActiveTab('files')}
              placeholder='Try AI Search: "Invoices from July", "Code containing auth", "PDFs"'
              className="w-full pl-10 pr-24 py-2 text-sm rounded-xl glass-input placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500/40 transition-all"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <button 
                onClick={() => setActiveTab('ai_suite')}
                className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-lg border border-indigo-500/30 transition-colors"
              >
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span>AI Suite</span>
              </button>
            </div>
          </div>
        </div>

        {/* Actions & Role Switcher */}
        <div className="flex items-center gap-3">

          {/* Quick Upload Button */}
          <button
            onClick={() => setUploadModalOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-md shadow-indigo-600/25 transition-all active:scale-95"
          >
            <Upload className="w-4 h-4" />
            <span>Upload</span>
          </button>

          {/* Zero Trust Status Indicator */}
          <div 
            onClick={() => setActiveTab('security')}
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-mono cursor-pointer hover:bg-emerald-500/20 transition-all"
            title="Zero-Trust Device Risk Score"
          >
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Risk Score: {zeroTrustReport.score} (SAFE)</span>
          </div>

          {/* Role Switcher Selector */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-slate-800/80 hover:bg-slate-800 text-xs text-slate-200 transition-colors"
            >
              <UserIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span className="capitalize font-medium">{user.role.replace('_', ' ')}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-900 border border-white/10 shadow-2xl p-1 z-50 animate-fade-in">
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-white/5">
                  Switch Active Role (RBAC)
                </div>
                {(['guest', 'user', 'team_member', 'administrator'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setUserRole(r);
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center justify-between capitalize transition-colors ${
                      user.role === r ? 'bg-indigo-600/30 text-indigo-300 font-semibold' : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span>{r.replace('_', ' ')}</span>
                    {user.role === r && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-xl border border-white/10 bg-slate-800/60 hover:bg-slate-800 text-slate-300 transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unresolvedAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                  {unresolvedAlerts.length}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-slate-900 border border-white/10 shadow-2xl p-3 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-amber-400" /> Security Notifications
                  </h4>
                  <span className="text-[10px] text-slate-400">{unresolvedAlerts.length} active</span>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {securityEvents.map(event => (
                    <div key={event.id} className="p-2.5 rounded-xl bg-slate-800/60 border border-white/5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                          event.severity === 'high' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {event.severity}
                        </span>
                        <span className="text-[10px] text-slate-400">{new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="font-semibold text-slate-200 mt-1">{event.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{event.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reset Demo Database button */}
          <button
            onClick={resetDatabase}
            title="Reset Demo Data to Initial State"
            className="p-2 rounded-xl border border-white/10 bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* User Avatar */}
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-xl object-cover ring-2 ring-indigo-500/30"
          />

        </div>
      </div>
    </header>
  );
};
