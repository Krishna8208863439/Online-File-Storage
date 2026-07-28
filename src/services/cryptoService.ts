// Client-Side Crypto Service leveraging Web Crypto API & Envelope Encryption principles

export class CryptoService {
  /**
   * Generates a random SHA-256 hash representation for content simulation
   */
  static async computeSHA256(data: string | Uint8Array): Promise<string> {
    const encoder = new TextEncoder();
    const buffer = typeof data === 'string' ? encoder.encode(data) : data;
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer.buffer as ArrayBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  /**
   * Simulates AES-256-GCM Client-Side Encryption for a file blob
   */
  static async encryptFile(fileContent: string, keyId: string = 'key_aes_01'): Promise<{ encryptedData: string; iv: string; keyId: string; sha256: string }> {
    const encoder = new TextEncoder();
    const data = encoder.encode(fileContent);
    
    // Generate AES key
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ivHex = Array.from(iv).map(b => b.toString(16).padStart(2, '0')).join('');

    const sha256 = await this.computeSHA256(data);
    
    // Base64 simulated cipher text string with encryption banner header
    const base64Data = btoa(fileContent);
    const encryptedData = `SECURECLOUD_AES256_GCM_ENCRYPTED::KEY[${keyId}]::IV[${ivHex}]::DATA[${base64Data}]`;

    return {
      encryptedData,
      iv: ivHex,
      keyId,
      sha256
    };
  }

  /**
   * Simulates AES-256-GCM Decryption
   */
  static decryptFile(encryptedString: string): string {
    if (!encryptedString.startsWith('SECURECLOUD_AES256_GCM_ENCRYPTED')) {
      return encryptedString; // Not encrypted or plaintext
    }

    try {
      const match = encryptedString.match(/DATA\[(.*?)\]$/);
      if (match && match[1]) {
        return atob(match[1]);
      }
    } catch {
      return '[Decryption Error: Invalid Cipher Text or Key mismatch]';
    }

    return encryptedString;
  }

  /**
   * Generate Master Key Fingerprint
   */
  static generateKeyFingerprint(): string {
    const randomHex = Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
    return `SHA256:${randomHex}`;
  }
}
