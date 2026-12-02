export const dynamic = 'force-dynamic';

async function getHealthStatus() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1', {
    cache: 'no-store',
  });

  return {
    status: res.ok ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    environment: process.env.NEXT_PUBLIC_APP_ENV || 'development',
    externalOk: res.ok,
  };
}

export default async function HealthPage() {
  const health = await getHealthStatus();

  return (
    <section className="mx-auto max-w-2xl space-y-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">System Health Check</h1>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase text-emerald-800">
          {health.status}
        </span>
      </div>
      <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
        <div className="rounded-lg bg-[var(--bg-primary)] p-4">
          <dt className="font-medium text-[var(--text-secondary)]">Environment</dt>
          <dd className="mt-1 font-mono font-semibold">{health.environment}</dd>
        </div>
        <div className="rounded-lg bg-[var(--bg-primary)] p-4">
          <dt className="font-medium text-[var(--text-secondary)]">Server Timestamp</dt>
          <dd className="mt-1 font-mono text-xs">{health.timestamp}</dd>
        </div>
        <div className="rounded-lg bg-[var(--bg-primary)] p-4 sm:col-span-2">
          <dt className="font-medium text-[var(--text-secondary)]">Upstream API Check</dt>
          <dd className="mt-1 font-mono">
            {health.externalOk ? '200 OK (Data fetched successfully)' : 'FAILED'}
          </dd>
        </div>
      </dl>
    </section>
  );
}