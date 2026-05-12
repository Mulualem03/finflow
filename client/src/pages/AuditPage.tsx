import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { AuditLog } from '../types';
import { date, title } from '../utils/format';

export function AuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  useEffect(() => { api.get('/audit-logs').then((response) => setLogs(response.data.logs)); }, []);
  return (
    <div>
      <div className="mb-8"><p className="text-sm font-bold uppercase tracking-wide text-moss">Governance</p><h1 className="mt-2 text-4xl font-black tracking-tight">Audit log</h1></div>
      <div className="rounded-3xl border border-ink/10 bg-card p-6 shadow-sm">
        <div className="space-y-3">{logs.map((log) => (
          <div key={log.id} className="rounded-2xl border border-ink/10 bg-cream p-4"><p className="font-black">{title(log.action)}</p><p className="text-sm text-ink/60">{log.user_name} on {date(log.created_at)} for {log.entity_type}</p><pre className="mt-3 overflow-x-auto rounded-xl bg-white p-3 text-xs">{JSON.stringify(log.details, null, 2)}</pre></div>
        ))}</div>
      </div>
    </div>
  );
}
