"use client";

import React, { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { StreamingMarkdown } from "./StreamingMarkdown";

const STORAGE_KEY = "capstone_qualification_chat_v1";

const STARTER_PROMPTS = [
  "Can Khalid build a full-stack Next.js + AI app for our team?",
  "How do you handle accessible UI and keyboard navigation?",
  "Walk me through your streaming architecture.",
];

export function StreamingChat() {
  const [input, setInput] = useState<string>("");
  const [isPinnedToBottom, setIsPinnedToBottom] = useState<boolean>(true);
  const [hasHydrated, setHasHydrated] = useState<boolean>(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, setMessages, sendMessage, status, stop, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const isSubmitted = status === "submitted";
  const isStreaming = status === "streaming";
  const isBusy = isSubmitted || isStreaming;

  // 1. Hydrate persisted conversation from localStorage on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UIMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore malformed storage entries
    } finally {
      setHasHydrated(true);
    }
  }, [setMessages]);

  // 2. Persist conversation to localStorage after hydration
  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore quota errors
    }
  }, [messages, hasHydrated]);

  // 3. Track whether user is pinned near the bottom (within 80px threshold)
  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setIsPinnedToBottom(distanceFromBottom <= 80);
  };

  // 4. Auto-scroll ONLY while user has not scrolled up
  useEffect(() => {
    if (!isPinnedToBottom) return;
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, status, isPinnedToBottom]);

  const jumpToLatest = () => {
    setIsPinnedToBottom(true);
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  };

  const submitPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    setIsPinnedToBottom(true);
    sendMessage({ text: trimmed });
    setInput("");
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitPrompt(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitPrompt(input);
    }
  };

  const handleStop = () => {
    stop();
    // Re-focus input immediately so user can send again without extra clicks
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const handleClearChat = () => {
    if (isBusy) stop();
    setMessages([]);
    window.localStorage.removeItem(STORAGE_KEY);
    setIsPinnedToBottom(true);
  };

  // Check if the latest assistant message already has non-empty text tokens
  const lastMessage = messages[messages.length - 1];
  const lastAssistantHasText =
    lastMessage?.role === "assistant" &&
    lastMessage.parts.some((p) => p.type === "text" && p.text.trim().length > 0);

  // Show thinking indicator until first actual text token arrives (prevents flicker gap)
  const showThinkingIndicator = isSubmitted || (isStreaming && !lastAssistantHasText);

  return (
    <section
      aria-label="AI Qualification Assistant"
      className="relative flex h-[calc(100dvh-9rem)] min-h-[480px] max-h-[760px] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Top Bar */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 rounded-full ${
              isBusy ? "bg-blue-600 motion-safe:animate-pulse" : "bg-emerald-500"
            }`}
          />
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Capstone Qualification Assistant
            </h2>
            <p className="text-xs text-slate-500">
              {isBusy ? "Streaming response from Claude…" : "Ready · Multi-turn streaming"}
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClearChat}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 focus:outline-2 focus:outline-blue-600"
          >
            New chat
          </button>
        )}
      </header>

      {/* Message Scroll Viewport */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6"
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="max-w-md text-sm font-medium text-slate-900">
              Ask about project fit, full-stack architecture, or shipped work.
            </p>
            <p className="mt-1 max-w-md text-xs text-slate-500">
              Responses stream token-by-token from Claude. You can stop generation or scroll freely at any time.
            </p>
            <div className="mt-5 flex w-full max-w-lg flex-col gap-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitPrompt(prompt)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 focus:outline-2 focus:outline-blue-600"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message, index) => {
            const isUser = message.role === "user";
            const isLastAssistant =
              !isUser && index === messages.length - 1 && isStreaming;

            // Combine text parts cleanly
            const textContent = message.parts
              .filter((part): part is Extract<typeof part, { type: "text" }> => part.type === "text")
              .map((part) => part.text)
              .join("");

            // Hide empty assistant shell while thinking indicator handles the pre-token state
            if (!isUser && textContent.trim().length === 0 && showThinkingIndicator) {
              return null;
            }

            return (
              <article
                key={message.id}
                className={`flex w-full motion-safe:animate-[fadeIn_180ms_ease-out] ${
                  isUser ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 sm:max-w-[78%] ${
                    isUser
                      ? "bg-blue-600 text-white shadow-xs"
                      : "border border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  <div
                    className={`mb-1 text-[11px] font-semibold tracking-wide uppercase ${
                      isUser ? "text-blue-100" : "text-slate-500"
                    }`}
                  >
                    {isUser ? "You" : "Assistant"}
                  </div>

                  {isUser ? (
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">
                      {textContent}
                    </p>
                  ) : (
                    <StreamingMarkdown
                      content={textContent}
                      isStreaming={isLastAssistant}
                    />
                  )}
                </div>
              </article>
            );
          })
        )}

        {/* Thinking Indicator (bridges request submit -> first token without layout jump) */}
        {showThinkingIndicator && (
          <div
            role="status"
            aria-label="Assistant is thinking"
            className="flex justify-start"
          >
            <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-600">
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 motion-safe:animate-bounce [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 motion-safe:animate-bounce [animation-delay:-0.1s]" />
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 motion-safe:animate-bounce" />
              </span>
              <span>Thinking…</span>
            </div>
          </div>
        )}

        {/* Inline Recoverable Error Banner */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
          >
            <span className="font-semibold">Stream interrupted:</span>{" "}
            {error.message || "Could not complete response. You can send another message below."}
          </div>
        )}

        <div ref={bottomSentinelRef} />
      </div>

      {/* Floating "Jump to Latest" Pill when user scrolls up */}
      {!isPinnedToBottom && messages.length > 0 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-20 flex justify-center">
          <button
            type="button"
            onClick={jumpToLatest}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-md backdrop-blur hover:bg-slate-50 focus:outline-2 focus:outline-blue-600"
          >
            <span>↓ Jump to latest</span>
          </button>
        </div>
      )}

      {/* Mobile-Friendly Composer Footer */}
      <form
        onSubmit={handleFormSubmit}
        className="border-t border-slate-200 bg-white p-3 sm:px-4"
      >
        <div className="flex items-end gap-2">
          <label htmlFor="chat-prompt-input" className="sr-only">
            Message the assistant
          </label>
          <textarea
            id="chat-prompt-input"
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about skills, architecture, or project fit…"
            className="max-h-32 min-h-[44px] flex-1 resize-none rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />

          {isBusy ? (
            <button
              type="button"
              onClick={handleStop}
              aria-label="Stop generating response"
              className="inline-flex h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-2 focus:outline-blue-600"
            >
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-xs bg-white" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="inline-flex h-[44px] shrink-0 items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 focus:outline-2 focus:outline-blue-600"
            >
              Send
            </button>
          )}
        </div>
      </form>
    </section>
  );
}