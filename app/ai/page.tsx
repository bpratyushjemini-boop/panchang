"use client";

import React, { useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { useTheme } from "next-themes";
import { calculatePanchang } from "@/utils/panchang";
import { getFestivalsForDate } from "@/utils/festivals";
import { useLanguage } from "@/hooks/useLanguage";
import { useChat } from "@/hooks/useChat";
import SectionHeader from "@/components/shared/SectionHeader";
import ChatMessages from "@/components/ai/ChatMessages";
import ChatSuggestions from "@/components/ai/ChatSuggestions";
import ChatInput from "@/components/ai/ChatInput";
import { Card } from "@/components/ui/card";
import { ChatContextPayload } from "@/types/chat";

export default function AIPage() {
  const { selectedDate, language, selectedLocation, addAIQuestion } = useApp();
  const { t } = useLanguage();

  // Extract active Panchang context data based on selectedDate
  const todayPanchang = useMemo(() => {
    if (!selectedDate) return null;
    const panchang = calculatePanchang(selectedDate, selectedLocation);
    const festivals = getFestivalsForDate(selectedDate, selectedLocation);
    
    return {
      tithi: panchang.tithi.name,
      paksha: panchang.paksha.name,
      maas: panchang.maas.name,
      festival: festivals[0]?.name.en || null,
    };
  }, [selectedDate, selectedLocation]);

  // Construct context payload to send with API calls
  const contextPayload = useMemo<ChatContextPayload>(() => {
    const y = selectedDate.getFullYear();
    const m = (selectedDate.getMonth() + 1).toString().padStart(2, "0");
    const d = selectedDate.getDate().toString().padStart(2, "0");
    const dateStr = `${y}-${m}-${d}`;

    return {
      selectedDate: dateStr,
      language: language,
      location: selectedLocation.name,
      todayPanchang,
    };
  }, [selectedDate, language, selectedLocation, todayPanchang]);

  // Instantiate the chat hook with context payload
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat,
    regenerateLastResponse,
  } = useChat(contextPayload);

  const handleSendMessage = (text: string) => {
    addAIQuestion(text);
    sendMessage(text);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-90px)] pb-4 space-y-4 animate-fade-in max-w-full">
      {/* Reusable Section Header */}
      <SectionHeader
        title={{ en: "AI Assistant", hi: "एआई सहायक" }}
        subtitle={{ en: "Chat with your bilingual Vedic calendar guide", hi: "अपने द्विभाषी वैदिक कैलेंडर गाइड से चैट करें" }}
        category={{ en: "Panchang AI", hi: "पंचांग एआई" }}
        language={language}
        className="pt-2 shrink-0"
      />

      {/* Main Chat Interface Container */}
      <Card className="flex-1 flex flex-col min-h-0 border-border bg-white dark:bg-card/30 shadow-subtle rounded-3xl overflow-hidden relative">
        {/* Messages list */}
        <ChatMessages
          messages={messages}
          isLoading={isLoading}
          onRegenerate={regenerateLastResponse}
        />

        {/* Error state indicator */}
        {error && (
          <div className="px-4 py-2 bg-destructive/10 text-destructive text-[11px] font-bold text-center border-t border-destructive/20 animate-fade-in shrink-0">
            {error}
          </div>
        )}

        {/* Suggestions prompts grid */}
        {messages.length <= 1 && !isLoading && (
          <ChatSuggestions onSelectPrompt={handleSendMessage} />
        )}

        {/* Message Input trigger block */}
        <ChatInput
          onSendMessage={handleSendMessage}
          onClearChat={clearChat}
          isLoading={isLoading}
        />
      </Card>
    </div>
  );
}
