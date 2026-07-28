export type UserRole = 'guest' | 'user' | 'team_member' | 'administrator';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  storageUsed: number; // in bytes
  storageQuota: number; // in bytes
  mfaEnabled: boolean;
  mfaMethod?: 'totp' | 'email' | 'sms';
  trustedDevicesCount: number;
  passkeyEnabled: boolean;
  company?: string;
  department?: string;
  createdAt: string;
}

export type FileCategory = 
  | 'document' 
  | 'image' 
  | 'video' 
  | 'audio' 
  | 'code' 
  | 'archive' 
  | 'spreadsheet' 
  | 'presentation' 
  | 'pdf' 
  | 'contract' 
  | 'invoice' 
  | 'receipt' 
  | 'other';

export type MalwareStatus = 'clean' | 'scanning' | 'infected' | 'quarantined';

export interface FileItem {
  id: string;
  name: string;
  originalName: string;
  size: number; // in bytes
  mimeType: string;
  type: FileCategory;
  extension: string;
  folderId: string | null; // null for root
  ownerId: string;
  ownerName: string;
  isShared: boolean;
  isStarred: boolean;
  isArchived: boolean;
  isTrash: boolean;
  isEncrypted: boolean;
  encryptionKeyId?: string;
  malwareStatus: MalwareStatus;
  malwareDetails?: string;
  sha256: string;
  tags: string[];
  ocrExtractedText?: string;
  metadata?: {
    invoiceNumber?: string;
    totalAmount?: string;
    date?: string;
    signee?: string;
    author?: string;
    pageCount?: number;
    durationSeconds?: number;
    resolution?: string;
    dimensions?: string;
    linesOfCode?: number;
    language?: string;
  };
  versionsCount: number;
  createdAt: string;
  updatedAt: string;
  lastAccessedAt: string;
  shareUrl?: string;
  commentsCount?: number;
  previewUrl?: string;
  contentSnippet?: string;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  ownerId: string;
  color?: string;
  icon?: string;
  isShared: boolean;
  isTrash: boolean;
  tags: string[];
  fileCount?: number;
  totalSize?: number;
  createdAt: string;
  updatedAt: string;
}

export interface FileVersion {
  id: string;
  fileId: string;
  versionName: string;
  versionNumber: number;
  size: number;
  updatedBy: string;
  updatedById: string;
  updateNotes: string;
  sha256: string;
  createdAt: string;
}

export interface SharedLink {
  id: string;
  fileOrFolderId: string;
  isFolder: boolean;
  name: string;
  accessLevel: 'view' | 'download' | 'edit';
  passwordProtected: boolean;
  passwordHash?: string;
  expiresAt: string | null; // ISO string
  maxDownloads: number | null;
  downloadCount: number;
  watermarked: boolean;
  domainRestriction: string | null;
  createdBy: string;
  createdAt: string;
  shareUrl: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  role: UserRole;
  action: 'login' | 'logout' | 'upload' | 'download' | 'delete' | 'restore' | 'share' | 'permission_change' | 'encrypt' | 'decrypt' | 'malware_detected' | 'key_rotate' | 'snapshot_restore';
  resource: string;
  resourceType: 'file' | 'folder' | 'system' | 'auth' | 'key';
  ipAddress: string;
  location: string;
  status: 'success' | 'warning' | 'denied' | 'error';
  details: string;
}

export interface SecurityEvent {
  id: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'login_anomaly' | 'malware_detected' | 'suspicious_bulk_action' | 'unauthorized_share' | 'failed_auth';
  title: string;
  description: string;
  resolved: boolean;
  affectedResource?: string;
}

export interface WorkspaceSnapshot {
  id: string;
  timestamp: string;
  label: string;
  fileCount: number;
  totalSize: number;
  createdBy: string;
  changesSummary: string;
}

export interface EncryptionKey {
  id: string;
  alias: string;
  algorithm: 'AES-256-GCM' | 'AES-256-CBC' | 'RSA-OAEP-4096';
  keyLength: number;
  createdAt: string;
  status: 'active' | 'rotated' | 'revoked';
  usageCount: number;
  fingerprint: string;
}

export interface AIInsight {
  id: string;
  type: 'duplicate' | 'recommendation' | 'security_alert' | 'classification_suggestion';
  title: string;
  description: string;
  fileIds: string[];
  savingsBytes?: number;
  actionLabel: string;
  category: string;
}

export interface FileComment {
  id: string;
  fileId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

export interface ComplianceCheck {
  id: string;
  framework: 'GDPR' | 'ISO_27001' | 'SOC_2' | 'HIPAA';
  title: string;
  status: 'passed' | 'warning' | 'failed';
  description: string;
  evidenceCount: number;
  lastChecked: string;
}
