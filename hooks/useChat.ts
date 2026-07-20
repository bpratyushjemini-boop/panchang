import { useState, useEffect, useCallback } from "react";
import { ChatMessage, ChatContextPayload, ChatAPIResponse } from "@/types/chat";

const STORAGE_KEY = "panchang-chat-history";

export function useChat(contextPayload: ChatContextPayload) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load chat history from LocalStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setMessages(JSON.parse(saved));
      } else {
        // Inital system welcome message
        const welcomeMessage: ChatMessage = {
          id: "welcome",
          role: "assistant",
          content: contextPayload.language === "hi" 
            ? "पंचांग एआई सहायक में आपका स्वागत है। आप मुझसे वैदिक कैलेंडर, तिथियों, मुहूर्तों, व्रतों और हिंदू पौराणिक कथाओं के बारे में कुछ भी पूछ सकते हैं। मैं आपकी चुनी हुई तारीख, थीम और भाषा के बारे में पहले से जानता हूँ!"
            : "Welcome to Panchang AI Assistant. You can ask me anything about the Vedic Calendar, Tithis, Muhurtas, Vrats, and Hindu legends. I am automatically aware of your active date, theme, and language context!",
          timestamp: Date.now(),
        };
        setMessages([welcomeMessage]);
      }
    } catch (e) {
      console.error("Failed to load chat history:", e);
    }
  }, [contextPayload.language]);

  // Save messages to LocalStorage
  const saveMessages = (newMessages: ChatMessage[]) => {
    setMessages(newMessages);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newMessages));
    } catch (e) {
      console.error("Failed to save chat history:", e);
    }
  };

  // Submit a message to the AI proxy
  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, userMsg];
    saveMessages(updatedMessages);
    setIsLoading(true);
    setError(null);

    try {
      // Build API request payload (strip IDs/timestamps for OpenAI format)
      const requestPayload = {
        messages: updatedMessages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        context: contextPayload,
      };

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestPayload),
      });

      if (!res.ok) {
        throw new Error("Failed to communicate with AI");
      }

      const data: ChatAPIResponse = await res.json();

      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.content,
        timestamp: Date.now(),
      };

      saveMessages([...updatedMessages, assistantMsg]);
    } catch (err: any) {
      console.error("Chat error:", err);
      setError(contextPayload.language === "hi" 
        ? "उत्तर प्राप्त करने में विफल। कृपया अपना इंटरनेट कनेक्शन या एपीआई कुंजी जांचें।" 
        : "Failed to receive a response. Please check your network connection or API settings.");
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, contextPayload]);

  // Clear chat history
  const clearChat = useCallback(() => {
    const welcomeMessage: ChatMessage = {
      id: "welcome",
      role: "assistant",
      content: contextPayload.language === "hi" 
        ? "पंचांग एआई सहायक में आपका स्वागत है। आप मुझसे वैदिक कैलेंडर, तिथियों, मुहूर्तों, व्रतों और हिंदू पौराणिक कथाओं के बारे में कुछ भी पूछ सकते हैं। मैं आपकी चुनी हुई तारीख, थीम और भाषा के बारे में पहले से जानता हूँ!"
        : "Welcome to Panchang AI Assistant. You can ask me anything about the Vedic Calendar, Tithis, Muhurtas, Vrats, and Hindu legends. I am automatically aware of your active date, theme, and language context!",
      timestamp: Date.now(),
    };
    saveMessages([welcomeMessage]);
    setError(null);
  }, [contextPayload.language]);

  // Regenerate last assistant response
  const regenerateLastResponse = useCallback(async () => {
    if (messages.length < 2 || isLoading) return;

    // Find last user message
    const messageCopy = [...messages];
    let lastUserIndex = -1;

    for (let i = messageCopy.length - 1; i >= 0; i--) {
      if (messageCopy[i].role === "user") {
        lastUserIndex = i;
        break;
      }
    }

    if (lastUserIndex === -1) return;

    // Slice messages up to and including the last user message
    const messagesToKeep = messageCopy.slice(0, lastUserIndex + 1);
    saveMessages(messagesToKeep);
    setIsLoading(true);
    setError(null);

    try {
      const requestPayload = {
        messages: messagesToKeep.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        context: contextPayload,
      };

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestPayload),
      });

      if (!res.ok) {
        throw new Error("Failed to communicate with AI");
      }

      const data: ChatAPIResponse = await res.json();

      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.content,
        timestamp: Date.now(),
      };

      saveMessages([...messagesToKeep, assistantMsg]);
    } catch (err: any) {
      console.error("Regeneration error:", err);
      setError(contextPayload.language === "hi" 
        ? "उत्तर प्राप्त करने में विफल। कृपया अपना इंटरनेट कनेक्शन या एपीआई कुंजी जांचें।" 
        : "Failed to receive a response. Please check your network connection or API settings.");
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, contextPayload]);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat,
    regenerateLastResponse,
  };
}
