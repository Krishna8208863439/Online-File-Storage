import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Download, 
  Lock, 
  History, 
  Sparkles, 
  MessageSquare, 
  FileText, 
  Share2, 
  Code, 
  Image as ImageIcon,
  CheckCircle2,
  RotateCcw
} from 'lucide-react';
import { AIEngine } from '../../services/aiEngine';
import { CryptoService } from '../../services/cryptoService';

export const FilePreviewModal: React.FC = () => {
  const { previewFile, setPreviewFile, versions, setShareModalItem, addToast } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'preview' | 'ocr' | 'versions' | 'comments'>('preview');
  const [commentText, setCommentText] = useState('');
  const [commentsList, setCommentsList] = useState([
    { id: 'c1', author: 'Sarah Connor', text: 'Reviewed section 4 regarding key rotation schedules.', time: '2 hours ago' },
    { id: 'c2', author: 'Alex Rivera', text: 'SOC-2 audit evidence attached to version 4.', time: 'Yesterday' }
  ]);

  if (!previewFile) return null;

  const decryptedText = previewFile.isEncrypted && previewFile.contentSnippet 
    ? CryptoService.decryptFile(previewFile.contentSnippet)
    : previewFile.contentSnippet || previewFile.ocrExtractedText || 'Standard document binary content...';

  const ocrData = AIEngine.runOCR(previewFile);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setCommentsList(prev => [
      ...prev,
      { id: `c_${Date.now()}`, author: 'Alex Rivera (You)', text: commentText, time: 'Just now' }
    ]);
    setCommentText('');
    addToast('success', 'Comment Posted', 'Comment added to file activity stream.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl glass-panel border border-white/10 flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/80">
          <div className="flex items-center gap-3 truncate">
            <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 shrink-0">
              {previewFile.type === 'image' ? <ImageIcon className="w-5 h-5" /> : previewFile.type === 'code' ? <Code className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
            <div className="truncate">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white truncate">{previewFile.name}</h3>
                {previewFile.isEncrypted && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono flex items-center gap-1">
                    <Lock className="w-3 h-3" /> AES-256-GCM
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 font-mono">
                {(previewFile.size / (1024 * 1024)).toFixed(2)} MB • Owner: {previewFile.ownerName} • Updated {new Date(previewFile.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShareModalItem({ item: previewFile, isFolder: false })}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>

            <button
              onClick={() => addToast('info', 'Downloading File', `Started download for ${previewFile.name}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              onClick={() => setPreviewFile(null)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-4 px-6 pt-3 border-b border-white/10 bg-slate-900/40 text-xs font-semibold">
          {[
            { id: 'preview', label: 'File Preview & Content', icon: <FileText className="w-4 h-4" /> },
            { id: 'ocr', label: 'AI OCR Extractor', icon: <Sparkles className="w-4 h-4 text-indigo-400" /> },
            { id: 'versions', label: `Version History (${previewFile.versionsCount})`, icon: <History className="w-4 h-4 text-purple-400" /> },
            { id: 'comments', label: `Comments (${commentsList.length})`, icon: <MessageSquare className="w-4 h-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex items-center gap-2 pb-3 border-b-2 transition-all ${
                activeSubTab === tab.id
                  ? 'border-indigo-500 text-indigo-300 font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="flex-1 p-6 overflow-y-auto min-h-[350px]">
          
          {/* 1. Preview Tab */}
          {activeSubTab === 'preview' && (
            <div className="space-y-4">
              {previewFile.previewUrl ? (
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 flex justify-center items-center min-h-[300px]">
                  <img src={previewFile.previewUrl} alt={previewFile.name} className="max-h-[400px] object-contain" />
                  {/* Dynamic Watermark Overlay */}
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center rotate-[-25deg] opacity-15 text-white font-mono text-2xl font-black select-none tracking-widest">
                    SECURECLOUD ZERO-TRUST WATERMARK • {previewFile.ownerName}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-950/70 border border-white/10 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[380px] overflow-y-auto">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-slate-400 text-[11px]">
                    <span>Extracted Stream Preview</span>
                    <span>SHA256: {previewFile.sha256.substring(0, 16)}...</span>
                  </div>
                  {decryptedText}
                </div>
              )}

              {/* Metadata Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase font-mono">Category</span>
                  <p className="text-xs font-bold text-white capitalize">{previewFile.type}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase font-mono">Threat Scan</span>
                  <p className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Clean (ClamAV)
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase font-mono">Tags</span>
                  <p className="text-xs font-semibold text-indigo-300 truncate">{previewFile.tags.join(', ')}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase font-mono">Key Envelope</span>
                  <p className="text-xs font-semibold text-slate-200 font-mono">{previewFile.encryptionKeyId || 'Standard TLS'}</p>
                </div>
              </div>
            </div>
          )}

          {/* 2. OCR Extractor Tab */}
          {activeSubTab === 'ocr' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-indigo-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" /> AI OCR Key-Value & Text Extraction Results
                  </h4>
                  <span className="text-[11px] font-mono text-emerald-400">Confidence: {(ocrData.confidence * 100).toFixed(1)}%</span>
                </div>
                
                {previewFile.metadata && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-900/80 border border-white/10">
                    {Object.entries(previewFile.metadata).map(([k, v]) => (
                      <div key={k}>
                        <span className="text-[10px] text-slate-400 uppercase font-mono">{k}</span>
                        <p className="text-xs font-bold text-white">{String(v)}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-white/10 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                  {ocrData.extractedText}
                </div>
              </div>
            </div>
          )}

          {/* 3. Version Control Tab */}
          {activeSubTab === 'versions' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                <span>Immutable Version History Stream</span>
                <span>Total Versions: {versions.length || previewFile.versionsCount}</span>
              </div>
              {versions.length > 0 ? (
                versions.map(ver => (
                  <div key={ver.id} className="p-4 rounded-2xl bg-slate-900/70 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{ver.versionName}</span>
                        <span className="px-2 py-0.5 text-[10px] rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono">
                          v{ver.versionNumber}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{ver.updateNotes}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-1">
                        By {ver.updatedBy} • {new Date(ver.createdAt).toLocaleString()} • {(ver.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      onClick={() => addToast('success', 'Version Restored', `Restored file state to ${ver.versionName}`)}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/40 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restore</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 text-xs text-slate-300">
                  Version 1.0 (Active Baseline). Additional version snapshots created on edit.
                </div>
              )}
            </div>
          )}

          {/* 4. Comments Tab */}
          {activeSubTab === 'comments' && (
            <div className="space-y-4">
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {commentsList.map(c => (
                  <div key={c.id} className="p-3.5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-indigo-300">{c.author}</span>
                      <span className="text-[10px] text-slate-400">{c.time}</span>
                    </div>
                    <p className="text-xs text-slate-200">{c.text}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddComment} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment... (use @mention to notify team)"
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl glass-input"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                >
                  Post
                </button>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
