import React, { useState, useEffect, useCallback } from 'react';
import { encryptData, decryptData } from '../services/cryptoService';
import { MESSAGE_TEMPLATES } from '../constants';
import { MessagePayload, MessageTemplateField } from '../types';

export const MessageManipulationTab: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>(MESSAGE_TEMPLATES[0].name);
  const [formData, setFormData] = useState<MessagePayload>({});
  const [customJsonInput, setCustomJsonInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [inputType, setInputType] = useState<'template' | 'custom'>('template');

  const currentTemplate = MESSAGE_TEMPLATES.find(
    (template) => template.name === selectedTemplate
  );

  const initializeFormData = useCallback(() => {
    const initialData: MessagePayload = {};
    if (currentTemplate) {
      initialData['mainID'] = currentTemplate.mainID;
      initialData['subID'] = currentTemplate.subID;
      currentTemplate.fields.forEach((field) => {
        initialData[field.key] = field.defaultValue;
      });
    }
    setFormData(initialData);
  }, [currentTemplate]);

  useEffect(() => {
    initializeFormData();
    setOutput('');
    setError('');
  }, [selectedTemplate, initializeFormData]);

  const handleFieldChange = (key: string, value: any, type: MessageTemplateField['type']) => {
    setFormData((prev) => {
      let parsedValue = value;
      if (type === 'number') {
        parsedValue = parseFloat(value);
        if (isNaN(parsedValue)) parsedValue = undefined; // Handle empty or invalid number input
      } else if (type === 'boolean') {
        parsedValue = value === 'true';
      } else if (type === 'json') {
        try {
          parsedValue = JSON.parse(value);
        } catch {
          parsedValue = value; // Keep as string if invalid JSON for now
        }
      }
      return { ...prev, [key]: parsedValue };
    });
  };

  const handleEncrypt = () => {
    setError('');
    setOutput('');
    let payloadToEncrypt: MessagePayload = {};

    if (inputType === 'template' && currentTemplate) {
      payloadToEncrypt = { ...formData };
    } else if (inputType === 'custom') {
      try {
        payloadToEncrypt = JSON.parse(customJsonInput);
      } catch {
        setError('Invalid custom JSON input. Please ensure it is well-formed.');
        return;
      }
    } else {
      setError('No message source selected or template not found.');
      return;
    }

    try {
      const plaintext = JSON.stringify(payloadToEncrypt);
      const encrypted = encryptData(plaintext);
      setOutput(encrypted);
    } catch (e: any) {
      setError(e.message || 'Encryption failed.');
      console.error('Encryption error in UI:', e);
    }
  };

  const handleDecrypt = () => {
    setError('');
    setOutput('');
    let ciphertextToDecrypt = inputType === 'custom' ? customJsonInput : ''; // For custom, we decrypt the input box content

    if (inputType === 'template') {
        setError('Please use the "Custom JSON" input mode to decrypt ciphertext.');
        return;
    }
    if (!ciphertextToDecrypt.trim()) {
      setError('Ciphertext cannot be empty for decryption.');
      return;
    }

    try {
      const decrypted = decryptData(ciphertextToDecrypt);
      setOutput(decrypted);
    } catch (e: any) {
      setError(e.message || 'Decryption failed. Check if ciphertext is valid and key/IV are correct.');
      console.error('Decryption error in UI:', e);
    }
  };


  return (
    <div className="flex flex-col space-y-6">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">Message Manipulation</h2>
      <p className="text-gray-600">
        Construct custom game messages for encryption/decryption. Choose a template or write custom JSON.
      </p>

      {/* Input Type Selection */}
      <div className="flex space-x-4">
        <label className="inline-flex items-center">
          <input
            type="radio"
            name="inputType"
            value="template"
            checked={inputType === 'template'}
            onChange={() => setInputType('template')}
            className="form-radio text-blue-600 h-4 w-4"
          />
          <span className="ml-2 text-gray-700">Use Template</span>
        </label>
        <label className="inline-flex items-center">
          <input
            type="radio"
            name="inputType"
            value="custom"
            checked={inputType === 'custom'}
            onChange={() => setInputType('custom')}
            className="form-radio text-blue-600 h-4 w-4"
          />
          <span className="ml-2 text-gray-700">Custom JSON / Ciphertext Input</span>
        </label>
      </div>

      {inputType === 'template' && (
        <>
          {/* Template Selector */}
          <div>
            <label htmlFor="template-select" className="block text-sm font-medium text-gray-700 mb-1">
              Select Message Template
            </label>
            <select
              id="template-select"
              className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white"
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
            >
              {MESSAGE_TEMPLATES.map((template) => (
                <option key={template.name} value={template.name}>
                  {template.name} (MainID: {template.mainID} / SubID: {template.subID})
                </option>
              ))}
            </select>
            {currentTemplate && (
              <p className="mt-2 text-sm text-gray-500">{currentTemplate.description}</p>
            )}
          </div>

          {/* Dynamic Form Fields */}
          {currentTemplate && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Main ID / Sub ID
                </label>
                <input
                  type="text"
                  value={`MainID: ${currentTemplate.mainID} / SubID: ${currentTemplate.subID}`}
                  readOnly
                  className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                />
              </div>

              {currentTemplate.fields.map((field) => (
                <div key={field.key}>
                  <label htmlFor={`field-${field.key}`} className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label} {field.required && <span className="text-red-500">*</span>}
                  </label>
                  {field.type === 'text' || field.type === 'number' ? (
                    <input
                      id={`field-${field.key}`}
                      type={field.type === 'number' ? 'number' : 'text'}
                      className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      value={formData[field.key] !== undefined ? String(formData[field.key]) : ''}
                      onChange={(e) => handleFieldChange(field.key, e.target.value, field.type)}
                      placeholder={field.placeholder}
                      required={field.required}
                    />
                  ) : field.type === 'boolean' ? (
                    <select
                      id={`field-${field.key}`}
                      className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white"
                      value={String(formData[field.key])}
                      onChange={(e) => handleFieldChange(field.key, e.target.value, field.type)}
                    >
                      <option value="true">True</option>
                      <option value="false">False</option>
                    </select>
                  ) : field.type === 'json' ? (
                    <textarea
                      id={`field-${field.key}`}
                      className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 font-mono text-sm resize-y min-h-[80px]"
                      value={typeof formData[field.key] === 'object' ? JSON.stringify(formData[field.key], null, 2) : String(formData[field.key] || '')}
                      onChange={(e) => handleFieldChange(field.key, e.target.value, field.type)}
                      placeholder={field.placeholder}
                      rows={4}
                    ></textarea>
                  ) : null}
                  {field.hint && <p className="mt-1 text-xs text-gray-500">{field.hint}</p>}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {inputType === 'custom' && (
        <div className="mt-4">
          <label htmlFor="custom-json-input" className="block text-sm font-medium text-gray-700 mb-1">
            Custom JSON Plaintext or Ciphertext (for decryption)
          </label>
          <textarea
            id="custom-json-input"
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 font-mono text-sm resize-y min-h-[180px] bg-gray-50"
            value={customJsonInput}
            onChange={(e) => setCustomJsonInput(e.target.value)}
            placeholder='Enter custom JSON plaintext for encryption, or ciphertext for decryption. E.g., {"mainID":100,"subID":142,"score":999999}'
            rows={8}
          ></textarea>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-6">
        <button
          onClick={handleEncrypt}
          className="flex-1 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-150 ease-in-out"
        >
          Encrypt (Forge)
        </button>
        <button
          onClick={handleDecrypt}
          disabled={inputType === 'template'}
          className={`flex-1 px-6 py-3 ${inputType === 'template' ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500'} text-white font-bold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-150 ease-in-out`}
        >
          Decrypt Custom Input
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
          <strong>Error:</strong> {error}
        </div>
      )}

      {output && (
        <div className="mt-4">
          <h3 className="text-lg font-medium text-gray-800 mb-2">Result</h3>
          <pre className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-inner font-mono text-sm overflow-auto max-h-80 whitespace-pre-wrap">
            {output}
          </pre>
          <p className="mt-2 text-sm text-gray-500">
            {inputType === 'template' || (inputType === 'custom' && !output.startsWith('{')) ? 'Encrypted Base64 Ciphertext' : 'Decrypted Plaintext JSON'}
          </p>
        </div>
      )}
    </div>
  );
};
