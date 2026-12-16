 'use client';

import { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { MetaAuditCard } from './MetaAuditCard';

const QUICK_TESTS = [
  {
    label: '1. Audit My Site',
    prompt: 'Audit https://capstone-web-f8o7.vercel.app',
  },
  {
    label: '2. Compare 2 Sites',
    prompt: 'Compare https://capstone-web-f8o7.vercel.app with https://nextjs.org',
  },
  {
    label: '3. Test Security Block',
    prompt: 'Audit http://localhost:3000',
  },
];

export function StreamingChat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status, error, regenerate } = useChat();

  const isLoading = status === 'submitted' || status === 'streaming';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <div className="flex flex-col h-[540px] max-w-3xl mx-auto p-5 rounded-2xl bg-zinc-950 border border-zinc-800 text-zinc-100 shadow-lg">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-3 mb-3">
        <h1 className="text-lg font-semibold text-white">Portfolio & Web SEO/Meta Scout</h1>
        <p className="text-xs text-zinc-400">
          Audits live URLs for SEO & Open Graph tags and drafts copy-ready HTML fixes.
        </p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {messages.length === 0 && (
          <div className="text-center text-zinc-400 text-sm py-12 border border-dashed border-zinc-800 rounded-xl">
            Click one of the quick-test buttons below or paste any public URL to audit.
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${
              m.role === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-100'
              }`}
            >
              {m.parts.map((part, idx) => {
                // Standard text response
                if (part.type === 'text') {
                  return (
                    <div key={idx} className="whitespace-pre-wrap">
                      {part.text}
                    </div>
                  );
                }

                // Single URL Meta Audit Tool Card
                if (part.type === 'tool-analyzeMeta') {
                  return (
                    <div key={idx} className="my-2">
                      <MetaAuditCard
                        state={part.state}
                        output={part.output as Record<string, unknown> | undefined}
                        errorText={part.errorText}
                      />
                    </div>
                  );
                }

                // Two-URL Comparison Tool Card
                if (part.type === 'tool-comparePages') {
                  if (part.state === 'input-streaming' || part.state === 'input-available') {
                    return (
                      <div
                        key={idx}
                        className="my-2 p-3 rounded-xl border border-zinc-800 bg-zinc-950 animate-pulse text-xs text-zinc-400"
                      >
                        Comparing both webpages side-by-side...
                      </div>
                    );
                  }
                  if (part.state === 'output-error') {
                    return (
                      <div
                        key={idx}
                        className="my-2 p-3 rounded-xl border border-red-800/60 bg-red-950/40 text-xs text-red-300"
                      >
                        Comparison error: {part.errorText || 'Failed to fetch one of the URLs.'}
                      </div>
                    );
                  }
                  if (part.state === 'output-available' && part.output) {
                    const data = part.output as {
                      target: Record<string, unknown>;
                      reference: Record<string, unknown>;
                    };
                    return (
                      <div key={idx} className="my-2 grid grid-cols-1 md:grid-cols-2 gap-2">
                        <MetaAuditCard state="output-available" output={data.target} />
                        <MetaAuditCard state="output-available" output={data.reference} />
                      </div>
                    );
                  }
                }

                return null;
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Network / Stream Error Banner with Retry */}
      {error && (
        <div className="my-2 p-3 rounded-xl border border-red-800 bg-red-950/50 flex items-center justify-between text-xs text-red-200">
          <span>Connection interrupted: {error.message}</span>
          <button
            type="button"
            onClick={() => regenerate()}
            className="px-3 py-1 rounded-lg bg-red-700 hover:bg-red-600 text-white font-medium"
          >
            Retry last message
          </button>
        </div>
      )}

      {/* Quick-Test Shortcut Buttons */}
      <div className="flex flex-wrap gap-2 mt-3 mb-2">
        {QUICK_TESTS.map((item) => (
          <button
            key={item.label}
            type="button"
            disabled={isLoading}
            onClick={() => sendMessage({ text: item.prompt })}
            className="px-3 py-1.5 text-xs font-medium rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 disabled:opacity-50 transition"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste a URL to audit (e.g. https://capstone-web-f8o7.vercel.app)..."
          className="flex-1 rounded-xl bg-zinc-900 border border-zinc-700 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-sm font-medium text-white transition"
        >
          {isLoading ? 'Running...' : 'Send'}
        </button>
      </form>
    </div>
  );
}

export default StreamingChat;