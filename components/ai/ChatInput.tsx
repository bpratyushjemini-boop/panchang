"use client";

import React, { useState } from "react";
import { Send, Trash2 } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  isLoading: boolean;
}

export default function ChatInput({ onSendMessage, onClearChat, isLoading }: ChatInputProps) {
  const { t } = useLanguage();
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isLoading) return;
    onSendMessage(text);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white/70 dark:bg-card/70 border-t border-border/80 backdrop-blur-md flex items-center gap-2 select-none shrink-0"
    >
      {/* Clear Chat Trash Control */}
      <button
        type="button"
        onClick={onClearChat}
        className="p-3 border border-border bg-white dark:bg-card hover:bg-destructive/5 text-muted-foreground hover:text-destructive rounded-full transition-all active:scale-95 cursor-pointer shadow-2xs shrink-0"
        title={t("ai.clearChat")}
      >
        <Trash2 size={16} />
      </button>

      {/* Text Area Input */}
      <input
        type="text"
        placeholder={t("ai.placeholder")}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isLoading}
        className="flex-1 px-4 py-3 bg-muted/50 border border-border focus:border-primary/40 focus:bg-white dark:focus:bg-card rounded-full text-sm font-semibold shadow-2xs outline-hidden transition-all duration-300 focus:ring-2 focus:ring-primary/10 disabled:opacity-50"
      />

      {/* Send Icon Trigger */}
      <button
        type="submit"
        disabled={!text.trim() || isLoading}
        className={cn(
          "p-3 rounded-full transition-all active:scale-[0.95] cursor-pointer shrink-0 shadow-xs",
          text.trim() && !isLoading
            ? "bg-primary text-primary-foreground hover:bg-primary/95"
            : "bg-muted text-muted-foreground border border-border cursor-not-allowed"
        )}
      >
        <Send size={15} strokeWidth={2.2} />
      </button>
    </form>
  );
}
