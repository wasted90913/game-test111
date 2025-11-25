import React, { useState } from 'react';
import { decryptData } from '../services/cryptoService';

export const DecryptionTab: React.FC = () => {
  const [ciphertext, setCiphertext] = useState<string>('');
  const [plaintext, setPlaintext] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleDecrypt = () => {
    setError('');
    setPlaintext('');
    if (!ciphertext.trim()) {
      setError('Ciphertext cannot be empty.');
      return;
    }
    try {
      const decrypted = decryptData(ciphertext);
      setPlaintext(decrypted);
    } catch (e: any) {
      setError(e.message || 'Failed to decrypt. Check if ciphertext is valid and key/IV are correct.');
      console.error('Decryption error in UI:', e);
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">Decrypt Message</h2>
      <p className="text-gray-600">
        Paste the Base64-encoded ciphertext intercepted from the game's WebSocket traffic to decrypt it using the hardcoded AES key.
      </p>

      <div>
        <label htmlFor="ciphertext-input" className="block text-sm font-medium text-gray-700 mb-1">
          Ciphertext (Base64)
        </label>
        <textarea
          id="ciphertext-input"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 font-mono text-sm resize-y min-h-[120px] bg-gray-50"
          value={ciphertext}
          onChange={(e) => setCiphertext(e.target.value)}
          placeholder="Enter Base64 encoded ciphertext here..."
          rows={6}
        ></textarea>
      </div>

      <button
        onClick={handleDecrypt}
        className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out"
      >
        Decrypt
      </button>

      {error && (
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
          <strong>Error:</strong> {error}
        </div>
      )}

      {plaintext && (
        <div className="mt-4">
          <h3 className="text-lg font-medium text-gray-800 mb-2">Plaintext (Decrypted)</h3>
          <pre className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-inner font-mono text-sm overflow-auto max-h-80 whitespace-pre-wrap">
            {plaintext}
          </pre>
        </div>
      )}
    </div>
  );
};