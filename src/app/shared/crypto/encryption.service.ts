import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

const SALT_LENGTH_IN_BYTES = 16;
const INITIALIZATION_VECTOR_LENGTH_IN_BYTES = 12;

/** Cifrado simétrico AES-GCM con la Web Crypto API del navegador. */
@Injectable({ providedIn: 'root' })
export class EncryptionService {
  /** Devuelve base64(salt + vector de inicialización + texto cifrado). */
  async encrypt(plainText: string): Promise<string> {
    const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH_IN_BYTES));
    const initializationVector = crypto.getRandomValues(
      new Uint8Array(INITIALIZATION_VECTOR_LENGTH_IN_BYTES),
    );
    const encryptionKey = await this.deriveKey(salt);
    const encryptedBuffer = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: initializationVector },
      encryptionKey,
      new TextEncoder().encode(plainText),
    );

    const combinedBytes = new Uint8Array([
      ...salt,
      ...initializationVector,
      ...new Uint8Array(encryptedBuffer),
    ]);
    const binaryString = Array.from(combinedBytes, (byte) => String.fromCharCode(byte)).join('');
    return btoa(binaryString);
  }

  /** Falla si el dato fue manipulado o se cifró con otra clave. */
  async decrypt(encryptedBase64: string): Promise<string> {
    const combinedBytes = Uint8Array.from(atob(encryptedBase64), (character) =>
      character.charCodeAt(0),
    );
    const encryptedDataStart = SALT_LENGTH_IN_BYTES + INITIALIZATION_VECTOR_LENGTH_IN_BYTES;

    const salt = combinedBytes.slice(0, SALT_LENGTH_IN_BYTES);
    const initializationVector = combinedBytes.slice(SALT_LENGTH_IN_BYTES, encryptedDataStart);
    const encryptedBytes = combinedBytes.slice(encryptedDataStart);

    const encryptionKey = await this.deriveKey(salt);
    const decryptedBuffer = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: initializationVector },
      encryptionKey,
      encryptedBytes,
    );
    return new TextDecoder().decode(decryptedBuffer);
  }

  /** Genera la clave AES a partir del secreto del environment y el salt. */
  private async deriveKey(salt: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
    const secretKeyMaterial = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(environment.encryptionSecret),
      'PBKDF2',
      false,
      ['deriveKey'],
    );
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 100_000, hash: 'SHA-256' },
      secretKeyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt'],
    );
  }
}
