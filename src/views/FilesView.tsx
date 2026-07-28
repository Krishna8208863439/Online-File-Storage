import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Folder, 
  FileText, 
  Plus, 
  Grid, 
  List as ListIcon, 
  Star, 
  Share2, 
  Lock, 
  Eye, 
  Trash2, 
  ChevronRight, 
  Home, 
  CheckSquare,
  Square
} from 'lucide-react';
import { AIEngine } from '../services/aiEngine';

export const FilesView: React.FC = () => {
  const { 
    files, 
    folders, 
    currentFolderId, 
    setCurrentFolderId, 
    searchQuery, 
    setPreviewFile, 
    setShareModalItem,
    toggleStar,
    softDeleteFile,
    createFolder,
    setUploadModalOpen
  } = useApp();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [newFolderName, setNewFolderName] = useState('');
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [selectedFileIds, setSelectedFileIds] = useState<string[]>([]);

  // Current folder hierarchy
  const activeFolders = folders.filter(f => f.parentId === currentFolderId && !f.isTrash);
  let activeFiles = files.filter(f => f.folderId === currentFolderId && !f.isTrash);

  // Apply Category Filter
  if (activeCategory !== 'all') {
    activeFiles = activeFiles.filter(f => f.type === activeCategory || f.tags.includes(activeCategory));
  }

  // Apply Search query (AI Semantic Search scoring if search query present)
  if (searchQuery.trim()) {
    const semanticResults = AIEngine.semanticSearch(searchQuery, files);
    activeFiles = semanticResults.map(r => r.file);
  }

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    createFolder(newFolderName.trim());
    setNewFolderName('');
    setShowCreateFolder(false);
  };

  const toggleSelectFile = (id: string) => {
    if (selectedFileIds.includes(id)) {
      setSelectedFileIds(prev => prev.filter(i => i !== id));
    } else {
      setSelectedFileIds(prev => [...prev, id]);
    }
  };

  const handleBulkDelete = () => {
    selectedFileIds.forEach(id => softDeleteFile(id));
    setSelectedFileIds([]);
  };

  // Breadcrumbs calculation
  const currentFolder = folders.find(f => f.id === currentFolderId);

  return (
    <div className="space-y-6">
      
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 font-mono">
            <button
              onClick={() => setCurrentFolderId(null)}
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Root Storage</span>
            </button>
            {currentFolder && (
              <>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-white font-bold">{currentFolder.name}</span>
              </>
            )}
          </div>
          <h1 className="text-xl font-extrabold text-white mt-1">
            {currentFolder ? currentFolder.name : 'All Files & Workspace Folders'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* New Folder trigger */}
          <button
            onClick={() => setShowCreateFolder(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-slate-800/80 hover:bg-slate-800 text-xs text-slate-200 font-semibold transition-colors"
          >
            <Plus className="w-4 h-4 text-indigo-400" />
            <span>New Folder</span>
          </button>

          {/* Upload trigger */}
          <button
            onClick={() => setUploadModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Upload File</span>
          </button>

          {/* View Toggle */}
          <div className="flex items-center p-1 rounded-xl border border-white/10 bg-slate-900">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Create Folder Inline Modal */}
      {showCreateFolder && (
        <form onSubmit={handleCreateFolder} className="p-4 rounded-2xl glass-panel border border-indigo-500/30 flex gap-3 animate-fade-in">
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="Enter new folder name..."
            className="flex-1 px-3.5 py-2 text-xs rounded-xl glass-input"
            autoFocus
          />
          <button
            type="submit"
            className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            Create
          </button>
          <button
            type="button"
            onClick={() => setShowCreateFolder(false)}
            className="px-3 py-2 text-xs text-slate-400 hover:text-white"
          >
            Cancel
          </button>
        </form>
      )}

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'all', label: 'All Items' },
          { id: 'invoice', label: 'Invoices' },
          { id: 'contract', label: 'Contracts' },
          { id: 'pdf', label: 'PDF Documents' },
          { id: 'code', label: 'Source Code' },
          { id: 'image', label: 'Media & Images' },
          { id: 'receipt', label: 'Receipts' },
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'border border-white/10 bg-slate-900/60 text-slate-400 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Bulk Operations Action Bar */}
      {selectedFileIds.length > 0 && (
        <div className="p-3 rounded-2xl bg-indigo-950/80 border border-indigo-500/40 flex items-center justify-between animate-fade-in">
          <span className="text-xs font-bold text-indigo-200 font-mono">
            {selectedFileIds.length} file(s) selected
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold hover:bg-rose-500/30 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Move to Trash
            </button>
          </div>
        </div>
      )}

      {/* Folder Grid Section */}
      {activeFolders.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Folders</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeFolders.map(folder => (
              <div
                key={folder.id}
                onClick={() => setCurrentFolderId(folder.id)}
                className="group p-4 rounded-2xl glass-panel glass-panel-hover border border-white/10 cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3 truncate">
                  <div className="p-3 rounded-xl bg-slate-900 border border-white/10" style={{ color: folder.color || '#3b82f6' }}>
                    <Folder className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors truncate">
                      {folder.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-mono">{folder.fileCount || 0} items</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Files Section */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
          Files ({activeFiles.length})
        </h3>

        {activeFiles.length === 0 ? (
          <div className="p-12 text-center rounded-3xl glass-panel border border-white/10 space-y-3">
            <FileText className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-sm font-semibold text-slate-300">No files found in this folder</p>
            <p className="text-xs text-slate-500">Upload a file or clear search filters to view files.</p>
          </div>
        ) : viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeFiles.map(file => {
              const isSelected = selectedFileIds.includes(file.id);
              return (
                <div
                  key={file.id}
                  className={`group relative p-4 rounded-2xl glass-panel glass-panel-hover border transition-all flex flex-col justify-between gap-4 ${
                    isSelected ? 'border-indigo-500 bg-indigo-950/40 ring-1 ring-indigo-500/50' : 'border-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button onClick={() => toggleSelectFile(file.id)} className="text-slate-400 hover:text-white pt-1">
                      {isSelected ? <CheckSquare className="w-4 h-4 text-indigo-400" /> : <Square className="w-4 h-4" />}
                    </button>

                    <div className="p-3 rounded-xl bg-slate-900 border border-white/10 text-indigo-400 shrink-0">
                      <FileText className="w-6 h-6" />
                    </div>

                    <button
                      onClick={() => toggleStar(file.id)}
                      className={`p-1 rounded-lg transition-colors ${file.isStarred ? 'text-amber-400' : 'text-slate-500 hover:text-amber-400'}`}
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <div className="cursor-pointer" onClick={() => setPreviewFile(file)}>
                    <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                      {file.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-mono mt-1">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB • {file.type.toUpperCase()}
                    </p>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs text-slate-400">
                    <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                      {file.isEncrypted && <Lock className="w-3 h-3" />}
                      <span>{file.isEncrypted ? 'AES-256' : 'TLS 1.3'}</span>
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setPreviewFile(file)}
                        className="p-1.5 rounded-lg hover:text-white hover:bg-white/10 transition-colors"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setShareModalItem({ item: file, isFolder: false })}
                        className="p-1.5 rounded-lg hover:text-purple-300 hover:bg-white/10 transition-colors"
                        title="Share"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => softDeleteFile(file.id)}
                        className="p-1.5 rounded-lg hover:text-rose-400 hover:bg-white/10 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          /* List View */
          <div className="space-y-2">
            {activeFiles.map(file => (
              <div
                key={file.id}
                className="group flex items-center justify-between p-3.5 rounded-2xl glass-panel glass-panel-hover border border-white/10"
              >
                <div className="flex items-center gap-3 truncate cursor-pointer" onClick={() => setPreviewFile(file)}>
                  <button onClick={(e) => { e.stopPropagation(); toggleSelectFile(file.id); }}>
                    {selectedFileIds.includes(file.id) ? <CheckSquare className="w-4 h-4 text-indigo-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                  </button>
                  <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors truncate">
                    {file.name}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
                  <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                  <span className="hidden sm:inline text-indigo-300 font-bold uppercase">{file.type}</span>
                  <span>{new Date(file.createdAt).toLocaleDateString()}</span>

                  <div className="flex items-center gap-1">
                    <button onClick={() => setPreviewFile(file)} className="p-1.5 rounded-lg hover:text-white">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => setShareModalItem({ item: file, isFolder: false })} className="p-1.5 rounded-lg hover:text-purple-300">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => softDeleteFile(file.id)} className="p-1.5 rounded-lg hover:text-rose-400">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
