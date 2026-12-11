'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { StreamingMarkdown } from './StreamingMarkdown';
import { MetaAuditCard } from './MetaAuditCard';

const STARTER_PROMPTS = [
  {
    label: 'Audit Live Portfolio',
    prompt: 'Audit meta tags for https://capstone-web-f8o7.vercel.app',
  },
  {
    label: 'Test Broken URL Error',
    prompt: 'Audit meta tags for https://invalid-url-test.example',
  },
];

function formatFriendlyError(error: Error): { title: string; detail: string } {
  const msg = error.message || '';
  if (msg.includes('429') || msg.toLowerCase().includes('rate limit')) {
    return {
      title: 'Rate limit reached (429)',
      detail: 'The AI provider is temporarily throttling requests. Wait a few seconds and retry your last message.',
    };
  }
  if (msg.toLowerCase().includes('failed to fetch') || msg.toLowerCase().includes('network')) {
    return {
      title: 'Network connection interrupted',
      detail: 'Your connection dropped before the stream finished. Check your internet and retry.',
    };
  }
  return {
    title: 'Response interrupted',
    detail: msg || 'The stream ended unexpectedly before completing.',
  };
}

export function StreamingChat() {
  const { messages, sendMessage, regenerate, stop, status, error, clearError } = useChat();
  const [input, setInput] = useState('');
  const [isRetrying, setIsRetrying] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const isLoading = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    if (error) clearError();
    sendMessage({ text: trimmed });
    setInput('');
  };

  const handleRetry = async () => {
    if (isLoading || isRetrying) return;
    setIsRetrying(true);
    try {
      await regenerate();
    } finally {
      setIsRetrying(false);
    }
  };

  const friendlyError = error ? formatFriendlyError(error) : null;

  return (
    <div className="mx-auto flex h-[calc(100dvh-2rem)] max-w-3xl flex-col rounded-2xl border border-slate-200 bg-white shadow-sm sm:h-[82dvh]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5 sm:px-6 sm:py-4">
        <div>
          <h1 className="text-base font-semibold text-slate-900">
            AI Portfolio Assistant &amp; Meta Auditor
          </h1>
          <p className="text-xs text-slate-500">
            Powered by Groq &amp; Vercel AI SDK Generative UI
          </p>
        </div>
        {isLoading && (
          <button
            type="button"
            onClick={() => stop()}
            className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Stop
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
        {messages.length === 0 && (
          <div className="my-8 space-y-4 text-center">
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-800">
                No audit history yet — inspect any public URL
              </p>
              <p className="text-xs text-slate-500">
                Choose a starter prompt below or paste any https:// link to check its SEO and social tags.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {STARTER_PROMPTS.map((item) => (
                <button
                  key={item.prompt}
                  type="button"
                  onClick={() => sendMessage({ text: item.prompt })}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
                >
                  {item.label}: <span className="font-mono text-slate-500">{item.prompt.replace('Audit meta tags for ', '')}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm sm:max-w-[85%] ${
                message.role === 'user'
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-100 bg-slate-50 text-slate-900'
              }`}
            >
              {message.parts.map((part, index) => {
                if (part.type === 'text') {
                  return message.role === 'user' ? (
                    <p key={index} className="whitespace-pre-wrap">
                      {part.text}
                    </p>
                  ) : (
                    <StreamingMarkdown key={index} content={part.text} />
                  );
                }

                if (part.type === 'tool-analyzeMeta') {
                  return <MetaAuditCard key={part.toolCallId} part={part as any} />;
                }

                return null;
              })}
            </div>
          </div>
        ))}

        {/* Pending Thinking Skeleton (before first token arrives) */}
        {status === 'submitted' && (
          <div className="flex justify-start">
            <div className="w-64 space-y-2 rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <div className="h-3 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200" />
            </div>
          </div>
        )}

        {/* Designed Error State + Stateful Retry Button */}
        {friendlyError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50/90 p-4 text-red-950 transition-all duration-200"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                  {friendlyError.title}
                </p>
                <p className="text-xs text-red-800">{friendlyError.detail}</p>
              </div>
              <button
                type="button"
                onClick={handleRetry}
                disabled={isLoading || isRetrying}
                className="shrink-0 rounded-lg bg-red-700 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isRetrying || isLoading ? 'Retrying last message…' : 'Retry last message'}
              </button>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Form with Mobile Safe-Area Padding */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-100 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:p-4"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Audit a URL (e.g., https://capstone-web-f8o7.vercel.app)..."
          disabled={isLoading}
          className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none disabled:opacity-50 sm:text-sm"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="shrink-0 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-50 sm:px-5"
        >
          {isLoading ? 'Running…' : 'Send'}
        </button>
      </form>
    </div>
  );
}

export default StreamingChat;