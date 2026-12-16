 'use client';

interface MetaAuditCardProps {
  state: string;
  output?: Record<string, unknown>;
  errorText?: string;
}

export function MetaAuditCard({ state, output, errorText }: MetaAuditCardProps) {
  if (state === 'input-streaming' || state === 'input-available') {
    return (
      <div className="h-32 w-full rounded-xl border border-zinc-800 bg-zinc-950 p-4 animate-pulse flex flex-col justify-between">
        <div className="h-4 w-1/2 bg-zinc-800 rounded" />
        <div className="h-3 w-3/4 bg-zinc-800 rounded" />
        <div className="h-3 w-2/3 bg-zinc-800 rounded" />
      </div>
    );
  }

  if (state === 'output-error') {
    return (
      <div className="rounded-xl border border-red-800/70 bg-red-950/40 p-3 text-xs text-red-200">
        <p className="font-semibold text-red-300 mb-1">Audit Blocked / Failed</p>
        <p>{errorText || 'Could not fetch or validate this URL.'}</p>
      </div>
    );
  }

  if (state === 'output-available' && output) {
    const score = Number(output.score ?? 0);
    const url = String(output.url ?? '');
    const title = output.title ? String(output.title) : 'Missing';
    const description = output.description ? String(output.description) : 'Missing';
    const ogImage = output.ogImage ? 'Present' : 'Missing';
    const issues = Array.isArray(output.issues) ? (output.issues as string[]) : [];

    return (
      <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-3 text-xs space-y-2">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
          <span className="font-medium text-zinc-300 truncate max-w-[200px]">{url}</span>
          <span
            className={`px-2 py-0.5 rounded-full font-bold ${
              score >= 80
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                : 'bg-amber-950 text-amber-300 border border-amber-700'
            }`}
          >
            {score}/100
          </span>
        </div>

        <div className="space-y-1 text-zinc-300">
          <p>
            <strong className="text-zinc-400">Title:</strong> {title}
          </p>
          <p>
            <strong className="text-zinc-400">Description:</strong> {description}
          </p>
          <p>
            <strong className="text-zinc-400">OG Image:</strong> {ogImage}
          </p>
        </div>

        {issues.length > 0 && (
          <ul className="list-disc list-inside text-amber-300/90 pt-1 border-t border-zinc-800">
            {issues.map((issue, i) => (
              <li key={i}>{issue}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return null;
}