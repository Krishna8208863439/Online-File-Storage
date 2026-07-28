import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Share2, X, Lock, Eye, Download, Copy, Check, ShieldCheck, Globe } from 'lucide-react';

export const ShareModal: React.FC = () => {
  const { shareModalItem, setShareModalItem, createShareLink, addToast, user } = useApp();

  const [accessLevel, setAccessLevel] = useState<'view' | 'download' | 'edit'>('view');
  const [passwordProtected, setPasswordProtected] = useState(false);
  const [password, setPassword] = useState('SecretPass123!');
  const [watermarked, setWatermarked] = useState(true);
  const [domainRestriction, setDomainRestriction] = useState('');
  const [copied, setCopied] = useState(false);
  const [createdUrl, setCreatedUrl] = useState<string | null>(null);

  if (!shareModalItem) return null;

  const { item, isFolder } = shareModalItem;

  const handleGenerateLink = () => {
    const link = createShareLink({
      fileOrFolderId: item.id,
      isFolder,
      name: item.name,
      accessLevel,
      passwordProtected,
      passwordHash: passwordProtected ? password : undefined,
      expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
      maxDownloads: accessLevel === 'download' ? 25 : null,
      watermarked,
      domainRestriction: domainRestriction.trim() || null,
      createdBy: user.name,
    });

    setCreatedUrl(link.shareUrl);
  };

  const handleCopy = () => {
    if (createdUrl) {
      navigator.clipboard.writeText(createdUrl);
      setCopied(true);
      addToast('success', 'Link Copied!', 'Share link copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg rounded-3xl glass-panel border border-white/10 p-6 space-y-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Secure Share Settings</h3>
              <p className="text-xs text-slate-400 truncate max-w-xs">{item.name}</p>
            </div>
          </div>
          <button
            onClick={() => setShareModalItem(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Access Level Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
            Permission Access Level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'view', label: 'View Only', icon: <Eye className="w-4 h-4" /> },
              { id: 'download', label: 'Download', icon: <Download className="w-4 h-4" /> },
              { id: 'edit', label: 'Full Edit', icon: <Share2 className="w-4 h-4" /> },
            ].map(type => (
              <button
                key={type.id}
                onClick={() => setAccessLevel(type.id as any)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold transition-all ${
                  accessLevel === type.id
                    ? 'border-purple-500 bg-purple-500/20 text-purple-300 shadow-md'
                    : 'border-white/10 bg-slate-900/40 text-slate-400 hover:bg-white/5'
                }`}
              >
                {type.icon}
                <span>{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Security Controls */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-4">
          <h4 className="text-xs font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Enterprise Link Security Rules
          </h4>

          {/* Password Protection */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Lock className="w-4 h-4 text-purple-400" />
              <span>Password Protection</span>
            </div>
            <input
              type="checkbox"
              checked={passwordProtected}
              onChange={(e) => setPasswordProtected(e.target.checked)}
              className="accent-purple-500 h-4 w-4 rounded cursor-pointer"
            />
          </div>
          {passwordProtected && (
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter link passcode"
              className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
            />
          )}

          {/* Watermarked Preview */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Eye className="w-4 h-4 text-indigo-400" />
              <span>Apply Dynamic User Watermark</span>
            </div>
            <input
              type="checkbox"
              checked={watermarked}
              onChange={(e) => setWatermarked(e.target.checked)}
              className="accent-purple-500 h-4 w-4 rounded cursor-pointer"
            />
          </div>

          {/* Domain Restriction */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Globe className="w-4 h-4 text-blue-400" />
              <span>Domain Email Restriction (Optional)</span>
            </div>
            <input
              type="text"
              value={domainRestriction}
              onChange={(e) => setDomainRestriction(e.target.value)}
              placeholder="e.g. enterprise-corp.io"
              className="w-full px-3 py-1.5 text-xs rounded-xl glass-input placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Output Link */}
        {createdUrl ? (
          <div className="p-3.5 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-2">
            <label className="text-[11px] font-mono text-indigo-300 uppercase font-bold">Generated Link:</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={createdUrl}
                className="w-full px-3 py-1.5 text-xs rounded-xl glass-input text-indigo-200 font-mono truncate"
              />
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shrink-0 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={handleGenerateLink}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-600/30 transition-all"
          >
            Generate Encrypted Share Link
          </button>
        )}

      </div>
    </div>
  );
};
