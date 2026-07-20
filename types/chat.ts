export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

export interface SuggestedPrompt {
  id: string;
  label: { en: string; hi: string };
  prompt: { en: string; hi: string };
  icon: string; // Lucide icon name as string reference
  category: "panchang" | "festival" | "knowledge" | "vrat";
}

export interface ChatContextPayload {
  selectedDate: string; // ISO date
  language: "en" | "hi";
  location: string;
  todayPanchang: {
    tithi: string;
    paksha: string;
    maas: string;
    festival: string | null;
  } | null;
}

export interface ChatAPIRequest {
  messages: Pick<ChatMessage, "role" | "content">[];
  context: ChatContextPayload;
}

export interface ChatAPIResponse {
  content: string;
  error?: string;
}
