"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChatMessage } from "@/types/chat";
import { Copy, Check, RotateCcw, Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import Logo from "@/components/Logo";

interface ChatMessagesProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onRegenerate: () => void;
}

export default function ChatMessages({ messages, isLoading, onRegenerate }: ChatMessagesProps) {
  const { t } = useLanguage();
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Auto-scroll on new message arrivals
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Helper function to safely parse basic Markdown tags (bold, headers, lists)
  const renderMarkdown = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, index) => {
      // Headers
      if (line.startsWith("### ")) {
        return (
          <h4 key={index} className="text-sm font-extrabold text-foreground mt-3 mb-1.5 select-text">
            {renderInline(line.substring(4))}
          </h4>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h3 key={index} className="text-base font-black text-foreground mt-4 mb-2 select-text">
            {renderInline(line.substring(3))}
          </h3>
        );
      }
      if (line.startsWith("# ")) {
        return (
          <h2 key={index} className="text-lg font-black text-foreground mt-4 mb-2 select-text">
            {renderInline(line.substring(2))}
          </h2>
        );
      }

      // Unordered List Items
      if (line.startsWith("- ") || line.startsWith("* ")) {
        return (
          <ul key={index} className="list-disc pl-5 my-1 space-y-0.5 text-[13px] font-medium text-muted-foreground select-text">
            <li>{renderInline(line.substring(2))}</li>
          </ul>
        );
      }

      // Ordered List Items
      const orderedMatch = line.match(/^(\d+)\.\s(.*)/);
      if (orderedMatch) {
        return (
          <ol key={index} className="list-decimal pl-5 my-1 space-y-0.5 text-[13px] font-medium text-muted-foreground select-text">
            <li>{renderInline(orderedMatch[2])}</li>
          </ol>
        );
      }

      // Empty Spacing
      if (line.trim() === "") {
        return <div key={index} className="h-2" />;
      }

      // Default Paragraph
      return (
        <p key={index} className="text-[13px] leading-relaxed font-medium text-muted-foreground my-1.5 select-text">
          {renderInline(line)}
        </p>
      );
    });
  };

  // Inline formatting helper for bolding (e.g. **text**)
  const renderInline = (text: string) => {
    const parts = text.split(/\*\*([^*]+)\*\*/g);
    return parts.map((part, idx) => {
      if (idx % 2 === 1) {
        return <strong key={idx} className="font-extrabold text-foreground">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 scrollbar-thin">
      {messages.map((msg, index) => {
        const isAI = msg.role === "assistant";
        const isLastMsg = index === messages.length - 1;

        return (
          <div
            key={msg.id}
            className={cn(
              "flex gap-3 max-w-full animate-fade-in",
              isAI ? "justify-start" : "justify-end"
            )}
          >
            {/* AI Profile Avatar Icon */}
            {isAI && (
              <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/10 flex items-center justify-center shrink-0 shadow-xs">
                <Logo size={20} className="p-0.5" />
              </div>
            )}

            {/* Chat message bubbles */}
            <div className="group relative max-w-[85%] md:max-w-[70%]">
              <div
                className={cn(
                  "p-4 rounded-3xl text-sm transition-all duration-300",
                  isAI
                    ? "bg-card border border-border/90 shadow-paper rounded-tl-xs text-card-foreground"
                    : "bg-primary text-primary-foreground shadow-paper rounded-tr-xs"
                )}
              >
                {isAI ? (
                  renderMarkdown(msg.content)
                ) : (
                  <p className="text-[13px] font-bold leading-relaxed break-words whitespace-pre-wrap select-text">
                    {msg.content}
                  </p>
                )}
              </div>

              {/* Action Buttons for AI Responses */}
              {isAI && msg.id !== "welcome" && (
                <div className="flex items-center gap-2 mt-2 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    onClick={() => handleCopy(msg.id, msg.content)}
                    className="p-1.5 border border-border bg-white dark:bg-card hover:bg-muted text-muted-foreground hover:text-foreground rounded-lg transition-all active:scale-95 cursor-pointer shadow-2xs"
                    title={t("ai.clearChat")}
                  >
                    {copiedId === msg.id ? (
                      <Check size={12} className="text-emerald-500" />
                    ) : (
                      <Copy size={12} />
                    )}
                  </button>
                  {isLastMsg && (
                    <button
                      onClick={onRegenerate}
                      className="p-1.5 border border-border bg-white dark:bg-card hover:bg-muted text-muted-foreground hover:text-foreground rounded-lg transition-all active:scale-95 cursor-pointer shadow-2xs"
                      title={t("ai.clearChat")}
                    >
                      <RotateCcw size={12} />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* User Profile Avatar Icon */}
            {!isAI && (
              <div className="w-8 h-8 rounded-xl bg-muted border border-border flex items-center justify-center shrink-0 shadow-xs">
                <User size={14} className="text-muted-foreground stroke-[2px]" />
              </div>
            )}
          </div>
        );
      })}

      {/* Thinking / Loading indicator */}
      {isLoading && (
        <div className="flex gap-3 justify-start animate-fade-in">
          <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/10 flex items-center justify-center shrink-0 shadow-xs">
            <Logo size={20} className="p-0.5" />
          </div>
          <div className="bg-white dark:bg-card border border-border p-4 rounded-3xl rounded-tl-xs shadow-subtle flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary/80 animate-bounce" />
            <span className="w-2 h-2 rounded-full bg-primary/80 animate-bounce [animation-delay:0.2s]" />
            <span className="w-2 h-2 rounded-full bg-primary/80 animate-bounce [animation-delay:0.4s]" />
          </div>
        </div>
      )}

      {/* Target scroll anchor */}
      <div ref={bottomRef} className="h-2" />
    </div>
  );
}
