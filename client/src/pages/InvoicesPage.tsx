import { FormEvent, useEffect, useState } from 'react';
import { api } from '../api/client';
import { StatusPill } from '../components/StatusPill';
import type { Invoice } from '../types';
import { date, money } from '../utils/format';

export function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [form, setForm] = useState({ clientName: '', clientEmail: '', amount: '', dueDate: '', notes: '' });

  function load() {
    api.get('/invoices').then((response) => setInvoices(response.data.invoices));
  }

  useEffect(load, []);

  async function createInvoice(event: FormEvent) {
    event.preventDefault();
    await api.post('/invoices', { ...form, amount: Number(form.amount) });
    setForm({ clientName: '', clientEmail: '', amount: '', dueDate: '', notes: '' });
    load();
  }

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-moss">Receivables</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight">Invoices</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[380px,1fr]">
        <form onSubmit={createInvoice} className="rounded-3xl border border-ink/10 bg-card p-6 shadow-sm">
          <h2 className="text-xl font-black">Create invoice</h2>
          {[
            ['clientName', 'Client name'],
            ['clientEmail', 'Client email'],
            ['amount', 'Amount'],
            ['dueDate', 'Due date'],
            ['notes', 'Notes']
          ].map(([key, label]) => (
            <label key={key} className="mt-4 block text-sm font-bold">
              {label}
              <input
                type={key === 'dueDate' ? 'date' : key === 'amount' ? 'number' : 'text'}
                value={(form as any)[key]}
                onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 outline-none focus:border-amber"
                required={key !== 'notes'}
              />
            </label>
          ))}
          <button className="mt-5 w-full rounded-2xl bg-ink px-5 py-3 font-black text-cream">Save invoice</button>
        </form>
        <div className="rounded-3xl border border-ink/10 bg-card p-6 shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="text-ink/50"><tr><th className="py-3">Client</th><th>Due</th><th>Status</th><th className="text-right">Amount</th></tr></thead>
            <tbody>{invoices.map((invoice) => (
              <tr key={invoice.id} className="border-t border-ink/10"><td className="py-4"><p className="font-bold">{invoice.client_name}</p><p className="text-ink/50">{invoice.client_email}</p></td><td>{date(invoice.due_date)}</td><td><StatusPill value={invoice.status} /></td><td className="text-right font-bold">{money(invoice.amount)}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
