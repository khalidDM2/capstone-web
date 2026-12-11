 'use client';

import { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { StreamingMarkdown } from './StreamingMarkdown';
import { MetaAuditCard } from './MetaAuditCard';

const STARTER_PROMPTS = [
  'Audit meta tags for https://capstone-web-f8o7.vercel.app',
  'Audit meta tags for https://invalid-url-test.example',
];

export function StreamingChat() {
  const { messages, sendMessage, status, error } = useChat();
  const [input, setInput] = useState('');

  const isLoading = status === 'submitted' || status === 'streaming';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    sendMessage({ text: trimmed });
    setInput('');
  };

  return (
    <div className="mx-auto flex h-[80vh] max-w-3xl flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-slate-100 px-6 py-4">
        <h1 className="text-base font-semibold text-slate-900">
          AI Portfolio Assistant &amp; Meta Auditor
        </h1>
        <p className="text-xs text-slate-500">
          Powered by Groq &amp; Vercel AI SDK Generative UI
        </p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
        {messages.length === 0 && (
          <div className="my-8 space-y-3 text-center">
            <p className="text-sm text-slate-600">
              Try auditing a live URL or testing the error state in one click:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage({ text: prompt })}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
                >
                  {prompt}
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
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                message.role === 'user'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-50 text-slate-900 border border-slate-100'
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

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            Stream error: {error.message}
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-100 p-4"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me to audit a URL (e.g., https://capstone-web-f8o7.vercel.app)..."
          disabled={isLoading}
          className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
        >
          {isLoading ? 'Running…' : 'Send'}
        </button>
      </form>
    </div>
  );
}

export default StreamingChat;