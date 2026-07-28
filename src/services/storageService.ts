import type { FileItem, Folder, FileVersion, SharedLink, AuditLog, SecurityEvent, WorkspaceSnapshot, EncryptionKey, AIInsight, User } from '../types';
import { INITIAL_USER, INITIAL_FOLDERS, INITIAL_FILES, INITIAL_VERSIONS, INITIAL_SHARED_LINKS, INITIAL_AUDIT_LOGS, INITIAL_SECURITY_EVENTS, INITIAL_SNAPSHOTS, INITIAL_ENCRYPTION_KEYS, INITIAL_AI_INSIGHTS } from '../mock/initialData';

const STORAGE_KEYS = {
  USER: 'securecloud_user',
  FILES: 'securecloud_files',
  FOLDERS: 'securecloud_folders',
  VERSIONS: 'securecloud_versions',
  SHARED_LINKS: 'securecloud_shared_links',
  AUDIT_LOGS: 'securecloud_audit_logs',
  SECURITY_EVENTS: 'securecloud_security_events',
  SNAPSHOTS: 'securecloud_snapshots',
  ENCRYPTION_KEYS: 'securecloud_keys',
  AI_INSIGHTS: 'securecloud_ai_insights',
  COMMENTS: 'securecloud_comments',
};

export class StorageService {
  /**
   * Helper to fetch persisted JSON or fallback to default
   */
  private static get<T>(key: string, fallback: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  }

  /**
   * Helper to write to local storage
   */
  private static set<T>(key: string, data: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('LocalStorage write failed:', e);
    }
  }

  // --- User ---
  static getUser(): User {
    return this.get<User>(STORAGE_KEYS.USER, INITIAL_USER);
  }

  static updateUser(user: User): User {
    this.set(STORAGE_KEYS.USER, user);
    return user;
  }

  // --- Folders ---
  static getFolders(): Folder[] {
    return this.get<Folder[]>(STORAGE_KEYS.FOLDERS, INITIAL_FOLDERS);
  }

  static saveFolders(folders: Folder[]): void {
    this.set(STORAGE_KEYS.FOLDERS, folders);
  }

  static addFolder(folder: Omit<Folder, 'id' | 'createdAt' | 'updatedAt'>): Folder {
    const folders = this.getFolders();
    const newFolder: Folder = {
      ...folder,
      id: `fld_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    folders.unshift(newFolder);
    this.saveFolders(folders);
    this.addAuditLog('upload', folder.name, 'folder', 'Created new folder');
    return newFolder;
  }

  // --- Files ---
  static getFiles(): FileItem[] {
    return this.get<FileItem[]>(STORAGE_KEYS.FILES, INITIAL_FILES);
  }

  static saveFiles(files: FileItem[]): void {
    this.set(STORAGE_KEYS.FILES, files);
  }

  static addFile(file: Omit<FileItem, 'id' | 'createdAt' | 'updatedAt' | 'lastAccessedAt'>): FileItem {
    const files = this.getFiles();
    const newFile: FileItem = {
      ...file,
      id: `fil_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastAccessedAt: new Date().toISOString(),
    };
    files.unshift(newFile);
    this.saveFiles(files);

    // Update User storage
    const user = this.getUser();
    user.storageUsed += newFile.size;
    this.updateUser(user);

    this.addAuditLog('upload', newFile.name, 'file', `Uploaded file (${(newFile.size / 1024).toFixed(1)} KB)`);
    return newFile;
  }

  static updateFile(id: string, updates: Partial<FileItem>): FileItem | null {
    const files = this.getFiles();
    const index = files.findIndex(f => f.id === id);
    if (index === -1) return null;

    const updated = {
      ...files[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    files[index] = updated;
    this.saveFiles(files);
    return updated;
  }

  static softDeleteFile(id: string): void {
    const file = this.updateFile(id, { isTrash: true });
    if (file) {
      this.addAuditLog('delete', file.name, 'file', 'Moved file to trash bin');
    }
  }

  static restoreFile(id: string): void {
    const file = this.updateFile(id, { isTrash: false });
    if (file) {
      this.addAuditLog('restore', file.name, 'file', 'Restored file from trash bin');
    }
  }

  static permanentDeleteFile(id: string): void {
    const files = this.getFiles();
    const fileToDelete = files.find(f => f.id === id);
    if (fileToDelete) {
      const remaining = files.filter(f => f.id !== id);
      this.saveFiles(remaining);

      // Reclaim user quota
      const user = this.getUser();
      user.storageUsed = Math.max(0, user.storageUsed - fileToDelete.size);
      this.updateUser(user);

      this.addAuditLog('delete', fileToDelete.name, 'file', 'Permanently deleted file from storage');
    }
  }

  // --- Versions ---
  static getVersions(fileId: string): FileVersion[] {
    const versions = this.get<FileVersion[]>(STORAGE_KEYS.VERSIONS, INITIAL_VERSIONS);
    return versions.filter(v => v.fileId === fileId);
  }

  static addVersion(version: Omit<FileVersion, 'id' | 'createdAt'>): FileVersion {
    const versions = this.get<FileVersion[]>(STORAGE_KEYS.VERSIONS, INITIAL_VERSIONS);
    const newVersion: FileVersion = {
      ...version,
      id: `ver_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    versions.unshift(newVersion);
    this.set(STORAGE_KEYS.VERSIONS, versions);
    return newVersion;
  }

  // --- Shared Links ---
  static getSharedLinks(): SharedLink[] {
    return this.get<SharedLink[]>(STORAGE_KEYS.SHARED_LINKS, INITIAL_SHARED_LINKS);
  }

  static addSharedLink(link: Omit<SharedLink, 'id' | 'createdAt' | 'downloadCount' | 'shareUrl'>): SharedLink {
    const links = this.getSharedLinks();
    const id = `lnk_${Date.now()}`;
    const newLink: SharedLink = {
      ...link,
      id,
      downloadCount: 0,
      createdAt: new Date().toISOString(),
      shareUrl: `https://cloud.cybershield.io/s/${id}`,
    };
    links.unshift(newLink);
    this.set(STORAGE_KEYS.SHARED_LINKS, links);
    this.addAuditLog('share', link.name, link.isFolder ? 'folder' : 'file', `Created share link (${link.accessLevel})`);
    return newLink;
  }

  // --- Audit Logs ---
  static getAuditLogs(): AuditLog[] {
    return this.get<AuditLog[]>(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
  }

  static addAuditLog(
    action: AuditLog['action'],
    resource: string,
    resourceType: AuditLog['resourceType'],
    details: string,
    status: AuditLog['status'] = 'success'
  ): AuditLog {
    const logs = this.getAuditLogs();
    const user = this.getUser();
    const newLog: AuditLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 3)}`,
      timestamp: new Date().toISOString(),
      userId: user.id,
      userName: user.name,
      role: user.role,
      action,
      resource,
      resourceType,
      ipAddress: '192.168.1.104 (Verified Session)',
      location: 'San Francisco, US',
      status,
      details,
    };
    logs.unshift(newLog);
    this.set(STORAGE_KEYS.AUDIT_LOGS, logs);
    return newLog;
  }

  // --- Security Events ---
  static getSecurityEvents(): SecurityEvent[] {
    return this.get<SecurityEvent[]>(STORAGE_KEYS.SECURITY_EVENTS, INITIAL_SECURITY_EVENTS);
  }

  // --- Snapshots ---
  static getSnapshots(): WorkspaceSnapshot[] {
    return this.get<WorkspaceSnapshot[]>(STORAGE_KEYS.SNAPSHOTS, INITIAL_SNAPSHOTS);
  }

  static createSnapshot(label: string): WorkspaceSnapshot {
    const snapshots = this.getSnapshots();
    const files = this.getFiles();
    const user = this.getUser();

    const newSnapshot: WorkspaceSnapshot = {
      id: `snp_${Date.now()}`,
      timestamp: new Date().toISOString(),
      label,
      fileCount: files.filter(f => !f.isTrash).length,
      totalSize: files.filter(f => !f.isTrash).reduce((sum, f) => sum + f.size, 0),
      createdBy: user.name,
      changesSummary: 'Manual snapshot checkpoint created.',
    };
    snapshots.unshift(newSnapshot);
    this.set(STORAGE_KEYS.SNAPSHOTS, snapshots);
    this.addAuditLog('snapshot_restore', label, 'system', 'Created snapshot checkpoint');
    return newSnapshot;
  }

  // --- Encryption Keys ---
  static getEncryptionKeys(): EncryptionKey[] {
    return this.get<EncryptionKey[]>(STORAGE_KEYS.ENCRYPTION_KEYS, INITIAL_ENCRYPTION_KEYS);
  }

  static rotateKey(keyId: string): void {
    const keys = this.getEncryptionKeys();
    const key = keys.find(k => k.id === keyId);
    if (key) {
      key.status = 'rotated';
      this.set(STORAGE_KEYS.ENCRYPTION_KEYS, keys);
      this.addAuditLog('key_rotate', key.alias, 'key', 'Rotated encryption key');
    }
  }

  // --- AI Insights ---
  static getAIInsights(): AIInsight[] {
    return this.get<AIInsight[]>(STORAGE_KEYS.AI_INSIGHTS, INITIAL_AI_INSIGHTS);
  }

  // --- Reset DB to seed ---
  static resetToDefaultSeed(): void {
    localStorage.clear();
    this.set(STORAGE_KEYS.USER, INITIAL_USER);
    this.set(STORAGE_KEYS.FOLDERS, INITIAL_FOLDERS);
    this.set(STORAGE_KEYS.FILES, INITIAL_FILES);
    this.set(STORAGE_KEYS.VERSIONS, INITIAL_VERSIONS);
    this.set(STORAGE_KEYS.SHARED_LINKS, INITIAL_SHARED_LINKS);
    this.set(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
    this.set(STORAGE_KEYS.SECURITY_EVENTS, INITIAL_SECURITY_EVENTS);
    this.set(STORAGE_KEYS.SNAPSHOTS, INITIAL_SNAPSHOTS);
    this.set(STORAGE_KEYS.ENCRYPTION_KEYS, INITIAL_ENCRYPTION_KEYS);
    this.set(STORAGE_KEYS.AI_INSIGHTS, INITIAL_AI_INSIGHTS);
  }
}
