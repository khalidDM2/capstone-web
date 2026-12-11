'use client';

type MetaToolPart = {
  type: 'tool-analyzeMeta';
  toolCallId: string;
  state: 'input-streaming' | 'input-available' | 'output-available' | 'output-error';
  input?: { url?: string };
  output?: {
    url: string;
    score: number;
    title: string | null;
    description: string | null;
    hasOgImage: boolean;
    status: string;
  };
  errorText?: string;
};

export function MetaAuditCard({ part }: { part: MetaToolPart }) {
  // 1. DESIGNED ERROR STATE
  if (part.state === 'output-error') {
    return (
      <div className="my-3 rounded-xl border border-red-300 bg-red-50 p-4 text-red-900 transition-all duration-200">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-red-700">
            Meta Audit Failed
          </span>
          <span className="rounded bg-red-100 px-2 py-0.5 font-mono text-xs text-red-800">
            output-error
          </span>
        </div>
        <p className="mt-2 text-sm font-medium">
          Could not inspect {part.input?.url || 'the requested URL'}.
        </p>
        <p className="mt-1 font-mono text-xs text-red-700">
          {part.errorText || 'Network timeout or invalid host.'}
        </p>
      </div>
    );
  }

  // 2. INPUT-STREAMING STATE
  if (part.state === 'input-streaming') {
    return (
      <div className="my-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 transition-all duration-200">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
          <span>Preparing URL audit…</span>
        </div>
        <p className="mt-1 truncate font-mono text-xs text-slate-700">
          {part.input?.url ?? 'Parsing target URL...'}
        </p>
      </div>
    );
  }

  // 3. INPUT-AVAILABLE STATE
  if (part.state === 'input-available') {
    return (
      <div className="my-3 rounded-xl border border-blue-200 bg-blue-50/60 p-4 transition-all duration-200">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
          <span className="h-3 w-3 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <span>Fetching live meta tags…</span>
        </div>
        <p className="mt-1 truncate font-mono text-xs text-blue-900">{part.input?.url}</p>
      </div>
    );
  }

  // 4. OUTPUT-AVAILABLE STATE
  const data = part.output!;
  const scoreColor =
    data.score >= 80
      ? 'text-emerald-700 bg-emerald-100'
      : data.score >= 40
      ? 'text-amber-700 bg-amber-100'
      : 'text-red-700 bg-red-100';

  return (
    <div className="my-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            SEO &amp; Social Meta Audit
          </p>
          <p className="truncate font-mono text-xs text-slate-700">{data.url}</p>
        </div>
        <div className={`rounded-lg px-3 py-1.5 text-right ${scoreColor}`}>
          <span className="text-lg font-bold">{data.score}</span>
          <span className="text-xs">/100</span>
        </div>
      </div>

      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex items-start justify-between gap-2">
          <dt className="font-medium text-slate-600">Title Tag (40 pts)</dt>
          <dd className="max-w-[65%] truncate text-right text-slate-900">
            {data.title ?? <span className="text-red-600">Missing</span>}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-2">
          <dt className="font-medium text-slate-600">Meta Description (40 pts)</dt>
          <dd className="max-w-[65%] truncate text-right text-slate-900">
            {data.description ?? <span className="text-red-600">Missing</span>}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="font-medium text-slate-600">Open Graph Image (20 pts)</dt>
          <dd className="font-medium">
            {data.hasOgImage ? (
              <span className="text-emerald-600">Present</span>
            ) : (
              <span className="text-amber-600">Missing</span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}