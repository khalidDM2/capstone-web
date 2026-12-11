'use client';

import { useEffect } from 'react';

export default function ChatError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Chat route boundary caught error:', error);
  }, [error]);

  return (
    <div className="mx-auto my-12 max-w-lg rounded-2xl border border-red-200 bg-red-50/80 p-6 text-center shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
        Chat Interface Interrupted
      </p>
      <h2 className="mt-2 text-lg font-semibold text-slate-900">
        Something went wrong loading the assistant
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        {error.message || 'An unexpected client error occurred.'}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        Reload Chat Workspace
      </button>
    </div>
  );
}