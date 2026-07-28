import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Search, FileText, ShieldAlert, Trash2, ArrowRight, Scan } from 'lucide-react';
import { AIEngine } from '../services/aiEngine';

export const AISuiteView: React.FC = () => {
  const { files, aiInsights, setPreviewFile, softDeleteFile, addToast, refreshData } = useApp();
  const [naturalQuery, setNaturalQuery] = useState('Invoices from last month');
  const [activeSubTab, setActiveSubTab] = useState<'search' | 'ocr' | 'duplicates' | 'malware'>('search');

  const semanticResults = AIEngine.semanticSearch(naturalQuery, files);
  const activeDuplicates = aiInsights.filter(i => i.type === 'duplicate');

  const handleDeduplicate = (_insightId: string, fileIds: string[]) => {
    // Delete duplicate copy (second file in array)
    if (fileIds.length > 1) {
      softDeleteFile(fileIds[1]);
      addToast('success', 'Storage Deduplicated!', 'Duplicate copy removed. Reclaimed storage space.');
      refreshData();
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-slate-900 border border-indigo-500/30 shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-300">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>SECURECLOUD AI INTELLIGENCE ENGINE 3.0</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">
          AI Auto-Classification, Natural Search & Threat Analysis
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl">
          Powered by TF-IDF Vector Space Embeddings, Tesseract OCR Document Key-Value Extraction, SHA-256 Perceptual Duplicate Cleaner, and YARA Threat Sandboxing.
        </p>
      </div>

      {/* Sub-tab Navigation */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2 text-xs font-bold">
        {[
          { id: 'search', label: '1. AI Semantic Natural Search', icon: <Search className="w-4 h-4 text-indigo-400" /> },
          { id: 'ocr', label: '2. OCR Key-Value Extractor', icon: <Scan className="w-4 h-4 text-purple-400" /> },
          { id: 'duplicates', label: `3. Duplicate Cleaner (${activeDuplicates.length})`, icon: <Sparkles className="w-4 h-4 text-amber-400" /> },
          { id: 'malware', label: '4. Malware Sandbox', icon: <ShieldAlert className="w-4 h-4 text-rose-400" /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
              activeSubTab === tab.id
                ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300 font-bold'
                : 'border-white/10 bg-slate-900/40 text-slate-400 hover:text-white'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 1. Natural Language Search Tab */}
      {activeSubTab === 'search' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl glass-panel border border-white/10 space-y-3">
            <label className="text-xs font-bold text-slate-300 font-mono">
              Conversational Query (e.g., "Invoices from July", "Code with auth", "PDFs")
            </label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
              <input
                type="text"
                value={naturalQuery}
                onChange={(e) => setNaturalQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl glass-input text-white"
                placeholder="Ask AI to find files..."
              />
            </div>

            {/* Presets */}
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-mono text-[11px]">Quick Prompts:</span>
              {['Invoices from July', 'Code containing auth', 'Approved security policy', 'Receipts'].map(p => (
                <button
                  key={p}
                  onClick={() => setNaturalQuery(p)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] transition-colors"
                >
                  "{p}"
                </button>
              ))}
            </div>
          </div>

          {/* Results List with Score & Match Reasons */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 font-mono uppercase">
              AI Vector Matches ({semanticResults.length})
            </h3>
            {semanticResults.map(({ file, score, matchReasons }) => (
              <div
                key={file.id}
                onClick={() => setPreviewFile(file)}
                className="p-4 rounded-2xl glass-panel glass-panel-hover border border-white/10 cursor-pointer flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 truncate">
                  <div className="p-3 rounded-xl bg-slate-900 border border-white/10 text-indigo-400 shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-white truncate">{file.name}</h4>
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
                        Score: {score}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      Type: {file.type.toUpperCase()} • Owner: {file.ownerName} • Tags: {file.tags.join(', ')}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                      {matchReasons.map((m, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[9px] rounded-md bg-slate-800 text-slate-300 border border-white/5">
                          ✓ {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. OCR Key-Value Extractor Tab */}
      {activeSubTab === 'ocr' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Scan className="w-4 h-4 text-purple-400" /> Tesseract OCR Automated Metadata Extractor
            </h3>
            <p className="text-xs text-slate-400">
              Select any document or receipt file below to test automatic key-value metadata parsing (Invoice #, Total Amount, Date, Signees).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {files.filter(f => !f.isTrash && (f.ocrExtractedText || f.type === 'invoice' || f.type === 'pdf' || f.type === 'receipt')).map(file => {
                const ocr = AIEngine.runOCR(file);
                return (
                  <div
                    key={file.id}
                    onClick={() => setPreviewFile(file)}
                    className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 hover:border-purple-500/40 cursor-pointer space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate">{file.name}</span>
                      <span className="text-[10px] font-mono text-emerald-400">{(ocr.confidence * 100).toFixed(0)}%</span>
                    </div>

                    {file.metadata && (
                      <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-950/80 text-[11px] font-mono">
                        {file.metadata.invoiceNumber && <div><span className="text-slate-400">Inv #:</span> <span className="text-indigo-300 font-bold">{file.metadata.invoiceNumber}</span></div>}
                        {file.metadata.totalAmount && <div><span className="text-slate-400">Amount:</span> <span className="text-emerald-300 font-bold">{file.metadata.totalAmount}</span></div>}
                        {file.metadata.date && <div><span className="text-slate-400">Date:</span> <span className="text-slate-200">{file.metadata.date}</span></div>}
                      </div>
                    )}

                    <p className="text-[11px] text-slate-400 line-clamp-2 italic">
                      "{ocr.extractedText}"
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. Duplicate Cleaner Tab */}
      {activeSubTab === 'duplicates' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> AI Perceptual & SHA-256 Duplicate File Cleaner
            </h3>
            <p className="text-xs text-slate-400">
              Identifies bit-exact duplicate files using SHA-256 hashes to reclaim enterprise cloud storage quota.
            </p>

            {activeDuplicates.length > 0 ? (
              activeDuplicates.map(insight => (
                <div key={insight.id} className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-amber-200">{insight.title}</h4>
                    <p className="text-xs text-slate-300 mt-1">{insight.description}</p>
                  </div>
                  <button
                    onClick={() => handleDeduplicate(insight.id, insight.fileIds)}
                    className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{insight.actionLabel}</span>
                  </button>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-xs text-emerald-400 font-mono border border-emerald-500/30 rounded-xl bg-emerald-500/10">
                ✓ Workspace clean! Zero duplicate files detected across storage blocks.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. Malware Sandbox Tab */}
      {activeSubTab === 'malware' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" /> ClamAV 1.3 & YARA 4.5 Threat Sandboxing Engine
            </h3>
            <p className="text-xs text-slate-400">
              All file uploads are passed through high-entropy binary analysis and YARA signature heuristics before disk write.
            </p>

            <div className="space-y-3">
              {files.filter(f => f.malwareStatus !== 'clean' || f.name.includes('Ransomware') || f.name.includes('Payload')).map(file => (
                <div key={file.id} className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-rose-400" />
                      <span className="text-xs font-bold text-white">{file.name}</span>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase font-mono">
                      {file.malwareStatus}
                    </span>
                  </div>
                  <p className="text-xs text-rose-200 font-mono">{file.malwareDetails}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
