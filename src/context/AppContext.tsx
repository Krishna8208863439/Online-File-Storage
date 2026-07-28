import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User, FileItem, Folder, UserRole, SharedLink, AuditLog, SecurityEvent, WorkspaceSnapshot, EncryptionKey, AIInsight, ComplianceCheck, FileVersion } from '../types';
import { INITIAL_COMPLIANCE_CHECKS } from '../mock/initialData';
import { StorageService } from '../services/storageService';
import { SecurityEngine, type DeviceRiskReport } from '../services/securityEngine';
import { AIEngine } from '../services/aiEngine';
import confetti from 'canvas-confetti';

export type ActiveTab = 
  | 'landing' 
  | 'dashboard' 
  | 'files' 
  | 'shared' 
  | 'recent' 
  | 'favorites' 
  | 'trash' 
  | 'ai_suite' 
  | 'security' 
  | 'admin' 
  | 'api_playground' 
  | 'pricing';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface AppContextType {
  // Navigation
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentFolderId: string | null;
  setCurrentFolderId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Data
  user: User;
  setUserRole: (role: UserRole) => void;
  files: FileItem[];
  folders: Folder[];
  versions: FileVersion[];
  sharedLinks: SharedLink[];
  auditLogs: AuditLog[];
  securityEvents: SecurityEvent[];
  snapshots: WorkspaceSnapshot[];
  encryptionKeys: EncryptionKey[];
  aiInsights: AIInsight[];
  complianceChecks: ComplianceCheck[];
  zeroTrustReport: DeviceRiskReport;

  // Modals & Active Selections
  selectedFile: FileItem | null;
  setSelectedFile: (file: FileItem | null) => void;
  previewFile: FileItem | null;
  setPreviewFile: (file: FileItem | null) => void;
  shareModalItem: { item: FileItem | Folder; isFolder: boolean } | null;
  setShareModalItem: (val: { item: FileItem | Folder; isFolder: boolean } | null) => void;
  uploadModalOpen: boolean;
  setUploadModalOpen: (open: boolean) => void;
  snapshotModalOpen: boolean;
  setSnapshotModalOpen: (open: boolean) => void;

  // Actions
  refreshData: () => void;
  uploadFiles: (uploadedFiles: File[], targetFolderId?: string | null, encrypt?: boolean) => Promise<void>;
  toggleStar: (fileId: string) => void;
  softDeleteFile: (fileId: string) => void;
  restoreFile: (fileId: string) => void;
  permanentDeleteFile: (fileId: string) => void;
  createFolder: (name: string, color?: string) => void;
  rotateKey: (keyId: string) => void;
  rollbackSnapshot: (snapshot: WorkspaceSnapshot) => void;
  createShareLink: (link: Omit<SharedLink, 'id' | 'createdAt' | 'downloadCount' | 'shareUrl'>) => SharedLink;
  resetDatabase: () => void;

  // Toast
  toasts: Toast[];
  addToast: (type: Toast['type'], title: string, message: string) => void;
  removeToast: (id: string) => void;
  triggerConfetti: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [user, setUser] = useState<User>(StorageService.getUser());
  const [files, setFiles] = useState<FileItem[]>(StorageService.getFiles());
  const [folders, setFolders] = useState<Folder[]>(StorageService.getFolders());
  const [sharedLinks, setSharedLinks] = useState<SharedLink[]>(StorageService.getSharedLinks());
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(StorageService.getAuditLogs());
  const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>(StorageService.getSecurityEvents());
  const [snapshots, setSnapshots] = useState<WorkspaceSnapshot[]>(StorageService.getSnapshots());
  const [encryptionKeys, setEncryptionKeys] = useState<EncryptionKey[]>(StorageService.getEncryptionKeys());
  const [aiInsights, setAIInsights] = useState<AIInsight[]>(StorageService.getAIInsights());
  const [complianceChecks] = useState<ComplianceCheck[]>(INITIAL_COMPLIANCE_CHECKS);

  // Modals & Previews
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
  const [shareModalItem, setShareModalItem] = useState<{ item: FileItem | Folder; isFolder: boolean } | null>(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [snapshotModalOpen, setSnapshotModalOpen] = useState(false);

  // Toast Notifications
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (type: Toast['type'], title: string, message: string) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 3)}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback if confetti canvas fails
    }
  };

  const refreshData = () => {
    setUser(StorageService.getUser());
    setFiles(StorageService.getFiles());
    setFolders(StorageService.getFolders());
    setSharedLinks(StorageService.getSharedLinks());
    setAuditLogs(StorageService.getAuditLogs());
    setSecurityEvents(StorageService.getSecurityEvents());
    setSnapshots(StorageService.getSnapshots());
    setEncryptionKeys(StorageService.getEncryptionKeys());
    
    // Dynamic AI insights updates
    const currentFiles = StorageService.getFiles();
    const dupInsights = AIEngine.findDuplicates(currentFiles);
    setAIInsights([...dupInsights, ...StorageService.getAIInsights()]);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const setUserRole = (role: UserRole) => {
    const updatedUser = { ...user, role };
    setUser(StorageService.updateUser(updatedUser));
    StorageService.addAuditLog('login', `Switched Role to ${role.toUpperCase()}`, 'auth', `Role active state changed to ${role}`);
    addToast('info', 'Role Updated', `Switched current session view role to ${role.toUpperCase()}`);
  };

  // Upload Files Handler with AI Auto Classification & Threat Sandboxing
  const uploadFiles = async (uploadedFiles: File[], targetFolderId: string | null = currentFolderId, encrypt: boolean = false) => {
    for (const file of uploadedFiles) {
      const { category, tags } = AIEngine.classifyFile(file.name, file.type);
      const fileText = await file.text().catch(() => '');
      
      const newFileItem = StorageService.addFile({
        name: file.name,
        originalName: file.name,
        size: file.size,
        mimeType: file.type || 'application/octet-stream',
        type: category,
        extension: file.name.split('.').pop() || '',
        folderId: targetFolderId,
        ownerId: user.id,
        ownerName: user.name,
        isShared: false,
        isStarred: false,
        isArchived: false,
        isTrash: false,
        isEncrypted: encrypt,
        encryptionKeyId: encrypt ? 'key_aes_01' : undefined,
        malwareStatus: 'clean',
        sha256: `sha256_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        tags,
        versionsCount: 1,
        contentSnippet: fileText ? fileText.substring(0, 300) : undefined,
      });

      // AI Sandbox scan
      const scanResult = AIEngine.scanForMalware(newFileItem);
      if (scanResult.status !== 'clean') {
        StorageService.updateFile(newFileItem.id, {
          malwareStatus: scanResult.status,
          malwareDetails: scanResult.details,
          isTrash: true,
        });
        addToast('error', 'Threat Quarantined!', scanResult.details);
      } else {
        addToast('success', 'File Uploaded & Secured', `"${file.name}" classified as ${category.toUpperCase()} & verified clean.`);
      }
    }
    refreshData();
    triggerConfetti();
  };

  const toggleStar = (fileId: string) => {
    const target = files.find(f => f.id === fileId);
    if (target) {
      StorageService.updateFile(fileId, { isStarred: !target.isStarred });
      refreshData();
      addToast('info', target.isStarred ? 'Removed Star' : 'Added to Starred', target.name);
    }
  };

  const softDeleteFile = (fileId: string) => {
    StorageService.softDeleteFile(fileId);
    refreshData();
    addToast('warning', 'Moved to Trash', 'File can be recovered anytime from Trash.');
  };

  const restoreFile = (fileId: string) => {
    StorageService.restoreFile(fileId);
    refreshData();
    addToast('success', 'File Restored', 'Restored to original folder location.');
  };

  const permanentDeleteFile = (fileId: string) => {
    StorageService.permanentDeleteFile(fileId);
    refreshData();
    addToast('error', 'Permanently Deleted', 'Storage quota reclaimed.');
  };

  const createFolder = (name: string, color: string = '#3b82f6') => {
    StorageService.addFolder({
      name,
      parentId: currentFolderId,
      ownerId: user.id,
      color,
      isShared: false,
      isTrash: false,
      tags: ['CustomFolder'],
    });
    refreshData();
    addToast('success', 'Folder Created', `"${name}" added successfully.`);
  };

  const rotateKey = (keyId: string) => {
    StorageService.rotateKey(keyId);
    refreshData();
    addToast('info', 'KMS Key Rotated', `Rotated key ${keyId}. Header re-encryption applied.`);
  };

  const rollbackSnapshot = (snapshot: WorkspaceSnapshot) => {
    SecurityEngine.rollbackToSnapshot(snapshot);
    refreshData();
    addToast('success', 'Workspace Restored', `Rolled back workspace state to ${snapshot.label}.`);
  };

  const createShareLink = (linkData: Omit<SharedLink, 'id' | 'createdAt' | 'downloadCount' | 'shareUrl'>) => {
    const created = StorageService.addSharedLink(linkData);
    refreshData();
    addToast('success', 'Share Link Created', `Created ${created.accessLevel} link for ${created.name}`);
    return created;
  };

  const resetDatabase = () => {
    StorageService.resetToDefaultSeed();
    refreshData();
    addToast('info', 'Database Reset', 'Restored all original files, folders, and logs.');
  };

  const zeroTrustReport = SecurityEngine.evaluateZeroTrustRisk(user);

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        currentFolderId,
        setCurrentFolderId,
        searchQuery,
        setSearchQuery,

        user,
        setUserRole,
        files,
        folders,
        versions: StorageService.getVersions(selectedFile?.id || ''),
        sharedLinks,
        auditLogs,
        securityEvents,
        snapshots,
        encryptionKeys,
        aiInsights,
        complianceChecks,
        zeroTrustReport,

        selectedFile,
        setSelectedFile,
        previewFile,
        setPreviewFile,
        shareModalItem,
        setShareModalItem,
        uploadModalOpen,
        setUploadModalOpen,
        snapshotModalOpen,
        setSnapshotModalOpen,

        refreshData,
        uploadFiles,
        toggleStar,
        softDeleteFile,
        restoreFile,
        permanentDeleteFile,
        createFolder,
        rotateKey,
        rollbackSnapshot,
        createShareLink,
        resetDatabase,

        toasts,
        addToast,
        removeToast,
        triggerConfetti,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
