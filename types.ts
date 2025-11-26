import { Timestamp } from 'firebase/firestore';

export interface WebhookResponse {
  enhancedPrompt: string;
}

export interface WebhookError {
  message: string;
}

export interface HistoryItem {
  id: string;
  originalPrompt: string;
  enhancedPrompt: string;
  mode: string;
  createdAt: Timestamp;
}