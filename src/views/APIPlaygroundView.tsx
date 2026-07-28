import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Code2, Key, Copy, Check, Terminal, Send } from 'lucide-react';

export const APIPlaygroundView: React.FC = () => {
  const { addToast } = useApp();
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('GET /api/v1/files');
  const [responseOutput, setResponseOutput] = useState<string>(`{\n  "status": 200,\n  "data": [\n    {\n      "id": "fil_001",\n      "name": "AWS_ZeroTrust_Security_Policy_v4.pdf",\n      "size": 4850000,\n      "encrypted": true\n    }\n  ]\n}`);
  const [apiKey] = useState<string>('sc_live_9824_sec_99a87f6e5d4c3b2a');
  const [copiedKey, setCopiedKey] = useState(false);

  const endpoints = [
    { method: 'GET', path: '/api/v1/files', desc: 'List files in current folder' },
    { method: 'POST', path: '/api/v1/files/upload', desc: 'Upload file chunk with encryption key' },
    { method: 'POST', path: '/api/v1/ai/classify', desc: 'Trigger AI classification & OCR' },
    { method: 'POST', path: '/api/v1/security/rollback', desc: 'Execute Ransomware Snapshot Rollback' },
    { method: 'POST', path: '/graphql', desc: 'Execute GraphQL Query' },
  ];

  const handleTestCall = () => {
    addToast('info', 'API Request Sent', `Invoked ${selectedEndpoint}`);
    if (selectedEndpoint.includes('/upload')) {
      setResponseOutput(`{\n  "status": 201,\n  "message": "Chunked upload successful",\n  "sha256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",\n  "malwareScan": "CLEAN"\n}`);
    } else if (selectedEndpoint.includes('/classify')) {
      setResponseOutput(`{\n  "status": 200,\n  "category": "invoice",\n  "confidence": 0.98,\n  "ocr": {\n    "invoiceNumber": "INV-2026-9824",\n    "amount": "$14,850.00"\n  }\n}`);
    } else if (selectedEndpoint.includes('/rollback')) {
      setResponseOutput(`{\n  "status": 200,\n  "snapshotId": "snp_20260727_2000",\n  "restoredFiles": 19,\n  "executionTime": "142ms"\n}`);
    } else {
      setResponseOutput(`{\n  "status": 200,\n  "data": [\n    {\n      "id": "fil_001",\n      "name": "AWS_ZeroTrust_Security_Policy_v4.pdf",\n      "size": 4850000,\n      "encrypted": true\n    }\n  ]\n}`);
    }
  };

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    addToast('success', 'Copied', 'API Key copied to clipboard.');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/60 border border-white/10 shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-400">
          <Code2 className="w-4 h-4 text-indigo-400" />
          <span>DEVELOPER & REST API PLAYGROUND</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">
          Developer API Keys & Webhooks Console
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl">
          Integrate SecureCloud AI storage, zero-trust continuous verification, and OCR classification directly into your apps.
        </p>
      </div>

      {/* API Key Management Card */}
      <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Key className="w-4 h-4 text-indigo-400" /> Active Secret Bearer Token
        </h3>
        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={apiKey}
            className="flex-1 px-3.5 py-2 text-xs font-mono rounded-xl glass-input text-indigo-200"
          />
          <button
            onClick={copyApiKey}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            {copiedKey ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copiedKey ? 'Copied' : 'Copy Key'}</span>
          </button>
        </div>
      </div>

      {/* Interactive API Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Endpoint Selector Column */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-400 font-mono uppercase">API Endpoints</h3>
          {endpoints.map((ep, idx) => {
            const fullStr = `${ep.method} ${ep.path}`;
            const isActive = selectedEndpoint === fullStr;
            return (
              <button
                key={idx}
                onClick={() => setSelectedEndpoint(fullStr)}
                className={`w-full text-left p-3.5 rounded-2xl border text-xs font-mono transition-all ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-500/20 text-indigo-200 font-bold shadow-md'
                    : 'border-white/10 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`px-1.5 py-0.5 text-[9px] rounded font-bold ${
                    ep.method === 'GET' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-indigo-500/20 text-indigo-300'
                  }`}>
                    {ep.method}
                  </span>
                  <span className="truncate">{ep.path}</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans mt-1">{ep.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Console Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white font-mono flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" /> Interactive Execution Test
              </h3>
              <button
                onClick={handleTestCall}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Test Request</span>
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs text-indigo-300">
              {selectedEndpoint}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-mono text-slate-400 uppercase">Response Headers & JSON Payload</label>
              <pre className="p-4 rounded-2xl bg-slate-950 border border-white/10 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                {responseOutput}
              </pre>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
