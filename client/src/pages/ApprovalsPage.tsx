import { FormEvent, useEffect, useState } from 'react';
import { api } from '../api/client';
import { StatusPill } from '../components/StatusPill';
import { useAuth } from '../context/AuthContext';
import type { Approval } from '../types';
import { date, money } from '../utils/format';

export function ApprovalsPage() {
  const { user } = useAuth();
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [form, setForm] = useState({ payeeName: '', amount: '', reason: '' });

  const canManage = user?.role === 'owner' || user?.role === 'finance_manager';

  function load() {
    api.get('/approvals').then((response) => setApprovals(response.data.approvals));
  }

  useEffect(load, []);

  async function createApproval(event: FormEvent) {
    event.preventDefault();
    await api.post('/approvals', { ...form, amount: Number(form.amount) });
    setForm({ payeeName: '', amount: '', reason: '' });
    load();
  }

  async function decide(id: string, status: 'approved' | 'rejected') {
    await api.patch(`/approvals/${id}/decision`, { status, note: status === 'approved' ? 'Approved from dashboard' : 'Rejected from dashboard' });
    load();
  }

  return (
    <div>
      <div className="mb-8"><p className="text-sm font-bold uppercase tracking-wide text-moss">Control workflow</p><h1 className="mt-2 text-4xl font-black tracking-tight">Payment approvals</h1></div>
      <div className="grid gap-6 lg:grid-cols-[380px,1fr]">
        {canManage ? <form onSubmit={createApproval} className="rounded-3xl border border-ink/10 bg-card p-6 shadow-sm">
          <h2 className="text-xl font-black">Request approval</h2>
          <label className="mt-4 block text-sm font-bold">Payee<input value={form.payeeName} onChange={(e) => setForm({ ...form, payeeName: e.target.value })} className="mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3" required /></label>
          <label className="mt-4 block text-sm font-bold">Amount<input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3" required /></label>
          <label className="mt-4 block text-sm font-bold">Reason<input value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3" required /></label>
          <button className="mt-5 w-full rounded-2xl bg-ink px-5 py-3 font-black text-cream">Submit request</button>
        </form> : null}
        <div className="rounded-3xl border border-ink/10 bg-card p-6 shadow-sm">
          <div className="space-y-4">
            {approvals.map((approval) => (
              <div key={approval.id} className="rounded-2xl border border-ink/10 bg-cream p-4">
                <div className="flex items-start justify-between gap-4"><div><p className="text-lg font-black">{approval.payee_name}</p><p className="text-sm text-ink/60">{approval.reason}</p></div><StatusPill value={approval.status} /></div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm"><span>{money(approval.amount)} requested by {approval.requested_by_name} on {date(approval.created_at)}</span>{approval.status === 'pending' && canManage ? <span className="space-x-2"><button onClick={() => decide(approval.id, 'approved')} className="rounded-xl bg-green-700 px-3 py-2 font-bold text-white">Approve</button><button onClick={() => decide(approval.id, 'rejected')} className="rounded-xl bg-rust px-3 py-2 font-bold text-white">Reject</button></span> : null}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
