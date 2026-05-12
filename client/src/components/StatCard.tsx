export function StatCard({ label, value, helper }: { label: string; value: string; helper?: string }) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-card p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-ink/50">{label}</p>
      <p className="mt-3 text-3xl font-black tracking-tight">{value}</p>
      {helper ? <p className="mt-2 text-sm text-ink/60">{helper}</p> : null}
    </div>
  );
}
