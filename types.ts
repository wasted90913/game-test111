export interface CommandIdMapping {
  id: number;
  name: string;
  context?: string;
  purpose: string;
}

export interface ServerEndpoint {
  name: string;
  address: string;
  port?: number;
  protocol: string;
  purpose: string;
}

export interface MessageTemplateField {
  key: string;
  label: string;
  type: 'text' | 'number' | 'boolean' | 'json';
  required?: boolean;
  defaultValue?: string | number | boolean | object;
  placeholder?: string;
  hint?: string;
}

export interface MessageTemplate {
  name: string;
  mainID: number;
  subID: number;
  description: string;
  fields: MessageTemplateField[];
}

export type MessagePayload = Record<string, any>;

export interface CryptoWorkerMessage {
  type: 'encrypt' | 'decrypt';
  payload: string;
  key: string;
  iv: string;
}

export interface CryptoWorkerResponse {
  success: boolean;
  result?: string;
  error?: string;
}
