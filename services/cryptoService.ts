// This file assumes CryptoJS is loaded globally via a <script> tag in index.html.
// We cannot directly 'import CryptoJS from "crypto-js"' in a standard React setup
// when it's loaded via CDN without additional webpack config, which is out of scope.
// We'll declare it globally to satisfy TypeScript.
declare const CryptoJS: any;

import { AES_KEY, AES_IV } from '../constants';

const key = CryptoJS.enc.Utf8.parse(AES_KEY);
const iv = CryptoJS.enc.Utf8.parse(AES_IV);

export const encryptData = (plaintext: string): string => {
  try {
    const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    return encrypted.toString();
  } catch (error) {
    console.error('Encryption error:', error);
    throw new Error(`Encryption failed: ${error instanceof Error ? error.message : String(error)}`);
  }
};

export const decryptData = (ciphertext: string): string => {
  try {
    const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    return decrypted.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error(`Decryption failed: ${error instanceof Error ? error.message : String(error)}`);
  }
};
