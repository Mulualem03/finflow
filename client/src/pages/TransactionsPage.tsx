import { Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { Transaction } from '../types';
import { date, money } from '../utils/format';

export function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    api.get('/transactions', { params: q ? { q } : {} }).then((response) => setTransactions(response.data.transactions));
  }, [q]);

  function exportCsv() {
    window.open(`${import.meta.env.VITE_API_URL || '/api'}/transactions/export`, '_blank');
  }

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-moss">Money movement</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">Transactions</h1>
        </div>
        <button onClick={exportCsv} className="flex items-center gap-2 rounded-2xl bg-ink px-5 py-3 font-bold text-cream"><Download size={18} /> Export CSV</button>
      </div>
      <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search transactions" className="mb-5 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 outline-none focus:border-amber" />
      <div className="rounded-3xl border border-ink/10 bg-card p-6 shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="text-ink/50"><tr><th className="py-3">Date</th><th>Account</th><th>Type</th><th>Category</th><th>Description</th><th className="text-right">Amount</th></tr></thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-t border-ink/10">
                <td className="py-4">{date(tx.occurred_at)}</td><td>{tx.account_name}</td><td>{tx.type}</td><td>{tx.category}</td><td>{tx.description}</td>
                <td className="text-right font-bold">{money(tx.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
